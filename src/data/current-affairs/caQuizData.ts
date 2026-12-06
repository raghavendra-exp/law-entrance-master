import { ExamType } from '../../types';

export interface CaQuizItem {
  id: string;
  quizType: 'daily_10' | 'daily_20' | 'weekly_50' | 'monthly_100' | 'clat_ca_test' | 'ailet_ca_test';
  dateOrMonth: string;
  category: string;
  exam: ExamType[];
  question: string;
  questionHi: string;
  options: string[];
  optionsHi: string[];
  answer: number;
  explanation: string;
  explanationHi: string;
}

export const CA_QUIZ_MASTER: CaQuizItem[] = [
  {
    id: 'caq-2026-001',
    quizType: 'daily_10',
    dateOrMonth: '2026-12-06',
    category: 'Judicial Appointments',
    exam: ['CLAT', 'AILET'],
    question: 'Who assumed office in November 2025 as the 53rd Chief Justice of India following the tenure of Justice B.R. Gavai?',
    questionHi: 'नवंबर 2025 में न्यायमूर्ति बी.आर. गवई के बाद भारत के 53वें मुख्य न्यायाधीश (CJI) के रूप में किसने पदभार संभाला?',
    options: [
      'Justice Sanjiv Khanna',
      'Justice Surya Kant',
      'Justice J.B. Pardiwala',
      'Justice Vikram Nath'
    ],
    optionsHi: [
      'न्यायमूर्ति संजीव खन्ना',
      'न्यायमूर्ति सूर्यकांत',
      'न्यायमूर्ति जे.बी. पारदीवाला',
      'न्यायमूर्ति विक्रम नाथ'
    ],
    answer: 1,
    explanation: 'Justice Surya Kant took oath as the 53rd Chief Justice of India on November 24, 2025, succeeding 52nd CJI Justice B.R. Gavai.',
    explanationHi: 'न्यायमूर्ति सूर्यकांत ने 24 नवंबर 2025 को भारत के 53वें मुख्य न्यायाधीश के रूप में शपथ ली।'
  },
  {
    id: 'caq-2026-002',
    quizType: 'daily_10',
    dateOrMonth: '2026-12-06',
    category: 'Supreme Court & Constitution',
    exam: ['CLAT', 'AILET'],
    question: 'In Dr. Jaya Thakur v. Government of India (2026), the Supreme Court held that lack of menstrual hygiene infrastructure and gender-segregated school toilets violates which Fundamental Rights?',
    questionHi: 'डॉ. जया ठाकुर बनाम भारत सरकार (2026) में सर्वोच्च न्यायालय ने स्कूलों में मासिक धर्म स्वच्छता सुविधाओं के अभाव को किन मौलिक अधिकारों का उल्लंघन माना?',
    options: [
      'Articles 19(1)(g) and 29 only',
      'Articles 14, 21 (Right to Health & Dignity), and 21A (Right to Education)',
      'Articles 32 and 356',
      'Articles 17 and 23 only'
    ],
    optionsHi: [
      'केवल अनुच्छेद 19(1)(g) और 29',
      'अनुच्छेद 14, 21 (स्वास्थ्य व गरिमा का अधिकार) और 21A (शिक्षा का अधिकार)',
      'अनुच्छेद 32 और 356',
      'केवल अनुच्छेद 17 और 23'
    ],
    answer: 1,
    explanation: 'A Division Bench of Justices J.B. Pardiwala and R. Mahadevan held that menstrual health infrastructure in schools is essential to dignity, equality, and education under Articles 14, 21, and 21A.',
    explanationHi: 'न्यायमूर्ति जे.बी. पारदीवाला और आर. महादेवन की पीठ ने इसे अनुच्छेद 14, 21 और 21A के तहत आवश्यक माना।'
  },
  {
    id: 'caq-2026-003',
    quizType: 'daily_10',
    dateOrMonth: '2026-12-06',
    category: 'Constitutional Law & Federalism',
    exam: ['CLAT', 'AILET'],
    question: 'In its 2025 Presidential Reference advisory opinion (under Article 143) on Articles 200 and 201, what did the 5-Judge Constitution Bench hold regarding judicial timelines for Governors acting on State Bills?',
    questionHi: 'अनुच्छेद 200 और 201 पर 2025 के राष्ट्रपति संदर्भ (अनुच्छेद 143) में 5-न्यायाधीशों की संविधान पीठ ने राज्यपालों के लिए न्यायिक समयसीमा पर क्या व्यवस्था दी?',
    options: [
      'Courts can automatically deem any Bill passed after 14 days',
      'Courts cannot impose rigid timelines absent constitutional text, though limited mandamus lies against prolonged unexplained inaction',
      'Governors have absolute immunity to pocket-veto State Bills permanently without review',
      'Only High Courts may set timelines under Article 226'
    ],
    optionsHi: [
      'न्यायालय 14 दिनों के बाद किसी भी विधेयक को स्वतः पारित मान सकते हैं',
      'संवैधानिक पाठ के अभाव में न्यायालय कठोर समयसीमा तय नहीं कर सकते, किंतु अकारण लंबी निष्क्रियता पर सीमित परमादेश जारी किया जा सकता है',
      'राज्यपालों को बिना समीक्षा अनिश्चितकाल तक विधेयक रोकने की पूर्ण छूट है',
      'केवल उच्च न्यायालय अनुच्छेद 226 के तहत समयसीमा तय कर सकते हैं'
    ],
    answer: 1,
    explanation: 'The Constitution Bench balanced legislative-executive boundaries: courts cannot invent fixed timelines not written into Articles 200/201, yet indefinite, unexplained administrative paralysis invites limited mandamus.',
    explanationHi: 'पीठ ने कहा कि अनुच्छेद 200/201 में समयसीमा न होने से न्यायालय कठोर समयसीमा नहीं बना सकते, पर अकारण देरी पर सीमित परमादेश संभव है।'
  },
  {
    id: 'caq-2026-004',
    quizType: 'daily_10',
    dateOrMonth: '2026-12-06',
    category: 'Commercial Law & Arbitration',
    exam: ['CLAT', 'AILET'],
    question: 'In Gayatri Balasamy v. ISG Novasoft Technologies (2025), a 5-Judge Constitution Bench (4:1) decided that courts exercising powers under Section 34 of the Arbitration and Conciliation Act, 1996:',
    questionHi: 'गायत्री बालासामी बनाम आईएसजी नोवासॉफ्ट टेक्नोलॉजीज (2025) में 5-न्यायाधीशों की संविधान पीठ (4:1) ने मध्यस्थता अधिनियम की धारा 34 के तहत क्या निर्णय दिया?',
    options: [
      'Have zero power to alter or modify an arbitral award under any circumstances',
      'Possess a narrow, limited power to modify awards (e.g., severing invalid parts or fixing clerical/computational errors)',
      'Can conduct a full de novo re-trial of facts',
      'Must refer all awards to the International Court of Arbitration'
    ],
    optionsHi: [
      'किसी भी परिस्थिति में पंचाट को संशोधित करने की कोई शक्ति नहीं है',
      'अवैध हिस्से को अलग करने या लिपिकीय/गणना त्रुटियों को सुधारने हेतु पंचाट में सीमित संशोधन की शक्ति है',
      'तथ्यों का पूर्ण पुनर्विचार कर सकते हैं',
      'सभी पंचाट अंतर्राष्ट्रीय मध्यस्थता न्यायालय को भेजने होंगे'
    ],
    answer: 1,
    explanation: 'Rejecting a rigid all-or-nothing rule, the 4:1 majority recognized limited judicial modification power under Section 34 to correct manifest errors and avoid wasteful fresh arbitration.',
    explanationHi: '4:1 बहुमत ने स्पष्ट या गणनात्मक त्रुटियों को सुधारने के लिए सीमित संशोधन शक्ति को मान्यता दी।'
  },
  {
    id: 'caq-001',
    quizType: 'daily_10',
    dateOrMonth: '2026-09-28',
    category: 'Supreme Court & Constitution',
    exam: ['CLAT', 'AILET'],
    question: 'The Supreme Court of India in State of Punjab v. Davinder Singh (2024) overruled which of its earlier 5-judge Constitution Bench judgments regarding the sub-classification of Scheduled Castes?',
    questionHi: 'सर्वोच्च न्यायालय ने स्टेट ऑफ पंजाब बनाम देविंदर सिंह (2024) में अनुसूचित जातियों के उप-वर्गीकरण से संबंधित अपने किस पूर्ववर्ती 5-न्यायाधीशों के फैसले को पलट दिया?',
    options: [
      'Indra Sawhney v. Union of India (1992)',
      'E.V. Chinnaiah v. State of Andhra Pradesh (2004)',
      'M. Nagaraj v. Union of India (2006)',
      'Jarnail Singh v. Lachhmi Narain Gupta (2018)'
    ],
    optionsHi: [
      'इंद्रा साहनी बनाम भारत संघ (1992)',
      'ई.वी. चिन्नैया बनाम आंध्र प्रदेश राज्य (2004)',
      'एम. नागराज बनाम भारत संघ (2006)',
      'जरनैल सिंह बनाम लछमी नारायण गुप्ता (2018)'
    ],
    answer: 1,
    explanation: 'A 7-judge Constitution Bench led by CJI D.Y. Chandrachud held (6:1) that E.V. Chinnaiah (2004) was incorrectly decided because Articles 15(4) and 16(4) empower states to create sub-classifications within SC/ST categories based on empirical backwardness.',
    explanationHi: '7-न्यायाधीशों की पीठ ने 2004 के ई.वी. चिन्नैया फैसले को निरस्त करते हुए राज्यों को उप-वर्गीकरण का अधिकार दिया।'
  },
  {
    id: 'caq-002',
    quizType: 'daily_20',
    dateOrMonth: '2026-12-06',
    category: 'New Acts & Bills',
    exam: ['CLAT', 'AILET'],
    question: 'Under the Bharatiya Nyaya Sanhita (BNS), 2023, which of the following novel penal punishments was statutorily introduced for the first time in Indian criminal law for petty offenses?',
    questionHi: 'भारतीय न्याय संहिता (BNS), 2023 के तहत छोटे अपराधों के लिए भारतीय आपराधिक कानून में पहली बार कौन सी नई सजा जोड़ी गई?',
    options: [
      'Exile or transportation across seas',
      'Community Service',
      'Solitary confinement without trial',
      'Loss of citizenship rights'
    ],
    optionsHi: [
      'देश निकाला या काला पानी',
      'सामुदायिक सेवा (Community Service)',
      'बिना मुकदमे के एकांत कारावास',
      'नागरिकता अधिकारों की जब्ती'
    ],
    answer: 1,
    explanation: 'Section 4(f) of the Bharatiya Nyaya Sanhita (BNS) officially added "Community Service" as a recognized statutory punishment for minor offenses such as petty theft, public defamation, and minor public nuisance.',
    explanationHi: 'बीएनएस की धारा 4(f) ने छोटे अपराधों के लिए औपचारिक रूप से "सामुदायिक सेवा" को सजा के रूप में मान्यता दी।'
  },
  {
    id: 'caq-003',
    quizType: 'daily_20',
    dateOrMonth: '2026-12-06',
    category: 'New Acts & Bills',
    exam: ['CLAT', 'AILET'],
    question: 'The Waqf (Amendment) Act, 2025 officially renamed the governing legislation in its expanded framework as:',
    questionHi: 'वक्फ (संशोधन) अधिनियम, 2025 ने विस्तारित ढांचे के तहत अधिनियम को किस नाम से जाना जाता है?',
    options: [
      'Central Religious Endowments Regulation Act',
      'Unified Waqf Management, Empowerment, Efficiency and Development (UMEED) Act Framework',
      'National Minority Trusts Digital Act',
      'Public Charitable Property Audit Act'
    ],
    optionsHi: [
      'केंद्रीय धार्मिक बंदोबस्त विनियमन अधिनियम',
      'यूनिफाइड वक्फ मैनेजमेंट, एम्पावरमेंट, एफिशिएंसी एंड डेवलपमेंट (UMEED) ढांचा',
      'राष्ट्रीय अल्पसंख्यक न्यास डिजिटल अधिनियम',
      'सार्वजनिक धर्मार्थ संपत्ति ऑडिट अधिनियम'
    ],
    answer: 1,
    explanation: 'Passed in April 2025, the Act renamed the statutory framework to Unified Waqf Management, Empowerment, Efficiency and Development (UMEED) to mandate centralized registration, audits, and broader representation.',
    explanationHi: 'अप्रैल 2025 में पारित संशोधन अधिनियम ने केंद्रीकृत पंजीकरण और पारदर्शिता के लिए UMEED ढांचा प्रस्तुत किया।'
  },
  {
    id: 'caq-006',
    quizType: 'daily_20',
    dateOrMonth: '2026-09-28',
    category: 'Constitutional Amendments',
    exam: ['CLAT', 'AILET'],
    question: 'The 106th Constitutional Amendment Act, 2023 (Nari Shakti Vandan Adhiniyam) provides what percentage of reservation for women in the Lok Sabha, State Legislative Assemblies, and Delhi Assembly?',
    questionHi: '106वें संविधान संशोधन अधिनियम, 2023 (नारी शक्ति वंदन अधिनियम) द्वारा लोकसभा और विधानसभाओं में महिलाओं के लिए कितने प्रतिशत आरक्षण का प्रावधान किया गया है?',
    options: [
      '25%',
      '33% (One-third)',
      '50%',
      '30%'
    ],
    optionsHi: [
      '25%',
      '33% (एक-तिहाई)',
      '50%',
      '30%'
    ],
    answer: 1,
    explanation: 'The Act reserves one-third (33%) of seats for women in the House of the People (Lok Sabha), State Legislative Assemblies, and the Legislative Assembly of the National Capital Territory of Delhi for a 15-year period.',
    explanationHi: 'लोकसभा और राज्य विधानसभाओं में 33% सीटें महिलाओं के लिए आरक्षित की गई हैं।'
  },
  {
    id: 'caq-007',
    quizType: 'weekly_50',
    dateOrMonth: '2026-09-28',
    category: 'Economy & Banking',
    exam: ['CLAT', 'AILET'],
    question: 'The Monetary Policy Committee (MPC) of the Reserve Bank of India consists of how many total voting members?',
    questionHi: 'भारतीय रिजर्व बैंक की मौद्रिक नीति समिति (MPC) में कुल कितने मतदान सदस्य होते हैं?',
    options: [
      '5 members',
      '6 members (3 from RBI, 3 appointed by Central Government)',
      '7 members',
      '9 members'
    ],
    optionsHi: [
      '5 सदस्य',
      '6 सदस्य (3 आरबीआई से, 3 केंद्र सरकार द्वारा नियुक्त)',
      '7 सदस्य',
      '9 सदस्य'
    ],
    answer: 1,
    explanation: 'Under Section 45ZB of the amended RBI Act 1934, the MPC consists of 6 members: the RBI Governor (Chairperson), the Deputy Governor in charge of monetary policy, one RBI officer, and three external members appointed by the Central Government.',
    explanationHi: 'एमपीसी में 6 सदस्य होते हैं (3 आरबीआई से और 3 केंद्र सरकार द्वारा नियुक्त)।'
  },
  {
    id: 'caq-009',
    quizType: 'weekly_50',
    dateOrMonth: '2026-09-28',
    category: 'International Courts & Law',
    exam: ['CLAT', 'AILET'],
    question: 'The principal judicial organ of the United Nations, the International Court of Justice (ICJ), has its permanent seat at:',
    questionHi: 'संयुक्त राष्ट्र के प्रधान न्यायिक अंग, अंतर्राष्ट्रीय न्यायालय (ICJ) का स्थायी मुख्यालय कहाँ स्थित है?',
    options: [
      'Geneva, Switzerland',
      'New York City, USA',
      'The Hague (Peace Palace), Netherlands',
      'Vienna, Austria'
    ],
    optionsHi: [
      'जिनेवा, स्विट्जरलैंड',
      'न्यूयॉर्क शहर, यूएसए',
      'द हेग (पीस पैलेस), नीदरलैंड्स',
      'विएना, ऑस्ट्रिया'
    ],
    answer: 2,
    explanation: 'The ICJ was established in June 1945 by the Charter of the UN and began work in April 1946 at the Peace Palace in The Hague, Netherlands.',
    explanationHi: 'आईसीजे का मुख्यालय द हेग, नीदरलैंड्स में पीस पैलेस में स्थित है।'
  },
  {
    id: 'caq-2026-011',
    quizType: 'monthly_100',
    dateOrMonth: '2026-12-06',
    category: 'Data Privacy & Tech Law',
    exam: ['CLAT', 'AILET'],
    question: 'Under the Digital Personal Data Protection (DPDP) Act & Rules, which regulatory body adjudicates data breach complaints and imposes statutory monetary penalties?',
    questionHi: 'डिजिटल व्यक्तिगत डेटा संरक्षण (DPDP) अधिनियम एवं नियमों के तहत डेटा उल्लंघन शिकायतों का न्यायनिर्णयन कौन सा नियामक निकाय करता है?',
    options: [
      'Telecom Regulatory Authority of India (TRAI)',
      'Data Protection Board of India (DPBI)',
      'Competition Commission of India (CCI)',
      'Securities and Exchange Board of India (SEBI)'
    ],
    optionsHi: [
      'भारतीय दूरसंचार विनियामक प्राधिकरण (TRAI)',
      'भारतीय डेटा संरक्षण बोर्ड (DPBI)',
      'भारतीय प्रतिस्पर्धा आयोग (CCI)',
      'भारतीय प्रतिभूति और विनिमय बोर्ड (SEBI)'
    ],
    answer: 1,
    explanation: 'The DPDP framework establishes the Data Protection Board of India (DPBI) as an independent digital-by-design adjudicatory body empowered to investigate breaches and levy penalties up to Rs 250 crore.',
    explanationHi: 'डीपीडीपी ढांचा डेटा उल्लंघनों की जांच और दंड लगाने के लिए भारतीय डेटा संरक्षण बोर्ड (DPBI) की स्थापना करता है।'
  },
  {
    id: 'caq-2026-012',
    quizType: 'monthly_100',
    dateOrMonth: '2026-12-06',
    category: 'Supreme Court & Environment',
    exam: ['CLAT', 'AILET'],
    question: 'In M.K. Ranjitsinh v. Union of India (2024), conservation of which critically endangered bird species prompted the Supreme Court to declare protection against adverse climate effects a Fundamental Right?',
    questionHi: 'एम.के. रणजीतसिंह बनाम भारत संघ (2024) में किस गंभीर रूप से लुप्तप्राय पक्षी प्रजाति के संरक्षण के दौरान सर्वोच्च न्यायालय ने जलवायु परिवर्तन से सुरक्षा को मौलिक अधिकार घोषित किया?',
    options: [
      'Sarus Crane',
      'Great Indian Bustard',
      'Siberian Crane',
      'Indian Vulture'
    ],
    optionsHi: [
      'सारस क्रेन',
      'ग्रेट इंडियन बस्टर्ड (गोडावण)',
      'साइबेरियन क्रेन',
      'भारतीय गिद्ध'
    ],
    answer: 1,
    explanation: 'While balancing solar/wind transmission lines with the habitat of the Great Indian Bustard in Rajasthan and Gujarat, the Supreme Court recognized the fundamental right to be free from adverse effects of climate change under Articles 21 and 14.',
    explanationHi: 'ग्रेट इंडियन बस्टर्ड के संरक्षण मामले में न्यायालय ने अनुच्छेद 21 और 14 के तहत जलवायु सुरक्षा का अधिकार मान्य किया।'
  },
  {
    id: 'caq-2026-013',
    quizType: 'monthly_100',
    dateOrMonth: '2026-12-06',
    category: 'International Treaties & Geopolitics',
    exam: ['CLAT', 'AILET'],
    question: 'Following Indonesia (2022), India (2023), Brazil (2024), and South Africa (2025), which country holds the G20 Presidency in 2026?',
    questionHi: 'इंडोनेशिया (2022), भारत (2023), ब्राजील (2024) और दक्षिण अफ्रीका (2025) के बाद वर्ष 2026 में जी20 (G20) की अध्यक्षता किस देश के पास है?',
    options: [
      'United Kingdom',
      'United States of America',
      'Japan',
      'France'
    ],
    optionsHi: [
      'यूनाइटेड किंगडम',
      'संयुक्त राज्य अमेरिका',
      'जापान',
      'फ्रांस'
    ],
    answer: 1,
    explanation: 'The United States assumed the rotating G20 Presidency for 2026 following South Africa\'s 2025 presidency.',
    explanationHi: 'दक्षिण अफ्रीका (2025) के बाद संयुक्त राज्य अमेरिका ने वर्ष 2026 की जी20 अध्यक्षता संभाली।'
  }
];
