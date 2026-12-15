import fs from 'node:fs';

const res = 'android/app/src/main/res';
const mipmap = res + '/mipmap-anydpi-v26';
const drawable = res + '/drawable';
const values = res + '/values';

for (const dir of [mipmap, drawable, values]) fs.mkdirSync(dir, { recursive: true });

fs.writeFileSync(values + '/astronova_colors.xml', `<?xml version="1.0" encoding="utf-8"?>
<resources>
    <color name="astronova_launcher_background">#090817</color>
</resources>
`);

fs.writeFileSync(drawable + '/ic_astronova_foreground.xml', `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:fillColor="#F8F5FF" android:pathData="M54,12 L65,43 L96,54 L65,65 L54,96 L43,65 L12,54 L43,43 Z"/>
    <path android:fillColor="#8FE2FF" android:pathData="M82,14 L87,27 L100,32 L87,37 L82,50 L77,37 L64,32 L77,27 Z"/>
    <path android:fillColor="#C8B5FF" android:pathData="M23,77 L26,85 L34,88 L26,91 L23,99 L20,91 L12,88 L20,85 Z"/>
</vector>
`);

fs.writeFileSync(drawable + '/ic_astronova_monochrome.xml', `<?xml version="1.0" encoding="utf-8"?>
<vector xmlns:android="http://schemas.android.com/apk/res/android"
    android:width="108dp"
    android:height="108dp"
    android:viewportWidth="108"
    android:viewportHeight="108">
    <path android:fillColor="#FFFFFFFF" android:pathData="M54,12 L65,43 L96,54 L65,65 L54,96 L43,65 L12,54 L43,43 Z"/>
    <path android:fillColor="#FFFFFFFF" android:pathData="M82,14 L87,27 L100,32 L87,37 L82,50 L77,37 L64,32 L77,27 Z"/>
    <path android:fillColor="#FFFFFFFF" android:pathData="M23,77 L26,85 L34,88 L26,91 L23,99 L20,91 L12,88 L20,85 Z"/>
</vector>
`);

const adaptive = `<?xml version="1.0" encoding="utf-8"?>
<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android">
    <background android:drawable="@color/astronova_launcher_background"/>
    <foreground android:drawable="@drawable/ic_astronova_foreground"/>
    <monochrome android:drawable="@drawable/ic_astronova_monochrome"/>
</adaptive-icon>
`;
fs.writeFileSync(mipmap + '/ic_launcher.xml', adaptive);
fs.writeFileSync(mipmap + '/ic_launcher_round.xml', adaptive);

const manifestPath = 'android/app/src/main/AndroidManifest.xml';
if (!fs.existsSync(manifestPath)) throw new Error('AndroidManifest.xml was not found.');
let manifest = fs.readFileSync(manifestPath, 'utf8');
const appTag = /<application\\b([^>]*)>/s;
if (!appTag.test(manifest)) throw new Error('Could not find the Android application element.');
manifest = manifest.replace(appTag, (_match, attrs) => {
  const clean = attrs.replace(/\\sandroid:icon="[^"]*"/, '').replace(/\\sandroid:roundIcon="[^"]*"/, '');
  return '<application' + clean + ' android:icon="@mipmap/ic_launcher" android:roundIcon="@mipmap/ic_launcher_round">';
});
fs.writeFileSync(manifestPath, manifest);

if (!fs.existsSync(mipmap + '/ic_launcher.xml') || !manifest.includes('android:icon="@mipmap/ic_launcher"')) {
  throw new Error('AstroNova Android icon configuration could not be verified.');
}
console.log('Applied the AstroNova adaptive launcher icon.');
