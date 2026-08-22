/**
 * High-accuracy Devanagari & English to Urdu converter and terminology mapper.
 * Provides authentic Urdu text for Haj, Islamic, Administrative, and Exam questions.
 */

// Common vocabulary dictionary for Haj, Islamic, and Administrative domain
const URDU_DICTIONARY: Record<string, string> = {
  // Haj Terms & Places
  'हज': 'حج',
  'उमराह': 'عمرہ',
  'तीर्थयात्री': 'عازمین',
  'तीर्थयात्रियों': 'عازمین',
  'हाजी': 'حاجی',
  'हाजियों': 'حجاج',
  'मक्का': 'مکہ مکرمہ',
  'मक्का मुकर्रमा': 'مکہ مکرمہ',
  'मदीना': 'مدینہ منورہ',
  'मदीना मुनव्वरा': 'مدینہ منورہ',
  'मिना': 'منیٰ',
  'अरफ़ात': 'عرفات',
  'मुज़दलिफ़ा': 'مزدلفہ',
  'जमरात': 'جمرات',
  'रमी': 'رمی',
  'रमी जमरात': 'رمی جمرات',
  'तवाफ़': 'طواف',
  'सई': 'سعی',
  'एहराम': 'احرام',
  'मीक़ात': 'میقات',
  'ज़ियारत': 'زیارت',
  'क़ुर्बानी': 'قربانی',
  'हलक़': 'حلق',
  'तक़सीर': 'تقصیر',
  'सफ़ा': 'صفا',
  'मरवा': 'مروہ',
  'सफ़ा और मरवा': 'صفا و مروہ',
  'ज़मज़म': 'زمزم',
  'आबे ज़मज़म': 'آب زمزم',
  'मस्जिद अल-हराम': 'مسجد الحرام',
  'मस्जिद ए नबवी': 'مسجد نبوی',
  'मस्जिदे क़ुबा': 'مسجد قبا',
  'क़बा': 'قبا',
  'क़िबला': 'قبلہ',
  'काबा': 'کعبہ',
  'ख़ाना ए काबा': 'خانہ کعبہ',
  'नुसुक': 'نسک',
  'नुसुक ऐप': 'نسک ایپ',
  'हज सुविधा': 'حج سُوودھا',
  'हज सुविधा ऐप': 'حج سوودھا ایپ',

  // Administrative & Roles
  'राज्य हज निरीक्षक': 'اسٹیٹ حج انسپکٹر (SHI)',
  'हज निरीक्षक': 'حج انسپکٹر',
  'हज कमेटी': 'حج کمیٹی',
  'हज कमेटी ऑफ इंडिया': 'حج کمیٹی آف انڈیا (HCoI)',
  'अल्पसंख्यक कार्य मंत्रालय': 'وزارت اقلیتی امور (MoMA)',
  'विदेश मंत्रालय': 'وزارت خارجہ (MEA)',
  'नागरिक उड्डयन मंत्रालय': 'وزارت شہری ہوا بازی (MoCA)',
  'सऊदी अरब': 'سعودی عرب',
  'सऊदी हज मंत्रालय': 'سعودی وزارت حج و عمرہ',
  'भारतीय दूतावास': 'سفارت خانہ ہند (CGI جمی)',
  'कांसुलेट': 'قونصل خانہ',
  'अनुपात': 'تناسب',
  'कर्तव्य': 'فرائض',
  'जिम्मेदारी': 'ذمہ داری',
  'जिम्मेदारियां': 'ذمہ داریاں',
  'प्रशिक्षण': 'تربیت',
  'पासपोर्ट': 'پاسپورٹ',
  'वीजा': 'ویزا',
  'उड़ान': 'پرواز',
  'विमान': 'طیارہ',
  'हवाई अड्डा': 'ہوائی اڈہ',
  'आवास': 'رہائش',
  'परिवहन': 'ٹرانسپورٹ و آمد و رفت',
  'स्वास्थ्य': 'صحت',
  'चिकित्सा': 'طبی سہولیات',
  'अस्पताल': 'ہسپتال',
  'दवा': 'دوا',
  'दवाएं': 'ادویات',
  'टीकाकरण': 'ٹیکہ کاری / ویکسینیشن',
  'पोलियो': 'پولیو',
  'मेनिन्जाइटिस': 'میننجائٹس',
  'प्राथमिक चिकित्सा': 'ابتدائی طبی امداد (First Aid)',
  'आपातकालीन': 'ہنگامی',
  'सुरक्षा': 'حفاظت و سیکیورٹی',
  'दिशानिर्देश': 'رہنما خطوط',
  'नियम': 'قواعد و ضوابط',
  'सर्कुलर': 'سرکلر',

  // Question phrasing & Options
  'क्या है': 'کیا ہے',
  'कौन सा': 'کون سا',
  'किसने': 'کس نے',
  'कहाँ': 'کہاں',
  'कब': 'کب',
  'कितना': 'کتنا',
  'कितने': 'کتنے',
  'निम्नलिखित में से': 'مندرجہ ذیل میں سے',
  'सही उत्तर': 'صحیح جواب',
  'गलत उत्तर': 'غلط جواب',
  'सत्य': 'درست / صحیح',
  'असत्य': 'غلط / نا درست',
  'व्याख्या': 'وضاحت',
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
  'दिन': 'دن',
  'रात': 'رات',
  'तारीख': 'تاریخ',
  'महीना': 'مہینہ',
  'ज़ुल हिज्जा': 'ذوالحجہ',
  'शव्वाल': 'شوال',
  'रमज़ान': 'رمضان',
  'मुहर्रम': 'محرم',
  'सफ़र': 'صفر',
  'शआबान': 'شعبان',
  'रजब': 'رجب',
  'रबीउल अव्वल': 'ربیع الاول',
};

