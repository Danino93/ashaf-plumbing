import os
import textwrap

articles = [
    {
        "category": "leak-detection",
        "slug": "thermal-camera-leak-detection",
        "title": "איתור נזילות במצלמה תרמית: האם זה שווה את הכסף? המדריך המלא",
        "description": "המדריך המלא לאיתור נזילות ללא הרס באמצעות מ個月צלמה תרמית. יתרונות, עלויות, ומתי באמת חייבים את זה.",
        "tags": "['מצלמה תרמית לאיתור נזילות', 'איתור נזילות מתקדם', 'נזילה ללא הרס']",
        "image": "/images/grids/grid_איתור נזילות מכשירים.jpg",
        "readTime": "6 דקות",
        "content": """
## איך מצלמה תרמית מזהה נזילות קור?
<Tip>
מצלמה תרמית (Thermal Imager) לא "רואה דרך קירות", קסם כזה לא קיים! היא בעצם מודדת **הבדלי טמפרטורה (חום וקור)**. כוח העל שלה הוא לזהות אזורים קרים במיוחד או לחים מאוד מעבר לטיח ולפאנלים.
</Tip>

### למה חשוב להשתמש בה באיתור נזילות?
- **חיסכון בהרס דירה:** לא צריך לשבור מרצפות "על עיוור".
- **דיוק מירבי:** המצלמה ממקדת אותנו לנקודה הספציפית בצינור הפגוע.
- **מהירות בדיקה:** סריקה שלמה של חדר לוקחת דקות בודדות.
- **איתור מוקדם:** גילוי רטיבות שעוד לא יצאה כעובש שחור החוצה.

## מתי חייבים להזמין מומחה עם מצלמה תרמית?
<Warning>
אם יש לכם ירידת לחץ מים בצנרת סמויה, או שעון המים ממשיך להסתובב לאחר שסגרתם הכל – זה הזמן למצלמה התרמית! אל תזמינו "הנדימן" לשבור קירות כדי לחפש את הפיצוץ.
</Warning>

<Steps>
1. **שיחת אבחון:** קבלת רקע על חשבון המים או הופעת כתמי העובש.
2. **סריקה כללית:** מעבר רחף עם המצלמה על רצפות רטובות או פאנלים.
3. **מיפוי חום/קור:** חימום מים בדוד (בצנרת מים חמים) כדי לראות בדיוק היכן יש "הילה צינורית" שנפרצת החוצה.
4. **הגשת דו"ח:** בסיום האיתור מקבלים תצלומים צבעוניים המראים לבית המשפט ולביטוח איפה התקלה.
</Steps>

## ציוד איתור טכנולוגי בפעולה
<Gallery images={[
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240222_104944.jpg",
    alt: "שימוש במצלמה תרמית לאיתור הפריצה בקיר"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240226_111732.jpg",
    alt: "איתור מוקד רטיבות כבד מתחת לרצפות"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240227_095212.jpg",
    alt: "מצלמה תרמית על תקרת גבס בחדר רטוב"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240310_102050.jpg",
    alt: "סריקות אקוסטיות משלימות בשטח למקור הפגיעה"
  }
]} />

## כמה עולה איתור נזילה תרמי?
<PriceComparison items={[
  {
    name: "בדיקה תרמוגרפית לדירת 4 חדרים",
    price: "800-1,200 ₪",
    description: "סריקת כל תשתיות הבית כדי למצוא נזילות והגשת הצעת מחיר מדויקת לתיקון בודד."
  },
  {
    name: "הפקת דו״ח לבית משפט/ביטוח",
    price: "1,500-1,800 ₪",
    description: "בדיקה מורחבת הכוללת תמונות צבע חתומות על ידי מאתר מוסמך והרכבת דו״ח מקיף להצהרות כיסוי ביטוחי."
  }
]} />

<Tip>
זכרו, עלות הבדיקה בדרך כלל חוזרת אליכם באמצעות חסכון של עשרות אלפי שקלים של שבירת אריחים יוקרתיים ורצפות מיותרות!
</Tip>
"""
    },
    {
        "category": "leak-detection",
        "slug": "under-floor-moisture",
        "title": "רטיבות מתחת לריצוף? כל הסימנים ואיך מתמודדים עם המטרד",
        "description": "מצאתם כתמים סביב הפאנלים? האדמה קרה ורטובה? מדריך מקיף לזיהוי ותיקון רטיבויות וייבוש תת רצפתי.",
        "tags": "['רטיבות תחת הריצוף', 'התנפחות פאנלים', 'ייבוש תת רצפתי']",
        "image": "/images/grids/grid_איתור נזילות מכשירים.jpg",
        "readTime": "7 דקות",
        "content": """
## הסכנה השקטה שמתחת לרגליים
<Warning>
רטיבות מתחת לריצוף (חול או שומשום רטוב) היא אחד מהנזקים המתמשכים להם השפעה קשה על הבית. היא גורמת למים "לטפס" דרך הקירות בפעולה שניקראת "עלייה נימית".
</Warning>

### הסימנים הקלאסיים שיש לכם גלים שקטים של רטיבות בקומת הקרקע:
- **התנפחות צבע ושפכטל:** במיוחד מעל פאנלים או בתחתית קירות.
- **אבקה לבנה (תפרחת מלחים):** פטריות צבע וגבס בין פוגות הרובה ברצפה.
- **ריח כבד של טחב ועובש:** שממלא תמיד את חללי הבית למרות שאווררתם.

<Steps>
1. **שלב האיתור:** אנו מזהים את הפיצוץ בצנרת שגורם למים להישפך אל תחתית הרצפה באמצעות רדאר או גלאי תרמי.
2. **שלב הניקוז וקביעת פתח:** תיקון מהיר של הנזילה בשטח ללא נזק משמעותי סביבתי.
3. **שלב הייבוש (ייבוש תת רצפתי):** שאיבת הלחות משכבת המילוי כדי לעצור את הפגיעה בקירות באמצעות מכונות יניקה שקטות.
</Steps>

## אפיון בדיקת לחות והוכחות לנזק
<Gallery images={[
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20191224_102732.jpg",
    alt: "קדיחת חור דק לרצפה לשאיבת הרטיבות"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20220118_095320.jpg",
    alt: "מד לחות באזור המקלחת ופוגות האריחים"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240131_101328.jpg",
    alt: "התחלת תהליך של עלייה נימית על גבי הקירות הלבנים"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240310_102050.jpg",
    alt: "חיתוך זהיר להוצאת ריצוף מרוכז מבלי להרוס רצפות שלמות"
  }
]} />

<Tip>
אל תזניחו! עובש הנוצר בקרקעית המעלה רמות של ריחות גורם לעיתים לאסטמה ובעיות נשימה לבעלי הבית ולפיצוץ בלתי הפיך לארון עץ בחדרים.
</Tip>
"""
    },
    {
        "category": "leak-detection",
        "slug": "gas-leak-detection",
        "title": "מגלים את הנסתר: איך איתור דליפות מים בגז חוסך לכם אלפי שקלים",
        "description": "מצלמה תרמית לא עוזרת בצנרת חצר ובאדמה חקלאית? בדיוק בשביל זה קיים איתור נזילות בגלי גז מקצועי וירוק.",
        "tags": "['בדיקת נזילות בגז', 'צנרת באדמה', 'איתור פריצה של קו לחץ']",
        "image": "/images/grids/grid_איתור נזילות מכשירים.jpg",
        "readTime": "5 דקות",
        "content": """
## מזה איתור נזילות מים באמצעות תערובת גז?
<Tip>
שיטת הזרקת הגז מיועדת בדיוק לצנרת הנמצאת בעמקים קשים מאוד – בחצר האחורית, מתחת לדשן ואדמה כבדה, או אפילו בתוך בטון דחוס כשמצלמה תרמית לא מספיקה! 
אנו דוחסים לצנרת המים גז נקי וירוק (5% תערובת מימן מיוחד) ופשוט מחכים לראות איפה "בורח" הגז החוצה.
</Tip>

- **למה מימן?** מולוקולת מימן היא זעירה מאוד – לכן היא נדחפת לתוך החרירים המיקרוסקופיים ביותר שבצינור הפגוע!
- **זה בטוח?** לחלוטין. מדובר בגז לא דליק, ידידותי לסביבה ולא מזיק לבני אדם וחיות.

## מתי להזמין בדיקת גז לנזילה?
<Warning>
אם התאגיד מים המקומי התקשר אליכם והזהיר ש"השעון הראשי משתולל" בגינה שלכם, אבל אין שום סימן להצטברות של מים או שלולית בחוץ – הרי זה סימן מובהק לקרע בתחתית האדמה בעומק מטר ויותר! הזרקת גז זה הפתרון היחיד!
</Warning>

<Gallery images={[
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20220710_100255.jpg",
    alt: "חיבור משאבת הגז לשעון המים הראשי בגינה"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/IMG-20221219-WA0008.jpg",
    alt: "הסנפת גז בעזרת הגשוש הדיגיטלי למדידת פליטה בגינה"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240704_104708.heic",
    alt: "קריאת המדדים בדיווח הסופר דיגיטלי"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240701_145005.heic",
    alt: "הפלט הדיגיטלי עם גרף הצלחן לאיתור הנקב"
  }
]} />

### שלבי העבודה המתבצעת
<Steps>
1. **ריקון צנרת המים:** סגירת השעון הראשי והוצאת המים עד כמה שאפשר.
2. **דחיסת הגז:** החדרת אוויר דחוס וגז ידידותי שמחפש פתח יציאה החוצה.
3. **הסנפה:** מעבר שורות זהיר בחצר או בגינה עם מיקרו-חיישן "המריח" את ציר המימן המזדקר מהאדמה. ממש בנקודת השיא, נדע שקור תחתיו ממוקם הפיצוץ בצינור!
4. **עבודת תיקון ושתילה:** החלפת המקטע הנדרש.
</Steps>
"""
    },
    {
        "category": "leak-detection",
        "slug": "water-bill-jump",
        "title": "השעון במונה מים מסתובב סתם? קפיצה פתאומית בחשבון והקשר לנזילות",
        "description": "קבלתם חשבון מים מנופח? מה עושים ומה הקשר לנזילה בלתי נראית. הנה התהליך לטפל בתכל'ס לקבל החזר מתאגיד המים.",
        "tags": "['חשבון מים מנופח', 'שעון מים לא מפסיק להסתובב', 'זיכוי מתאגיד מים']",
        "image": "/images/grids/grid_איתור נזילות מכשירים.jpg",
        "readTime": "4 דקות",
        "content": """
## איך קרה טעות בחשבון המים שלי? 
<Tip>
אם קיבלתם השבוע סמס מאזהרת תאגיד המים שלכם (כמו מי שמש למשל) הקופץ בחיוב שלכם מ-20 קוב מים סטנדרטיים בחודש לאזור ה-90 קוב (!), סביר להניח ש**אתם לא שותים אותו!** אלא הצינור שלכם פורץ אל האדמה.
</Tip>

כששעון המים מסתובב בזמן שהחלון האדום של כלל הברזים סגור הרמטית בבית – אנחנו בחשש אמיתי לנזילת מים סמויה. 

### אזורים גורמי הפסד מרכזיים
- **הניאגרה השקטה:** מצוף אסלה פגום שמטפטף ללא הרף לאורך כל הלילה (עלול לבזבז 50 קוב מים לכל חודש לבדו!).
- **דוד השמש בגג:** צינור ופורק לחץ שמשחרר זרזופים עדינים בבניין למעלה, ואתם אפילו לא שומעים.
- **צנרת הרקיע בחצר:** הגינה סופגת הכל, ולכן מים באדמה נבלעים מבלי שניראה אפילו שלוליות.

## זיכוי מתאגיד המים! לא הכל אבוד!
<Warning>
**היי, רגע! אל תשלמו מיד אלפי שקלים לתאגיד התקבל!** חוק תאגידי המים בישראל קובע שברגע שתביאו הוכחה של בעל מקצוע מאתר נזילות שהייתה "נזילה סמויה" ותוקנה, תקבלו מכתב החזר!
</Warning>

<Steps>
1. **הזמנת לוכד נזילות:** איתור הבעיה באופן מיידי.
2. **תיקון עצמאי במקום:** איטום הצינור בשיטות מהירות והרכבת החלק.
3. **הפקת הוכחת דו״ח:** אשף האינסטלציה מספק לכם מסמך הצהרת "תיקון נזילה סמויה" כולל תמונות ושעון תקין.
4. **פקסור לעירייה:** שליחת הדו״ח לתאגיד וקבלת זיכוי של 90% מסכום הצפי החורג בחזרה אל כרטיס האשראי שלכם!
</Steps>

<Gallery images={[
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/IMG-20190709-WA0028.jpg",
    alt: "קריאת שעון המים כשהוא רשום כרגע שאין פעולה בחצר"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/IMG-20201214-WA0003.jpg",
    alt: "תיקון חלקי הצנרת ברקמת הפרוטון בגינה לצורך עצירת השעון המרכזי"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/Screenshot_20211108-222800_Gallery.jpg",
    alt: "וידוי תקינות הלחץ הקבוע בסוף תהליך המדידות"
  },
  {
    src: "/images/real-work/איתור נזילות מכשירים/איתור נזילות מכשירים/20240610_141947.heic",
    alt: "סיכום הטיפול והגשת דוח על מונה המים של השכונה"
  }
]} />
"""
    },
    {
        "category": "plumbing",
        "slug": "low-water-pressure",
        "title": "זרם חלש בברז או במקלחת? למה יש בעיות בלחץ המים בבית ואיך לפתור",
        "description": "רוצים להתקלח אבל הזרם במקלחת חלש ולא זורם? כל הסיבות המובילות לירידת לחץ מים ואיך להעלים את הבעיה לתמיד.",
        "tags": "['לחץ מים חלש', 'זרם חלש במקלחת', 'החלפת צנרת מחלידה']",
        "image": "/images/grids/grid_אינסטלציה.jpg",
        "readTime": "6 דקות",
        "content": """
## איך קורה שהמים מטפטפים לאט בברז המקלחת?
<Warning>
אחת הבעיות המתסכלות ביותר בחורף קר כשרוצים מקלחת חמה ועצבנית – שאין מספיק מים. בעיית זרם חלש במקלחת עשויה להיראות תחילה כסתימה פשוטה אולם יש לבחון פוטנציאליות לתקלות שונות לחלוטין!
</Warning>

### סיבות נפוצות ומה המשמעות:
- **חלודה בתוך צנרת פלדה ישנה:** בבתים בני 20+ שנה קיימת צנרת מגלוונת אשר אוגרת לאט לאט ברזל מתחמצן, הצינור נסתם כאילו שיש לו "כולסטרול"!
- **פילטרים חנוקים באבנית:** הכפתור מול הפיה נקרא חסכם (פרלטור), ולעיתים ניקוי שלו עם חומץ יפתור את הכל בישראל מרובת האבנית במי השתייה.
- **לחץ נמוך מקו ראשי:** דירות גבוהות ללא משאבות בבניין סובלות בימי עומס ולחץ (שבת דוגמא) ממצבים של ניצול מים אצל השכנים!
- **בעיה בקוטר הדוד שמש:** צינור האזנה או מאיץ החום החלו להחסם למעלה על הגג ואז זרם מים רותחים מאבד מאסיביות לחץ.

## איך אני מתקן בעיות של זרם מים חלש?
<Steps>
1. **שיטת החסכמים:** נפרק את הקצה של כל הברזים (פרלטור) ונשטוף מאבנית, נרכיב חזרה אם הזרם השתפר – ניצלתם!
2. **ניקוי הפילטר הראשי:** בודקים את הכניסה הגדולה ליד מד המים ואת הברז המקומי של הבית בתוכו יש מסנן חלודה ענק.
3. **התקנת משאבת לחץ מקומית:** אם המקור הוא ירוד לבניין, אני מבצע סנכרון של משאבה איטלקית שקטה מאוד המזניקה ב-1.5 אטמספרות את זרימת המים הביתית מכל הברזים כשהיא מזהה פתיחה! 
4. **פאולינג בצנרת ישנה מלאה – מעקפים:** בלית ברירה, במקרה של "סתימת כלי דם" בחלודה בברזל, מומלץ לבצע התקנת צנרת SP מודרנית וחדשה מהירה ללא הרס!
</Steps>

<Gallery images={[
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20210726_155642.jpg",
    alt: "בדיקת פילטר חסכם לפלסטיק פגום והחלפתו בחשפשנית מלאה"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20220623_135251.jpg",
    alt: "צנרת ישנה מגלוונת מלאת חלודה שהוסרה והחלפה בצינור פלסטי גמיש מסוג SP"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20221030_155117.jpg",
    alt: "התקנת תוואי קווי מקלחת ועמדת המיולים בחדר הרחצה החדש"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20231022_090959.jpg",
    alt: "וידוא הלחץ ושפיעת מים חזקה יפיפייה"
  }
]} />

<Tip>
אל תסבלו ממקלחות מעצבנות וטפטפניות! הבדיקות מאוד פשוטות ואין צורך בשום שיפוץ חדר ב-90% מהמקרים כדי ליעל את העבודה.
</Tip>
"""
    },
    {
        "category": "plumbing",
        "slug": "hidden-toilet-leaks",
        "title": "הנזילה השקטה: פתרונות לאיתור נזילות בניאגרה סמויה ומרחפת",
        "description": "מים נוזלים לתוך האסלה כל הלילה? מדריך לאיתור ותיקון של ניאגרה סמויה המטפטפת בשקט כדי תמנעו חיובים עצומים.",
        "tags": "['תיקון ניאגרה סמויה', 'נזילה מאסלה', 'טפטוף תמידי']",
        "image": "/images/grids/grid_אינסטלציה.jpg",
        "readTime": "5 דקות",
        "content": """
## איך מטפלים במיכל הזורם שמחביא בתוך הקיר?
<Tip>
נזילה משירותים רגילים עם לחצן הפעלה עליון (ניאגרת פלסטיק חצי פתוחה) היא דבר קליל, אבל מאז שעברנו בישראל לאופנת **אסלה מרחפת ומיכל הדחה סמוי** כולם מבוהלים מכל טפטוף כי חושבים שעכשיו צריכים לשבור את כל חיפוי החרסינה והקרמיקה בחדר רק עבור גומיה ב-50 אגורות!
</Tip>

### אז להרגיע את כולם... אל דאגה. לא שוברים קירות!
בעזרת הפאנל לחיצה (משטח לחצני פלסטיק או זכוכית השחור שמהם מדיחים את המים ביום הגדול) מתקבל "חלון שירות". מכאן בעל המקצוע מוציא ותוחב ידיים להחליף את הרכיבים: מצוף פגום ופעמון הדחה אשר נשחקו.

## מדוע מתחילה להיות נזילה סמויה בכלל לכתחילה?
1. **הצטברות אבנית כבדה:** הסיבה הלאומית! כל פלסטיק שמסיים את תפקידו שורק בגלל גושי אבנית עבים בתחתית.
2. **גומי פעמון שחוק:** הגומי הראשי שאוטם את החור הפך רופס, נפרץ במגע, ואין לחץ וואקום.
3. **מצוף מיכל כבד:** המיכל לא יודע לעצור ומטפס אל עבר הצינור שיוציא מים הלאה אל האסלה.

<Steps>
1. **פירוק כיסוי החזית:** פירוק העטיפה של פאנל הלחיצה וניתוק הזרועות.
2. **לידת חלקים:** שליפה וסיבוב טכני של המצוף והפעמון לחלל הצר של קיר הגבס החוצה בלי שריטות.
3. **החלפה נציגה:** ניקוי שאריות סיוד בפנים הבלוק הלבן. הרכבת אטם סיליקון חדשני ותואם דגם ניאגרה ייחודית (כגון פלסאון, מיג, וורנר או גרואה).
4. **הפעלה:** בדיקת עצר המים החזק ויציבות אבזמי הלחיצה הפלסטיים שהחזרנו.
</Steps>

<Gallery images={[
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20211213_100529.jpg",
    alt: "פציעות בהתקנת הניאגרה – תיבת ההורקה הנחשפת בשירותים סמויים"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20240219_090316.jpg",
    alt: "חיתוך וטיפול מקדים במסגרת בניית אסלה מרחפת גרואה בהתקנת שטח אישית"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20240306_115527.jpg",
    alt: "טיפול ברכיבי הסיליקון השחוקים וסידור טכני של המסגרות מאחורי חיפוי קיר"
  },
  {
    src: "/images/real-work/אינסטלציה/אינסטלציה/20240618_110915.heic",
    alt: "חיזוק הצנרת הנלוות בסמוך לניאגרה למרות אתגר בניית הקיר הגבסי"
  }
]} />

<Warning>
**לא ניתן להתפשר על חלקי סיני חלופיים כאן**: אסלה סמויה וגישה לחלונות קטנים זה כאב ראש אמיתי. כל פעם שמטפלים באסלה כזו חובה להביא חלפים טהורים של יצרנית הניאגרה המקורית!
</Warning>
"""
    }
]

