export interface AwardItem {
  id: string;
  filename: string;
  imageUrl: string;
  category: 'felicitation' | 'conclave' | 'memento' | 'press';
  eventGroup:
    | 'iimt_meerut'
    | 'lucknow'
    | 'ujjain_indore'
    | 'uttarakhand_governor'
    | 'bhu_varanasi'
    | 'punjab_governor';
  eventGroup_hi: string;
  caption: string;
  caption_en?: string;
  event: string;
  event_hi: string;
  dignitaries?: string;
  venue?: string;
  alt: string;
}

export const AWARDS_DATA: AwardItem[] = [
  {
    id: 'iimt-lifetime',
    filename: 'Life time achievement award IMMT meerut university.jpeg',
    imageUrl: '/assets/aistudio/Life_time_achievement_award_IMMT_meerut_university_806bb320.jpeg',
    category: 'felicitation',
    eventGroup: 'iimt_meerut',
    eventGroup_hi: 'आईआईएमटी विश्वविद्यालय मेरठ',
    caption: 'आईआईएमटी विश्वविद्यालय, मेरठ द्वारा लाइफ टाइम अचीवमेंट अवार्ड (Life time achievement award IMMT meerut university) से सम्मान।',
    caption_en: 'Conferred the Life Time Achievement Award at IIMT University, Meerut.',
    event: 'Life Time Achievement Award — IIMT Meerut University',
    event_hi: 'लाइफ टाइम अचीवमेंट अवार्ड — आईआईएमटी मेरठ विश्वविद्यालय',
    dignitaries: 'पूज्य जैनाचार्य 108 श्री सौरभ सागर जी महाराज एवं विश्वविद्यालय मंच',
    venue: 'आईआईएमटी विश्वविद्यालय, मेरठ',
    alt: 'Life time achievement award IMMT meerut university'
  },
  {
    id: 'lucknow-mahopadhyaya',
    filename: 'Mahopadhyaya samman lucknow.jpeg',
    imageUrl: '/assets/aistudio/Mahopadhyaya_samman_lucknow_9c909b86.jpeg',
    category: 'felicitation',
    eventGroup: 'lucknow',
    eventGroup_hi: 'राष्ट्रीय धर्म ज्योतिष सम्मेलन, लखनऊ',
    caption: 'राष्ट्रीय धर्म ज्योतिष सम्मेलन 2026, लखनऊ में डॉ. पूजा अवस्थी को "महोपाध्याय सम्मान" (Mahopadhyaya samman lucknow) से सम्मानित किया गया।',
    caption_en: 'Honoured with the prestigious Mahopadhyaya Samman at Rashtriya Dharam Jyotish Sammelan 2026, Lucknow.',
    event: 'Mahopadhyaya Samman — Lucknow',
    event_hi: 'महोपाध्याय सम्मान — लखनऊ',
    dignitaries: 'राष्ट्रीय धर्म ज्योतिष सम्मेलन मंच एवं वरिष्ठ आचार्यगण',
    venue: 'लखनऊ, उत्तर प्रदेश',
    alt: 'Mahopadhyaya samman lucknow'
  },
  {
    id: 'ujjain-top-ten',
    filename: 'India To ten award ujjain.jpeg',
    imageUrl: '/assets/aistudio/India_To_ten_award_ujjain_c6a011e3.jpeg',
    category: 'felicitation',
    eventGroup: 'ujjain_indore',
    eventGroup_hi: 'उज्जैन (म.प्र.) महासम्मेलन',
    caption: 'उज्जैन (म.प्र.) में आयोजित ज्योतिष, वास्तु एवं आयुर्वेद महासम्मेलन में "इंडिया टॉप टेन अवार्ड" (India Top Ten Award Ujjain) से सम्मान।',
    caption_en: 'Recipient of the India Top Ten Award 2026 at the International Convention on Astrology, Vastu & Ayurveda in Ujjain.',
    event: 'India Top Ten Award — Ujjain',
    event_hi: 'इंडिया टॉप टेन अवार्ड — उज्जैन',
    dignitaries: 'अंतर्राष्ट्रीय महासम्मेलन अतिथि एवं विद्वत परिषद',
    venue: 'उज्जैन (म.प्र.)',
    alt: 'India Top Ten award Ujjain'
  },
  {
    id: 'uttarakhand-governor',
    filename: 'Uttarakhand governor Lt. General Gurmeet singh ji dwara sammanit.jpeg',
    imageUrl: '/assets/aistudio/Uttarakhand_governor_Lt._General_Gurmeet_singh_ji_dwara_sammanit_cf9c055f.jpeg',
    category: 'felicitation',
    eventGroup: 'uttarakhand_governor',
    eventGroup_hi: 'उत्तराखंड राजभवन सम्मान',
    caption: 'उत्तराखंड के माननीय राज्यपाल ले. ज. गुरमीत सिंह जी द्वारा मंच पर सम्मानित (Uttarakhand governor Lt. General Gurmeet singh ji dwara sammanit)।',
    caption_en: 'Felicitated on stage by Hon. Governor of Uttarakhand, Lt. General Gurmeet Singh Ji.',
    event: 'Honoured by Hon. Governor of Uttarakhand Lt. General Gurmeet Singh Ji',
    event_hi: 'उत्तराखंड के माननीय राज्यपाल ले. ज. गुरमीत सिंह जी द्वारा सम्मानित',
    dignitaries: 'ले. ज. गुरमीत सिंह जी (पीवीएसएम, यूवाईएसएम, एवीएसएम, वीएसएम - माननीय राज्यपाल उत्तराखंड)',
    venue: 'देहरादून, उत्तराखंड',
    alt: 'Uttarakhand governor Lt. General Gurmeet singh ji dwara sammanit'
  },
  {
    id: 'bhu-varanasi-acharya',
    filename: 'Kashi hindu viswavidhyalay varansi mai acharya chandramoli ji dwara sammanit.jpeg',
    imageUrl: '/assets/aistudio/Kashi_hindu_viswavidhyalay_varansi__mai_acharya_chandramoli_ji_dwara_sammanit_cfe480d3.jpeg',
    category: 'felicitation',
    eventGroup: 'bhu_varanasi',
    eventGroup_hi: 'काशी हिन्दू विश्वविद्यालय (BHU), वाराणसी',
    caption: 'काशी हिन्दू विश्वविद्यालय (BHU), वाराणसी में आचार्य चंद्रमौली जी द्वारा सम्मानित (Kashi hindu viswavidhyalay varansi mai acharya chandramoli ji dwara sammanit)।',
    caption_en: 'Honoured by Acharya Chandramouli Ji at Kashi Hindu Vishwavidyalaya (BHU), Varanasi.',
    event: 'Honoured by Acharya Chandramouli Ji at BHU Varanasi',
    event_hi: 'काशी हिन्दू विश्वविद्यालय वाराणसी में आचार्य चंद्रमौली जी द्वारा सम्मानित',
    dignitaries: 'आचार्य चंद्रमौली उपाध्याय जी (ज्योतिष विभाग, काशी हिन्दू विश्वविद्यालय)',
    venue: 'काशी हिन्दू विश्वविद्यालय (BHU), वाराणसी',
    alt: 'Kashi hindu viswavidhyalay varansi mai acharya chandramoli ji dwara sammanit'
  },
  {
    id: 'punjab-governor-kataria',
    filename: 'Panjab Governor Gulab Chand Katariya se sammantit.jpeg',
    imageUrl: '/assets/aistudio/Panjab_Governor_Gulab_Chand_Katariya_se_sammantit-1_a0fd33ee.jpeg',
    category: 'felicitation',
    eventGroup: 'punjab_governor',
    eventGroup_hi: 'ज्योतिष प्रांगण सम्मान — पंजाब',
    caption: 'पंजाब के माननीय राज्यपाल श्री गुलाब चंद कटारिया जी से सम्मानित (Panjab Governor Gulab Chand Katariya se sammantit)।',
    caption_en: 'Honoured by Hon. Governor of Punjab Shri Gulab Chand Kataria at the Jyotish Prangan felicitation ceremony.',
    event: 'Honoured by Hon. Governor of Punjab Shri Gulab Chand Kataria',
    event_hi: 'पंजाब के माननीय राज्यपाल श्री गुलाब चंद कटारिया जी से सम्मानित',
    dignitaries: 'माननीय श्री गुलाब चंद कटारिया जी (राज्यपाल, पंजाब)',
    venue: 'ज्योतिष प्रांगण समारोह',
    alt: 'Panjab Governor Gulab Chand Katariya se sammantit'
  }
];
