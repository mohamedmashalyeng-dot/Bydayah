<?php
// إعدادات إرسال البريد من public/api/send.php عبر SMTP.
//
// في النشر التلقائي (GitHub Actions) لا حاجة لهذا الملف: يُنشأ تلقائيًا من
// أسرار المستودع SMTP_USERNAME و SMTP_PASSWORD.
// للنشر اليدوي (deploy.ps1) انسخه إلى public/api/mail-config.php واملأ القيم.
// ذلك الملف في .gitignore ولا يجوز رفعه إلى git لأنه يحوي كلمة المرور.
//
// الصندوق يُنشأ من hPanel > Emails > (النطاق) > Create email account.
return [
    'host' => 'smtp.hostinger.com',
    'port' => 465,
    'username' => 'no-reply@bidayatzawaj.com',
    'password' => 'كلمة مرور صندوق البريد',
];
