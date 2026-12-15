import fs from 'node:fs';

const scheme = 'com.astronova.studio';
const manifestPath = 'android/app/src/main/AndroidManifest.xml';
const stringsPath = 'android/app/src/main/res/values/strings.xml';

if (!fs.existsSync(manifestPath) || !fs.existsSync(stringsPath)) {
  throw new Error('Capacitor Android files were not generated before deep-link configuration.');
}

let manifest = fs.readFileSync(manifestPath, 'utf8');
let strings = fs.readFileSync(stringsPath, 'utf8');

const stringPattern = /<string\s+name="custom_url_scheme">[^<]*<\/string>/;
const customSchemeString = '<string name="custom_url_scheme">' + scheme + '</string>';
if (stringPattern.test(strings)) {
  strings = strings.replace(stringPattern, customSchemeString);
} else {
  if (!strings.includes('</resources>')) {
    throw new Error('Could not locate the Android resources closing tag in strings.xml.');
  }
  strings = strings.replace('</resources>', '    ' + customSchemeString + '\n</resources>');
}

if (!manifest.includes('android:host="auth"') || !manifest.includes('android:pathPrefix="/callback"')) {
  const activity = /<activity\b(?=[^>]*android:name="[^"]*MainActivity")[^>]*>/s.exec(manifest);
  if (!activity) {
    throw new Error('Could not locate Capacitor MainActivity in AndroidManifest.xml.');
  }

  const activityEnd = manifest.indexOf('</activity>', activity.index + activity[0].length);
  if (activityEnd === -1) {
    throw new Error('Could not locate the MainActivity closing tag in AndroidManifest.xml.');
  }

  const intentFilter = `
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <category android:name="android.intent.category.BROWSABLE" />
                <data
                    android:scheme="@string/custom_url_scheme"
                    android:host="auth"
                    android:pathPrefix="/callback" />
            </intent-filter>
`;
  manifest = manifest.slice(0, activityEnd) + intentFilter + manifest.slice(activityEnd);
}

fs.writeFileSync(stringsPath, strings);
fs.writeFileSync(manifestPath, manifest);

if (!strings.includes(customSchemeString) || !manifest.includes('android:pathPrefix="/callback"')) {
  throw new Error('Android deep-link registration verification failed.');
}

console.log('Registered ' + scheme + '://auth/callback for AstroNova email authentication.');
