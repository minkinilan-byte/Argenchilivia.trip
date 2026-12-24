# הדרך לדרום אמריקה, גרסה עצמאית

הקבצים כאן הם האפליקציה. היא עובדת בטלפון בלי Claude, גם בלי קליטה, ומסתנכרנת בין שני הטלפונים דרך Firebase כשיש אינטרנט.

## חלק א: Firebase (פעם אחת, כ-10 דקות)
1. נכנסים ל-https://console.firebase.google.com ויוצרים פרויקט חדש. אפשר לכבות את Google Analytics.
2. Build ← Authentication ← Get started ← Sign-in method ← Email/Password ← Enable.
3. בלשונית Users לוחצים Add user פעמיים: אחד לך ואחד לבת הזוג, עם מייל וסיסמה.
4. בלשונית Settings ← User actions מורידים את הסימון מ-Enable create (sign-up), כדי שרק שני המשתמשים האלה יוכלו להיכנס.
5. Build ← Firestore Database ← Create database ← בוחרים מיקום ← Start in production mode.
6. בלשונית Rules מוחקים את מה שיש, מדביקים את התוכן של הקובץ firestore.rules ולוחצים Publish.
7. גלגל השיניים ← Project settings ← Your apps ← הסמל </> ← נותנים שם ← Register app. מעתיקים את הבלוק const firebaseConfig.

## חלק ב: GitHub Pages
1. נכנסים ל-https://github.com, נרשמים אם צריך, ולוחצים New repository. שם: trip. סוג: Public. Create repository.
2. לוחצים uploading an existing file וגוררים את כל הקבצים שבתיקייה הזו. Commit changes.
3. Settings ← Pages ← Source: Deploy from a branch ← main, /(root) ← Save. אחרי דקה או שתיים הכתובת תהיה https://USERNAME.github.io/trip/
4. חוזרים ל-Firebase: Authentication ← Settings ← Authorized domains ← Add domain ← USERNAME.github.io

## חלק ג: בטלפון (כל אחד מכם)
1. פותחים את הכתובת בספארי (אייפון) או בכרום (אנדרואיד).
2. בפתיחה הראשונה מדביקים את הבלוק של firebaseConfig, ואז נכנסים עם המייל והסיסמה.
3. שיתוף ← הוספה למסך הבית.
4. מאז זה אייקון רגיל. הוא נפתח גם בלי קליטה, ומה שנרשם עובר לטלפון השני כשיש אינטרנט.

אם לא רוצים להדביק את הפרטים בכל טלפון: עורכים ב-GitHub את config.js ומדביקים את התוכן של firebaseConfig בתוך הסוגריים המסולסלים.
