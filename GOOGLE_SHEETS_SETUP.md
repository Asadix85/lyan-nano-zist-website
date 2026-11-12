# اتصال فرم مشاوره به Google Sheets

فرم «درخواست مشاوره» داده‌ها را به دو مسیر می‌فرستد:
1. **Google Sheets** (از طریق Apps Script)
2. **Supabase** (جدول messages) به‌عنوان پشتیبان

## راه‌اندازی Google Sheets (حدود ۵ دقیقه)

### ۱. ساخت شیت
- یک Google Sheet جدید بسازید.
- در ردیف اول این عنوان‌ها را بنویسید:
  `timestamp | name | phone | farmName | herdSize | city | message | source`

### ۲. Apps Script
1. از منوی Extensions → Apps Script وارد شوید.
2. کد زیر را جایگزین کنید و ذخیره کنید:

```javascript
function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    var data = JSON.parse(e.postData.contents);
    sheet.appendRow([
      data.timestamp || new Date().toISOString(),
      data.name || '',
      data.phone || '',
      data.farmName || '',
      data.herdSize || '',
      data.city || '',
      data.message || '',
      data.source || 'website'
    ]);
    return ContentService
      .createTextOutput(JSON.stringify({ ok: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ ok: false, error: String(err) }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
```

### ۳. Deploy
1. Deploy → New deployment
2. Type: **Web app**
3. Execute as: **Me**
4. Who has access: **Anyone**
5. Deploy و **Web app URL** را کپی کنید.

### ۴. متغیر محیطی
در فایل `.env.local` پروژه:

```
NEXT_PUBLIC_GOOGLE_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
```

سپس سرور Next را ری‌استارت کنید.

---

اگر این متغیر تنظیم نشود، فرم فقط در Supabase ذخیره می‌شود (پنل ادمین → پیام‌ها).