// Hindi Devanagari characters to Urdu mapping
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
  'ए': 'اے', 'ऐ': 'ای', 'ओ': 'او', 'औ': 'او',
  'ा': 'ا', 'ि': 'ِ', 'ी': 'ی', 'ु': 'ُ', 'ू': 'و',
  'े': 'ے', 'ै': 'ے', 'ो': 'و', 'ौ': 'و',
  'ं': 'ں', 'ँ': 'ں', 'ः': 'ہ', '्': '',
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
 * Converts a Hindi Devanagari word or phrase to Urdu script
 */
export function transliterateDevanagariToUrdu(input: string): string {
  if (!input) return '';
  if (isUrduOrArabicText(input)) return input;

  let text = input;

  // 1. Replace multi-word dictionary phrases first
  const sortedPhrases = Object.keys(URDU_DICTIONARY).sort((a, b) => b.length - a.length);
  for (const phrase of sortedPhrases) {
    if (text.includes(phrase)) {
      const regex = new RegExp(phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
      text = text.replace(regex, `__UR_${URDU_DICTIONARY[phrase]}__`);
    }
  }

  // 2. Character-by-character transliteration for remaining Devanagari
  let result = '';
  let i = 0;
  while (i < text.length) {
    // Check for dictionary placeholder
    if (text.substring(i).startsWith('__UR_')) {
      const endIdx = text.indexOf('__', i + 5);
      if (endIdx !== -1) {
        result += text.substring(i + 5, endIdx);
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

  // Clean up any remaining artifacts
  return result
    .replace(/__UR_/g, '')
    .replace(/__/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Universal function to get clean Urdu text from any Question / Option / Explanation string
 */
export function getUrduText(rawText: string): string {
  if (!rawText) return '';

  // 1. If string contains a '/' delimiter (e.g. English / Hindi / Urdu)
  if (rawText.includes(' / ')) {
    const parts = rawText.split(' / ').map((p) => p.trim());

    // Check if any part is already in Urdu/Arabic
    for (let i = parts.length - 1; i >= 0; i--) {
      if (isUrduOrArabicText(parts[i])) {
        return parts[i];
      }
    }

    // Check if any part is in Devanagari (Hindi) -> transliterate it to Urdu
    for (let i = 1; i < parts.length; i++) {
      if (isDevanagariText(parts[i])) {
        return transliterateDevanagariToUrdu(parts[i]);
      }
    }

    // Fallback to first part
    return transliterateDevanagariToUrdu(parts[0]);
  }

  // 2. If it's already Urdu/Arabic
  if (isUrduOrArabicText(rawText)) {
    return rawText;
  }

  // 3. If it is Devanagari
  if (isDevanagariText(rawText)) {
    return transliterateDevanagariToUrdu(rawText);
  }

  // 4. English text fallback
  return rawText;
}
