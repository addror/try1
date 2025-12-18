const slides = [
  {
    number: 1,
    title: 'עבודה בטוחה',
    content: `עבודה בטוחה
באשבל
תדריך שנתי 2025`
  },
  {
    number: 2,
    title: 'מחסן הכלים',
    content: `מחסן הכלים
סכנות:
מעידה על כלי או פציעה ממנו.
פגיעה מנפילת עצמים כבדים.
גרימת נזק לכלים בשל הצבה לא בטוחה שלהם.
פציעה בשל עבודה בחלל צפוף`
  },
  {
    number: 3,
    title: 'מחסן הכלים',
    content: `מחסן הכלים
כללי בטיחות: 
יש לנוע בזהירות בתוך המחסן.
הורדת חפצים ממדפים גבוהים תיעשה בעמידה על סולם נמוך.
אין לבצע עבודות בתוך המחסן.`
  },
  {
    number: 4,
    title: 'מחסן הכלים',
    content: `מחסן הכלים
כללי תחזוקה ומניעת סכנות:
יש להניח כלים במקומם. אם לא ידוע מקומם – לשאול. לא לאלתר.
יש להניח כלים באופן בטיחותי ששומר על הכלי ולא הופך אותו למכשול.
בזיהוי מפגע פשוט לטיפול (כלי שמונח באופן לא נכון) – יש לטפל בו מיידית.
בזיהוי מפגע שלא ניתן לטפל בו מיידית (מכל סיבה שהיא) - יש לדווח`
  },
  {
    number: 5,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת הראש
מתי צריך?
עבודות שיש בהן סכנה מגוף נופל. (כריתה וגיזום של ענפים גדולים, עבודה מתחת למשא מורם, נוכחות ליד עבודה בגובה).
עבודות עם סכנת נפילה של העובד.
מה יש?
קסדה.
במקרה של סכנת נפילה – קסדה עם סנטריה.`
  },
  {
    number: 6,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת שמיעה
מתי צריך?
החוק לא מחייב לרוב העבודות המזדמנות באשבל.
עם זאת מומלץ לעבודות עם רעש חזק \ מתמשך.
מה יש?
אזניות מגן.`
  },
  {
    number: 7,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת פנים ועיניים
מתי?
עבודות שניתזים בהן ריקושטים, אבק, נוזלים או כל גורם אחר.
(חרמש, ניסור עם דיסק, ריתוך, ריסוס, צביעה עם מרסס ועוד)
מה יש?
משקפי מגן רגילים – להגנה מפני פגיעה ישירה של גדולים וקטנים.
משקפי אבק – להגנה הדוקה יותר.
מגן פנים – יש פלסטיק שקוף או רשת.
מסיכת ריתוך`
  },
  {
    number: 8,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת דרכי נשימה
מתי?
עבודות שמשתחררים במהלכן גזים או רסס טיפתי רעילים, עבודות בסביבת אבק.
(הדברה, צביעה במרסס  בוכנתי  בחלל סגור, ניסור בטון או קרמיקה ועוד)
מה יש?
נשמית  פה-אף רגילה – להגנה מרמה נמוכה של אבק.
מסיכת פה-אף עם מסנן – רמה גבוהה.
יש פילטרים שונים לכימיקלים, אבק ועוד.`
  },
  {
    number: 9,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת ידיים
מתי?
עבודות במהלכן יש סיכוי סביר לפגיעה מכנית או פציעה בידיים.
עבודות הכרוכות בחום או בחומרים כימיים שעשויים לגרום לכוויה.
מה יש?
כפפות  פוליתילן
כפפות דקות ומאווררות (לעבודות גינון קלות)
כפפות גומי עבות (לעבודה עם קוצים, בטון)
כפפות עור
כפפות ריתוך`
  },
  {
    number: 10,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת רגליים
מתי?
עבודות עם סיכוי לפגיעה מכני ברגליים, עבודה עם מסור שרשרת, שגרת עבודה לצוותים שעובדים קבוע.
מה יש?
נעלי בטיחות תקן  S3  – נעל גבוהה, כיפת מגן,  סולייה  עם הגנה ממסמרים, מניעת החלקה – יש לצוותי מחנה חניון ולמי שעובד קבוע באשבל.
מכנסי מגן סיביים למסור שרשרת`
  },
  {
    number: 11,
    title: 'אמצעי מיגון',
    content: `אמצעי מיגון
הגנת הגוף מפני נפילה מגובה
מתי?
בעבודות עם פוטנציאל נפילה העולה על 2 מטר
מה יש?
רתמת בטיחות על אביזריה.
בעבודה מסוג זה יעבוד רק עובד שעבר הכשרת עבודה בגובה תקפה.`
  },
  {
    number: 12,
    title: 'כלל הכלים',
    content: `כלל הכלים
סכנות
פגיעה כתוצאה משימוש לא נכון בכלי.
קלקול ציוד בשל חוסר מקצועיות
מגע עם חומר מזיק לעור.
פגיעה בתשתיות.
נפילת עצמים כבדים.
פגיעה בתשתית
פגיעה בשל אופן עבודה לא מתאים לגוף.
פגיעה כתוצאה מהשלכה בלתי נמנעת של העבודה (גיצים, חום וכו')
פציעת עובר אורח הנמצא בקרבת סביבת העבודה`
  },
  {
    number: 13,
    title: 'כלל הכלים',
    content: `כלל הכלים
יש לוודא סביבת עבודה נקייה ומסודרת בכל זמן.
סביבת עבודה מבולגנת מקדמת תקלות ופציעות.
בחלל העבודה יוקצה לכל כלי מקום אליו יוחזר לאחר סיום העבודה.
יש להשתמש בכלים רק לשימוש המיועד להם.
ווידוא מראש היכן עוברות תשתיות (מים, חשמל, רשת)  כדי להימנע מפגיעה בהן.
בסוף כל שימוש בכלי עבודה יש להחזיר אותו למקום המיועד לו.
אם ניכר במהלך עבודה כי השימוש בכלי אינו הולם הפעולה או התוצאה הרצויה, יש להתייעץ עם גורם מתאים.
כללי בטיחות – סוף מעשה במחשבה, תכנון וניהול סיכונים תחילה`
  },
  {
    number: 14,
    title: 'כלל הכלים',
    content: `כלל הכלים
כללי בטיחות
אין לעבוד עם כלים שהתקהו, נשחקו או נשברו
יש להשתמש בכלי בתנוחה גופנית בטוחה ונוחה, אשר תאפשר דיוק ויציבות ותמנע פציעה למשתמש או לעוברי אורח, תמנע חריגה מיותרת ממרחב העבודה.
שימוש במיגון מתאים
לרוב העבודות, הלבוש המתאים ביותר יהיה:
נעלי עבודה, מכנסיים ארוכים, שרוולים קצרים, שיער אסוף וללא תכשיטים שעשויים להיתקע או להסתבך.
אמצעי המגן נדרשים גם לאנשים אחרים בסביבה.
אין לעבוד עם כלי בתנועות המכוונות אל איברי הגוף.`
  },
  {
    number: 15,
    title: 'כלל הכלים',
    content: `כלל הכלים
תחזוקת הכלי ומניעת סכנות
כלי תקול יסומן באופן בולט ויצא מכלל שימוש עד שיתוקן\יוחלף.
בסיום השימוש יש לנקות את הכלים משאריות ולכלוך כדי לשמור עליו לשימוש הבא וכדי לשים לב למקרה שנפגע תוך כדי העבודה.
יש לוודא החזרת הכלי למקומו, כולל כל חלקיו ובאופן שלא ייפגע ושחלקים לא יאבדו בזמן שהוא מאוחסן.`
  },
  {
    number: 16,
    title: 'כלי עבודה ידניים לא ממונעים',
    content: `כלי עבודה ידניים לא ממונעים
כלים לדוגמה:
כלי גינון ונוי:
מזמרה, טוריה, מעדר, מסור ידני, קלשון, את חפירה ועוד
כלי אחזקה:
פטיש, לום, שפכטל, מפתחות (צינורות, ברגים), אקדח סיליקון ועוד
סכנות
פציעה משימוש ללא מחשבה הנובע מתפיסת הפעולה כפשוטה ויומיומית.
כללי בטיחות
לשים לב שגם עבודה עם מכשיר "יומיומי" כמו פטיש או מברג יכולה לפגוע בעובד ובסובבים.
לעצור רגע ולהשקיע מחשבה בניהול סיכונים.`
  },
  {
    number: 17,
    title: 'מברגות\\מקדחות',
    content: `מברגות\\מקדחות
כללי בטיחות
אביזרי קצה:
"ביטים" שונים (צורות וגדלים), ראשי קידוח שונים
התאמה של הביט אל הבורג
הקפדה על תנוחה מתאימה – 90 מעלות אל הבורג, הצמדת המברגה, הפעלת מקסימום כוח ומשקל על המברגה – כדי למנוע "בריחה" של הבורג או המברגה.`
  },
  {
    number: 18,
    title: 'כלי עבודה חשמליים',
    content: `כלי עבודה חשמליים
סכנות
התחשמלות
פגיעה בסובבים, בעובד, בכלי או בחומר בשל שימוש באביזר קצה לא מתאים
כללי בטיחות
יש לוודא מראש שכבל החשמל תקין.
יש להתמקם באופן בו כבל החשמל עובר מאחורי הגוף, כך שלא ייפגע.
היכרות עם אביזרי הקצה`
  },
  {
    number: 19,
    title: 'מסורי דיסק',
    content: `מסורי דיסק
כלים
מסור דיסק 4.5"
מסור דיסק 9"
כללי בטיחות
מיגון:
משקפי מגן, כפפות, מומלץ אוזניות
אביזרי קצה:
דיסקים לבטון\לברזל\קרמיקה\ליטוש\השחזה, מברשת פלדה ועוד.`
  },
  {
    number: 20,
    title: 'מסורי דיסק',
    content: `מסורי דיסק
אביזרי הקצה צריכים להתאים גם  לחומר  וגם  למסור  עצמו (4.5"\9").
אין לעבוד לבד, ללא אדם נוסף בסביבה.
יש לוודא שאין באזור העבודה חומרים דליקים
בעבודה עם אביזר מסוג דיסק יש להקפיד על שימוש במגן.
יש לוודא שהמגן מכוון בהתאם (ניתן להתאים לשמאליים \ ימניים).
אין להניח את הדיסק כאשר הוא מופעל (בין חיתוך לחיתוך יש לכבות).
בהפסקה בעבודה יש לנתק מהחשמל את המסור.
יש לוודא מראש שהחומר מקובע באופן בו כולו או שהחלק שייחתך לא  יפול \יעוף באופן מסוכן.
השימוש בדיסק הגדול (9") דורש הסמכה אישית בנוסף לתדריך הכללי.`
  },
  {
    number: 21,
    title: 'מסור אנכי  -  Jigsaw',
    content: `מסור אנכי  -  Jigsaw
כללי בטיחות
אמצעי מיגון:
משקפי מגן.
בחיתוך עץ  אין להשתמש בכפפות מחשש שייתפסו בלהב.
אביזרי קצה:
משוריות  לעץ,  משוריות  למתכת.
יש להקפיד על כך שלא יהיה אף איבר בכיוון תנועת המסור (לא לקבע עם היד מול המסור)
יש לקבע את החומר היטב.
יש לנסר במצב אנכי כשהתושבת צמודה לחומר.`
  },
  {
    number: 22,
    title: 'מלטשת',
    content: `מלטשת
סכנות
פציעה משפשוף
פגיעה נשימתית בגלל אבק
כללי בטיחות
אין להפעיל את המלטשת בצמידות לעובדים אחרים.
יש להקפיד על שימוש  במסיכת  פה-אף.
גם ע"י העובד וגם ע"י מי שעובד בסמוך.
יש להתאים את  דיסקיות  הליטוש לחורים שבמלטשת ולרוקן את שק האבק.`
  },
  {
    number: 23,
    title: 'פטישון',
    content: `פטישון
כללי בטיחות
אמצעי מיגון:
משקפי מגן, מומלץ אוזניות
אביזרי קצה:
מקדחים בחיבור מהיר לבטון\מתכת,  איזמל , מתאם למקדח בחיבור הברגה
יש לבחור מצב עבודה בידית הבורר:
קידוח ללא פטיש \ פטיש בלבד \ קידוח עם פטיש
תנוחה:
יש לתפוס את הפטישון בשתי ידיים בחוזקה ולהתמקם עם משקל הגוף מאחוריו או מעליו (בהתאם לזווית העבודה).`
  },
  {
    number: 24,
    title: 'מרסס צבע  בוכנתי  ( איירלס )',
    content: `מרסס צבע  בוכנתי  ( איירלס )
כללי בטיחות
אמצעי מגן:
משקפי מגן, בעבודה בחלל סגור חובה גם מסיכת פה-אף.
לפני השימוש הראשון יש לקרוא את חוברת ההוראות או לצפות בסרטון ההדרכה של החברה.
בשום פנים אין לרסס לכיוון חלקי גוף!
הזרם החזק עשוי להחדיר חומרים רעילים מבעד לעור!
יש לכבות את המכשיר בעת ניקוי האקדח.
תחזוקת הכלי
יש לשטוף את הכלי באופן יסודי בתום השימוש.
כולל פירוק האקדח וניקויו.
יש להקדיש לכך מספיק זמן בתכנון העבודה.`
  },
  {
    number: 25,
    title: 'מכסחת דשא',
    content: `מכסחת דשא
סכנות
קבלת מכה מחפץ שעף  מהרוטור
פציעה מניסיון לטפל במכסחת בזמן פעולה
כללי בטיחות
יש לוודא לפני העבודה שעל הדשא אין חפצים שעלולים להפריע לפעולת המכסחת (אבנים, צעצועים) וכן מיקומי ממטרות.
יש לנתק את הכלי מהחשמל לפני כל עיסוק בלהב
תחזוקת הכלי
יש לרוקן את השק אחרי כל שימוש
יש להתאים את גובה המכסחת למדשאה`
  },
  {
    number: 26,
    title: 'גוזם גדר חיה  (נטען)',
    content: `גוזם גדר חיה  (נטען)
כללי בטיחות
אין להשתמש ללא הכשרה אישית על הכלי.
אין לעבוד כאשר יש אנשים בטווח פגיעה פוטנציאלי.
אין לאחוז בלהב.
יש להקפיד על כיוון תנועה הרחק מהגוף.
יש לעבוד בעמידה ולא בהליכה:
להתמקם, לגזום, להפסיק לגזום ולהתמקם מחדש.
יש לשמן את הלהב לפני ואחרי השימוש.
בעת הפסקה בעבודה, אם מניחים את הכלי, יש לנתק את הסוללה.`
  },
  {
    number: 27,
    title: 'מפוח (חשמלי + נטען)',
    content: `מפוח (חשמלי + נטען)
סכנות
פגיעה בעובד או בעוברי אורח מרסיסי אבק או לכלוך בעין
פגיעה בעובד או בעוברי אורח
פגיעה נשימתית
כללי בטיחות
אמצעי בטיחות:
משקפי מגן, בעבודה בסביבה של הרבה אבק גם מסיכת פה-אף.
יש לשמור מרחק גדול מעוברי אורח. אין לעבוד כשיש עוברי אורח בכיוון הנשיפה של המפוח.`
  },
  {
    number: 28,
    title: 'חרמשים (כללי)',
    content: `חרמשים (כללי)
כלים
חרמש חשמלי על כבל
חרמש נטען
חרמש מכני
סכנות
פגיעת ריקושטים בעובד או בעוברי אורח
כללי בטיחות
אמצעי מגן: מסיכת פנים מלאה
יש לעבוד עם מגן הריקושטים בכל זמן העבודה עם החרמש.
יש לשמור על מרחק של 15 מטרים מאנשים אחרים.
אם החרמש "לא מתנהג כרגיל" (רוטט, קופץ, כל דבר אחר) – יש להפסיק את העבודה עד להבנת הגורם לבעיה וקבלת החלטה מושכלת לגבי המשך העבודה.

סיום.`
  }
];

