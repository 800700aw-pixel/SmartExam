/**
 * High-accuracy Multilingual (Hindi/Devanagari & English) to Authentic Urdu Translation Engine.
 * Provides authentic, natural Urdu text (اردو زبان) for Haj, Islamic, Administrative, Medical,
 * Logistics, and CBT Examination questions without character-by-character transliteration distortion.
 */

// 1. English to Urdu Common Dictionary & Terminology
const ENGLISH_TO_URDU_MAP: Record<string, string> = {
  // Common Exam & CBT Phrasing
  'what is the age requirement for pilgrims to be accompanied by a companion/mehram in haj 2025-2026':
    'حج 2025-2026 میں عازمین کے لیے محرم / ساتھی کے ہمراہ سفر کرنے کی عمر کی شرط کیا ہے؟',
  'what is the age requirement for pilgrims to be accompanied by a companion/mehram':
    'عازمین کے لیے محرم / ساتھی کے ہمراہ سفر کرنے کی عمر کی شرط کیا ہے؟',
  'what is the age requirement': 'عمر کی شرط / حد کیا ہے',
  'which body is responsible for coordinating and conducting the haj pilgrimage from india':
    'ہندوستان سے سفرِ حج کے انعقاد اور رہنمائی کے لیے کون سا ادارہ ذمہ دار ہے؟',
  'which body is responsible for conducting the haj pilgrimage from india':
    'ہندوستان سے سفرِ حج کے انعقاد کا ذمہ دار کون سا ادارہ ہے؟',
  'which body is responsible': 'کون سا ادارہ ذمہ دار ہے',
  'who is responsible': 'کون ذمہ دار ہے',
  'what is the': 'کیا ہے',
  'which of the following': 'مندرجہ ذیل میں سے کون سا',
  'which is the': 'کون سا ہے',
  'what is the primary': 'بنیادی کیا ہے',
  'what is the full form of': 'کا مکمل نام / مخفف کیا ہے',
  'full form of': 'کا مکمل نام',
  'stands for': 'کا مخفف ہے',
  'according to': 'کے مطابق',
  'as per': 'کے بموجب / کے مطابق',
  'how many': 'کتنے / کتنی',
  'how much': 'کتنا / کتنی',
  'where is': 'کہاں واقع ہے',
  'when is': 'کب ہوتا ہے',
  'in which': 'کس میں',
  'in which year': 'کس سال میں',
  'in which city': 'کس شہر میں',
  'who was': 'کون تھے / کون تھیں',
  'who is': 'کون ہے',
  'why is': 'کیوں ہے',
  'what are the': 'کیا ہیں',
  'what documents must accompany a medical or death refund claim':
    'طبی بنیادوں پر یا وفات کی صورت میں رقم کی واپسی (ریفنڈ) کے لیے کون سے دستاویزات لازمی ہیں؟',
  'what documents must accompany': 'کون سے دستاویزات ساتھ منسلک کرنا لازمی ہیں',
  'what documents are required': 'کون سے دستاویزات درکار ہیں',
  'where is an online payment refund disbursed':
    'آن لائن ادائیگی کی صورت میں رقم کی واپسی (ریفنڈ) کہاں بھیجی جاتی ہے؟',
  'if payment was made online, where will the refund be credited':
    'اگر ادائیگی آن لائن کی گئی ہو تو رقم کی واپسی (ریفنڈ) کہاں جمع ہوگی؟',
  'if payment was made online': 'اگر ادائیگی آن لائن کی گئی ہو',
  'where will the refund be credited': 'تو رقم کی واپسی (ریفنڈ) کہاں جمع ہوگی',
  'all of the above': 'مندرجہ بالا تمام (All of the above)',
  'none of the above': 'ان میں سے کوئی نہیں (None of the above)',
  'both a and b': 'A اور B دونوں',
  'both b and c': 'B اور C دونوں',
  'both a and c': 'A اور C دونوں',
  'only a': 'صرف A',
  'only b': 'صرف B',
  'only c': 'صرف C',
  'only d': 'صرف D',
  'correct answer': 'صحیح جواب',
  'incorrect answer': 'غلط جواب',
  'true': 'درست / صحیح (True)',
  'false': 'غلط / نا درست (False)',
  'mandatory': 'لازمی / ضروری',
  'optional': 'اختیاری',
  'prohibited': 'ممنوع / حرام',
  'permitted': 'جائز / مباح',
  'years and above': 'سال اور اس سے زائد',
  'years': 'سال',
  'days': 'دن',
  'hours': 'گھنٹے',
  'weeks': 'ہفتے',
  'months': 'مہینے',
  'rupees': 'روپے',
  'percent': 'فیصد',
  'percentage': 'فیصد',
  'pay-in-slips only': 'صرف ادائیگی کی رسید (Pay-in-slips only)',
  'medical or death certificate only': 'صرف میڈیکل یا ڈیتھ سرٹیفکیٹ (تصدیق نامہ وفات)',
  'both pay-in-slips and medical/death certificate with cancelled cheque': 'بینک پے ان سلپ اور میڈیکل / ڈیتھ سرٹیفکیٹ مع کینسل چیک دونوں',
  'both pay-in-slips and medical/death certificate': 'بینک پے ان سلپ اور میڈیکل / ڈیتھ سرٹیفکیٹ دونوں',
  'both pay-in-slips & certificates': 'بینک پے ان سلپ اور تصدیق نامہ دونوں (Both pay-in-slips & certificates)',
  'no documents required': 'کسی دستاویز کی ضرورت نہیں',
  'to the pilgrim\'s bank account': 'عازمِ حج کے بینک اکاؤنٹ میں',
  'to the source from where payment was made': 'اسی کھاتے / اکاؤنٹ میں جہاں سے ادائیگی کی گئی تھی',
  'to the original source/account from where payment was initiated': 'اسی کھاتے / ذریعہ میں جہاں سے آن لائن ادائیگی کی گئی تھی',
  'to the travel agency': 'ٹریول ایجنسی کو',
  'no refund for online payments': 'آن لائن ادائیگی پر کوئی ریفنڈ نہیں',

  // Haj & Islamic Terminology
  'haj': 'حج',
  'hajj': 'حج',
  'umrah': 'عمرہ',
  'pilgrim': 'عازمِ حج',
  'pilgrims': 'عازمینِ حج',
  'haji': 'حاجی',
  'hajis': 'حجاج کرام',
  'companion': 'ساتھی / محرم',
  'mehram': 'محرم',
  'without mehram': 'بغیر محرم (LWM)',
  'ladies without mehram': 'خواتین بغیر محرم (LWM)',
  'makkah': 'مکہ مکرمہ',
  'makkah mukarramah': 'مکہ مکرمہ',
  'madinah': 'مدینہ منورہ',
  'madinah munawwarah': 'مدینہ منورہ',
  'mina': 'منیٰ',
  'arafat': 'عرفات',
  'muzdalifah': 'مزدلفہ',
  'jamarat': 'جمرات',
  'rami': 'رمی',
  'rami jamarat': 'رمی جمرات',
  'stoning of the devil': 'رمی جمرات (شیطان کو کنکریاں مارنا)',
  'tawaf': 'طواف',
  'tawaf al-ifadah': 'طواف افاضہ / طواف زیارت',
  'tawaf-e-ziyarat': 'طواف زیارت',
  'tawaf-e-wida': 'طواف وداع (الوداعی طواف)',
  'tawaf-e-qudoom': 'طواف قدوم',
  'sai': 'سعی',
  'sayee': 'سعی',
  'ihram': 'احرام',
  'meeqat': 'میقات',
  'miqat': 'میقات',
  'dhul hulaifah': 'ذوالحلیفہ (ابیار علی)',
  'yalamlam': 'یلملم',
  'qarn al-manazil': 'قرن المنازل (السیل الکبیر)',
  'dhat irq': 'ذات عرق',
  'juhfah': 'جحفہ',
  'ziyarat': 'زیارت',
  'qurbani': 'قربانی / ہدی',
  'hady': 'ہدی / قربانی',
  'halq': 'حلق (سر منڈوانا)',
  'taqseer': 'تقصیر (بال ترشوانا)',
  'safa': 'صفا',
  'marwah': 'مروہ',
  'safa and marwah': 'صفا اور مروہ',
  'zamzam': 'زمزم',
  'water of zamzam': 'آبِ زمزم',
  'masjid al-haram': 'مسجد الحرام',
  'masjid an-nabawi': 'مسجد نبوی ﷺ',
  'masjid-e-nabwi': 'مسجد نبوی ﷺ',
  'masjid quba': 'مسجد قبا',
  'masjid-e-quba': 'مسجد قبا',
  'masjid al-qiblatayn': 'مسجد قبلتین',
  'qibla': 'قبلہ',
  'kaaba': 'کعبہ شریف',
  'holy kaaba': 'خانہ کعبہ',
  'khana-e-kaaba': 'خانہ کعبہ',
  'hajar al-aswad': 'حجر اسود',
  'black stone': 'حجر اسود',
  'maqam-e-ibrahim': 'مقام ابراہیم',
  'hateem': 'حطیم (حجر اسماعیل)',
  'rukn-e-yamani': 'رکن یمانی',
  'kiswa': 'غلاف کعبہ (کسوہ)',
  'nusuk': 'نسک',
  'nusuk app': 'نسک ایپ',
  'haj suvidha': 'حج سوودھا',
  'haj suvidha app': 'حج سُوودھا ایپ',

  // Administrative Bodies & Roles
  'state haj inspector': 'اسٹیٹ حج انسپکٹر (SHI)',
  'haj inspector': 'حج انسپکٹر',
  'shi': 'اسٹیٹ حج انسپکٹر (SHI)',
  'aho': 'اسسٹنٹ حج آفیسر (AHO)',
  'assistant haj officer': 'اسسٹنٹ حج آفیسر (AHO)',
  'haj officer': 'حج آفیسر (HO)',
  'coordinator': 'کوآرڈینیٹر',
  'haj committee': 'حج کمیٹی',
  'haj committee of india': 'حج کمیٹی آف انڈیا (HCoI)',
  'hcoi': 'حج کمیٹی آف انڈیا (HCoI)',
  'state haj committee': 'اسٹیٹ حج کمیٹی (SHC)',
  'shc': 'اسٹیٹ حج کمیٹی (SHC)',
  'ministry of minority affairs': 'وزارت اقلیتی امور (MoMA)',
  'moma': 'وزارت اقلیتی امور (MoMA)',
  'ministry of external affairs': 'وزارت خارجہ (MEA)',
  'mea': 'وزارت خارجہ (MEA)',
  'ministry of civil aviation': 'وزارت شہری ہوا بازی (MoCA)',
  'moca': 'وزارت شہری ہوا بازی (MoCA)',
  'saudi arabia': 'سعودی عرب',
  'kingdom of saudi arabia': 'مملکت سعودی عرب (KSA)',
  'saudi ministry of hajj and umrah': 'سعودی وزارت حج و عمرہ (MoHU)',
  'consulate general of india': 'قونصل خانہ ہند (CGI جدہ)',
  'cgi jeddah': 'قونصل خانہ ہند، جدہ (CGI Jeddah)',
  'embassy of india': 'سفارت خانہ ہند (ریاض)',
  'jeddah': 'جدہ',
  'madinah airport': 'مدینہ ایئرپورٹ',
  'jeddah airport': 'جدہ ایئرپورٹ',
  'king abdulaziz international airport': 'کنگ عبدالعزیز انٹرنیشنل ایئرپورٹ جدہ (KAIA)',
  'embarkation point': 'روانگی کا ہوائی اڈہ (Embarkation Point)',
  'embarkation points': 'روانگی کے مراکز (Embarkation Points)',
  'rubath': 'رباط (Rubath)',
  'maktab': 'مکتب (Maktab)',
  'muallim': 'معلم (Muallim)',
  'mashair': 'مشاعر مقدسہ (منیٰ، عرفات، مزدلفہ)',
  'tashreeq': 'ایامِ تشریق (11، 12، 13 ذوالحجہ)',
  'days of tashreeq': 'ایامِ تشریق (11، 12، 13 ذوالحجہ)',

  // Medical & Logistics
  'vaccination': 'ٹیکہ کاری / ویکسینیشن',
  'polio': 'پولیو (OPV / IPV)',
  'meningitis': 'میننجائٹس (گردن توڑ بخار کا ٹیکہ)',
  'meningococcal': 'میننجوکوکل ویکسین',
  'yellow fever': 'پیلے بخار کی ویکسین (Yellow Fever)',
  'seasonal influenza': 'موسمی فلو کا ٹیکہ (Flu Vaccine)',
  'first aid': 'ابتدائی طبی امداد (First Aid)',
  'medical center': 'طبی مرکز / ہیلتھ سینٹر',
  'hospital': 'ہسپتال',
  'doctor': 'ڈاکٹر / طبیب',
  'ambulance': 'ایمبولینس',
  'emergency': 'ہنگامی صورت حال (Emergency)',
  'lost and found': 'گمشدہ افراد اور اشیاء کا شعبہ (Lost & Found)',
  'luggage': 'سامان / بیگیج',
  'baggage': 'سامان / بیگیج',
  'passport': 'پاسپورٹ',
  'visa': 'ویزا',
  'flight': 'پرواز / فلائٹ',
  'bus transport': 'بس ٹرانسپورٹ',
  'haramain train': 'حرمین ہائی اسپیڈ ریلوے',
  'wristband': 'شناختی کلائی بینڈ (Wristband)',
  'qurrah': 'قرعہ اندازی (Qurrah / Lottery)',
  'deputation': 'ڈیپوٹیشن (سرکاری ڈیلیگیشن)',
  'ratio': 'تناسب (Ratio)',
  'quota': 'کوٹہ (Quota)',
  'circular': 'سرکلر / حکمنامہ',
  'guidelines': 'رہنما خطوط / ہدایات',
  'instructions': 'ہدایات',
  'rules': 'قواعد و ضوابط',
  'duties': 'فرائض و ذمہ داریاں',
  'responsibilities': 'ذمہ داریاں',
  'cancellation': 'منسوخی',
  'refund': 'رقم کی واپسی (ریفنڈ)',
  'death': 'وفات / انتقال',
  'medical board': 'میڈیکل بورڈ',
  'certificate': 'سرٹیفکیٹ / تصدیق نامہ',
};

