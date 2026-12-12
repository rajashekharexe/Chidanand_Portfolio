/**
 * ============================================================================
 * AUTHENTIC PORTFOLIO DATA — PROF. CHIDANAND NAVI
 * ----------------------------------------------------------------------------
 * Sourced directly from Prof. Chidanand Navi's CV, GEORJ publications,
 * conference/seminar record, and class evaluation register.
 * ============================================================================
 */

export interface MetricItem {
  id: string;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

export interface PhilosophyPillar {
  id: string;
  index: string;
  title: string;
  latinSubtitle: string;
  summary: string;
  socraticPrompt: string;
  principle: string;
  metricsTag: string;
}

export interface CourseItem {
  id: string;
  code: string;
  category: 'BBA' | 'BCA' | 'Pedagogy';
  title: string;
  level: string;
  duration: string;
  assessmentSplit: string;
  tagline: string;
  description: string;
  outcomes: string[];
  syllabus: { week: string; topic: string; focus: string }[];
  readings: string[];
  featured?: boolean;
}

export interface PublicationArticle {
  id: string;
  year: string;
  kind: 'Research Article' | 'Poem';
  title: string;
  journal: string;
  abstract: string;
  image: string;
}

export interface ConferencePaper {
  sl: string;
  year: string;
  level: 'International' | 'National' | 'State Level';
  program: 'Conference' | 'Seminar';
  title: string;
  organizer: string;
  date: string;
  image: string;
}

export interface CareerMilestone {
  period: string;
  role: string;
  institution: string;
  summary: string;
  tag: string;
}

export interface QualificationItem {
  year: string;
  degree: string;
  college: string;
  university: string;
  medium: string;
  percentage: string;
}

export interface LiteraryAuthorStudy {
  id: string;
  author: string;
  work: string;
  theme: string;
  venue: string;
  date: string;
  level: 'International' | 'National' | 'State Level';
  paperTitle: string;
  insight: string;
}

export interface OdysseyStep {
  era: string;
  place: string;
  title: string;
  subtitle: string;
  description: string;
  highlight: string;
}

export const PORTFOLIO_DATA = {
  identity: {
    monogram: 'C.',
    name: 'Prof. Chidanand Navi',
    fullName: 'Chidanand Navi',
    qualificationsShort: 'M.A. (English), M.Ed., B.Ed.',
    honorific: 'Assistant Professor of English',
    institution: "BLDEA's A. S. Patil College of Commerce (Autonomous), Vijayapura",
    institutionShort: "BLDEA's A. S. Patil College of Commerce, Vijayapura",
    pinCode: 'Karnataka — 586103',
    hometown: 'Shiraguppi, Tq. Jamakhandi, Dist. Bagalkot — 587119',
    email: 'chida494@gmail.com',
    phones: ['+91 87921 27278', '+91 97394 20677'],
    languages: 'English · Kannada · Hindi',
    officeHours: 'Mon – Sat · Campus & Faculty Office Hours',
    availabilityBadge: "Assistant Professor · BLDEA's A. S. Patil College (Autonomous)",
    heroHeadlineLines: ['Teaching,', 'Tracked One', 'Mark at a Time.'],
    heroAccentLine: 'Tracked One',
    heroBio:
      "I teach and track student progress the way it has always mattered most—up close, subject by subject. From English literature and modern linguistics to BBA & BCA evaluation, every class is built from zero level with clarity and care.",
    quote:
      '“Better ideas build a brighter future—when a teacher builds from zero level, every learner discovers their own voice.”',
    portraitHero: '/images/chidanand-faculty.jpg',
    portraitStudio: '/images/chidanand-studio.jpg',
    portraitCampus: '/images/chidanand-campus.jpg',
    sculptureImage: '/images/mobius-sculpture.jpg',
    deskImage: '/images/scholar-desk.jpg',
    marqueeKeywords: [
      'English Literature & Linguistics',
      'BBA & BCA Pedagogy',
      'Close-Range Evaluation',
      'Multi-Media Teaching',
      'GEORJ Published Scholar',
      'Teacher Training Outreach',
      'Indian English Fiction',
    ],
  },

  metrics: [
    {
      id: 'experience',
      value: 10,
      suffix: '+',
      label: 'Years of Teaching',
      detail: 'Chandaragi, Umadi & BLDEA Vijayapura',
    },
    {
      id: 'conferences',
      value: 13,
      suffix: '',
      label: 'Seminar & Conference Papers',
      detail: 'International, National & State symposia',
    },
    {
      id: 'journal',
      value: 5,
      suffix: '',
      label: 'GEORJ Journal Works',
      detail: 'Research articles & original English poems',
    },
    {
      id: 'certificates',
      value: 7,
      suffix: '',
      label: 'Workshops & Certificates',
      detail: 'National, State & faculty training programs',
    },
  ] satisfies MetricItem[],

  philosophy: [
    {
      id: 'up-close',
      index: '01',
      title: 'Up-Close Student Evaluation',
      latinSubtitle: 'Attention beyond final exam scores',
      summary:
        'Great teaching never waits for semester-end results to notice a student falling behind. Tracking First IA, Second IA, assignments, notes, attendance, and classroom behaviour keeps mentorship personal, fair, and transparent.',
      socraticPrompt: '“How is each student progressing week by week across writing, presence, and voice?”',
      principle: 'Continuous Mentorship',
      metricsTag: '30 IA + 70 Theory Rubric',
    },
    {
      id: 'literature-to-language',
      index: '02',
      title: 'Teaching Language Through Literature',
      latinSubtitle: 'Grammar alive inside human stories',
      summary:
        'Rather than isolating vocabulary and syntax as dry rules, classroom inquiry draws on Indian English novels, poetry, and modern linguistics—helping BBA and BCA students read critically and speak with confidence.',
      socraticPrompt: '“What human truth is the author encoding between these sentences?”',
      principle: 'Literary Fluency',
      metricsTag: 'ELTAI Hyderabad Paper',
    },
    {
      id: 'zero-to-one',
      index: '03',
      title: 'Building From Zero Level & Multi-Media',
      latinSubtitle: 'Clear foundations for diverse classrooms',
      summary:
        'A core strength refined across rural residential schools and autonomous degree colleges: starting cleanly from foundational clarity, integrating multi-media aids and DTP craft, and welcoming every new pedagogical challenge.',
      socraticPrompt: '“If a learner starts hesitant in English, how do we build certainty step by step?”',
      principle: 'Foundational Scaffolding',
      metricsTag: '10+ Yrs Classroom Craft',
    },
    {
      id: 'empowerment',
      index: '04',
      title: 'Education as Empowerment',
      latinSubtitle: 'Dignity, minority rights & social insight',
      summary:
        'Across 13 national and international seminar papers—from teacher education protecting minority rights to translation and feminist criticism—scholarship remains anchored in elevating students and surrounding teaching communities.',
      socraticPrompt: '“How does mastering language unlock voice, agency, and social fairness?”',
      principle: 'Humanistic Scholarship',
      metricsTag: 'Teacher Training Outreach',
    },
  ] satisfies PhilosophyPillar[],

  courses: [
    {
      id: 'bba-eng-1',
      code: 'BBA · ENG-I',
      category: 'BBA',
      title: 'English-I: Literary Foundations & Expression',
      level: 'Undergraduate Commerce & Management',
      duration: 'Semester I',
      assessmentSplit: '30 IA (6 × 5) + 70 Theory',
      featured: true,
      tagline:
        'Building articulate business communicators through prose, poetry, and structured continuous internal assessment.',
      description:
        "Core undergraduate English paper for BBA scholars at BLDEA's A. S. Patil College of Commerce (Autonomous). Pairs close textual reading with structured speaking, notes discipline, and analytical writing.",
      outcomes: [
        'Write concise, grammatically sound responses and structured essays',
        'Develop classroom confidence through guided discussion and attendance discipline',
        'Connect literary themes to ethical leadership and commerce contexts',
      ],
      syllabus: [
        { week: 'Unit I', topic: 'Foundations of Modern Prose & Comprehension', focus: 'Close reading, precision vocabulary & tone' },
        { week: 'Unit II', topic: 'Poetry, Rhythm & Interpretive Clarity', focus: 'Imagery, critical appreciation & theme analysis' },
        { week: 'Unit III', topic: 'Applied Grammar & Academic Composition', focus: 'Syntax accuracy, paragraph craft & formal letters' },
        { week: 'Assessment', topic: 'Dual IA, Assignments, Notes & Behaviour', focus: '6 continuous 5-mark checkpoints + 70-mark theory' },
      ],
      readings: [
        'Navi, C. — An Introduction to Language and Linguistics in Modern Perspective (GEORJ)',
        'Selected Indian English Short Fiction & Essays',
      ],
    },
    {
      id: 'bba-eng-3',
      code: 'BBA · ENG-III',
      category: 'BBA',
      title: 'English-III: Critical Prose & Professional Discourse',
      level: 'Second Year BBA Cohort',
      duration: 'Semester III',
      assessmentSplit: '30 IA (6 × 5) + 70 Theory',
      tagline:
        'Deepening persuasive communication, critical essays, and cross-cultural understanding for future leaders.',
      description:
        'Third-semester BBA English curriculum emphasizing persuasive discourse, analytical argumentation, presentation craft, and reading contemporary Indian and global narratives.',
      outcomes: [
        'Analyze complex literary texts and societal perspectives with clarity',
        'Draft polished business correspondence, reports, and analytical notes',
        'Articulate balanced viewpoints in oral and written evaluations',
      ],
      syllabus: [
        { week: 'Unit I', topic: 'Indian English Fiction & Cultural Dialogue', focus: 'Voice, identity & cross-cultural perspective' },
        { week: 'Unit II', topic: 'Executive Communication & Rhetoric', focus: 'Report writing, précis & structured arguments' },
        { week: 'Unit III', topic: 'Critical Reading & Seminar Synthesis', focus: 'Interpretation, evidence & editorial clarity' },
        { week: 'Assessment', topic: 'Continuous Register & Semester Theory', focus: 'Full 100-mark evaluation scale (A+ to F)' },
      ],
      readings: [
        "Navi, C. — R. K. Narayan's Contribution in Indian English Novel",
        'Navi, C. — Translation as a Means of Empowerment',
      ],
    },
    {
      id: 'bca-eng-1',
      code: 'BCA · ENG-I',
      category: 'BCA',
      title: 'English-I: Language Mechanics & Analytical Writing',
      level: 'Undergraduate Computer Applications',
      duration: 'Semester I',
      assessmentSplit: '30 IA (6 × 5) + 70 Theory',
      tagline:
        'Empowering computing students with crisp language mechanics, reading comprehension, and disciplined expression.',
      description:
        'Designed for first-semester BCA students transitioning into technical higher education—bridging linguistic hesitation through structured linguistics, visual teaching aids, and steady feedback.',
      outcomes: [
        'Master sentence structure, clarity, and everyday technical English fluency',
        'Maintain structured class notes and timely written assignments',
        'Engage confidently in English-medium academic seminars and lab vivas',
      ],
      syllabus: [
        { week: 'Unit I', topic: 'Linguistics & Functional Grammar Foundations', focus: 'Clause logic, tense precision & common error repair' },
        { week: 'Unit II', topic: 'Short Prose, Biographies & Scientific Temper', focus: 'Summarizing ideas concisely without jargon' },
        { week: 'Unit III', topic: 'Structured Writing & Note-Making', focus: 'Paragraph unity, technical summaries & etiquette' },
      ],
      readings: [
        'Navi, C. — Importance of Multi-Media and Teaching of English',
        'Navi, C. — To Be an English Man (A Love for English)',
      ],
    },
    {
      id: 'bca-eng-3',
      code: 'BCA · ENG-III',
      category: 'BCA',
      title: 'English-III: Literature, Media & Professional Voice',
      level: 'Second Year BCA Cohort',
      duration: 'Semester III',
      assessmentSplit: '30 IA (6 × 5) + 70 Theory',
      tagline:
        'Merging literary empathy, contemporary social critique, and crisp communication for technology graduates.',
      description:
        'Third-semester BCA course connecting literature, modern media literacy, and professional communication so software graduates enter industry with both technical rigour and human articulation.',
      outcomes: [
        'Examine gender, caste, and ethical themes in contemporary literature',
        'Present technical and non-technical ideas persuasively in interviews',
        'Demonstrate consistent attendance, collaboration, and academic responsibility',
      ],
      syllabus: [
        { week: 'Unit I', topic: 'Contemporary Literature & Social Awareness', focus: 'Empathy, representation & critical reflection' },
        { week: 'Unit II', topic: 'Professional & Interview Communication', focus: 'Formal correspondence, presentation & clarity' },
        { week: 'Unit III', topic: 'Critical Essay & Synthesis', focus: 'Structured argumentation under semester examination' },
      ],
      readings: [
        "Navi, C. — Arundhati Roy's 'The Ministry of Utmost Happiness' (Social Justice Study)",
        'Navi, C. — Books Are My Umbles (Poem)',
      ],
    },
    {
      id: 'faculty-outreach',
      code: 'PED · OUTREACH',
      category: 'Pedagogy',
      title: 'Teacher Training & Multi-Media English Studio',
      level: 'Faculty & School Educator Workshops',
      duration: 'Modular Workshops',
      assessmentSplit: 'Practice-Led Faculty Seminars',
      tagline:
        'Equipping educators across schools and colleges with multi-media English instruction and fair classroom rubrics.',
      description:
        'Rooted in real teacher training workshops conducted in surrounding schools near Umadi (Sangli) and higher-education policy studies spanning pre- and post-independence commissions in India.',
      outcomes: [
        'Deploy low-barrier multi-media strategies for bilingual classrooms',
        'Design fair, transparent 6-part internal assessment tracking systems',
        'Contextualize Indian educational policy within everyday classroom equity',
      ],
      syllabus: [
        { week: 'Module 01', topic: 'Multi-Media Classroom Aids', focus: 'Audio-visual fluency for English learners' },
        { week: 'Module 02', topic: 'Sustaining Quality in Higher Education', focus: 'Faculty accountability & active mentorship' },
        { week: 'Module 03', topic: 'Educational Commissions in India', focus: 'Historical policy arc before & after 1947' },
      ],
      readings: [
        'Navi, C. — Educational Commissions/Policies Before & Post-Independence in India (GEORJ)',
        'Navi, C. — Responsibilities of the Teachers: Sustaining Quality in Higher Education',
      ],
    },
  ] satisfies CourseItem[],

  georjPublications: [
    {
      id: 'pub-1',
      year: 'GEORJ',
      kind: 'Research Article',
      title: 'An Introduction to Language and Linguistics in Modern Perspective',
      journal: 'Global English-Oriented Research Journal (GEORJ), Kerala',
      abstract:
        'Examines foundational linguistic structures, modern pedagogical approaches to English acquisition, and practical bridges between theoretical grammar and living communication.',
      image: '/images/scholar-desk.jpg',
    },
    {
      id: 'pub-2',
      year: 'GEORJ',
      kind: 'Research Article',
      title: 'An Overview on Educational Commissions / Policies Before Independence in India',
      journal: 'Global English-Oriented Research Journal (GEORJ), Kerala',
      abstract:
        'Traces the historical trajectory of pre-1947 Indian educational commissions, institutional frameworks, and their lasting imprint on medium-of-instruction debates.',
      image: '/images/chidanand-studio.jpg',
    },
    {
      id: 'pub-3',
      year: 'GEORJ',
      kind: 'Research Article',
      title: 'An Overview on Educational Commissions / Policies Post-Independence in India',
      journal: 'Global English-Oriented Research Journal (GEORJ), Kerala',
      abstract:
        'Surveys post-independence commissions and policy reforms shaping higher education, quality standards, teacher training, and inclusive access across India.',
      image: '/images/mobius-sculpture.jpg',
    },
    {
      id: 'pub-4',
      year: 'GEORJ',
      kind: 'Poem',
      title: 'To Be an English Man (A Love for English)',
      journal: 'Global English-Oriented Research Journal (GEORJ), Kerala',
      abstract:
        'An original verse celebration of linguistic curiosity, expressive wonder, and a teacher’s enduring affection for the craft of the English language.',
      image: '/images/chidanand-faculty.jpg',
    },
    {
      id: 'pub-5',
      year: 'GEORJ',
      kind: 'Poem',
      title: 'Books Are My Umbles',
      journal: 'Global English-Oriented Research Journal (GEORJ), Kerala',
      abstract:
        'Original lyrical poetry reflecting on quiet companionship with books, lifelong reading habits, and intellectual humility in the life of a scholar.',
      image: '/images/scholar-desk.jpg',
    },
  ] satisfies PublicationArticle[],

  conferences: [
    {
      sl: '13',
      year: '2025',
      level: 'National',
      program: 'Seminar',
      title: "Identification of Gender, Caste & Social Injustice in Arundhati Roy's 'The Ministry of Utmost Happiness'",
      organizer: 'Sangolli Rayanna First Grade Constituent College, Belagavi',
      date: '3rd & 4th April 2025',
      image: '/images/chidanand-campus.jpg',
    },
    {
      sl: '12',
      year: '2018',
      level: 'International',
      program: 'Conference',
      title: 'Varying Voices of Women Empowerment throughout the Journey of Feminist Criticism',
      organizer: 'Department of Hindi, Karnataka University, Dharwad',
      date: '16th & 17th March 2018',
      image: '/images/chidanand-studio.jpg',
    },
    {
      sl: '11',
      year: '2018',
      level: 'National',
      program: 'Seminar',
      title: 'Responsibilities of the Teachers: Sustaining Quality in Higher Education',
      organizer: 'Shri Krishnarao Annarao Lokapur Arts, Science & Commerce College, Athani',
      date: '19th & 20th January 2018',
      image: '/images/chidanand-faculty.jpg',
    },
    {
      sl: '10',
      year: '2016',
      level: 'National',
      program: 'Conference',
      title: 'Feminist Criticism as a Tool of Woman Empowerment',
      organizer: 'Krantiveer Sangolli Rayanna College of Education, Belagavi',
      date: '26th & 27th November 2016',
      image: '/images/mobius-sculpture.jpg',
    },
    {
      sl: '09',
      year: '2016',
      level: 'International',
      program: 'Conference',
      title: 'Teaching Language through Literature',
      organizer: 'Vasavi College of Engineering (Autonomous), ELTAI Hyderabad',
      date: '30th June – 2nd July 2016',
      image: '/images/scholar-desk.jpg',
    },
    {
      sl: '08',
      year: '2015',
      level: 'State Level',
      program: 'Seminar',
      title: 'The Role of Teacher Education Protecting the Rights of Minorities',
      organizer: 'Krantiveer Sangolli Rayanna College of Education, Belagavi',
      date: '28th & 29th March 2015',
      image: '/images/chidanand-studio.jpg',
    },
    {
      sl: '07',
      year: '2015',
      level: 'State Level',
      program: 'Seminar',
      title: "The Trilogy in Manju Kapur's 'Difficult Daughters'",
      organizer: 'Shri Satya Sai Institute of Home Science (for Women), Dharwad',
      date: '28th March 2015',
      image: '/images/scholar-desk.jpg',
    },
    {
      sl: '06',
      year: '2015',
      level: 'International',
      program: 'Conference',
      title: "The Theme of 'Feminism' in Shobha De's 'Socialite Evenings'",
      organizer: 'Garden City College, Bangalore',
      date: '6th & 7th February 2015',
      image: '/images/mobius-sculpture.jpg',
    },
    {
      sl: '05',
      year: '2014',
      level: 'National',
      program: 'Seminar',
      title: "A Journey of Contemporary Women in Quest for Identity in Anita Nair's 'Ladies Coupe'",
      organizer: 'J. E. Society’s Shri K. A. Lokapur Arts, Science, Commerce, BBA & P.G. Studies, Athani',
      date: '6th September 2014',
      image: '/images/chidanand-campus.jpg',
    },
    {
      sl: '04',
      year: '2014',
      level: 'State Level',
      program: 'Seminar',
      title: "R. K. Narayan's Contribution in Indian English Novel",
      organizer: 'Shri Satya Sai Institute of Home Science (for Women), Dharwad',
      date: '18th March 2014',
      image: '/images/scholar-desk.jpg',
    },
    {
      sl: '03',
      year: '2014',
      level: 'National',
      program: 'Seminar',
      title: 'Translation as a Means of Empowerment',
      organizer: "KLE Society's Lingaraj College, Belagavi",
      date: '1st & 2nd March 2014',
      image: '/images/mobius-sculpture.jpg',
    },
    {
      sl: '02',
      year: '2013',
      level: 'International',
      program: 'Seminar',
      title: "Cross Cultural Conflict in Bharati Mukherjee's Novel 'The Tiger's Daughter'",
      organizer: "Karnataka State Women's University, Bijapur",
      date: '25th & 26th October 2013',
      image: '/images/chidanand-studio.jpg',
    },
    {
      sl: '01',
      year: '2013',
      level: 'National',
      program: 'Seminar',
      title: 'Importance of Multi-Media and Teaching of English',
      organizer: 'C. S. Bebalagi Arts, Sha. M. R. Palresha Science & G. L. Rathi Commerce College, Ramdurg',
      date: '6th & 7th September 2013',
      image: '/images/scholar-desk.jpg',
    },
  ] satisfies ConferencePaper[],

  careerTimeline: [
    {
      period: '2024 — Present',
      role: 'Assistant Professor of English',
      institution: "BLDEA's A. S. Patil College of Commerce (Autonomous), Vijayapura",
      summary:
        'Teaching English-I and English-III across BBA and BCA cohorts while guiding continuous internal evaluation, literary fluency, and communication craft.',
      tag: 'Current Chair',
    },
    {
      period: '3 Years',
      role: 'Lecturer & Teacher Training Facilitator',
      institution: 'ACS College & M. V. High School & Jr. College, Umadi (Sangli, MH)',
      summary:
        'Delivered junior and degree-level English instruction alongside regional teacher-training programs for surrounding schools across Umadi.',
      tag: 'Higher & Jr. College',
    },
    {
      period: '5 Years',
      role: 'Residential English Educator',
      institution: 'Composite Residential English Medium High School & P.U. Science College, Chandaragi',
      summary:
        'Built deep foundational English skills from the ground up across residential high school and Pre-University Science classrooms in Ramdurg, Belagavi.',
      tag: 'Residential PU & School',
    },
  ] satisfies CareerMilestone[],

  qualifications: [
    {
      year: 'Dec 2021',
      degree: 'M.Ed.',
      college: 'Rani Channamma University P.G. Campus, Vidyasangam, Belagavi',
      university: 'Rani Channamma University, Belagavi',
      medium: 'English',
      percentage: '72.90%',
    },
    {
      year: 'Feb 2016',
      degree: 'B.Ed.',
      college: 'K. S. R. College of Education, Nehru Nagar, Belagavi',
      university: 'Rani Channamma University, Belagavi',
      medium: 'English',
      percentage: '73.59%',
    },
    {
      year: 'Aug 2014',
      degree: 'M.A. (English)',
      college: 'Rani Channamma University P.G. Campus, Vidyasangam, Belagavi',
      university: 'Rani Channamma University, Belagavi',
      medium: 'English',
      percentage: '57.16%',
    },
    {
      year: 'Jun 2012',
      degree: 'B.A.',
      college: "BLDEA's Commerce, BHS Arts & TGP Science College, Jamkhandi",
      university: 'Karnataka University, Dharwad',
      medium: 'Kannada',
      percentage: '61.79%',
    },
    {
      year: 'May 2009',
      degree: 'P.U.C.',
      college: 'BHS Arts & TGP Science P.U. College, Jamkhandi',
      university: 'Dept. of Pre-University Education',
      medium: 'Kannada',
      percentage: '67.33%',
    },
    {
      year: 'Apr 2007',
      degree: 'S.S.L.C.',
      college: 'Shri Guru Siddarameshwar High School (P.U. College), Hipparagi',
      university: 'Karnataka Secondary Education Examination Board',
      medium: 'Kannada',
      percentage: '58.44%',
    },
  ] satisfies QualificationItem[],

  strengthsAndProfile: [
    {
      label: 'Pedagogical Ethos',
      value: 'Builds mastery from zero level, turning classroom hesitation into articulate expression.',
    },
    {
      label: 'Stewardship',
      value: 'Readily embraces additional academic responsibilities and continuous curriculum innovation.',
    },
    {
      label: 'Technical & DTP Craft',
      value: 'Combines computer fluency, DTP authoring, and custom digital class-tracking tools.',
    },
    {
      label: 'Proceedings Breakdown',
      value: '04 International · 02 National · 02 State Proceedings · 05 GEORJ Articles · 04 Workshops',
    },
  ],

  literaryCanon: [
    {
      id: 'roy',
      author: 'Arundhati Roy',
      work: 'The Ministry of Utmost Happiness',
      theme: 'Gender, Caste & Social Justice',
      venue: 'Sangolli Rayanna First Grade Constituent College, Belagavi',
      date: 'April 2025',
      level: 'National',
      paperTitle: "Identification of Gender, Caste & Social Injustice in Arundhati Roy's 'The Ministry of Utmost Happiness'",
      insight:
        'Examines how marginalized lives intersect across modern Indian fiction and why literary empathy awakens civic conscience in university classrooms.',
    },
    {
      id: 'narayan',
      author: 'R. K. Narayan',
      work: 'Indian English Narrative Tradition',
      theme: 'Postcolonial Voice & Craft',
      venue: 'Shri Satya Sai Institute of Home Science, Dharwad',
      date: 'March 2014',
      level: 'State Level',
      paperTitle: "R. K. Narayan's Contribution in Indian English Novel",
      insight:
        'Explores how unadorned everyday English prose captured timeless Indian character, irony, and dignity for global readers.',
    },
    {
      id: 'mukherjee',
      author: 'Bharati Mukherjee',
      work: "The Tiger's Daughter",
      theme: 'Cross-Cultural Conflict & Identity',
      venue: "Karnataka State Women's University, Bijapur",
      date: 'October 2013',
      level: 'International',
      paperTitle: "Cross Cultural Conflict in Bharati Mukherjee's Novel 'The Tiger's Daughter'",
      insight:
        'Investigates return, alienation, and cultural negotiation between inherited memory and Western academic assimilation.',
    },
    {
      id: 'nair',
      author: 'Anita Nair',
      work: 'Ladies Coupe',
      theme: "Women's Quest for Identity",
      venue: 'Shri K. A. Lokapur Arts, Science, Commerce & BBA College, Athani',
      date: 'September 2014',
      level: 'National',
      paperTitle: "A Journey of Contemporary Women in Quest for Identity in Anita Nair's 'Ladies Coupe'",
      insight:
        'Reads shared train narratives as intimate spaces where voices reclaim autonomy beyond convention.',
    },
    {
      id: 'kapur',
      author: 'Manju Kapur',
      work: 'Difficult Daughters',
      theme: 'Generational Memory & Agency',
      venue: 'Shri Satya Sai Institute of Home Science, Dharwad',
      date: 'March 2015',
      level: 'State Level',
      paperTitle: "The Trilogy in Manju Kapur's 'Difficult Daughters'",
      insight:
        'Studies education, partition upheaval, and intergenerational determination across domestic and public spheres.',
    },
    {
      id: 'de',
      author: 'Shobha De',
      work: 'Socialite Evenings',
      theme: 'Urban Feminism & Voice',
      venue: 'Garden City College, Bangalore',
      date: 'February 2015',
      level: 'International',
      paperTitle: "The Theme of 'Feminism' in Shobha De's 'Socialite Evenings'",
      insight:
        'Analyzes urban female self-assertion and changing social expectations in late-20th-century metropolitan India.',
    },
  ] satisfies LiteraryAuthorStudy[],

  odysseySteps: [
    {
      era: '2007 — 2012',
      place: 'Hipparagi & Jamkhandi',
      title: 'Foundations in Arts & Humanities',
      subtitle: 'S.S.L.C. · P.U.C. · B.A. (Karnataka University, Dharwad)',
      description:
        'Completed early schooling and undergraduate B.A. in Kannada medium—forging a lasting personal understanding of how students bridge regional language thinking into English mastery.',
      highlight: 'Kannada-Medium Roots',
    },
    {
      era: '2013 — 2016',
      place: 'Belagavi & Early Conferences',
      title: 'M.A. English, B.Ed. & Scholarly Voice',
      subtitle: 'Rani Channamma University & K.S.R. College of Education',
      description:
        'Earned M.A. in English and B.Ed. (73.59%) while presenting early national and international research papers on multimedia pedagogy, translation, and Indian English novels.',
      highlight: '8 Papers Presented',
    },
    {
      era: '5 Years',
      place: 'Chandaragi, Ramdurg (Belgaum)',
      title: 'Residential School & PU Science Teaching',
      subtitle: 'Composite Residential English Medium High School & P.U. College',
      description:
        'Spent five formative years teaching English inside a residential campus—mentoring students from zero level in grammar, spoken confidence, and examination writing.',
      highlight: '5 Yrs Residential Service',
    },
    {
      era: '3 Years + 2021',
      place: 'Umadi (Sangli, MH) & Belagavi',
      title: 'Junior College, Teacher Training & M.Ed.',
      subtitle: 'ACS College & M.V. High School + M.Ed. (72.90%)',
      description:
        'Taught across high school and degree classes in Umadi, organized teacher-training workshops for surrounding schools, and earned an M.Ed. First-Class distinction at Rani Channamma University.',
      highlight: 'M.Ed. 72.90% · Outreach',
    },
    {
      era: '2024 — Present',
      place: 'Vijayapura, Karnataka',
      title: 'Assistant Professor of English',
      subtitle: "BLDEA's A. S. Patil College of Commerce (Autonomous)",
      description:
        'Teaching English-I and English-III across BBA and BCA degree cohorts, authoring continuous digital evaluation systems, and presenting ongoing national scholarship.',
      highlight: 'Autonomous Degree Faculty',
    },
  ] satisfies OdysseyStep[],
} as const;
