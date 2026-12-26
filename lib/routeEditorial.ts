// Unique, factual "Good to know" sections for selected indexable routes.
// Kept outside messages/*.json so more routes can be added without touching 13 locale files.
export type EditorialLocale = "en" | "ar" | "nl" | "he";
export type EditorialSection = { title: string; paragraphs: string[]; points: string[] };

export const ROUTE_EDITORIAL: Record<string, Partial<Record<EditorialLocale, EditorialSection>>> = {
  "ams-to-lon": {
    en: {
      title: "Good to know: Amsterdam to London",
      paragraphs: [
        "London has five airports commonly used for flights from Amsterdam: Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN) and London City (LCY). Our search compares them together, so the airport appears in each offer and should be checked before booking.",
        "Airport choice affects the total trip cost. Stansted, Luton and Gatwick are farther from central London than Heathrow and London City, so a cheaper fare to those airports may be offset by the train or bus into the city.",
        "Eurostar runs direct from Amsterdam Centraal to London St Pancras, roughly four hours station to station. UK border checks take place at Amsterdam Centraal before boarding, so arrive early. UK entry rules apply to Dutch and other EU travellers: a valid passport, and many EU travellers also need a UK Electronic Travel Authorisation (ETA) before travelling. Check the official UK government website for current requirements.",
      ],
      points: [
        "Heathrow Express to Paddington: about 15 minutes; Stansted Express: about 45–50 minutes.",
        "Many low-cost fares include only a small under-seat bag; a cabin bag or checked bag can cost extra. Compare the total, not only the base fare.",
        "Schiphol to Amsterdam Centraal takes roughly 15–20 minutes by train; check the NS timetable for late-evening return flights.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى لندن",
      paragraphs: [
        "تخدم رحلات أمستردام إلى لندن خمسة مطارات شائعة: هيثرو (LHR)، وجاتويك (LGW)، وستانستد (STN)، ولوتون (LTN)، ولندن سيتي (LCY). يقارن بحثنا هذه المطارات معاً، لذلك يظهر المطار في كل عرض، ويجب التحقق منه قبل الحجز.",
        "يؤثر اختيار المطار في التكلفة الإجمالية للرحلة؛ فستانستد ولوتون وجاتويك أبعد عن وسط لندن من هيثرو ولندن سيتي، وقد تُعوّض الأجرة الأرخص إلى هذه المطارات بتكلفة القطار أو الحافلة إلى المدينة. يستغرق قطار Heathrow Express إلى بادينغتون نحو 15 دقيقة تقريباً، بينما يستغرق Stansted Express نحو 45 إلى 50 دقيقة.",
        "بديل القطار: يشغّل Eurostar رحلات مباشرة من أمستردام سنترال إلى لندن سانت بانكراس، تستغرق نحو أربع ساعات من محطة إلى محطة. تتم فحوصات الحدود البريطانية في أمستردام سنترال قبل الصعود، لذا احضر مبكراً. تنطبق قواعد الدخول إلى المملكة المتحدة على المسافرين الهولنديين وغيرهم من مواطني الاتحاد الأوروبي: جواز سفر صالح، ويحتاج كثير من مواطني الاتحاد الأوروبي أيضاً إلى تصريح سفر إلكتروني المملكة المتحدة (ETA) قبل السفر. راجع الموقع الرسمي للحكومة البريطانية للمتطلبات الحالية.",
      ],
      points: [
        "كثير من أجور شركات الطيران منخفضة التكلفة تشمل حقيبة صغيرة تحت المقعد فقط، وقد تكلّف حقيبة المقصورة أو الحقيبة المسجلة رسوماً إضافية؛ قارن التكلفة الإجمالية لا الأجرة الأساسية وحدها.",
        "من سخيبول إلى أمستردام سنترال بالقطار نحو 15 إلى 20 دقيقة، لذا يمكن لرحلة عودة متأخرة مساءً أن تتصل بآخر القطارات؛ راجع جدول NS.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Londen",
      paragraphs: [
        "Londen heeft vijf luchthavens die vaak worden gebruikt voor vluchten vanuit Amsterdam: Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN) en London City (LCY). Onze zoekopdracht vergelijkt ze samen, dus de luchthaven staat bij elk aanbod en moet vóór het boeken worden gecontroleerd.",
        "De luchthavenkeuze beïnvloedt de totale reiskosten: Stansted, Luton en Gatwick liggen verder van centrum Londen dan Heathrow en London City, dus een lagere prijs kan worden opgeheven door de trein of bus naar de stad.",
        "Eurostar rijdt rechtstreeks van Amsterdam Centraal naar London St Pancras, ongeveer vier uur van station tot station. De Britse grenscontrole gebeurt op Amsterdam Centraal vóór het instappen, dus kom vroeg. Voor Nederlandse en andere EU-reizigers gelden Britse inreisregels: een geldig paspoort en voor veel EU-reizigers een UK Electronic Travel Authorisation (ETA). Controleer de actuele eisen op de officiële website van de Britse overheid.",
      ],
      points: [
        "Heathrow Express naar Paddington: ongeveer 15 minuten; Stansted Express: ongeveer 45 tot 50 minuten.",
        "Veel low-costprijzen bevatten alleen een kleine tas onder de stoel; handbagage of ruimbagage kan extra kosten. Vergelijk het totaal, niet alleen de basisprijs.",
        "Schiphol naar Amsterdam Centraal duurt ongeveer 15 tot 20 minuten per trein; check de NS-dienstregeling voor laatavondvluchten.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם ללונדון",
      paragraphs: [
        "ללונדון חמישה שדות תעופה נפוצים לטיסות מאמסטרדם: הית'רו (LHR), גטוויק (LGW), סטנסטד (STN), לוטון (LTN) ולונדון סיטי (LCY). החיפוש שלנו משווה אותם יחד, לכן שדה התעופה מופיע בכל הצעה ויש לבדוק אותו לפני ההזמנה.",
        "בחירת שדה התעופה משפיעה על עלות הנסיעה הכוללת: סטנסטד, לוטון וגטוויק רחוקים יותר ממרכז לונדון מהית'רו ולונדון סיטי, לכן מחיר נמוך יותר עשוי להתקזז עם עלות הרכבת או האוטובוס לעיר. זמן הרכבה המשוער למרכז לונדון: כ־15 דקות ב־Heathrow Express לפדינגטון, וכ־45 עד 50 דקות ב־Stansted Express.",
        "חלופה ברכבת: Eurostar נוסעת ישירות מאמסטרדם סנטרל ללונדון סיינט פנקראס, כארבע שעות מתחנה לתחנה. בדיקות הגבול הבריטיות מתבצעות באמסטרדם סנטרל לפני העלייה, לכן הגיעו מוקדם. כללי הכניסה לבריטניה חלים על נוסעים הולנדים ועל נוסעים אחרים מהאיחוד האירופי: דרכון תקף, ורבים מהם זקוקים גם לאישור נסיעה אלקטרוני בריטי (ETA) לפני הנסיעה. בדקו את הדרישות העדכניות באתר הרשמי של ממשלת בריטניה.",
      ],
      points: [
        "מחירים רבים של חברות תעופה זולות כוללים רק תיק קטן מתחת למושב; תיק תא או תיק נבדק עשוי לעלות תוספת. השוו את הסכום הכולל, לא רק את המחיר הבסיסי.",
        "משכיפול לאמסטרדם סנטרל ברכבת כ־15 עד 20 דקות, כך שטיסת חזרה מאוחרת בערב עדיין יכולה להתחבר לרכבות האחרונות; בדקו את לוח הזמנים של NS.",
      ],
    },
  },
  "ams-to-bkk": {
    en: {
      title: "Good to know: Amsterdam to Bangkok",
      paragraphs: [
        "Bangkok has two airports: Suvarnabhumi (BKK) is the main international airport, while Don Mueang (DMK) is used mostly by low-cost and regional airlines. Flights from Amsterdam normally land at Suvarnabhumi. Nonstop flights between Amsterdam and Bangkok exist but are limited in number; many itineraries have one stop, often at a hub in the Gulf, in Türkiye or in Asia.",
        "A nonstop flight takes roughly 11 to 12 hours, and one-stop itineraries are longer, so compare total travel time as well as price. Thailand is 6 hours ahead of the Netherlands in winter and 5 hours ahead in summer, during Dutch daylight saving time; Thailand does not change its clocks.",
        "High season is generally the cooler, drier months from about November to February, when fares are usually higher; the rainy season, roughly May to October, is often cheaper. Passports are normally required to be valid for at least six months on arrival, and the length of visa-free stay and the online arrival card (TDAC) have changed in recent years.",
      ],
      points: [
        "Check the official Thai immigration and Thai e-visa websites for current rules before booking.",
        "Travel insurance is worth comparing for a long-haul trip.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى بانكوك",
      paragraphs: [
        "لدى بانكوك مطاران: سوفارنابومي (BKK) هو المطار الدولي الرئيسي، بينما يُستخدم دون موانغ (DMK) أساساً لشركات الطيران منخفضة التكلفة والإقليمية. عادةً ما تهبط رحلات أمستردام في سوفارنابومي. توجد رحلات مباشرة بين أمستردام وبانكوك لكنها محدودة العدد، وتتضمن كثير من الخطط توقفاً واحداً، غالباً في مركز جوي في الخليج أو تركيا أو آسيا.",
        "تستغرق الرحلة المباشرة نحو 11 إلى 12 ساعة، والخطط ذات التوقف الواحد أطول، لذا قارن إجمالي وقت السفر إلى جانب السعر. تتقدم تايلاند بست ساعات عن هولندا في الشتاء وبخمس ساعات في الصيف (التوقيت الصيفي الهولندي)، ولا تغيّر تايلاند ساعاتها.",
        "الموسم المرتفع عموماً هو الأشهر الأكثر برودة وجفافاً من نحو نوفمبر إلى فبراير، وتكون الأسعار عادةً أعلى فيه؛ أما موسم الأمطار من نحو مايو إلى أكتوبر فغالباً ما يكون أقل تكلفة. يُشترط عادةً أن تكون جوازات السفر صالحة لمدة لا تقل عن ستة أشهر عند الوصول، وقد تغيّرت مدة الإقامة بدون تأشيرة وبطاقة الوصول الإلكترونية (TDAC) في السنوات الأخيرة.",
      ],
      points: [
        "راجع موقع الهجرة التايلاندية الرسمي أو موقع التأشيرات الإلكترونية التايلاندية للتحقق من القواعد الحالية قبل الحجز.",
        "يستحق التأمين السفري المقارنة في رحلة طويلة المدى.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Bangkok",
      paragraphs: [
        "Bangkok heeft twee luchthavens: Suvarnabhumi (BKK) is de belangrijkste internationale luchthaven, en Don Mueang (DMK) wordt vooral gebruikt door low-cost- en regionale luchtvaartmaatschappijen. Vluchten vanuit Amsterdam landen normaliter op Suvarnabhumi. Nonstopvluchten tussen Amsterdam en Bangkok bestaan, maar zijn beperkt in aantal; veel reizen hebben één tussenstop, vaak via een hub in de Golf, in Turkije of in Azië.",
        "Een nonstopvlucht duurt ongeveer 11 tot 12 uur en reizen met één tussenstop zijn langer, dus vergelijk de totale reistijd naast de prijs. Thailand loopt in de winter 6 uur voor op Nederland en in de zomer 5 uur (tijdens de Nederlandse zomertijd); Thailand verzet de klokken niet.",
        "Het hoogseizoen is over het algemeen de koelere, drogere periode van ongeveer november tot februari, wanneer prijzen meestal hoger zijn. Het regenseizoen, ruwweg mei tot oktober, is vaak goedkoper. Paspoorten moeten bij aankomst normaliter nog minstens zes maanden geldig zijn; de duur van verblijf zonder visum en de online aankomstkaart (TDAC) zijn de afgelopen jaren gewijzigd.",
      ],
      points: [
        "Controleer de actuele regels vóór het boeken op de officiële websites van de Thaise immigratie en de Thaise e-visa.",
        "Voor een langeafstandsreis is het de moeite waard reisverzekeringen te vergelijken.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לבנגקוק",
      paragraphs: [
        "לבנגקוק שני שדות תעופה: סוברנבומי (BKK) הוא שדה התעופה הבינלאומי הראשי, ודון מואנג (DMK) משמש בעיקר חברות תעופה זולות ואזוריות. טיסות מאמסטרדם נוחתות בדרך כלל בסוברנבומי ולא בדון מואנג. טיסות ישירות בין אמסטרדם לבנגקוק קיימות אך מספרן מוגבל; לטיסות רבות יש עצירה אחת, לרוב במרכז תעופה במפרץ, בטורקיה או באסיה.",
        "טיסה ישירה בין הערים נמשכת כ־11 עד 12 שעות, ומסלולים עם עצירה אחת ארוכים יותר, לכן כשמשווים הצעות כדאי להשוות את זמן הנסיעה הכולל לצד המחיר. תאילנד מקדימה את הולנד ב־6 שעות בחורף וב־5 שעות בקיץ (בתקופת שעון הקיץ ההולנדי); תאילנד אינה משנה את השעון.",
        "עונת השיא היא בדרך כלל החודשים הקרירים והיבשים יותר, מנובמבר בערך עד פברואר, אז המחירים בדרך כלל גבוהים יותר; עונת הגשמים, בערך ממאי עד אוקטובר, זולה לרוב יותר. דרכונים נדרשים בדרך כלל להיות תקפים לפחות שישה חודשים בהגעה לבנגקוק, ומשך שהייה ללא ויזה וכרטיס ההגעה המקוון (TDAC) השתנו בשנים האחרונות.",
      ],
      points: [
        "בדקו את הכללים העדכניים לפני ההזמנה באתרים הרשמיים של ההגירה התאילנדית ושל הוויזה האלקטרונית התאילנדית, שכן הדרישות השתנו.",
        "בנסיעה ארוכת טווח כדאי להשוות ביטוחי נסיעה.",
      ],
    },
  },
};