// 2. Comprehensive Hindi/Devanagari to Authentic Urdu Vocabulary & Administrative Dictionary
const HINDI_TO_URDU_DICTIONARY: Record<string, string> = {
  // Complex Multi-word Sentences & Patterns (Ordered longest first)
  'चिकित्सा रद्दीकरण या मृत्यु के मामले में धनवापसी के लिए कौन से दस्तावेज आवश्यक हैं?':
    'طبی بنیادوں پر منسوخی یا وفات کی صورت میں رقم کی واپسی (ریفنڈ) کے لیے کون سے دستاویزات لازمی ہیں؟',
  'चिकित्सा रद्दीकरण या मृत्यु के मामले में धनवापसी के लिए कौन से दस्तावेज आवश्यक हैं':
    'طبی بنیادوں پر منسوخی یا وفات کی صورت میں رقم کی واپسی (ریفنڈ) کے لیے کون سے دستاویزات لازمی ہیں؟',
  'चिकित्सा रद्दीकरण या मृत्यु के मामले में': 'طبی بنیادوں پر منسوخی یا وفات کی صورت میں',
  'गंभीर बीमारी या मृत्यु के कारण विशेष रद्दीकरण छूट के अंतर्गत कौन से परिवार के सदस्य आते हैं?':
    'شدید بیماری یا وفات کے باعث خصوصی منسوخی رعایت کے تحت خاندان کے کون سے افراد شامل ہیں؟',
  'गंभीर बीमारी या मृत्यु के कारण विशेष रद्दीकरण छूट': 'شدید بیماری یا وفات کے باعث خصوصی منسوخی رعایت',
  'गंभीर बीमारी या मृत्यु के कारण रद्दीकरण पर इनमें से कौन सा नियम लागू नहीं होता?':
    'شدید بیماری یا وفات کے سبب منسوخی پر ان میں سے کون سا قاعدہ لاگو نہیں ہوتا؟',
  'गंभीर बीमारी या मृत्यु के कारण': 'شدید بیماری یا وفات کے سبب',
  'गंभीर बीमारी या मृत्यु': 'شدید بیماری یا وفات',
  'रद्दीकरण अनुरोध स्वीकृत होने के बाद धनवापसी (Refund) प्रक्रिया में सामान्यतः कितना समय लगता है?':
    'منسوخی کی درخواست منظور ہونے کے بعد ریفنڈ کے عمل میں عام طور پر کتنا وقت لگتا ہے؟',
  'रद्दीकरण अनुरोध स्वीकृत होने के बाद धनवापसी': 'منسوخی کی درخواست منظور ہونے کے بعد ریفنڈ',
  'धनवापसी (Refund) प्रक्रिया में सामान्यतः कितना समय लगता है?': 'رقم کی واپسی (ریفنڈ) کے عمل میں عام طور پر کتنا وقت لگتا ہے؟',
  'धनवापसी (Refund) प्रक्रिया': 'رقم کی واپسی (ریفنڈ) کا عمل',
  'यदि रद्दीकरण (Cancellation) 18.02.2025 तक किया जाता है, तो कटौती की जाने वाली धनराशि क्या होगी?':
    'اگر منسوخی (Cancellation) 18.02.2025 تک کی جائے، تو کٹوتی کی جانے والی رقم کیا ہوگی؟',
  'यदि रद्दीकरण प्रस्थान से 72 घंटे से कम समय पहले होता है तो कटौती क्या होगी?':
    'اگر منسوخی روانگی سے 72 گھنٹے سے کم وقت پہلے ہو تو کٹوتی کیا ہوگی؟',
  '19.02.2025 से 18.04.2025 के बीच रद्दीकरण कराने पर कितनी राशि की कटौती होगी?':
    '19.02.2025 سے 18.04.2025 کے درمیان منسوخی پر کتنی رقم کی کٹوتی ہوگی؟',
  'कानूनी कार्रवाई, गिरफ्तारी, निष्कासन (Deportation) और यात्रा रद्दीकरण': 'قانونی کارروائی، گرفتاری، ملک بدری اور سفر کی منسوخی',
  'सऊदी कानून के तहत कानूनी कार्रवाई, गिरफ्तारी, निष्कासन (Deportation) और यात्रा रद्दीकरण':
    'سعودی قانون کے تحت قانونی کارروائی، گرفتاری، ملک بدری اور سفر کی منسوخی',
  'कानूनी कार्रवाई और हज यात्रा की रद्दीकरण हो सकता है': 'قانونی کارروائی اور سفرِ حج کی منسوخی ہو سکتی ہے',
  'एक बार रद्दीकरण चिह्नित होने के बाद, क्या इसे वापस लिया जा सकता है?': 'ایک بار منسوخی درج ہو جانے کے بعد کیا اسے واپس لیا جا سکتا ہے؟',
  'एक बार रद्दीकरण चिह्नित होने के बाद': 'ایک بار منسوخی درج ہو جانے کے بعد',
  'क्या इसे वापस लिया जा सकता है?': 'کیا اسے واپس لیا جا سکتا ہے؟',
  'एक बार रद्दीकरण दर्ज होने के बाद इसे किसी भी आधार पर वापस नहीं लिया जा सकता':
    'ایک بار منسوخی درج ہو جانے کے بعد اسے کسی بھی بنیاد پر واپس نہیں لیا جا سکتا۔',
  'किसी भी आधार पर वापस नहीं लिया जा सकता': 'کسی بھی بنیاد پر واپس نہیں لیا جا سکتا',
  'पेनल्टी के साथ रद्दीकरण वापसी संभव है': 'جرمانے کے ساتھ منسوخی واپس لینا ممکن ہے',
  'यह रद्दीकरण के कारण पर निर्भर करता है': 'یہ منسوخی کی وجہ پر منحصر ہے',
  'कवर प्रमुख का बैंक खाता सक्रिय व DBT/NEFT सक्षम होना चाहिए ताकि अतिरिक्त राशि या रद्दीकरण का रिफंड बिना रुकावट सीधे खाते में पहुंच सके।':
    'سربراہِ کور کا بینک اکاؤنٹ فعال ہونا لازمی ہے تاکہ اضافی رقم یا منسوخی کا ریفنڈ بغیر کسی رکاوٹ کے براہِ راست اکاؤنٹ میں پہنچ سکے۔',
  'कवर प्रमुख का बैंक खाता': 'کور ہیڈ (سربراہِ کور) کا بینک اکاؤنٹ',
  'अतिरिक्त राशि या रद्दीकरण का रिफंड': 'اضافی رقم یا منسوخی کا ریفنڈ',
  'सीधे खाते में पहुंच सके': 'براہِ راست اکاؤنٹ میں پہنچ سکے',
  'बिना रुकावट': 'بغیر کسی رکاوٹ کے',
  'हज 2025 रद्दीकरण नीति के अनुसार': 'حج 2025 منسوخی پالیسی کے مطابق',
  'प्रशासनिक कटौती होती है': 'انتظامی کٹوتی ہوتی ہے',
  'प्रशासनिक कटौती': 'انتظامی کٹوتی',
  'प्रस्थान से 72 घंटे से कम समय पहले': 'روانگی سے 72 گھنٹے سے کم وقت پہلے',
  'इनमें से कौन सा नियम लागू नहीं होता?': 'ان میں سے کون سا قاعدہ لاگو نہیں ہوتا؟',
  'रद्दीकरण या अतिरिक्त कोटा मिलने पर रिक्तियों को भरने के लिए इसे क्रमिक क्रम (Serial Order) में बनाए रखा जाता है':
    'منسوخی یا اضافی کوٹہ ملنے پر خالی نشستوں کو پر کرنے کے لیے اسے ترتیب وار نمبر (Serial Order) میں برقرار رکھا جاتا ہے۔',
  'क्रमिक क्रम (Serial Order)': 'ترتیب وار نمبر (Serial Order)',
  'रिक्तियों को भरने के लिए': 'خالی نشستوں کو پر کرنے کے لیے',
  'बनाए रखा जाता है': 'برقرار رکھا جاتا ہے',
  'HCoI की आधिकारिक वेबसाइट या हज सुविधा ऐप (Haj Suvidha App) के माध्यम से ऑनलाइन रद्दीकरण (Cancellation) का आवेदन करें':
    'HCoI کی سرکاری ویب سائٹ یا حج سُوودھا ایپ کے ذریعے آن لائن منسوخی (Cancellation) کی درخواست دیں۔',
  'हज सुविधा ऐप (Haj Suvidha App)': 'حج سُوودھا ایپ (Haj Suvidha App)',
  'हज सुविधा ऐप': 'حج سُوودھا ایپ',
  'हज सुविधा ॲप': 'حج سُوودھا ایپ',
  'आधिकारिक वेबसाइट': 'سرکاری ویب سائٹ',
  'रद्दीकरण हेतु निर्धारित प्रपत्र में राज्य हज समिति को मूल चालान के साथ लिखित आवेदन देना होता है।':
    'منسوخی کے لیے مقررہ فارم میں اسٹیٹ حج کمیٹی کو اصل چالان کے ساتھ تحریری درخواست دینا ہوتی ہے۔',
  'रद्दीकरण हेतु निर्धारित प्रपत्र में': 'منسوخی کے لیے مقررہ فارم میں',
  'लिखित आवेदन देना होता है': 'تحریری درخواست جمع کرانی ہوتی ہے',
  'मूल चालान के साथ': 'اصل چالان کے ساتھ',
  'निर्धारित प्रपत्र में': 'مقررہ فارم میں',
  'बैंक रसीद/पे-इन-स्लिप तथा प्रमाणित मेडिकल या मृत्यु प्रमाण पत्र दोनों जमा करना आवश्यक है।':
    'بینک رسید / پے ان سلپ اور تصدیق شدہ میڈیکل یا ڈیتھ سرٹیفکیٹ دونوں جمع کرانا لازمی ہے۔',
  'कोई दस्तावेज़ आवश्यक नहीं': 'کسی دستاویز کی ضرورت نہیں',
  'कोई दस्तावेज आवश्यक नहीं': 'کسی دستاویز کی ضرورت نہیں',
  'कोई दस्तावेज जरूरी नहीं': 'کسی دستاویز کی ضرورت نہیں',
  'भुगतान पर्ची और चिकित्सा/मृत्यु प्रमाण पत्र दोनों (Both pay-in-slips & certificates)':
    'بینک پے ان سلپ اور میڈیکل / ڈیتھ سرٹیفکیٹ دونوں (Both pay-in-slips & certificates)',
  'भुगतान पर्ची और चिकित्सा/मृत्यु प्रमाण पत्र दोनों': 'بینک پے ان سلپ اور میڈیکل / ڈیتھ سرٹیفکیٹ دونوں',
  'केवल चिकित्सा या मृत्यु प्रमाण पत्र': 'صرف میڈیکل یا ڈیتھ سرٹیفکیٹ (تصدیق نامہ وفات)',
  'केवल भुगतान पर्ची': 'صرف ادائیگی کی رسید (Pay-in-slip)',
  'उपरोक्त सभी': 'مندرجہ بالا تمام (All of the above)',
  'इनमें से कोई नहीं': 'ان میں سے کوئی نہیں (None of the above)',
  'दोनों A और B': 'A اور B دونوں',
  'दोनों B और C': 'B اور C دونوں',
  'दोनों A और C': 'A اور C دونوں',
  'सही उत्तर': 'صحیح جواب',
  'गलत उत्तर': 'غلط جواب',
  'सत्य': 'درست / صحیح (True)',
  'असत्य': 'غلط / نا درست (False)',
  'अनिवार्य': 'لازمی',
  'ऐच्छिक': 'اختیاری',
  'व्याख्या': 'وضاحت',

  // Administrative, Legal & CBT Terms
  'चिकित्सा रद्दीकरण': 'طبی بنیادوں پر منسوخی',
  'रद्दीकरण अनुरोध': 'منسوخی کی درخواست',
  'रद्दीकरण नीति': 'منسوخی پالیسی',
  'रद्दीकरण': 'منسوخی',
  'रद्द': 'منسوخ',
  'धनवापसी': 'رقم کی واپسی (ریفنڈ)',
  'धन वापसी': 'رقم کی واپسی (ریفنڈ)',
  'रिफंड': 'ریفنڈ / رقم کی واپسی',
  'मृत्यु प्रमाण पत्र': 'ڈیتھ سرٹیفکیٹ (تصدیق نامہ وفات)',
  'मृत्यु प्रमाण-पत्र': 'ڈیتھ سرٹیفکیٹ (تصدیق نامہ وفات)',
  'मृत्यु प्रमाणपत्र': 'ڈیتھ سرٹیفکیٹ (تصدیق نامہ وفات)',
  'चिकित्सा प्रमाण पत्र': 'میڈیکل سرٹیفکیٹ (طبی تصدیق نامہ)',
  'चिकित्सा प्रमाण-पत्र': 'میڈیکل سرٹیفکیٹ (طبی تصدیق نامہ)',
  'चिकित्सा प्रमाणपत्र': 'میڈیکل سرٹیفکیٹ',
  'प्रमाण पत्र': 'سرٹیفکیٹ / تصدیق نامہ',
  'प्रमाण-पत्र': 'سرٹیفکیٹ / تصدیق نامہ',
  'प्रमाणपत्र': 'سرٹیفکیٹ / تصدیق نامہ',
  'दस्तावेज': 'دستاویزات',
  'दस्तावेज़': 'دستاویزات',
  'दस्तावेजों': 'دستاویزات',
  'दस्तावेज़ों': 'دستاویزات',
  'भुगतान पर्ची': 'ادائیگی کی رسید (Pay-in-slip)',
  'पे-इन-स्लिप': 'پے ان سلپ',
  'पे-इन स्लिप': 'پے ان سلپ',
  'पे इन स्लिप': 'پے ان سلپ',
  'भुगतान': 'ادائیگی',
  'पर्ची': 'رسید / سلپ',
  'रसीद': 'رسید',
  'चालान': 'چالان',
  'मूल चालान': 'اصل چالان',
  'रद्द चेक': 'منسوخ شدہ چیک (Cancelled Cheque)',
  'चेक': 'چیک',
  'खाता': 'اکاؤنٹ / کھاتہ',
  'बैंक खाता': 'بینک اکاؤنٹ',
  'बैंक': 'بینک',
  'कवर प्रमुख': 'سربراہِ کور (Cover Head)',
  'कवर नंबर': 'کور نمبر (Cover No)',
  'मृत्यु': 'وفات / انتقال',
  'देहांत': 'وفات',
  'निधन': 'وفات',
  'गंभीर बीमारी': 'شدید بیماری',
  'बीमारी': 'بیماری',
  'रोग': 'بیماری',
  'मरीज': 'مریض',
  'चिकित्सा': 'طبی / میڈیکل',
  'चिकित्सीय': 'طبی',
  'मेडिकल': 'میڈیکل',
  'अस्पताल': 'ہسپتال',
  'दवा': 'دوا',
  'दवाएं': 'ادویات',
  'दवाओं': 'ادویات',
  'टीकाकरण': 'ٹیکہ کاری / ویکسینیشن',
  'टीका': 'ٹیکہ / ویکسین',
  'स्वास्थ्य': 'صحت',
  'जांच': 'جانچ / ٹیسٹ',
  'प्रमाणित': 'تصدیق شدہ',
  'आवश्यक': 'لازمی / ضروری',
  'आवश्यकता': 'ضرورت / شرط',
  'जरूरी': 'ضروری',
  'जरूरत': 'ضرورت',
  'केवल': 'صرف',
  'सिर्फ': 'صرف',
  'मात्र': 'صرف / محض',
  'कटौती': 'کٹوتی',
  'प्रशासनिक': 'انتظامی',
  'शुल्क': 'فیس / چارجز',
  'जुर्माना': 'جرمانہ',
  'पेनल्टी': 'جرمانہ (Penalty)',
  'छूट': 'رعایت / چھوٹ',
  'नियमों': 'قواعد',
  'नियम': 'قواعد و ضوابط',
  'नीति': 'پالیسی',
  'दिशानिर्देश': 'رہنما خطوط',
  'निर्देश': 'ہدایات',
  'परिपत्र': 'سرکلر',
  'सर्कुलर': 'سرکلر',
  'आदेश': 'حکم نامہ / آرڈر',
  'सूचना': 'اطلاع / نوٹس',
  'घोषणा': 'اعلان',
  'आवेदन': 'درخواست',
  'आवेदन पत्र': 'درخواست فارم',
  'प्रपत्र': 'مقررہ فارم',
  'फॉर्म': 'فارم',
  'पंजीकरण': 'رجسٹریشن / اندراج',
  'चयन': 'انتخاب / سلیکشن',
  'लॉटरी': 'قرعہ اندازی',
  'कुर्रा': 'قرعہ اندازی (Qurrah)',
  'प्रतीक्षा सूची': 'ویٹنگ لسٹ',
  'पुष्टि': 'تصدیق / کنفرمیشن',
  'सत्यापन': 'تصدیق / ویریفکیشن',
  'हस्ताक्षर': 'دستخط',
  'मोहर': 'مہر / اسٹیمپ',
  'छायाप्रति': 'فوٹو کاپی',
  'फोटोकॉपी': 'فوٹو کاپی',
  'मूल प्रति': 'اصل کاپی',
  'मूल': 'اصل',
  'कानूनी कार्रवाई': 'قانونی کارروائی',
  'कार्रवाई': 'کارروائی',
  'कानूनी': 'قانونی',
  'गिरफ्तारी': 'گرفتاری',
  'निष्कासन': 'ملک بدری (Deportation)',
  'यात्रा प्रतिबंध': 'سفری پابندی (Travel Ban)',
  'प्रतिबंध': 'پابندی',
  'अनुमति': 'اجازت',
  'सहमति': 'رضامندی',
  'शपथ पत्र': 'حلف نامہ (Affidavit)',
  'हलफनामा': 'حلف نامہ',
  'पासपोर्ट': 'پاسپورٹ',
  'वीजा': 'ویزا',
  'टिकट': 'ٹکٹ',
  'उड़ान': 'پرواز / فلائٹ',
  'विमान': 'طیارہ',
  'हवाई अड्डा': 'ہوائی اڈہ',
  'हवाई अड्डे': 'ہوائی اڈے',
  'प्रस्थान स्थल': 'روانگی کا مرکز (Embarkation Point)',
  'प्रस्थान': 'روانگی',
  'आगमन': 'آمد',
  'आवास': 'رہائش',
  'भवन': 'عمارت / رہائش گاہ',
  'कमरा': 'کمرہ',
  'होटल': 'ہوٹل',
  'परिवहन': 'ٹرانسپورٹ و نقل و حمل',
  'बस': 'بس',
  'ट्रेन': 'ٹرین',
  'सामान': 'سامان / بیگیج',
  'बैगेج': 'سامان / بیگیج',
  'वजन': 'وزن',
  'सीमा': 'حد',
  'भोजन': 'کھانا / خوراک',
  'पानी': 'پانی',

  // Bodies, Committees & Personnel
  'राज्य हज निरीक्षक': 'اسٹیٹ حج انسپکٹر (SHI)',
  'हज निरीक्षक': 'حج انسپکٹر',
  'सहायक हज अधिकारी': 'اسسٹنٹ حج آفیسر (AHO)',
  'हज अधिकारी': 'حج آفیسر (HO)',
  'हज कमेटी': 'حج کمیٹی',
  'हज कमेटी ऑफ इंडिया': 'حج کمیٹی آف انڈیا (HCoI)',
  'राज्य हज समिति': 'اسٹیٹ حج کمیٹی (SHC)',
  'राज्य हज कमेटी': 'اسٹیٹ حج کمیٹی (SHC)',
  'अल्पसंख्यक कार्य मंत्रालय': 'وزارت اقلیتی امور (MoMA)',
  'विदेश मंत्रालय': 'وزارت خارجہ (MEA)',
  'नागरिक उड्डयन मंत्रालय': 'وزارت شہری ہوا بازی (MoCA)',
  'सऊदी अरब': 'سعودی عرب',
  'सऊदी हज मंत्रालय': 'سعودی وزارت حج و عمرہ',
  'भारतीय दूतावास': 'سفارت خانہ ہند (ریاض)',
  'भारतीय वाणिज्य दूतावास': 'قونصل خانہ ہند، جدہ (CGI Jeddah)',
  'कांसुलेट': 'قونصل خانہ',
  'तीर्थयात्रा': 'سفرِ حج',
  'तीर्थयात्रियों': 'عازمینِ حج',
  'तीर्थयात्री': 'عازمِ حج',
  'यात्री': 'مسافر / عازم',
  'यात्रियों': 'عازمین',
  'हाजी': 'حاجی',
  'हाजियों': 'حجاج کرام',
  'मेहरम/साथी': 'محرم / ساتھی',
  'बिना मेहरम': 'بغیر محرم (LWM)',
  'मेहरम': 'محرم',
  'साथी': 'ساتھی / محرم',
  'वरिष्ठ नागरिक': 'بزرگ عازمین (Senior Citizens)',
  'दिव्यांग': 'معذور افراد (خصوصی عازمین)',
  'महिला': 'خواتین / عورت',
  'महिलाओं': 'خواتین',
  'पुरुष': 'مرد',
  'परिवार के सदस्य': 'خاندان کے افراد',
  'परिवार': 'خاندان',
  'सदस्य': 'رکن / ممبر',
  'बच्चे': 'بچے',
  'आयु आवश्यकता': 'عمر کی شرط',
  'आयु सीमा': 'عمر کی حد',
  'आयु': 'عمر',
  'उम्र': 'عمر',
  'आयोजन': 'انعقاد / انتظام',
  'निकाय': 'ادارہ',
  'संस्था': 'ادارہ / تنظیم',
  'भारत': 'ہندوستان',
  'भारतीय': 'ہندوستانی',

  // Islamic and Haj Places / Rituals
  'हज': 'حج',
  'हज यात्रा': 'سفرِ حج',
  'उमराह': 'عمرہ',
  'मक्का': 'مکہ مکرمہ',
  'मक्का मुकर्रमा': 'مکہ مکرمہ',
  'मदीना': 'مدینہ منورہ',
  'मदीना मुनव्वरा': 'مدینہ منورہ',
  'मिना': 'منیٰ',
  'अरफ़ात': 'عرفات',
  'मैदान ए अरफ़ात': 'میدان عرفات',
  'मुज़दलिफ़ा': 'مزدلفہ',
  'जमरात': 'جمرات',
  'रमी': 'رمی',
  'रमी जमरात': 'رمی جمرات',
  'तवाफ़': 'طواف',
  'तवाफ': 'طواف',
  'तवाफ़े ज़ियारत': 'طواف زیارت',
  'तवाफ़े विदा': 'طواف وداع',
  'तवाफ़े क़ुदूम': 'طواف قدوم',
  'सई': 'سعی',
  'एहराम': 'احرام',
  'मीक़ात': 'میقات',
  'ज़ियारत': 'زیارت',
  'क़ुर्बानी': 'قربانی',
  'हलक़': 'حلق (سر منڈوانا)',
  'तक़सीर': 'تقصیر (بال ترشوانا)',
  'सफ़ा': 'صفا',
  'मरवा': 'مروہ',
  'सफ़ा और मरवा': 'صفا و مروہ',
  'ज़मज़म': 'زمزم',
  'आबे ज़मज़म': 'آب زمزم',
  'मस्जिद अल-हराम': 'مسجد الحرام',
  'मस्जिद ए नबवी': 'مسجد نبوی ﷺ',
  'मस्जिदे क़ुबा': 'مسجد قبا',
  'क़बा': 'قبا',
  'क़िबला': 'قبلہ',
  'काबा': 'کعبہ شریف',
  'ख़ाना ए काबा': 'خانہ کعبہ',
  'हजरे अस्वद': 'حجر اسود',
  'मक़ामे इब्राहीम': 'مقام ابراہیم',
  'नुसुक': 'نسک',
  'नुसुक ऐप': 'نسک ایپ',
  'सवाब': 'ثواب',
  'नमाज़': 'نماز',
  'रकात': 'رکعت',
  'क़ब्र': 'قبر',
  'क़ब्र मुबारक': 'قبر مبارک',
  'उम्मुल मोमिनीन': 'ام المؤمنین',
  'हज़रत': 'حضرت',
  'रसूलुल्लाह': 'رسول اللہ ﷺ',
  'पैगंबर': 'پیغمبر ﷺ',
  'सल्लल्लाहु अलैहि वसल्लम': 'صلی اللہ علیہ وسلم',
  'रज़ियल्लाहु अन्हा': 'رضی اللہ عنہا',
  'रज़ियल्लाहु अन्हु': 'رضی اللہ عنہ',
  'ज़ुल हिज्जा': 'ذوالحجہ',
  'شوال': 'شوال',
  'शव्वाल': 'شوال',
  'रमज़ान': 'رمضان',
  'मुहर्रम': 'محرم',

  // Question Words, Verbs & Connectors
  'निम्नलिखित में से': 'مندرجہ ذیل میں سے',
  'निम्नलिखित': 'مندرجہ ذیل',
  'कौन सा': 'کون سا',
  'कौन से': 'کون سے',
  'कौन सी': 'کون سی',
  'क्या': 'کیا',
  'क्यों': 'کیوں',
  'कहाँ': 'کہاں',
  'कब': 'کب',
  'कैसे': 'کیسے',
  'किस': 'کس',
  'किसे': 'کسے',
  'किसने': 'کس نے',
  'किसके': 'کس کے',
  'कितना': 'کتنا',
  'कितने': 'کتنے',
  'कितनी': 'کتنی',
  'के मामले में': 'کی صورت میں',
  'मामले में': 'کی صورت میں',
  'की स्थिति में': 'کی حالت میں',
  'के लिए': 'کے لیے',
  'के अनुसार': 'کے مطابق',
  'के तहत': 'کے تحت',
  'के आधार पर': 'کی بنیاد پر',
  'के दौरान': 'کے دوران',
  'के माध्यम से': 'کے ذریعے',
  'के द्वारा': 'کے ذریعے',
  'के साथ': 'کے ساتھ',
  'के बिना': 'کے بغیر',
  'और उससे अधिक': 'اور اس سے زائد',
  'और उससे ऊपर': 'اور اس سے زائد',
  'और': 'اور',
  'तथा': 'اور',
  'एवं': 'اور',
  'व': 'اور',
  'या': 'یا',
  'अथवा': 'یا',
  'लेकिन': 'لیکن',
  'किन्तु': 'لیکن',
  'परन्तु': 'لیکن',
  'यदि': 'اگر',
  'अगर': 'اگر',
  'तो': 'تو',
  'भी': 'بھی',
  'तक': 'تک',
  'से': 'سے',
  'में': 'میں',
  'पर': 'پر',
  'को': 'کو',
  'का': 'کا',
  'के': 'کے',
  'की': 'کی',
  'ने': 'نے',
  'दोनों': 'دونوں',
  'कोई': 'کوئی',
  'नहीं': 'نہیں',
  'हैं': 'ہیں',
  'है': 'ہے',
  'था': 'تھا',
  'थी': 'تھی',
  'थे': 'تھے',
  'होगा': 'ہوگا',
  'होगी': 'ہوگی',
  'होंगे': 'ہوں گے',
  'होता है': 'ہوتا ہے',
  'होती है': 'ہوتی ہے',
  'होते हैं': 'ہوتے ہیں',
  'किया जाता है': 'کیا جاتا ہے',
  'की जाती है': 'کی جاتی ہے',
  'किए जाते हैं': 'کیے جاتے ہیں',
  'होना चाहिए': 'ہونا چاہیے',
  'चाहिए': 'چاہیے',
  'करने की': 'کرنے کی',
  'करने के लिए': 'کرنے کے لیے',
  'यात्रा करने की': 'سفر کرنے کی',
  'यात्रा करने': 'سفر کرنے',
  'यात्रा': 'سفر',
  'करना': 'کرنا',
  'करें': 'کریں',
  'करने': 'کرنے',
  'जमा करना': 'جمع کرانا',
  'जमा कराना': 'جمع کرانا',
  'प्रस्तुत करना': 'پیش کرنا',
  'प्राप्त करना': 'حاصل کرنا',
  'लागू होता है': 'لاگو ہوتا ہے',
  'लागू नहीं होता': 'لاگو نہیں ہوتا',
  'तुरंत': 'فوری طور پر',
  'तत्काल': 'فوری طور پر',
  'पहले': 'پہلے',
  'बाद': 'بعد',
  'वर्ष': 'سال',
  'साल': 'سال',
  'दिन': 'دن',
  'घंटे': 'گھنٹے',
  'महीने': 'مہینے',
  'समय': 'وقت',
  'तारीख': 'تاریخ',
  'एक': 'ایک',
  'दो': 'دو',
  'तीन': 'تین',
  'चार': 'چار',
  'पांच': 'پانچ',
};

