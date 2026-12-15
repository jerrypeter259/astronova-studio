import fs from 'node:fs';

const gradlePath = 'android/app/build.gradle';
if (!fs.existsSync(gradlePath)) throw new Error('Android app Gradle file was not found.');
let gradle = fs.readFileSync(gradlePath, 'utf8');

if (!gradle.includes('signingConfigs {')) {
  const config = `
    signingConfigs {
        release {
            storeFile file(System.getenv("ANDROID_KEYSTORE_FILE"))
            storePassword System.getenv("ANDROID_KEYSTORE_PASSWORD")
            keyAlias System.getenv("ANDROID_KEY_ALIAS")
            keyPassword System.getenv("ANDROID_KEY_PASSWORD")
        }
    }
`;
  if (!gradle.includes('android {')) throw new Error('Could not find the Android Gradle configuration block.');
  gradle = gradle.replace('android {', 'android {' + config);
}

if (!gradle.includes('signingConfig signingConfigs.release')) {
  const releaseBlock = /buildTypes\\s*\\{\\s*release\\s*\\{/;
  if (!releaseBlock.test(gradle)) throw new Error('Could not find the release build type in Gradle.');
  gradle = gradle.replace(releaseBlock, match => match + '\\n            signingConfig signingConfigs.release');
}

fs.writeFileSync(gradlePath, gradle);
console.log('Configured AstroNova release signing from protected GitHub Actions secrets.');