const slidesContainer = document.getElementById('slidesContainer');
const navList = document.getElementById('navList');
const searchInput = document.getElementById('searchInput');
const expandAllButton = document.getElementById('expandAll');
const collapseAllButton = document.getElementById('collapseAll');
const progressBar = document.getElementById('progressBar');
const stepIndicator = document.getElementById('stepIndicator');

function createSlideCard(slide) {
  const card = document.createElement('article');
  card.className = 'slide-card';
  card.id = `slide-${slide.number}`;
  card.setAttribute('tabindex', '-1');

  const header = document.createElement('div');
  header.className = 'slide-header';

  const title = document.createElement('h2');
  title.className = 'slide-title';
  title.textContent = slide.title;

  const status = document.createElement('span');
  status.className = 'status-pill';
  status.textContent = `שקופית ${slide.number}`;

  header.append(title, status);

  const body = document.createElement('div');
  body.className = 'slide-body';

  const toggle = document.createElement('button');
  toggle.className = 'toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded', 'true');
  toggle.textContent = 'צמצום תוכן';

  const text = document.createElement('div');
  text.className = 'slide-text';
  text.textContent = slide.content;

  toggle.addEventListener('click', () => {
    const isHidden = body.toggleAttribute('hidden');
    toggle.setAttribute('aria-expanded', String(!isHidden));
    toggle.textContent = isHidden ? 'הצגת תוכן' : 'צמצום תוכן';
  });

  body.append(toggle, text);
  card.append(header, body);
  return card;
}