// Hindi Devanagari characters to Urdu mapping for phonetic fallback
const DEVA_TO_URDU_CONSONANTS: Record<string, string> = {
  'क': 'ک', 'ख': 'کھ', 'ग': 'گ', 'घ': 'گھ', 'ङ': 'ن',
  'च': 'چ', 'छ': 'چھ', 'ज': 'ج', 'झ': 'جھ', 'ञ': 'ن',
  'ट': 'ٹ', 'ठ': 'ٹھ', 'ड': 'ڈ', 'ढ': 'ڈھ', 'ण': 'ن',
  'त': 'ت', 'थ': 'تھ', 'द': 'د', 'ध': 'دھ', 'न': 'ن',
  'प': 'پ', 'फ': 'ف', 'ब': 'ب', 'भ': 'بھ', 'म': 'م',
  'य': 'ی', 'र': 'ر', 'ल': 'ل', 'व': 'و', 'श': 'ش',
  'ष': 'ش', 'स': 'س', 'ह': 'ہ',
  'क़': 'ق', 'ख़': 'خ', 'ग़': 'غ', 'ज़': 'ز', 'ड़': 'ڑ', 'ढ़': 'ڑھ', 'फ़': 'ف',
  'क्ष': 'کش', 'त्र': 'تر', 'ज्ञ': 'گی', 'श्र': 'شر',
};

