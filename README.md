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

Le projet utilise Capacitor 8. L’identifiant d’application est `com.blessingevent.app` (à conserver après la première publication) et les versions Android ciblent l’API 36. Le dossier `android/` est versionné; seuls les fichiers de compilation et de signature locaux sont ignorés.

Prérequis : Android Studio avec Android SDK 36 et JDK 21. Pour synchroniser les sources web et ouvrir le projet :

```sh
npm ci
npm run android:sync
npx cap open android
```

Le bundle Android App Bundle se trouve dans `android/app/build/outputs/bundle/release/`. Pour le générer avec le wrapper Gradle sous Windows :

```powershell
cd android
.\gradlew.bat bundleRelease
```

La signature de publication n’est pas incluse au dépôt. Dans Google Play Console, activez Play App Signing et utilisez une clé d’envoi conservée en lieu sûr. Pour signer via Gradle, définissez localement `PLAY_STORE_KEYSTORE_PATH`, `PLAY_STORE_KEYSTORE_PASSWORD`, `PLAY_STORE_KEY_ALIAS` et `PLAY_STORE_KEY_PASSWORD`; Gradle refuse une configuration partielle. Ne commitez jamais le fichier de clé ni les mots de passe. Sans ces variables, Gradle peut produire un bundle non signé, impropre au téléversement sur Play Console.

Avant la publication, vérifiez l’unicité de l’identifiant d’application dans Play Console et préparez la fiche du magasin, la classification du contenu, la déclaration de sécurité des données et une URL de politique de confidentialité. Le formulaire de contact transmet le nom, l’adresse e-mail et le message à FormSubmit; déclarez ce traitement dans la fiche et la politique de confidentialité.
