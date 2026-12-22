# Blessing Event

Site vitrine de Blessing Event, agence événementielle basée à Lubumbashi.

## Développement

Prérequis : Node.js.

```sh
npm ci
npm run dev
```

Pour créer et prévisualiser le build de production :

```sh
npm run build
npm run preview
```

Le site ne nécessite aucune variable d'environnement pour fonctionner.

## Application Android / Google Play

Le projet utilise Capacitor 8. L’identifiant d’application est `com.blessingevent.app` (à conserver après la première publication), la version Android préparée est `1.1.0` (`versionCode` 2) et les versions ciblent l’API 36. Si la dernière version publiée sur Play Console utilise déjà le code 2 ou supérieur, augmentez `versionCode` avant de générer le bundle. Le dossier `android/` est versionné; seuls les fichiers de compilation et de signature locaux sont ignorés.

Prérequis : Android Studio avec Android SDK 36 et JDK 17 ou plus récent. Pour synchroniser les sources web et ouvrir le projet :

```sh
npm ci
npm run android:sync
npx cap open android
```

Pour générer un bundle signé prêt à être téléversé sur Google Play, lancez depuis la racine du dépôt :

```powershell
.\android\build-playstore.ps1
```

Le script synchronise et compile l’application, demande localement le chemin de la clé d’envoi, son alias et ses mots de passe (sans les enregistrer dans le dépôt), puis vérifie la signature. Le fichier prêt se trouve dans `android/app/build/outputs/bundle/release/app-release.aab`. Il utilise par défaut `blessing-event-upload.jks` à la racine. Conservez une copie sécurisée de la clé et activez Play App Signing dans Google Play Console. Ne téléversez jamais un bundle non signé.

Avant la publication, vérifiez l’unicité de l’identifiant `com.blessingevent.app` dans Play Console. Incrémentez `versionCode` et mettez à jour `versionName` dans `android/app/build.gradle` à chaque nouvelle version. Préparez aussi la fiche du magasin, la classification du contenu, la déclaration de sécurité des données et une URL de politique de confidentialité. Le formulaire de contact transmet le nom, l’adresse e-mail et le message à FormSubmit; déclarez ce traitement dans la fiche et la politique de confidentialité.

## Application iOS / App Store

Le projet iOS Capacitor est dans `ios/`. Il reprend l’identifiant `com.blessingevent.app`, le nom « Blessing Event », la version `1.1.0` (build `2`) et l’icône de marque. Vérifiez que le numéro de build est supérieur à celui déjà envoyé à App Store Connect avant chaque téléversement.

La compilation, la signature et l’envoi à App Store Connect nécessitent macOS, une version de Xcode acceptée par Apple et un compte Apple Developer. Sur un Mac :

```sh
npm ci
npm run cap:sync
npx cap open ios
```

Dans Xcode, sélectionnez l’équipe Apple Developer et vérifiez l’identifiant de bundle, la version et le numéro de build. Créez ensuite une archive pour un appareil iOS, puis envoyez-la via Organizer à App Store Connect. Complétez également la fiche App Store, les captures d’écran, l’URL de politique de confidentialité et les déclarations de confidentialité; le formulaire de contact transmet le nom, l’adresse e-mail et le message à FormSubmit.
