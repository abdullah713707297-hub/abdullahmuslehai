# تطبيق أذكار (Android APK)

تطبيق أندرويد مستقل يعمل **بدون إنترنت** باستخدام **Capacitor**.

## الطريقة ١: تحميل ملف APK جاهز من GitHub Actions (بدون Android Studio)
1. ادفع التغييرات إلى المستودع على GitHub.
2. افتح تبويب **Actions** → اختر **Build Athkar APK**.
3. اضغط **Run workflow** (أو انتظر انتهاء التشغيل التلقائي).
4. بعد الانتهاء، نزّل ملف **`athkar-apk`** من قسم **Artifacts** وثبّت `app-debug.apk` على جوالك الأندرويد.

## الطريقة ٢: البناء محليًا
```bash
cd athkar-apk
npm install
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
ستجد الملف الناتج في:
`athkar-apk/android/app/build/outputs/apk/debug/app-debug.apk`