import json

PAGE_TEMPLATE = """
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import { serialize } from 'next-mdx-remote/serialize'
import DarkGradientLayout from '@/app/components/layouts/DarkGradientLayout'
import MDXArticleWrapper from './MDXArticleWrapper'

interface Frontmatter {
  title: string
  description: string
  date: string
  author: string
  category: string
  tags: string[]
  image: string
  readTime: string
}

function validateFrontmatter(data: unknown): Frontmatter {
  if (!data || typeof data !== 'object') {
    throw new Error('Invalid frontmatter: data is not an object')
  }

  const frontmatter = data as Partial<Frontmatter>
  
  if (!frontmatter.title || typeof frontmatter.title !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid title')
  }
  if (!frontmatter.description || typeof frontmatter.description !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid description')
  }
  if (!frontmatter.date || typeof frontmatter.date !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid date')
  }
  if (!frontmatter.author || typeof frontmatter.author !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid author')
  }
  if (!frontmatter.category || typeof frontmatter.category !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid category')
  }
  if (!Array.isArray(frontmatter.tags)) {
    throw new Error('Invalid frontmatter: missing or invalid tags')
  }
  if (!frontmatter.image || typeof frontmatter.image !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid image')
  }
  if (!frontmatter.readTime || typeof frontmatter.readTime !== 'string') {
    throw new Error('Invalid frontmatter: missing or invalid readTime')
  }

  return frontmatter as Frontmatter
}

export default async function ArticlePage() {
  const filePath = path.join(process.cwd(), 'app/blog/{category}/{slug}.mdx')
  const source = fs.readFileSync(filePath, 'utf8')
  
  const { data, content } = matter(source)
  const frontmatter = validateFrontmatter(data)
  
  const mdxSource = await serialize(content)

  const categoryPath = path.join(process.cwd(), 'app/blog/{category}')
  const files = fs.readdirSync(categoryPath).filter(file => file.endsWith('.mdx'))
  
  const articles = files.map(file => {
    const source = fs.readFileSync(path.join(categoryPath, file), 'utf8')
    const { data } = matter(source)
    return {
      slug: file.replace('.mdx', ''),
      title: data.title,
      category: '{category}'
    }
  })

  const currentIndex = articles.findIndex(article => article.slug === '{slug}')

  const navigation = {
    prev: currentIndex > 0 ? articles[currentIndex - 1] : undefined,
    next: currentIndex < articles.length - 1 ? articles[currentIndex + 1] : undefined
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": frontmatter.title,
            "description": frontmatter.description,
            "datePublished": frontmatter.date,
            "dateModified": frontmatter.date,
            "author": {
              "@type": "Person",
              "name": frontmatter.author || "אשף האינסטלציה",
              "url": "https://ashaf-d.com"
            },
            "publisher": {
              "@type": "Organization",
              "name": "אשף האינסטלציה",
              "url": "https://ashaf-d.com"
            },
            "url": "https://ashaf-d.com/blog/{category}/{slug}",
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://ashaf-d.com/blog/{category}/{slug}"
            }
          })
        }}
      />
    <DarkGradientLayout
      title={frontmatter.title}
      subtitle={frontmatter.description}
      description="מאמרים מקצועיים בתחום איתור נזילות ותיקון נזקי מים"
    >
      <MDXArticleWrapper 
        source={mdxSource} 
        frontmatter={frontmatter}
        navigation={navigation}
      />
    </DarkGradientLayout>
    </>
  )
}
"""

