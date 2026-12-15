/**
 * ============================================================================
 *  רשימת המשחקים המרכזית — משחקי תקשורת
 * ============================================================================
 *
 *  איך מוסיפים משחק חדש שנוצר ב-Gemini? (2 שלבים פשוטים):
 *
 *  1. שומרים את קובץ ה-HTML של המשחק בתיקייה `games/` (באנגלית, בלי רווחים,
 *     למשל: `games/memory-animals.html`).
 *
 *  2. מעתיקים את התבנית הבאה ומוסיפים אותה לתוך המערך `window.GAMES` למטה:
 *
 *  {
 *    id: 'memory-animals',                 // מזהה ייחודי באנגלית (בלי רווחים)
 *    title: 'זיכרון חיות',                 // שם המשחק שיופיע בכרטיסייה
 *    subtitle: 'משחק זיכרון עם קולות של חיות', // תיאור קצר
 *    file: 'games/memory-animals.html',    // הנתיב לקובץ בתיקיית games
 *    category: 'זיכרון',                   // קטגוריה לסינון (יוצר כפתור סינון אוטומטי)
 *    tags: ['חיות', 'אוצר מילים', 'הקראה'], // תגיות חיפוש
 *    age: 'גיל 3+',                        // טווח גילאים מומלץ
 *    icon: '🦁',                           // אמוג'י שיוצג בכרטיסייה
 *    // thumbnail: 'games/memory.png',     // אופציונלי: נתיב לתמונה במקום אמוג'י
 *    bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)', // רקע לכרטיסייה
 *    dateAdded: '2026-11-30'               // תאריך הוספה (YYYY-MM-DD)
 *  },
 *
 * ============================================================================
 */

window.GAMES = [
  {
    id: 'lama-ze-kara',
    title: 'למה זה קרה?',
    subtitle: 'משחק סיבה ותוצאה עם תמונות, צלילים וכוכבים',
    file: 'games/lama-ze-kara.html',
    category: 'סיבה ותוצאה',
    tags: ['שפה ותקשורת', 'הבנה', 'הקראה'],
    age: 'גיל 3+',
    icon: '🌈',
    bgGradient: 'linear-gradient(135deg, #fef3c7 0%, #e0f2fe 55%, #dcfce7 100%)',
    dateAdded: '2026-11-29'
  },
  {
    id: 'pitron-beayot',
    title: 'גיבורי הפתרונות',
    subtitle: 'משחק פתרון בעיות ומיומנויות חברתיות בחוכמה ובחיוך',
    file: 'games/pitron-beayot.html',
    category: 'פתרון בעיות',
    tags: ['פתרון בעיות', 'מיומנויות חברתיות', 'שפה ותקשורת', 'הקראה'],
    age: 'גיל 5+',
    icon: '🦁',
    bgGradient: 'linear-gradient(135deg, #ffedd5 0%, #fef3c7 50%, #dcfce7 100%)',
    dateAdded: '2026-11-29'
  },
  {
    id: 'olam-haregashot',
    title: 'עולם הרגשות',
    subtitle: 'משחק התאמת רגשות לסיטואציות עם תמונות וצלילים',
    file: 'games/olam-haregashot.html',
    category: 'רגשות',
    tags: ['רגשות', 'שפה ותקשורת', 'התאמה', 'ללא קריאה'],
    age: 'גיל 3+',
    icon: '😊',
    bgGradient: 'linear-gradient(135deg, #fde68a 0%, #fbcfe8 55%, #bae6fd 100%)',
    dateAdded: '2026-12-13'
  },
  {
    id: 'balashei-hasipurim',
    title: 'מסלול בלשי הסיפורים',
    subtitle: 'משחק לוח תלת-ממדי לזיהוי ותיקון פרטים חסרים בסיפורים מבית הספר',
    file: 'games/balashei-hasipurim.html',
    category: 'הבנת סיפור',
    tags: ['סיפורים', 'שפה ותקשורת', 'מי מה איפה למה', 'הקראה', 'משחק לוח'],
    age: 'גיל 7+',
    icon: '🔍',
    bgGradient: 'linear-gradient(135deg, #bae6fd 0%, #fef08a 55%, #bbf7d0 100%)',
    dateAdded: '2026-12-15'
  }
];