const DEVA_TO_URDU_VOWELS: Record<string, string> = {
  'अ': 'ا', 'आ': 'آ', 'इ': 'اِ', 'ई': 'ای', 'उ': 'اُ', 'ऊ': 'او',
  'ए': 'اے', 'ऐ': 'ای', 'ओ': 'او', 'औ': 'او', 'ऋ': 'رِ',
  'ा': 'ا', 'ि': 'ِ', 'ी': 'ی', 'ु': 'ُ', 'ू': 'و', 'ृ': 'ِ',
  'े': 'ے', 'ै': 'ے', 'ो': 'و', 'ौ': 'و', 'ॅ': 'ے', 'ॉ': 'او',
  'ं': 'ں', 'ँ': 'ں', 'ः': 'ہ', '्': '',
};

// Devanagari numerals to Urdu / Western numerals
const DEVA_NUMERALS: Record<string, string> = {
  '०': '0', '१': '1', '२': '2', '३': '3', '४': '4',
  '५': '5', '६': '6', '७': '7', '८': '8', '९': '9',
};

/**
 * Checks if a string contains Arabic/Urdu Unicode characters
 */
export function isUrduOrArabicText(text: string): boolean {
  if (!text) return false;
  return /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/.test(text);
}

/**
 * Checks if a string contains Devanagari Unicode characters (Hindi / Marathi)
 */
