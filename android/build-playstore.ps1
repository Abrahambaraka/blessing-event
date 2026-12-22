$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false

function ConvertTo-PlainText {
    param([Parameter(Mandatory = $true)][Security.SecureString]$Value)

    $pointer = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($Value)
    try {
        [Runtime.InteropServices.Marshal]::PtrToStringBSTR($pointer)
    } finally {
        [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($pointer)
    }
}

$repositoryRoot = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$javaHome = $env:JAVA_HOME
$javaExecutable = $null
if (-not [string]::IsNullOrWhiteSpace($javaHome)) {
    $javaExecutable = Join-Path $javaHome 'bin\java.exe'
}
if ([string]::IsNullOrWhiteSpace($javaHome) -or -not (Test-Path $javaExecutable)) {
    $androidStudioJbr = Join-Path $env:ProgramFiles 'Android\Android Studio\jbr'
    if (Test-Path (Join-Path $androidStudioJbr 'bin\java.exe')) {
        $javaHome = $androidStudioJbr
    }
}

if ([string]::IsNullOrWhiteSpace($javaHome)) {
    throw 'Installez Android Studio/JDK 17 ou plus récent et définissez JAVA_HOME.'
}
$javaExecutable = Join-Path $javaHome 'bin\java.exe'
if (-not (Test-Path $javaExecutable)) {
    throw 'Installez Android Studio/JDK 17 ou plus récent et définissez JAVA_HOME.'
}

$javaProcessInfo = New-Object System.Diagnostics.ProcessStartInfo
$javaProcessInfo.FileName = $javaExecutable
$javaProcessInfo.Arguments = '-version'
$javaProcessInfo.UseShellExecute = $false
$javaProcessInfo.RedirectStandardError = $true
$javaProcess = [System.Diagnostics.Process]::Start($javaProcessInfo)
$javaVersionOutput = $javaProcess.StandardError.ReadToEnd()
$javaProcess.WaitForExit()
$javaExitCode = $javaProcess.ExitCode
$javaProcess.Dispose()
if ($javaExitCode -ne 0 -or $javaVersionOutput -notmatch 'version "(?:1\.)?(\d+)') {
    throw 'Impossible de déterminer la version Java utilisée pour la compilation.'
}
if ([int]$Matches[1] -lt 17) {
    throw 'JDK 17 ou plus recent is required to build the Android app.'
}

$defaultKeystore = Join-Path $repositoryRoot 'blessing-event-upload.jks'
$keystoreInput = Read-Host "Keystore path [$defaultKeystore]"
if ([string]::IsNullOrWhiteSpace($keystoreInput)) {
    $keystoreInput = $defaultKeystore
} elseif (-not [System.IO.Path]::IsPathRooted($keystoreInput)) {
    $keystoreInput = Join-Path $repositoryRoot $keystoreInput
}
if (-not (Test-Path -LiteralPath $keystoreInput -PathType Leaf)) {
    throw "Fichier de clé introuvable : $keystoreInput"
}
$keystorePath = (Resolve-Path -LiteralPath $keystoreInput).Path

$keyAlias = Read-Host 'Upload key alias'
if ([string]::IsNullOrWhiteSpace($keyAlias)) {
    throw 'The upload key alias is required.'
}
$keystorePasswordSecure = Read-Host 'Mot de passe du keystore' -AsSecureString
$keyPasswordSecure = Read-Host 'Mot de passe de la clé' -AsSecureString
if ($keystorePasswordSecure.Length -eq 0 -or $keyPasswordSecure.Length -eq 0) {
    $keystorePasswordSecure.Dispose()
    $keyPasswordSecure.Dispose()
    throw 'Both signing passwords are required.'
}

$signingVariableNames = @(
    'PLAY_STORE_KEYSTORE_PATH',
    'PLAY_STORE_KEYSTORE_PASSWORD',
    'PLAY_STORE_KEY_ALIAS',
    'PLAY_STORE_KEY_PASSWORD'
)
$previousSigningValues = @{}
foreach ($name in $signingVariableNames) {
    $previousSigningValues[$name] = [Environment]::GetEnvironmentVariable($name, 'Process')
}
$previousJavaHome = [Environment]::GetEnvironmentVariable('JAVA_HOME', 'Process')
$previousPath = [Environment]::GetEnvironmentVariable('PATH', 'Process')
$locationPushed = $false

try {
    [Environment]::SetEnvironmentVariable('PLAY_STORE_KEYSTORE_PATH', $keystorePath, 'Process')
    [Environment]::SetEnvironmentVariable('PLAY_STORE_KEYSTORE_PASSWORD', (ConvertTo-PlainText $keystorePasswordSecure), 'Process')
    [Environment]::SetEnvironmentVariable('PLAY_STORE_KEY_ALIAS', $keyAlias, 'Process')
    [Environment]::SetEnvironmentVariable('PLAY_STORE_KEY_PASSWORD', (ConvertTo-PlainText $keyPasswordSecure), 'Process')
    [Environment]::SetEnvironmentVariable('JAVA_HOME', $javaHome, 'Process')
    [Environment]::SetEnvironmentVariable('PATH', "$javaHome\bin;$previousPath", 'Process')

    Push-Location $repositoryRoot
    $locationPushed = $true
    npm run android:sync
    if ($LASTEXITCODE -ne 0) {
        throw 'Android asset synchronization failed.'
    }

    Push-Location (Join-Path $repositoryRoot 'android')
    try {
        & .\gradlew.bat --no-daemon bundleRelease
        if ($LASTEXITCODE -ne 0) {
            throw 'Signed Android bundle generation failed.'
        }
    } finally {
        Pop-Location
    }

    $bundlePath = Join-Path $repositoryRoot 'android\app\build\outputs\bundle\release\app-release.aab'
    $jarsigner = Join-Path $javaHome 'bin\jarsigner.exe'
    $signatureOutput = (& $jarsigner -verify $bundlePath 2>&1 | Out-String)
    $signatureExitCode = $LASTEXITCODE
    if ($signatureExitCode -ne 0 -or $signatureOutput -match 'jar is unsigned' -or $signatureOutput -notmatch 'jar verified') {
        throw 'The generated bundle is not correctly signed; do not upload it to Google Play.'
    }

    Write-Host "Bundle signé prêt pour Google Play : $bundlePath"
} finally {
    if ($locationPushed) {
        Pop-Location
    }
    foreach ($name in $signingVariableNames) {
        [Environment]::SetEnvironmentVariable($name, $previousSigningValues[$name], 'Process')
    }
    [Environment]::SetEnvironmentVariable('JAVA_HOME', $previousJavaHome, 'Process')
    [Environment]::SetEnvironmentVariable('PATH', $previousPath, 'Process')
    $keystorePasswordSecure.Dispose()
    $keyPasswordSecure.Dispose()
}