function buildSlides() {
  slides.forEach((slide) => {
    const card = createSlideCard(slide);
    slidesContainer.appendChild(card);

    const navItem = document.createElement('li');
    const navLink = document.createElement('a');
    navLink.href = `#slide-${slide.number}`;
    navLink.textContent = `${slide.number}. ${slide.title}`;
    navLink.addEventListener('click', () => {
      document.querySelector(navLink.hash)?.focus({ preventScroll: true });
    });
    navItem.appendChild(navLink);
    navList.appendChild(navItem);
  });
}

function filterSlides(term) {
  const normalized = term.trim().toLowerCase();
  slides.forEach((slide) => {
    const card = document.getElementById(`slide-${slide.number}`);
    const navLink = navList.querySelector(`a[href="#slide-${slide.number}"]`);
    const match = !normalized || slide.content.toLowerCase().includes(normalized) || slide.title.toLowerCase().includes(normalized);
    card.style.display = match ? '' : 'none';
    if (navLink) navLink.parentElement.style.display = match ? '' : 'none';
  });
}

function setAll(open) {
  document.querySelectorAll('.slide-body').forEach((body) => {
    const toggle = body.querySelector('.toggle');
    if (!toggle) return;
    if (open && body.hasAttribute('hidden')) {
      body.removeAttribute('hidden');
      toggle.setAttribute('aria-expanded', 'true');
      toggle.textContent = 'צמצום תוכן';
    } else if (!open && !body.hasAttribute('hidden')) {
      body.setAttribute('hidden', '');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.textContent = 'הצגת תוכן';
    }
  });
}

function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  progressBar.style.width = `${progress}%`;
}

function observeSections() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const link = navList.querySelector(`a[href="#${entry.target.id}"]`);
        if (entry.isIntersecting) {
          link?.classList.add('active');
          stepIndicator.textContent = `${entry.target.id.replace('slide-', 'שקופית ')} מתוך ${slides.length}`;
        } else {
          link?.classList.remove('active');
        }
      });
    },
    { rootMargin: '-40% 0px -40% 0px', threshold: 0.1 }
  );

  document.querySelectorAll('.slide-card').forEach((card) => observer.observe(card));
}

function initEvents() {
  searchInput?.addEventListener('input', (e) => filterSlides(e.target.value));
  expandAllButton?.addEventListener('click', () => setAll(true));
  collapseAllButton?.addEventListener('click', () => setAll(false));
  document.addEventListener('scroll', updateProgress, { passive: true });
}

buildSlides();
if (stepIndicator) {
  stepIndicator.textContent = `שקופית 1 מתוך ${slides.length}`;
}
initEvents();
updateProgress();
observeSections();