OUTPUT_DIR = "C:/Users/danin/ashaf-plumbing/app/blog"

for art in articles:
    cat = art['category']
    slug = art['slug']
    mdx_path = os.path.join(OUTPUT_DIR, cat, f"{slug}.mdx")
    page_dir = os.path.join(OUTPUT_DIR, cat, slug)
    page_path = os.path.join(page_dir, "page.tsx")
    
    # Ensure page dir exists
    os.makedirs(page_dir, exist_ok=True)
    
    # Copy MDXArticleWrapper.tsx if not exists
    wrapper_path = os.path.join(page_dir, "MDXArticleWrapper.tsx")
    if not os.path.exists(wrapper_path):
        import shutil
        src_wrapper = os.path.join(OUTPUT_DIR, "plumbing", "fix-leaking-faucet", "MDXArticleWrapper.tsx")
        # Or just read from existing file and write it down.
        if os.path.exists(src_wrapper):
            shutil.copy(src_wrapper, wrapper_path)

    # Write MDX
    with open(mdx_path, 'w', encoding='utf-8') as f:
        f.write(f"---\n")
        f.write(f"title: \"{art['title']}\"\n")
        f.write(f"description: \"{art['description']}\"\n")
        f.write(f"date: \"2026-04-11\"\n")
        f.write(f"author: \"אשף האינסטלציה\"\n")
        f.write(f"category: \"{cat}\"\n")
        f.write(f"tags: {art['tags']}\n")
        f.write(f"image: \"{art['image']}\"\n")
        f.write(f"ogUrl: \"https://ashaf-d.com/blog/{cat}/{slug}\"\n")
        f.write(f"readTime: \"{art['readTime']}\"\n")
        f.write(f"---\n\n")
        f.write(art['content'].strip() + "\n")

    # Write Page
    page_content = PAGE_TEMPLATE.replace("{category}", cat).replace("{slug}", slug)
    with open(page_path, 'w', encoding='utf-8') as f:
        f.write(page_content)

print("Generated 6 new articles successfully!")
