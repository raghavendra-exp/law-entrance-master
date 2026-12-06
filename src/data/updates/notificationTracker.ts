import { ExamType } from '../../types';

export interface ExamEventTracker {
  id: string;
  exam: ExamType;
  academicYear: string;
  stageName: string;
  stageNameHi: string;
  status: 'completed' | 'active' | 'upcoming';
  scheduledDate: string;
  officialSource: string;
  officialUrl: string;
  summary: string;
  summaryHi: string;
  actionRequired?: string;
  actionRequiredHi?: string;
}

export const NOTIFICATION_TIMELINE: ExamEventTracker[] = [
  // CLAT 2027 Timeline (Current Cycle: Dec 6, 2026)
  {
    id: 'clat-notif-01',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Official Notification & Information Brochure Release',
    stageNameHi: 'आधिकारिक अधिसूचना एवं सूचना विवरणिका जारी',
    status: 'completed',
    scheduledDate: 'July 22, 2026',
    officialSource: 'Consortium of NLUs',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Consortium of NLUs published the official CLAT 2027 notification and information brochure for 5-Year Integrated LL.B. (Hons.) and LL.M. programs across 26 participating institutions.',
    summaryHi: 'कंसोर्टियम ऑफ एनएलयू ने 22 जुलाई 2026 को 26 प्रतिभागी संस्थानों के लिए CLAT 2027 की आधिकारिक अधिसूचना जारी की।'
  },
  {
    id: 'clat-notif-02',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Online Registration & Application Window (Extended)',
    stageNameHi: 'ऑनलाइन पंजीकरण एवं आवेदन पोर्टल (विस्तारित)',
    status: 'completed',
    scheduledDate: 'August 3 – November 7, 2026',
    officialSource: 'Consortium of NLUs Portal',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Application portal opened on August 3, 2026 and closed on November 7, 2026 (extended from October 31). Fee: Rs 4,000 for General/OBC/NRI; Rs 3,500 for SC/ST/BPL.',
    summaryHi: 'ऑनलाइन आवेदन 3 अगस्त से 7 नवंबर 2026 (विस्तारित) तक चला। शुल्क: सामान्य/ओबीसी ₹4,000, एससी/एसटी/बीपीएल ₹3,500।'
  },
  {
    id: 'clat-notif-04',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Admit Card / Hall Ticket Download',
    stageNameHi: 'प्रवेश पत्र (Admit Card) डाउनलोड',
    status: 'completed',
    scheduledDate: 'November 2026',
    officialSource: 'Consortium Candidate Portal',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Official CLAT 2027 admit cards issued with allotted test center details, candidate roll numbers, and exam day instructions.',
    summaryHi: 'परीक्षा केंद्र विवरण और रोल नंबर के साथ CLAT 2027 प्रवेश पत्र जारी।'
  },
  {
    id: 'clat-notif-05',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'CLAT 2027 Examination Conducted (Pen & Paper OMR)',
    stageNameHi: 'CLAT 2027 परीक्षा संपन्न (ऑफ़लाइन ओएमआर)',
    status: 'completed',
    scheduledDate: 'December 6, 2026 (Sunday, 2:00 PM – 4:00 PM IST)',
    officialSource: 'Consortium Calendar of Events',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Nationwide offline examination successfully conducted on Sunday, December 6, 2026: 120 MCQs across 5 sections in 120 minutes (PwD extra 40 minutes till 4:40 PM); -0.25 negative marking.',
    summaryHi: '6 दिसंबर 2026 (रविवार, दोपहर 2:00 – 4:00 बजे) को राष्ट्रव्यापी ऑफ़लाइन परीक्षा सफलतापूर्वक संपन्न: 120 प्रश्न, 2 घंटे की अवधि, -0.25 नकारात्मक अंकन।'
  },
  {
    id: 'clat-notif-06',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Provisional Answer Key & Objections Window',
    stageNameHi: 'अनंतिम उत्तर कुंजी एवं आपत्ति विंडो',
    status: 'active',
    scheduledDate: 'Expected Tentatively ~December 9, 2026',
    officialSource: 'Consortium Grievance Portal',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Following the December 6 exam, the Consortium releases the Provisional Answer Key (Sets A, B, C, D) and master question booklet, along with an online objection portal (typically Rs 500 per question objection).',
    summaryHi: '6 दिसंबर की परीक्षा के पश्चात कंसोर्टियम द्वारा अनंतिम उत्तर कुंजी (सेट A, B, C, D) एवं आपत्ति पोर्टल जारी किया जाता है।',
    actionRequired: 'Check consortiumofnlus.ac.in candidate login for the official provisional answer key release and objection deadline.',
    actionRequiredHi: 'अनंतिम उत्तर कुंजी और आपत्ति समयसीमा के लिए consortiumofnlus.ac.in पर लॉग इन जांचें।'
  },
  {
    id: 'clat-notif-07',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Final Answer Key & Declaration of Results (AIR)',
    stageNameHi: 'अंतिम उत्तर कुंजी एवं परीक्षा परिणाम (AIR) घोषणा',
    status: 'upcoming',
    scheduledDate: 'Mid December 2026',
    officialSource: 'Consortium of NLUs',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Publication of final answer key, scorecards, All India Ranks (AIR), category merit lists, and invitations for centralized counselling.',
    summaryHi: 'अंतिम अंक, ऑल इंडिया रैंक और काउंसलिंग आमंत्रण जारी।'
  },
  {
    id: 'clat-notif-08',
    exam: 'CLAT',
    academicYear: '2027',
    stageName: 'Centralized Counselling & Seat Allotment (Rounds 1–5)',
    stageNameHi: 'केंद्रीयकृत काउंसलिंग एवं सीट आवंटन (चरण 1 से 5)',
    status: 'upcoming',
    scheduledDate: 'December 2026 – May 2027',
    officialSource: 'Consortium Counselling Portal',
    officialUrl: 'https://consortiumofnlus.ac.in',
    summary: 'Seat allocation strictly on merit-cum-preference across 26 Consortium member institutions. Exercise Freeze, Float, or Exit options across allotment lists.',
    summaryHi: 'मेरिट और वरीयता के आधार पर 5 चरणों में फ्रीज, फ्लोट या एग्जिट द्वारा सीट आवंटन।'
  },

  // AILET 2027 Timeline
  {
    id: 'ailet-notif-01',
    exam: 'AILET',
    academicYear: '2027',
    stageName: 'AILET 2027 Notification & Application Window',
    stageNameHi: 'AILET 2027 आधिकारिक अधिसूचना एवं आवेदन अवधि',
    status: 'completed',
    scheduledDate: 'August 7 – November 2026',
    officialSource: 'NLU Delhi Official Portal',
    officialUrl: 'https://nationallawuniversitydelhi.in',
    summary: 'Application portal opened August 7, 2026 for B.A. LL.B. (Hons.), LL.M., and Ph.D. programs at NLU Delhi, concluding in mid-November 2026.',
    summaryHi: 'एनएलयू दिल्ली द्वारा 7 अगस्त से नवंबर 2026 तक ऑनलाइन आवेदन प्रक्रिया संपन्न।'
  },
  {
    id: 'ailet-notif-01b',
    exam: 'AILET',
    academicYear: '2027',
    stageName: 'AILET 2027 Admit Card Release & Download Window',
    stageNameHi: 'AILET 2027 प्रवेश पत्र जारी एवं डाउनलोड',
    status: 'active',
    scheduledDate: 'November 24 – December 6/13, 2026',
    officialSource: 'NLU Delhi Examination Portal',
    officialUrl: 'https://nationallawuniversitydelhi.in',
    summary: 'AILET 2027 Admit Cards released on November 24, 2026 (preponed from Nov 30). Candidates must download and verify test center particulars before exam day.',
    summaryHi: '24 नवंबर 2026 को प्रवेश पत्र जारी। परीक्षा दिवस से पूर्व हॉल टिकट डाउनलोड एवं जांच सुनिश्चित करें।',
    actionRequired: 'Log in to the NLU Delhi admission portal immediately to download and print your AILET 2027 Hall Ticket.',
    actionRequiredHi: 'एनएलयू दिल्ली पोर्टल से अपना AILET 2027 प्रवेश पत्र तुरंत डाउनलोड और प्रिंट करें।'
  },
  {
    id: 'ailet-notif-02',
    exam: 'AILET',
    academicYear: '2027',
    stageName: 'AILET 2027 Examination (Offline Pen & Paper)',
    stageNameHi: 'AILET 2027 परीक्षा (ऑफ़लाइन ओएमआर)',
    status: 'upcoming',
    scheduledDate: 'December 13, 2026 (Sunday, 2:00 PM – 4:00 PM IST)',
    officialSource: 'NLU Delhi Examination Cell',
    officialUrl: 'https://nationallawuniversitydelhi.in',
    summary: '150 MCQs (UG) / 100 MCQs (PG) in 120 minutes across English (50), Current Affairs & GK (30), and Logical Reasoning (70); -0.25 negative marking.',
    summaryHi: 'रविवार, 13 दिसंबर 2026 (दोपहर 2:00 – 4:00 बजे): 150 प्रश्न (UG), 120 मिनट, 3 खंड, -0.25 नकारात्मक अंकन।',
    actionRequired: 'Reach test venue with printed Hall Ticket, valid Government Photo ID, and blue/black ballpoint pen.',
    actionRequiredHi: 'हॉल टिकट, मूल फोटो पहचान पत्र और बॉलपॉइंट पेन के साथ समय पर केंद्र पहुंचें।'
  },
  {
    id: 'ailet-notif-03',
    exam: 'AILET',
    academicYear: '2027',
    stageName: 'AILET Answer Key, Results & NLU Delhi Counselling',
    stageNameHi: 'एआईलेट उत्तर कुंजी, परिणाम एवं एनएलयू दिल्ली काउंसलिंग',
    status: 'upcoming',
    scheduledDate: 'Late December 2026 – January 2027',
    officialSource: 'NLU Delhi Registrar Office',
    officialUrl: 'https://nationallawuniversitydelhi.in',
    summary: 'Provisional/final answer key publication, merit list release, online counselling registration, and seat confirmation at NLU Delhi.',
    summaryHi: 'उत्तर कुंजी, मेरिट सूची और शुल्क जमा कर एनएलयू दिल्ली में सीट सुरक्षित करना।'
  }
];
