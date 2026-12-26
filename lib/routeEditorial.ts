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
  "ams-to-bcn": {
    en: {
      title: "Good to know: Amsterdam to Barcelona",
      paragraphs: [
        "Getting from Josep Tarradellas Barcelona-El Prat (BCN) into the city is straightforward: the airport is about 12–15 km south-west of the centre. It has two terminals, T1 and T2, so check the terminal on your ticket. Metro line L9 Sud serves both terminals, the airport rail line R2 Nord serves Terminal 2 only, and the Aerobús airport bus runs to the city centre in about 30–35 minutes.",
        "Girona and Reus are separate airports roughly 100 km away or more, used by some low-cost carriers. They are not practical alternatives for a Barcelona city trip unless the transfer is included in the price. Spain and the Netherlands are both in the Schengen Area and use the euro, and the time is the same in both countries.",
        "Fares are usually higher in summer, around Easter and during large events. Spring and autumn are milder and often cheaper.",
      ],
      points: [
        "Barcelona charges a tourist tax on accommodation, paid at the hotel or apartment and separate from the booking price.",
        "Many low-cost fares include only a small under-seat bag; compare the total with cabin or checked bags.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى برشلونة",
      paragraphs: [
        "الوصول من مطار خوسيه تاراديلاس برشلونة-إل برات (BCN) إلى وسط المدينة سهل؛ يقع المطار على بُعد نحو 12 إلى 15 كم جنوب غرب المركز، وله مبنيان T1 وT2، لذا تحقق من المبنى المكتوب على تذكرتك. يخدم خط المترو L9 Sud المبنيين معاً، بينما يخدم خط القطار R2 Nord المبنى T2 فقط، وتصل حافلة Aerobús إلى وسط المدينة في نحو 30 إلى 35 دقيقة.",
        "جيرونا وريوس مطاران منفصلان يبعدان نحو 100 كم أو أكثر، وتستخدمهما بعض شركات الطيران منخفضة التكلفة؛ ولا يُعدّان بديلاً عملياً لرحلة مدينة إلى برشلونة ما لم تكن تكلفة الانتقال مشمولة في السعر. إسبانيا وهولندا كلتاهما في منطقة Schengen وتستخدمان اليورو، والوقت متطابق في البلدين.",
        "تكون الأسعار عادةً أعلى في الصيف وحول عيد الفصح وخلال الفعاليات الكبرى، بينما يكون الربيع والخريف أعتدل وأقل تكلفة غالباً.",
      ],
      points: [
        "تفرض برشلونة ضريبة سياحية على الإقامة تُدفع في الفندق أو الشقة، وهي منفصلة عن سعر الحجز.",
        "كثير من أجور شركات الطيران منخفضة التكلفة تشمل حقيبة صغيرة تحت المقعد فقط؛ قارن التكلفة الإجمالية مع حقائب المقصورة أو الحقائب المسجلة.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Barcelona",
      paragraphs: [
        "Van Josep Tarradellas Barcelona-El Prat (BCN) ben je zo in de stad: de luchthaven ligt ongeveer 12 tot 15 km ten zuidwesten van het centrum. Er zijn twee terminals, T1 en T2, dus controleer welke terminal op je ticket staat. Metrolijn L9 Sud doet beide terminals aan, de luchthavenspoorlijn R2 Nord alleen Terminal 2, en de Aerobús rijdt in ongeveer 30 tot 35 minuten naar het centrum.",
        "Girona en Reus zijn afzonderlijke luchthavens op ongeveer 100 km of meer, gebruikt door sommige low-costmaatschappijen. Ze zijn geen alternatief voor een stedentrip naar Barcelona tenzij het vervoer in de prijs is inbegrepen. Spanje en Nederland liggen beide in de Schengen-zone en gebruiken de euro; de tijd is in beide landen gelijk.",
        "Prijzen zijn meestal hoger in de zomer, rond Pasen en bij grote evenementen. Lente en herfst zijn zachter en vaak goedkoper.",
      ],
      points: [
        "Barcelona rekent toeristenbelasting op accommodatie, betaald in het hotel of appartement en los van de boekingsprijs.",
        "Veel low-costprijzen bevatten alleen een kleine tas onder de stoel; vergelijk het totaal met handbagage of ruimbagage.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לברצלונה",
      paragraphs: [
        "הדרך ממרכז העיר אל נמל התעופה חוסה טרדיאס ברצלונה-אל פראט (BCN) קצרה יחסית: הוא שוכן כ־12 עד 15 קילומטר דרום־מערבה מהמרכז, ויש בו שני טרמינלים, T1 ו־T2, לכן חשוב לבדוק מראש איזה טרמינל מופיע בכרטיס שלכם. קו המטרו L9 Sud משרת את שני הטרמינלים, קו הרכבת R2 Nord משרת את טרמינל 2 בלבד, ואוטובוס Aerobús מגיע למרכז העיר בכ־30 עד 35 דקות.",
        "ז'ירונה וריוס הם שדות תעופה נפרדים במרחק של כ־100 קילומטר או יותר מברצלונה, שחלק מחברות התעופה הזולות משתמשות בהן; לכן הם אינם חלופה מעשית לטיול עירוני בברצלונה אלא אם ההעברה אל העיר וממנה כלולה במחיר. ספרד והולנד שתיהן חברות באזור Schengen ומשתמשות באירו, והשעה זהה בשתי המדינות.",
        "המחירים נוטים להיות גבוהים יותר בקיץ, סביב חג הפסחא ובתקופות של אירועים גדולים; לעומת זאת האביב והסתיו נוחים יותר מבחינת מזג האוויר ולרוב גם זולים יותר.",
      ],
      points: [
        "ברצלונה גובה מס תיירות על לינה, המשולם בבית המלון או בדירה ונפרד ממחיר ההזמנה.",
        "מחירים רבים של חברות תעופה זולות כוללים רק תיק קטן מתחת למושב; השוו את הסכום הכולל עם תיק תא או תיק נבדק.",
      ],
    },
  },
  "ams-to-dub": {
    en: {
      title: "Good to know: Amsterdam to Dublin",
      paragraphs: [
        "Ireland belongs to the EU but is not part of the Schengen Area, so there is a passport or ID check on arrival for flights from Amsterdam. EU citizens need a valid passport or national ID card. Non-EU nationals living in the Netherlands should check Irish visa rules separately: a Dutch residence permit does not automatically allow entry to Ireland, even when travelling within the EU.",
        "Dublin Airport (DUB) lies about 10 km north of the city centre and has two terminals, T1 and T2. Airport buses run to the city centre; allow roughly 30 to 45 minutes depending on traffic. Ireland is one hour behind the Netherlands all year and uses the euro.",
        "Weather is changeable in every season, so pack a rain layer. Fares tend to rise in summer and on weekends with big sports or music events; midweek flights are often cheaper by comparison.",
      ],
      points: [
        "Many low-cost fares include only a small under-seat bag; compare the total with cabin or checked bags.",
        "Check Irish visa rules separately if you are a non-EU national living in the Netherlands.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى دبلن",
      paragraphs: [
        "إيرلندا عضو في الاتحاد الأوروبي لكنها ليست ضمن منطقة Schengen، لذلك يوجد فحص جوازات أو بطاقات هوية عند الوصول من أمستردام. يحتاج مواطنو الاتحاد الأوروبي إلى جواز سفر صالح أو بطاقة هوية وطنية سارية. أما المقيمون في هولندا من غير مواطني الاتحاد الأوروبي فعليهم التحقق من قواعد التأشيرة الإيرلندية بشكل منفصل؛ فتصريح الإقامة الهولندي لا يسمح تلقائياً بالدخول إلى إيرلندا، حتى عند السفر داخل الاتحاد الأوروبي.",
        "يقع مطار دبلن (DUB) على بُعد نحو 10 كم شمال وسط المدينة، وله مبنيان T1 وT2. تصل حافلات المطار إلى وسط المدينة؛ خصّص نحو 30 إلى 45 دقيقة بحسب الزحام. تتأخر إيرلندا ساعة واحدة عن هولندا على مدار العام، وتستخدم اليورو.",
        "الطقس متقلب في كل فصل، لذا اصطحب طبقة واقية من المطر. تميل الأسعار إلى الارتفاع في الصيف وفي عطلات نهاية الأسبوع التي تشهد فعاليات رياضية أو موسيقية كبرى، بينما تكون رحلات منتصف الأسبوع أقل تكلفة غالباً عند المقارنة.",
      ],
      points: [
        "كثير من أجور شركات الطيران منخفضة التكلفة تشمل حقيبة صغيرة تحت المقعد فقط؛ قارن التكلفة الإجمالية مع حقائب المقصورة أو الحقائب المسجلة.",
        "تحقق من قواعد التأشيرة الإيرلندية بشكل منفصل إذا كنت من غير مواطني الاتحاد الأوروبي وتقيم في هولندا.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Dublin",
      paragraphs: [
        "Ierland is lid van de EU maar maakt geen deel uit van de Schengen-zone, dus bij aankomst vanuit Amsterdam volgt een paspoort- of identiteitscontrole. EU-burgers hebben een geldig paspoort of identiteitskaart nodig. Woon je in Nederland maar ben je geen EU-burger, controleer dan apart de Ierse visumregels: een Nederlandse verblijfsvergunning geeft niet automatisch toegang tot Ierland, ook niet binnen de EU.",
        "Dublin Airport (DUB) ligt ongeveer 10 km ten noorden van het centrum en heeft twee terminals, T1 en T2. Bussen van de luchthaven rijden naar het centrum; reken op ongeveer 30 tot 45 minuten afhankelijk van het verkeer. Ierland loopt het hele jaar één uur achter op Nederland en gebruikt de euro.",
        "Het weer is in elk jaargetijde veranderlijk, dus neem een regenlaag mee. Prijzen stijgen doorgaans in de zomer en in weekeinden met grote sport- of muziekevenementen; vluchten midden in de week zijn in vergelijking vaak goedkoper.",
      ],
      points: [
        "Veel low-costprijzen bevatten alleen een kleine tas onder de stoel; vergelijk het totaal met handbagage of ruimbagage.",
        "Controleer apart de Ierse visumregels als je geen EU-burger bent en in Nederland woont.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לדבלין",
      paragraphs: [
        "אירלנד חברה באיחוד האירופי אך אינה חלק מאזור Schengen, לכן עם הנחיתה מאמסטרדם מתבצעת בדיקת דרכון או תעודת זהות גם לנוסעים מהולנד. אזרחי האיחוד האירופי זקוקים לדרכון תקף או לתעודת זהות לאומית תקפה. תושבי הולנד שאינם אזרחי האיחוד צריכים לבדוק בנפרד את כללי הוויזה האירלנדית; היתר ישיבה הולנדי אינו מאפשר כניסה לאירלנד באופן אוטומטי, גם לא כשמטיילים בתוך האיחוד.",
        "נמל התעופה של דבלין (DUB) נמצא כ־10 קילומטר מצפון למרכז העיר, ויש בו שני טרמינלים, T1 ו־T2. אוטובוסי שדה התעופה נוסעים למרכז העיר; כדאי להקצות כ־30 עד 45 דקות בהתאם לתנועה בכבישים. אירלנד מאחרת את הולנד בשעה אחת כל השנה ומשתמשת באירו.",
        "המזג האוויר משתנה בכל עונה, לכן הביאו שכבה עמידה לגשם בין אם אתם נוסעים בקיץ ובין אם בחורף. המחירים נוטים לעלות בקיץ ובסופי שבוע עם אירועי ספורט או מוזיקה גדולים; בהשוואה אליהם, טיסות באמצע השבוע זולות לרוב יותר.",
      ],
      points: [
        "מחירים רבים של חברות תעופה זולות כוללים רק תיק קטן מתחת למושב; השוו את הסכום הכולל עם תיק תא או תיק נבדק.",
        "בדקו את כללי הוויזה האירלנדית בנפרד אם אינכם אזרחי האיחוד האירופי ומתגוררים בהולנד.",
      ],
    },
  },
  "ams-to-lis": {
    en: {
      title: "Good to know: Amsterdam to Lisbon",
      paragraphs: [
        "Lisbon is built on steep hills, so comfortable shoes matter more than usual when walking between neighbourhoods. Summers are hot and the city is at its busiest in summer and around Easter; winters are mild in comparison. Spring and autumn are comfortable for exploring on foot and are often cheaper than the busiest periods.",
        "Lisbon Humberto Delgado Airport (LIS) sits about 7 km north of the centre. The Red line of the Lisbon metro connects the airport with the city; allow roughly 20 to 30 minutes for the journey between the airport and your accommodation in town.",
        "Mainland Portugal is one hour behind the Netherlands all year, is in the Schengen Area and uses the euro. If you are continuing beyond Lisbon, Porto is roughly three hours away by train.",
        "The Algarve is usually reached through Faro airport; from Lisbon, the journey to the Algarve takes roughly 2.5 to 3 hours by road or train.",
      ],
      points: [
        "Lisbon charges a municipal tourist tax on accommodation, paid at the accommodation itself.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى لشبونة",
      paragraphs: [
        "تُبنى لشبونة على تلال شديدة الانحدار، لذا يهمّ ارتداء حذاء مريح أكثر من المعتاد عند التجول بين أحياء المدينة سيراً على الأقدام. الصيف حار وتكون المدينة الأكثر ازدحاماً في الصيف وحول عيد الفصح، بينما الشتاء معتدل بالمقارنة؛ أما الربيع والخريف فأجواؤهما مريحة للاستكشاف وغالباً ما تكون الأسعار فيهما أقل من ذروة الموسم.",
        "يقع مطار لشبونة هومبرتو ديلغادو (LIS) على بُعد نحو 7 كم شمال المركز، ويربط الخط الأحمر لمترو لشبونة المطار بالمدينة؛ خصّص نحو 20 إلى 30 دقيقة للوصول من المطار إلى مكان إقامتك في وسط المدينة.",
        "تتأخر البرتغال القارية ساعة واحدة عن هولندا على مدار العام، وهي ضمن منطقة Schengen وتستخدم اليورو. وإذا كنت تتابع رحلتك إلى مدينة أخرى، فإن بورتو تبعد نحو ثلاث ساعات عن لشبونة بالقطار.",
        "أما Algarve فيُصل إليها عادةً عبر مطار فارو، ومن لشبونة يستغرق الوصول إليها نحو 2.5 إلى 3 ساعات براً أو بالقطار.",
      ],
      points: [
        "تفرض لشبونة ضريبة سياحية بلدية على الإقامة تُدفع في مكان الإقامة نفسه.",
        "يربط الخط الأحمر للمترو مطار LIS بالمدينة في نحو 20 إلى 30 دقيقة.",
        "ارتداء حذاء مريح مهم في لشبونة بسبب تلالها الشديدة الانحدار.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Lissabon",
      paragraphs: [
        "Lissabon is gebouwd op steile heuvels, dus comfortabele schoenen zijn belangrijker dan gewoonlijk als je tussen de wijken van de stad loopt. De zomers zijn heet en de stad is het drukst in de zomer en rond Pasen; de winters zijn daarentegen zacht. Lente en herfst zijn comfortabel en vaak goedkoper.",
        "Lisbon Humberto Delgado Airport (LIS) ligt ongeveer 7 km ten noorden van het centrum. De rode lijn van de Lissabonner metro verbindt de luchthaven met de stad; reken op ongeveer 20 tot 30 minuten voor de rit tussen de luchthaven en de stad.",
        "Portugal (vasteland) loopt het hele jaar één uur achter op Nederland, ligt in de Schengen-zone en gebruikt de euro.",
        "Voor een uitstap buiten de stad: Porto is ongeveer drie uur per trein van Lissabon verwijderd. De Algarve wordt meestal bereikt via de luchthaven van Faro; vanuit Lissabon duurt de reis ernaartoe ongeveer 2,5 tot 3 uur over de weg of per trein.",
      ],
      points: [
        "Lissabon rekent een gemeentelijke toeristenbelasting op accommodatie, betaald in de accommodatie zelf.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לליסבון",
      paragraphs: [
        "ליסבון בנויה על גבעות תלולות, לכן נעליים נוחות חשובות יותר מהרגיל כשמטיילים בין שכונות העיר ברגל, במיוחד כשיש הרבה עליות וירידות. הקיץ חם והעיר עמוסה ביותר בקיץ ובסביבות חג הפסחא, בעוד שהחורף מתון בהשוואה אליו; האביב והסתיו נוחים לטיול ברגל ולרוב גם זולים יותר מתקופות השיא.",
        "נמל התעופה ליסבון אומברטו דלגאדו (LIS) נמצא כ־7 קילומטר מצפון למרכז, וקו האדום של המטרו של ליסבון מחבר אותו עם העיר; כדאי להקצות כ־20 עד 30 דקות לנסיעה משדה התעופה עד מקום הלינה שלכם בעיר.",
        "פורטוגל היבשתית מאחרת את הולנד בשעה אחת כל השנה, נמצאת באזור Schengen ומשתמשת באירו. ואם אתם ממשיכים מעבר לליסבון, פורטו מרוחקת ממנה כשלוש שעות ברכבת.",
        "אם בכוונתכם לבקר באלגרבה, לרוב תגיעו אליה דרך נמל התעופה של פארו, ומליסבון הנסיעה אליה אורכת כ־2.5 עד 3 שעות בכביש או ברכבת, בהתאם לדרך שתבחרו.",
      ],
      points: [
        "ליסבון גובה מס תיירות עירוני על לינה, המשולם במקום הלינה עצמו.",
        "קו האדום של המטרו מחבר את נמל התעופה LIS עם העיר בכ־20 עד 30 דקות.",
        "נעליים נוחות חשובות במיוחד לטיול רגלי בליסבון בשל הגבעות התלולות.",
      ],
    },
  },
  "ams-to-ist": {
    en: {
      title: "Good to know: Amsterdam to Istanbul",
      paragraphs: [
        "Istanbul has two main airports, so check which one the offer uses before booking. Istanbul Airport (IST) is on the European side, far north-west of the centre, while Sabiha Gökçen (SAW) is on the Asian side and is used heavily by low-cost carriers. As the two airports sit on opposite sides of the city, the arrival airport matters for your onward journey.",
        "From Istanbul Airport, Havaist buses and metro line M11 connect to the city. Allow at least an hour to reach most central areas, and more in rush hour. Turkey is on UTC+3 all year: 2 hours ahead of the Netherlands in winter and 1 hour ahead in summer, as the Dutch clock changes between the two seasons.",
        "Summer is hot, while spring and autumn are milder. Religious holiday periods (Ramazan Bayramı and Kurban Bayramı) can raise demand and fares, and they move each year.",
      ],
      points: [
        "Entry rules depend on nationality and change from time to time; some nationalities need an e-Visa. Check the official website of the Turkish Ministry of Foreign Affairs.",
        "Istanbul Airport is large; if you have a connection, allow extra time.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى إسطنبول",
      paragraphs: [
        "لإسطنبول مطاران رئيسيان، لذا تحقق من المطار المذكور في العرض قبل الحجز: مطار إسطنبول (IST) في الجانب الأوروبي، بعيداً إلى الشمال الغربي من المركز، ومطار صبيحة كوكجن (SAW) في الجانب الآسيوي وتستخدمه شركات الطيران منخفضة التكلفة بكثافة. وبما أن المطارين يقعان على جانبي المدينة، يؤثر مطار الوصول في مسار انتقالك التالي.",
        "من مطار إسطنبول تصل حافلات Havaist وخط المترو M11 إلى المدينة، ويُستحسن تخصيص ساعة على الأقل للوصول من المطار إلى معظم المناطق المركزية، وأكثر في وقت الذروة. تركيا على التوقيت UTC+3 طوال العام: تتقدم بساعتين عن هولندا في الشتاء وبساعة واحدة في الصيف، إذ تتغير الساعة في هولندا بين الفصلين.",
        "الصيف حار، بينما الربيع والخريف أعتدل. قد ترفع فترات الأعياد الدينية (Ramazan Bayramı وKurban Bayramı) الطلب والأسعار، وتتغير مواعيدها من عام إلى آخر، لذا يُستحسن مراجعة تواريخها عند مقارنة الرحلات.",
      ],
      points: [
        "تعتمد قواعد الدخول على الجنسية وتتغير من حين لآخر، وقد يحتاج بعض الجنسيات إلى تأشيرة إلكترونية (e-Visa)؛ راجع الموقع الرسمي لوزارة الخارجية التركية.",
        "مطار إسطنبول كبير، لذا خصّص وقتاً إضافياً إذا كانت لديك رحلة رابط.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Istanboel",
      paragraphs: [
        "Istanboel heeft twee hoofdluchthavens, dus controleer vóór het boeken welke het aanbod gebruikt. Istanbul Airport (IST) ligt op de Europese kant, ver naar het noordwesten van het centrum, terwijl Sabiha Gökçen (SAW) op de Aziatische kant ligt en druk wordt gebruikt door low-costmaatschappijen. Omdat de luchthavens aan weerszijden van de stad liggen, is de aankomstluchthaven van belang voor je verdere reis.",
        "Vanaf Istanbul Airport verbinden Havaist-bussen en metrolijn M11 je met de stad. Reken op minstens een uur om de meeste centrale gebieden te bereiken, en langer in de spits. Turkije staat het hele jaar op UTC+3: 2 uur voor op Nederland in de winter en 1 uur in de zomer, omdat de klok in Nederland tussen beide seizoenen verandert.",
        "De zomer is heet, lente en herfst zijn zachter. Religieuze feestdagen (Ramazan Bayramı en Kurban Bayramı) kunnen de vraag en de prijzen opdrijven; hun data verschuiven elk jaar.",
      ],
      points: [
        "Inreisregels hangen af van je nationaliteit en veranderen van tijd tot tijd; sommige nationaliteiten hebben een e-Visa nodig. Controleer de officiële website van het Turkse ministerie van Buitenlandse Zaken.",
        "Istanbul Airport is groot; neem extra tijd als je een aansluiting hebt.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לאיסטנבול",
      paragraphs: [
        "לאיסטנבול שני שדות תעופה עיקריים, לכן בדקו כבר בשלב ההשוואה איזה מהם מופיע בהצעה לפני ההזמנה: נמל התעופה איסטנבול (IST) נמצא בצד האירופי, רחוק בכיוון צפון־מערב מהמרכז, ואילו סביחה גקצ'ן (SAW) נמצא בצד האסייתי ומשמש רבות חברות תעופה זולות. מאחר שהשדות נמצאים משני צדי העיר, שדה הנחיתה משפיע על המשך הדרך שלכם.",
        "מנמל התעופה איסטנבול אוטובוסי Havaist וקו המטרו M11 מחברים את הנמל עם העיר. הקצו לפחות שעה כדי להגיע מהנמל לרוב האזורים המרכזיים, ויותר בשעות העומס. טורקיה נמצאת ב־UTC+3 כל השנה: שעתיים לפני הולנד בחורף ושעה אחת בקיץ, מפני שהשעון בהולנד משתנה בין העונות.",
        "הקיץ חם, והאביב והסתיו מתונים יותר. תקופות חגים דתיים (Ramazan Bayramı ו־Kurban Bayramı) עשויות להעלות את הביקוש ואת המחירים, ומועדיהן משתנים מדי שנה, לכן כדאי לבדוק את התאריכים בעת השוואת טיסות.",
      ],
      points: [
        "כללי הכניסה תלויים באזרחות ומשתנים מדי פעם; חלק מהאזרחויות זקוקות ל־e-Visa. בדקו את האתר הרשמי של משרד החוץ הטורקי לפני ההזמנה כדי לוודא את הדרישות העדכניות.",
        "נמל התעופה איסטנבול גדול; אם יש לכם טיסת המשך, השאירו זמן נוסף לתנועה בתוך הנמל.",
      ],
    },
  },
  "lon-to-dxb": {
    en: {
      title: "Good to know: London to Dubai",
      paragraphs: [
        "London has five airports used for flights: Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN) and London City (LCY). The departure airport is shown in each offer and is worth checking, since the train or bus to the airport adds both cost and time. Heathrow Express to Paddington takes about 15 minutes, while Stansted Express takes about 45–50 minutes.",
        "The flight takes roughly 7 to 7.5 hours. Dubai is 4 hours ahead of London in winter and 3 hours ahead in summer, during UK summer time; the UAE does not change its clocks.",
        "Dubai International (DXB) has Terminals 1, 2 and 3; only Terminals 1 and 3 have Dubai Metro Red Line stations, so check the terminal on your ticket. Al Maktoum International (DWC) is a separate airport far outside the city and should not be confused with DXB.",
        "Summer is extremely hot and is the low season, often with cheaper fares; the cooler months, roughly November to March, are the busy season with higher fares. Dubai charges a Tourism Dirham fee on hotel stays, paid at the hotel.",
      ],
      points: [
        "Entry rules depend on the passport you hold; check the official UAE government website for current requirements.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: لندن إلى دبي",
      paragraphs: [
        "تخدم رحلات لندن خمسة مطارات: هيثرو (LHR)، وجاتويك (LGW)، وستانستد (STN)، ولوتون (LTN)، ولندن سيتي (LCY). يظهر مطار المغادرة في كل عرض، ومن المفيد التحقق منه لأن القطار أو الحافلة إلى المطار تضيف تكلفة ووقتاً. يستغرق قطار Heathrow Express إلى بادينغتون نحو 15 دقيقة، بينما يستغرق Stansted Express نحو 45 إلى 50 دقيقة.",
        "تستغرق الرحلة نحو 7 إلى 7.5 ساعة. تتقدم دبي بأربع ساعات عن لندن في الشتاء وبثلاث ساعات في الصيف (التوقيت الصيفي البريطاني)، ولا تغيّر الإمارات ساعاتها.",
        "يضم مطار دبي الدولي (DXB) المباني 1 و2 و3، ولا يتوقف الخط الأحمر لمترو دبي إلا عند المبنيين 1 و3، لذا تحقق من المبنى المكتوب على تذكرتك. أما مطار آل مكتوم الدولي (DWC) فهو مطار منفصل بعيد عن المدينة، فلا يختلط الأمر بينه وبين DXB.",
        "الصيف شديد الحرارة وهو موسم الركود، إذ تكون الأسعار فيه أقل غالباً؛ أما الأشهر الأكثر برودة من نحو نوفمبر إلى مارس فهي موسم الذروة بارتفاع الأسعار. تفرض دبي رسوماً باسم Tourism Dirham على الإقامة الفندقية تُدفع في الفندق.",
      ],
      points: [
        "تعتمد قواعد الدخول على نوع جواز السفر الذي تحمله؛ راجع الموقع الرسمي لحكومة الإمارات للمتطلبات الحالية.",
      ],
    },
    nl: {
      title: "Goed om te weten: Londen naar Dubai",
      paragraphs: [
        "Londen heeft vijf luchthavens voor vluchten: Heathrow (LHR), Gatwick (LGW), Stansted (STN), Luton (LTN) en London City (LCY). De vertrekluchthaven staat bij elk aanbod en is het controleren waard, want de trein of bus erheen kost extra tijd en geld. De Heathrow Express naar Paddington duurt ongeveer 15 minuten en de Stansted Express ongeveer 45 tot 50 minuten.",
        "De vlucht duurt ongeveer 7 tot 7,5 uur. Dubai loopt in de winter 4 uur voor op Londen en in de zomer 3 uur (tijdens de Britse zomertijd); de VAE verzet de klokken niet.",
        "Dubai International (DXB) heeft de Terminals 1, 2 en 3; de Rode Lijn van de Dubai Metro stopt alleen bij Terminal 1 en Terminal 3, dus controleer welke terminal op je ticket staat. Al Maktoum International (DWC) is een afzonderlijke luchthaven ver buiten de stad en mag niet met DXB worden verward.",
        "De zomer is extreem heet en is het laagseizoen, wanneer prijzen vaak lager zijn; de koelere maanden, ruwweg november tot maart, zijn het drukke seizoen met hogere prijzen. Dubai rekent een Tourism Dirham-heffing op hotelverblijven, betaald in het hotel.",
      ],
      points: [
        "Inreisregels hangen af van het paspoort dat je draagt; controleer de actuele eisen op de officiële website van de UAE-overheid.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: לונדון לדובאי",
      paragraphs: [
        "מלונדון יוצאות טיסות מחמישה שדות תעופה: הית'רו (LHR), גטוויק (LGW), סטנסטד (STN), לוטון (LTN) ולונדון סיטי (LCY). שדה המוצא מופיע בכל הצעה, וכדאי לבדוק אותו מראש משום שהנסיעה ברכבת או באוטובוס אליו מוסיפים עלות וזמן. Heathrow Express לפדינגטון אורך כ־15 דקות, ו־Stansted Express כ־45 עד 50 דקות.",
        "הטיסה נמשכת כ־7 עד 7.5 שעות. דובאי מקדימה את לונדון ב־4 שעות בחורף וב־3 שעות בקיץ (בשעון הקיץ הבריטי); איחוד האמירויות אינו משנה את השעון.",
        "נמל התעופה הבינלאומי של דובאי (DXB) כולל את הטרמינלים 1, 2 ו־3; הקו האדום של המטרו של דובאי עוצר בטרמינלים 1 ו־3 בלבד, לכן בדקו איזה טרמינל מופיע בכרטיס. נמל התעופה הבינלאומי אל מקטום (DWC) נמצא רחוק מחוץ לעיר ואין לבלבל בינו לבין DXB.",
        "הקיץ חם ביותר והוא עונת השפל, אז המחירים לרוב נמוכים יותר; החודשים הקרירים, כ־נובמבר עד מרץ, הם עונת השיא עם מחירים גבוהים יותר. דובאי גובה אגרת Tourism Dirham על שהייה בבתי מלון, המשולמת בבית המלון.",
      ],
      points: [
        "כללי הכניסה תלויים בדרכון שברשותכם; בדקו את הדרישות העדכניות באתר הרשמי של ממשלת איחוד האמירויות.",
      ],
    },
  },
  "ams-to-dxb": {
    en: {
      title: "Good to know: Amsterdam to Dubai",
      paragraphs: [
        "Dubai International (DXB) is one of the world's major connecting hubs, with onward flights to Asia, Africa and Australia, so many travellers use it as a stopover. Nonstop flights between Amsterdam and Dubai also exist, taking roughly 6.5 hours.",
        "A long connection can be used for a stopover, though whether you may leave the airport depends on your passport; check the official UAE government website before planning to go into the city.",
        "Dubai is 3 hours ahead of the Netherlands in winter and 2 hours ahead in summer, and the UAE does not change its clocks. Of DXB's three terminals, the Dubai Metro Red Line reaches Terminals 1 and 3, while Terminal 2 has no metro connection.",
        "Summer is extremely hot and is usually the cheaper season, while the cooler months, roughly November to March, are busier. Ramadan dates move each year, and opening hours and public etiquette change during the month, so check the dates before you book.",
      ],
      points: [
        "Hotel stays carry a Tourism Dirham fee, collected by the hotel.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى دبي",
      paragraphs: [
        "يُعد مطار دبي الدولي (DXB) من أهم مراكز الربط في العالم، إذ تنطلق منه رحلات متصلة إلى آسيا وأفريقيا وأستراليا، ولذلك يستخدمه كثير من المسافرين كمحطة توقف في طريقهم إلى وجهة أخرى. وتتوفر أيضاً رحلات مباشرة بين أمستردام ودبي، تستغرق نحو 6.5 ساعة.",
        "يمكن استغلال التوقف الطويل بين رحلتين للخروج من المطار، لكن جواز سفرك هو الذي يحدد ما إذا كان ذلك مسموحاً؛ لذا راجع الموقع الرسمي لحكومة الإمارات للتحقق من قواعد الدخول قبل التخطيط لدخول المدينة.",
        "تتقدم دبي بثلاث ساعات عن هولندا في الشتاء وبساعتين في الصيف، ولا تغيّر الإمارات ساعاتها على مدار العام. ويضم مطار DXB المباني 1 و2 و3، ويصل الخط الأحمر لمترو دبي إلى المبنيين 1 و3 فقط، بينما لا يوجد خط مترو إلى المبنى 2.",
        "الصيف شديد الحرارة وعادةً ما يكون الموسم الأقل تكلفة، بينما الأشهر الأكثر برودة من نحو نوفمبر إلى مارس أكثر ازدحاماً. وتتحرك مواعيد رمضان كل عام، وتتغير ساعات العمل والآداب العامة خلال هذا الشهر، لذا تحقق من المواعيد قبل الحجز.",
      ],
      points: [
        "تُفرض رسوم Tourism Dirham على الإقامة الفندقية في دبي، وتُحصّل من قِبل الفندق نفسه.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Dubai",
      paragraphs: [
        "Dubai International (DXB) is een van de belangrijkste overstaphubs ter wereld, met verbindingen naar Azië, Afrika en Australië; veel reizigers gebruiken de luchthaven dan ook als stopover onderweg naar elders. Er zijn ook nonstopvluchten tussen Amsterdam en Dubai, met een reistijd van ongeveer 6,5 uur.",
        "Een lange overstap kan als stopover dienen, maar of je de luchthaven mag verlaten hangt af van je paspoort. Controleer de inreisregels op de officiële website van de UAE-overheid voordat je de stad in wilt gaan.",
        "Dubai loopt in de winter 3 uur voor op Nederland en in de zomer 2 uur, en de VAE verzet de klokken niet. Van de drie terminals van DXB bereikt de Rode Lijn van de Dubai Metro alleen Terminal 1 en Terminal 3; Terminal 2 heeft geen aansluiting op de metro.",
        "De zomer is extreem heet en meestal het goedkopere seizoen, terwijl de koelere maanden, ruwweg november tot maart, drukker zijn. Ramadan valt elk jaar op andere data, en openingstijden en omgangsvormen veranderen in die maand; check de data vóór het boeken.",
      ],
      points: [
        "Voor hotelverblijven in Dubai geldt een Tourism Dirham-heffing, die door het hotel wordt geïnd.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לדובאי",
      paragraphs: [
        "נמל התעופה הבינלאומי של דובאי (DXB) נחשב לאחד ממרכזי המעבר הגדולים בעולם, עם טיסות המשך לאסיה, לאפריקה ולמדינות באוסטרליה, ולכן רבים משתמשים בו כעצירת ביניים בדרך ליעד אחר מחוץ לדובאי. בנוסף קיימות טיסות ישירות בין אמסטרדם לדובאי, הנמשכות כ־6.5 שעות.",
        "עצירה ארוכה בין שתי טיסות יכולה לשמש כשהייה קצרה בעיר, אך האם מותר לצאת משדה התעופה אל העיר תלוי בדרכון שברשותכם. בדקו את כללי הכניסה באתר הרשמי של ממשלת איחוד האמירויות לפני שמתכננים לצאת מהנמל ולבקר בעיר במהלך העצירה.",
        "דובאי מקדימה את הולנד ב־3 שעות בחורף וב־2 בקיץ, ואיחוד האמירויות אינו משנה את השעון כלל במהלך השנה. בנמל DXB שלושה טרמינלים: 1, 2 ו־3; הקו האדום של המטרו מגיע לטרמינלים 1 ו־3 בלבד, ולטרמינל 2 אין חיבור למטרו.",
        "הקיץ חם ביותר ולרוב זול יותר, בעוד שהחודשים הקרירים, כ־נובמבר עד מרץ, עמוסים יותר. תאריכי הרמדאן נעים מדי שנה, ובמהלך החודש משתנים שעות הפתיחה וכללי ההתנהגות הציבורית; לכן כדאי לבדוק את התאריכים מראש, עוד לפני ההזמנה.",
      ],
      points: [
        "על שהייה בבתי מלון בדובאי חלה אגרת Tourism Dirham, הנגבית בבית המלון עצמו.",
      ],
    },
  },
  "ams-to-cai": {
    en: {
      title: "Good to know: Amsterdam to Cairo",
      paragraphs: [
        "Most visitors to Egypt need a visa; options include an e-Visa and a visa on arrival. Check the official Egyptian e-visa portal or the nearest embassy for the option that applies to your passport. Passports are normally required to be valid for at least six months on arrival.",
        "Cairo International Airport (CAI) lies in the north-east of the city, roughly 15–20 km from the centre. It has several terminals, so check yours on the ticket, and allow an hour or more for heavy traffic into central Cairo. Sphinx International Airport (SPX) near the Giza pyramids is a separate airport with limited services; our search normally uses CAI.",
        "Nonstop flights operate on this route and take roughly four and a half hours. Egypt is generally one hour ahead of the Netherlands, though both change their clocks on slightly different dates, so the gap can briefly differ in spring and autumn.",
        "Summer is very hot; the cooler months, roughly October to April, are the usual tourist season. School holidays and the Eid periods tend to be busy for flights.",
      ],
      points: [
        "If you are carrying gifts or extra luggage, check the airline's checked-bag allowance and fees before booking, as they differ by airline.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: أمستردام إلى القاهرة",
      paragraphs: [
        "يحتاج معظم زوار مصر إلى تأشيرة، ومن الخيارات المتاحة تأشيرة إلكترونية (e-Visa) وتأشيرة عند الوصول. راجع بوابة التأشيرات الإلكترونية المصرية الرسمية أو أقرب سفارة لمعرفة الخيار الذي ينطبق على جواز سفرك. ويُشترط عادةً أن يكون جواز السفر صالحاً لمدة لا تقل عن ستة أشهر عند الوصول.",
        "يقع مطار القاهرة الدولي (CAI) في شمال شرق المدينة، على بُعد نحو 15 إلى 20 كم من المركز، وله عدة مبانٍ، فتحقق من المبنى المكتوب على تذكرتك. قد تكون حركة المرور كثيفة، لذا خصّص ساعة أو أكثر للوصول إلى وسط القاهرة. أما مطار سفنكس الدولي (SPX) قرب أهرامات الجيزة فهو مطار منفصل بخدمات محدودة، وعروض بحثنا تستخدم CAI عادةً.",
        "تُشغّل رحلات مباشرة على هذا المسار، وتستغرق نحو أربع ساعات ونصف. تتقدم مصر عموماً ساعة واحدة عن هولندا، لكن البلدين يغيّران الساعة في موعدين مختلفين قليلاً، فقد تختلف الفترة بينهما لفترة وجيزة في الربيع والخريف.",
        "الصيف شديد الحرارة، بينما الأشهر الأكثر برودة من نحو أكتوبر إلى أبريل هي موسم السياحة المعتاد. وتميل العطل المدرسية وفترات الأعياد إلى الزحام في الرحلات.",
      ],
      points: [
        "إذا كنت تحمل هدايا أو أمتعة إضافية، فتحقق من حصة الأمتعة المسجلة ورسومها لدى شركة الطيران قبل الحجز، فهي تختلف من شركة إلى أخرى.",
      ],
    },
    nl: {
      title: "Goed om te weten: Amsterdam naar Caïro",
      paragraphs: [
        "De meeste bezoekers aan Egypte hebben een visum nodig, met als opties een e-Visa en een visum bij aankomst. Controleer op het officiële Egyptische e-visaportaal of bij de dichtstbijzijnde ambassade welke optie voor jouw paspoort geldt. Een paspoort dat bij aankomst nog minstens zes maanden geldig is, is normaliter vereist.",
        "Cairo International Airport (CAI) ligt in het noordoosten van de stad, ongeveer 15 tot 20 km van het centrum. Er zijn meerdere terminals, dus kijk welke op je ticket staat; het verkeer kan zwaar zijn, reken op een uur of meer naar centraal Caïro. Sphinx International Airport (SPX) bij de piramiden van Giza is een aparte luchthaven met beperkte voorzieningen; onze zoekresultaten gebruiken doorgaans CAI.",
        "Op deze route vinden nonstopvluchten plaats, met een reistijd van ongeveer vier en een half uur. Egypte loopt over het algemeen één uur voor op Nederland, maar beide landen verzetten de klok op iets andere data, waardoor het verschil in het voor- en najaar kort kan afwijken.",
        "De zomer is erg heet; de koelere maanden, ruwweg oktober tot april, zijn het gebruikelijke toeristenseizoen. Schoolvakanties en Eid-perioden plegen druk te zijn voor vluchten.",
      ],
      points: [
        "Controleer bij de luchtvaartmaatschappij vóór het boeken de ruimbagagetoelage en eventuele kosten als je cadeaus of extra bagage meeneemt; die verschillen per maatschappij.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: אמסטרדם לקהיר",
      paragraphs: [
        "רוב המבקרים במצרים זקוקים לוויזה, ואפשרויותיה כוללות e-Visa וויזה עם ההגעה. בדקו בפורטל הוויזות האלקטרוני הרשמי של מצרים או בשגרירות הקרובה איזו אפשרות חלה על הדרכון שלכם. דרכון תקף לפחות שישה חודשים בהגעה נדרש בדרך כלל.",
        "נמל התעופה הבינלאומי של קהיר (CAI) שוכן בצפון־מזרח העיר, כ־15 עד 20 קילומטר מהמרכז, ויש בו מספר טרמינלים, לכן בדקו את הטרמינל שמופיע בכרטיס. התנועה עשויה להיות כבדה, אז הקצו שעה או יותר להגעה למרכז קהיר. נמל התעופה הבינלאומי ספינקס (SPX) ליד פירמידות גיזה הוא נמל נפרד עם שירותים מוגבלים, וההצעות בחיפוש שלנו משתמשות בדרך כלל ב־CAI.",
        "במסלול הזה פועלות טיסות ישירות, הנמשכות כ־4.5 שעות. מצרים מקדימה בדרך כלל את הולנד בשעה אחת, אך שתי המדינות מחליפות את השעון בתאריכים שונים במקצת, לכן הפער עשוי להיות שונה לזמן קצר באביב ובסתיו.",
        "הקיץ חם מאוד, והחודשים הקרירים, כ־אוקטובר עד אפריל, הם עונת התיירות הרגילה. חופשות בתי הספר ותקופות העיד נוטות להיות עמוסות בטיסות.",
      ],
      points: [
        "אם אתם נושאים מתנות או מטען נוסף, בדקו אצל חברת התעופה לפני ההזמנה את מכסת המטען הנבדק ואת התשלומים הנוספים, שכן הם שונים בין חברות.",
      ],
    },
  },
  "dxb-to-bkk": {
    en: {
      title: "Good to know: Dubai to Bangkok",
      paragraphs: [
        "Visa and entry rules for Thailand depend on the nationality of your passport, not on where you live. Many passengers flying from Dubai are residents holding passports from other countries, so check the rules for the passport you actually travel with.",
        "Passports must normally be valid for at least six months on arrival. The online arrival card (TDAC) and the length of visa-free stay have changed in recent years; check the official Thai websites before you book.",
        "The flight takes roughly 6 hours, and Bangkok is 3 hours ahead of Dubai all year; neither place changes its clocks. Baggage rules differ widely between full-service and low-cost carriers, so compare the total with a bag rather than the base fare.",
        "Flights normally land at Suvarnabhumi (BKK); Bangkok's second airport, Don Mueang (DMK), is used mostly by low-cost and regional airlines, so check the airport named in the offer.",
      ],
      points: [
        "Fares are generally higher in the cooler, drier months from about November to February, while the rainy season, roughly May to October, is often cheaper.",
        "Dubai International (DXB) spans Terminals 1, 2 and 3; a Dubai Metro Red Line stop serves Terminals 1 and 3, but not Terminal 2.",
      ],
    },
    ar: {
      title: "ما يحسن معرفته: دبي إلى بانكوك",
      paragraphs: [
        "تعتمد قواعد التأشيرة والدخول إلى تايلاند على جنسية جواز السفر، لا على مكان الإقامة. وكثير ممن يسافرون من دبي هم مقيمون يحملون جوازات سفر من دول أخرى، لذا تحقق من القواعد الخاصة بجواز السفر الذي تسافر به فعلياً.",
        "يُشترط عادةً أن تكون جوازات السفر صالحة لمدة لا تقل عن ستة أشهر عند الوصول إلى تايلاند. وقد تغيّرت بطاقة الوصول الإلكترونية (TDAC) ومدة الإقامة بدون تأشيرة في السنوات الأخيرة، لذا راجع المواقع الرسمية التايلاندية قبل الحجز.",
        "تستغرق الرحلة نحو 6 ساعات، وتتقدم بانكوك بثلاث ساعات عن دبي على مدار العام، ولا تغيّر أي منهما ساعاتها. وتختلف قواعد الأمتعة اختلافاً كبيراً بين شركات الطيران الكاملة الخدمة ومنخفضة التكلفة، لذا قارن التكلفة الإجمالية مع حقيبة بدلاً من الأجرة الأساسية وحدها.",
        "تهبط رحلات هذا المسار عادةً في سوفارنابومي (BKK)، أما دون موانغ (DMK) فهو المطار الثاني في بانكوك وتستخدمه أساساً شركات الطيران منخفضة التكلفة والإقليمية؛ تحقق من المطار المذكور في العرض.",
      ],
      points: [
        "تكون الأسعار أعلى عموماً في الأشهر الأكثر برودة وجفافاً من نحو نوفمبر إلى فبراير، بينما موسم الأمطار من نحو مايو إلى أكتوبر غالباً ما يكون أقل تكلفة.",
        "يضم مطار دبي الدولي (DXB) المباني 1 و2 و3، ويصل الخط الأحمر لمترو دبي إلى المبنيين 1 و3 دون المبنى 2.",
      ],
    },
    nl: {
      title: "Goed om te weten: Dubai naar Bangkok",
      paragraphs: [
        "Visum- en inreisregels voor Thailand hangen af van de nationaliteit van je paspoort, niet van je woonplaats. Veel reizigers vanuit Dubai zijn inwoners met een paspoort uit een ander land, dus controleer de regels voor het paspoort waarmee je daadwerkelijk reist.",
        "Paspoorten moeten bij aankomst in Thailand normaliter nog minstens zes maanden geldig zijn. De online aankomstkaart (TDAC) en de duur van het verblijf zonder visum zijn de afgelopen jaren gewijzigd; raadpleeg de officiële Thaise websites vóór het boeken.",
        "De vlucht duurt ongeveer 6 uur en Bangkok loopt het hele jaar 3 uur voor op Dubai; geen van beide verzet de klokken. De bagageregels verschillen sterk tussen full-service- en low-costmaatschappijen, dus vergelijk het totaal met een tas in plaats van alleen de basisprijs.",
        "Vluchten op deze route landen doorgaans op Suvarnabhumi (BKK); Bangkok's tweede luchthaven, Don Mueang (DMK), wordt vooral gebruikt door low-cost- en regionale maatschappijen. Controleer welke luchthaven in het aanbod staat.",
      ],
      points: [
        "In de koelere, drogere maanden van ongeveer november tot februari zijn de prijzen over het algemeen hoger; het regenseizoen, ruwweg mei tot oktober, is vaak goedkoper.",
        "Dubai International (DXB) heeft Terminals 1, 2 en 3; de Rode Lijn van de Dubai Metro houdt halt bij Terminal 1 en 3, maar niet bij Terminal 2.",
      ],
    },
    he: {
      title: "כדאי לדעת לפני ההזמנה: דובאי לבנגקוק",
      paragraphs: [
        "כללי הוויזה והכניסה לתאילנד תלויים באזרחות שעל הדרכון, לא במקום המגורים. רבים מהנוסעים מדובאי הם תושבים המחזיקים בדרכונות של מדינות אחרות, לכן בדקו את הכללים לגבי הדרכון שתטיילו איתו בפועל.",
        "בהגעה לתאילנד דרכונים נדרשים בדרך כלל להיות תקפים לפחות שישה חודשים. כרטיס ההגעה המקוון (TDAC) ומשך השהייה ללא ויזה השתנו בשנים האחרונות; בדקו את האתרים הרשמיים התאילנדיים לפני ההזמנה.",
        "הטיסה אורכת כ־6 שעות, ובנגקוק מקדימה את דובאי ב־3 שעות כל השנה; שתיהן אינן משנות את השעון. כללי המטען שונים מאוד בין חברות תעופה מלאות שירות לחברות זולות, לכן השוו את הסכום הכולל עם מטען ולא רק את המחיר הבסיסי.",
        "טיסות במסלול הזה נוחתות בדרך כלל בסוברנבומי (BKK); שדה התעופה השני של בנגקוק, דון מואנג (DMK), משמש בעיקר חברות זולות ואזוריות, אז בדקו איזה שדה מופיע בהצעה.",
      ],
      points: [
        "המחירים גבוהים בדרך כלל בחודשים הקרירים והיבשים, מנובמבר בערך עד פברואר, ואילו עונת הגשמים, כ־מאי עד אוקטובר, זולה לרוב יותר.",
        "נמל התעופה הבינלאומי של דובאי (DXB) כולל את הטרמינלים 1, 2 ו־3; הקו האדום של המטרו עוצר בטרמינלים 1 ו־3, ולא בטרמינל 2.",
      ],
    },
  },
};
