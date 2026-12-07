# إلى مريومتي — موقع الحكاية
## التشغيل
npm install && npm run dev  → http://localhost:3000
## النشر على Vercel
1) ارفع المجلد إلى GitHub  2) vercel.com → Add New Project → اختر المستودع → Deploy (بدون إعدادات إضافية)
أو: npm i -g vercel ثم vercel --prod
## التخصيص
- الموسيقى: ضع ملفك باسم public/music.mp3 (تعمل بعد ضغط زر الدخول فقط)
- الصور: ضع الصور في public/photos وعدّل app/data.js → photos بـ {src:"/photos/1.jpg",cap:"وصف"}
- النصوص كلها في app/data.js