export function isDevanagariText(text: string): boolean {
  if (!text) return false;
  return /[\u0900-\u097F]/.test(text);
}

/**
 * Translates Hindi / Devanagari text into natural, authentic Urdu language.
 */
export function translateHindiToUrdu(input: string): string {
  if (!input) return '';
  if (isUrduOrArabicText(input) && !isDevanagariText(input)) return input;

  let text = input;

  // 1. Replace numerals
  for (const [deva, num] of Object.entries(DEVA_NUMERALS)) {
    text = text.replaceAll(deva, num);
  }

  // 2. High-priority exact sentence / phrase match
  const trimmed = text.trim();
  if (HINDI_TO_URDU_DICTIONARY[trimmed]) {
    return HINDI_TO_URDU_DICTIONARY[trimmed];
  }

  // 3. Token-isolated dictionary substitution
  const tokens: string[] = [];
  const sortedPhrases = Object.keys(HINDI_TO_URDU_DICTIONARY).sort((a, b) => b.length - a.length);

  for (const phrase of sortedPhrases) {
    if (text.includes(phrase)) {
      const idx = tokens.length;
      tokens.push(HINDI_TO_URDU_DICTIONARY[phrase]);
      const regex = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      text = text.replace(regex, ` @@TOK_${idx}@@ `);
    }
  }

  // 4. Phonetic transliteration for any remaining untokenized Devanagari words
  let result = '';
  let i = 0;
  while (i < text.length) {
    // Skip placeholder tokens intact
    if (text.substring(i).startsWith('@@TOK_')) {
      const endIdx = text.indexOf('@@', i + 6);
      if (endIdx !== -1) {
        result += text.substring(i, endIdx + 2);
        i = endIdx + 2;
        continue;
      }
    }

    const char = text[i];
    const nextChar = text[i + 1] || '';
    const twoChar = char + nextChar;

    // Check 2-character conjuncts/nuqta like क़, ख़, ज़
    if (DEVA_TO_URDU_CONSONANTS[twoChar]) {
      result += DEVA_TO_URDU_CONSONANTS[twoChar];
      i += 2;
      continue;
    }

    // Check single consonants
    if (DEVA_TO_URDU_CONSONANTS[char]) {
      result += DEVA_TO_URDU_CONSONANTS[char];
      i++;
      continue;
    }

    // Check vowels and matras
    if (DEVA_TO_URDU_VOWELS[char] !== undefined) {
      result += DEVA_TO_URDU_VOWELS[char];
      i++;
      continue;
    }

    // Punctuation
    if (char === '।') {
      result += '۔';
    } else if (char === '?') {
      result += '؟';
    } else if (char === ',') {
      result += '،';
    } else {
      result += char;
    }
    i++;
  }

  // 5. Restore tokens
  tokens.forEach((val, idx) => {
    const regex = new RegExp(`@@TOK_${idx}@@`, 'g');
    result = result.replace(regex, val);
  });

  // Clean up and format
  return result
    .replace(/۔+/g, '۔')
    .replace(/؟+/g, '؟')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Translates English text / phrasing to clean, authentic Urdu
 */
export function translateEnglishToUrdu(input: string): string {
  if (!input) return '';
  if (isUrduOrArabicText(input) && !isDevanagariText(input)) return input;

  let text = input.trim();

  // 1. Direct dictionary matches for whole phrases
  const lowerText = text.toLowerCase();
  if (ENGLISH_TO_URDU_MAP[lowerText]) {
    return ENGLISH_TO_URDU_MAP[lowerText];
  }

  // 2. Token-isolated dictionary substitution
  const tokens: string[] = [];
  const sortedKeys = Object.keys(ENGLISH_TO_URDU_MAP).sort((a, b) => b.length - a.length);

  for (const key of sortedKeys) {
    const regex = new RegExp(`\\b${key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'gi');
    if (regex.test(text)) {
      const idx = tokens.length;
      tokens.push(ENGLISH_TO_URDU_MAP[key]);
      text = text.replace(regex, ` @@ENGTOK_${idx}@@ `);
    }
  }

  // 3. Restore tokens
  tokens.forEach((val, idx) => {
    const regex = new RegExp(`@@ENGTOK_${idx}@@`, 'g');
    text = text.replace(regex, val);
  });

  let result = text.replace(/\s+/g, ' ').trim();

  // If question mark at end, use Urdu question mark
  if (result.endsWith('?')) {
    result = result.slice(0, -1) + '؟';
  }

  return result;
}

/**
 * Universal function to get clean, natural Urdu text from any Question / Option / Explanation string
 */
export function getUrduText(rawText: string): string {
  if (!rawText) return '';

  // 1. If string is already pure Urdu / Arabic
  if (isUrduOrArabicText(rawText) && !isDevanagariText(rawText)) {
    return rawText;
  }

  // 2. If string contains a '/' delimiter (e.g. "English / Hindi" or "English / Urdu")
  if (rawText.includes(' / ')) {
    const parts = rawText.split(' / ').map((p) => p.trim());

    // Check if any part is already in Urdu/Arabic
    for (let i = parts.length - 1; i >= 0; i--) {
      if (isUrduOrArabicText(parts[i]) && !isDevanagariText(parts[i])) {
        return parts[i];
      }
    }

    // Check if any part is in Devanagari (Hindi) -> translate it to Urdu
    for (let i = 1; i < parts.length; i++) {
      if (isDevanagariText(parts[i])) {
        return translateHindiToUrdu(parts[i]);
      }
    }

    // Fallback: translate the first English part
    return translateEnglishToUrdu(parts[0]);
  }

  // 3. If string contains Devanagari (Hindi)
  if (isDevanagariText(rawText)) {
    return translateHindiToUrdu(rawText);
  }

  // 4. English text conversion
  return translateEnglishToUrdu(rawText);
}
