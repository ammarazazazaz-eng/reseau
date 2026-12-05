import type { Language } from '../types';

export const TRANSLATIONS: Record<
  Language,
  {
    dir: 'ltr' | 'rtl';
    brand: string;
    tagline: string;
    nav: {
      academies: string;
      labs: string;
      quizzes: string;
      calculators: string;
      dashboard: string;
      aiTutor: string;
      cliTerminal: string;
      topology: string;
      admin: string;
    };
    actions: {
      startLearning: string;
      signIn: string;
      signOut: string;
      customizeTheme: string;
      save: string;
      reset: string;
      cancel: string;
      retry: string;
      submit: string;
      next: string;
      previous: string;
      hint: string;
      bookmark: string;
      bookmarked: string;
      copy: string;
      copied: string;
      pause: string;
      resume: string;
      askAiTutor: string;
      replay: string;
      calculate: string;
      addDepartment: string;
      remove: string;
      send: string;
      close: string;
      publish: string;
      unpublish: string;
    };
    hero: {
      title: string;
      subtitle: string;
      exploreTracks: string;
      launchLab: string;
      statAcademies: string;
      statCalculators: string;
      statModes: string;
      statLanguages: string;
    };
    academies: {
      title: string;
      subtitle: string;
      filterAll: string;
      beginner: string;
      intermediate: string;
      advanced: string;
      lessonsAvailable: string;
      openLesson: string;
      topicsCovered: string;
      examAlignment: string;
    };
    lesson: {
      progress: string;
      pausedNotice: string;
      objectives: string;
      simpleDef: string;
      detailedExp: string;
      visualDiagram: string;
      clickNodeHint: string;
      realWorld: string;
      stepByStep: string;
      interactiveActivity: string;
      knowledgeCheck: string;
      cliPractice: string;
      finalAssessment: string;
      summary: string;
      nextRecommended: string;
      notesTitle: string;
      notesPlaceholder: string;
      saveNote: string;
      markComplete: string;
      completedLabel: string;
    };
    quiz: {
      title: string;
      subtitle: string;
      modeLearning: string;
      modeExam: string;
      modeChallenge: string;
      selectAcademy: string;
      selectDifficulty: string;
      startQuiz: string;
      questionOf: string;
      timeRemaining: string;
      correctBanner: string;
      incorrectBanner: string;
      partialBanner: string;
      hintBanner: string;
      revealAnswer: string;
      pointsEarned: string;
      finalReport: string;
      accuracy: string;
      weakTopics: string;
      reviewIncorrect: string;
      quizHistory: string;
      recommendation: string;
    };
    cli: {
      title: string;
      subtitle: string;
      simNotice: string;
      selectLab: string;
      completedSteps: string;
      terminalPromptHint: string;
      clearTerminal: string;
      resetLab: string;
      showHint: string;
      commandFeedbackOk: string;
      commandFeedbackErr: string;
    };
    calc: {
      title: string;
      subtitle: string;
      tabIpv4: string;
      tabIpv6: string;
      tabFlsm: string;
      tabVlsm: string;
      tabCidr: string;
      ipAddress: string;
      subnetMask: string;
      prefixLength: string;
      networkAddress: string;
      broadcastAddress: string;
      firstHost: string;
      lastHost: string;
      totalAddresses: string;
      usableHosts: string;
      wildcardMask: string;
      binaryView: string;
      expandedIpv6: string;
      compressedIpv6: string;
      addressType: string;
      numSubnets: string;
      mainNetwork: string;
      departmentName: string;
      hostsNeeded: string;
      overlapStatus: string;
      overlapVerified: string;
      networkBits: string;
      hostBits: string;
    };
    topology: {
      title: string;
      subtitle: string;
      simDisclaimer: string;
      guidedLabs: string;
      addDevice: string;
      connectMode: string;
      cancelConnect: string;
      simulatePacket: string;
      inspector: string;
      deviceName: string;
      ipAddress: string;
      subnetMask: string;
      vlan: string;
      interfaces: string;
      clearCanvas: string;
    };
    tutor: {
      title: string;
      subtitle: string;
      skillAdaptive: string;
      modeChat: string;
      modeExplain: string;
      modeSubnet: string;
      modeVlsm: string;
      modeCli: string;
      modeQuiz: string;
      modeRoadmap: string;
      inputPlaceholder: string;
      thinking: string;
      quickPrompts: string[];
    };
    dashboard: {
      title: string;
      subtitle: string;
      signInPrompt: string;
      overallProgress: string;
      completedLessons: string;
      quizAverage: string;
      studyTime: string;
      totalPoints: string;
      performanceChart: string;
      excellentLegend: string;
      averageLegend: string;
      improveLegend: string;
      weakTopicsTitle: string;
      recentActivity: string;
      achievementsTitle: string;
      recommendedNext: string;
      emptyState: string;
    };
    admin: {
      title: string;
      subtitle: string;
      restricted: string;
      tabCourses: string;
      tabQuestions: string;
      tabResources: string;
      tabUsers: string;
      createCourse: string;
      createQuestion: string;
      addResource: string;
      uploadFile: string;
    };
    theme: {
      title: string;
      mode: string;
      light: string;
      dark: string;
      primaryColor: string;
      secondaryColor: string;
      accentColor: string;
      backgroundPreset: string;
      density: string;
      fontSize: string;
    };
    auth: {
      title: string;
      googleBtn: string;
      orEmail: string;
      emailLabel: string;
      passwordLabel: string;
      nameLabel: string;
      loginTab: string;
      registerTab: string;
      verifyNotice: string;
    };
  }
> = {
  en: {
    dir: 'ltr',
    brand: 'NETMASTER ACADEMY',
    tagline: 'Master Networking. Build Your Future.',
    nav: {
      academies: 'Academies',
      quizzes: 'Assessments',
      cliTerminal: 'CLI Lab',
      calculators: 'IP Tools',
      topology: 'Topology',
      aiTutor: 'AI Tutor',
      dashboard: 'Dashboard',
      labs: 'Labs',
      admin: 'Admin CMS',
    },
    actions: {
      startLearning: 'Start Learning',
      signIn: 'Sign In',
      signOut: 'Sign Out',
      customizeTheme: 'Theme & Display',
      save: 'Save',
      reset: 'Reset',
      cancel: 'Cancel',
      retry: 'Retry',
      submit: 'Submit Answer',
      next: 'Next',
      previous: 'Previous',
      hint: 'Show Hint',
      bookmark: 'Bookmark',
      bookmarked: 'Bookmarked',
      copy: 'Copy',
      copied: 'Copied',
      pause: 'Pause Lesson',
      resume: 'Resume Lesson',
      askAiTutor: 'Ask AI Tutor',
      replay: 'Replay Example',
      calculate: 'Calculate',
      addDepartment: 'Add Department',
      remove: 'Remove',
      send: 'Send',
      close: 'Close',
      publish: 'Publish',
      unpublish: 'Unpublish',
    },
    hero: {
      title: 'Master Enterprise Networking Through Interactive Engineering Labs',
      subtitle:
        'A multilingual global networking academy spanning Network Fundamentals, Subnetting, Switching, Routing, Security, Wireless, SD-WAN, Automation, Cloud, and Cisco Certifications.',
      exploreTracks: 'Explore 10 Academies',
      launchLab: 'Open Cisco CLI Lab',
      statAcademies: '10 Specialized Academies',
      statCalculators: '5 Verified IP Calculators',
      statModes: '13 Assessment Question Types',
      statLanguages: 'Arabic RTL · English · French',
    },
    academies: {
      title: 'Networking Academies & Certification Paths',
      subtitle: 'Structured tracks from binary fundamentals to CCNP Enterprise, Security, Cloud, and Python Automation.',
      filterAll: 'All Tracks',
      beginner: 'Beginner',
      intermediate: 'Intermediate',
      advanced: 'Advanced',
      lessonsAvailable: 'Interactive Lessons',
      openLesson: 'Open Interactive Lesson',
      topicsCovered: 'Curriculum Topics',
      examAlignment: 'Blueprint Alignment',
    },
    lesson: {
      progress: 'Lesson Progress',
      pausedNotice: 'Lesson paused — your current step and notes are preserved.',
      objectives: 'Learning Objectives',
      simpleDef: 'Simple Definition',
      detailedExp: 'Technical Deep Dive',
      visualDiagram: 'Interactive Architecture Diagram',
      clickNodeHint: 'Click any network node below to inspect its role and packet behavior.',
      realWorld: 'Real-World Enterprise Scenarios',
      stepByStep: 'Step-by-Step Walkthrough',
      interactiveActivity: 'Hands-On Interactive Activity',
      knowledgeCheck: 'Quick Knowledge Check',
      cliPractice: 'Cisco CLI Practice Integration',
      finalAssessment: 'Final Lesson Assessment',
      summary: 'Lesson Summary',
      nextRecommended: 'Next Recommended Lesson',
      notesTitle: 'Personal Study Notes',
      notesPlaceholder: 'Write key commands, subnetting formulas, or reminders for this lesson...',
      saveNote: 'Save Note',
      markComplete: 'Complete Lesson',
      completedLabel: 'Completed',
    },
    quiz: {
      title: 'Adaptive Networking Assessment Engine',
      subtitle: 'Test mastery across 13 technical question formats with immediate or exam-grade scoring.',
      modeLearning: 'Learning Mode',
      modeExam: 'Exam Mode',
      modeChallenge: 'Challenge Mode (Timed)',
      selectAcademy: 'Academy Filter',
      selectDifficulty: 'Difficulty',
      startQuiz: 'Start Assessment',
      questionOf: 'Question',
      timeRemaining: 'Time Remaining',
      correctBanner: 'Correct',
      incorrectBanner: 'Incorrect',
      partialBanner: 'Partially Correct',
      hintBanner: 'Engineering Hint',
      revealAnswer: 'Correct Solution',
      pointsEarned: 'Points Earned',
      finalReport: 'Assessment Performance Report',
      accuracy: 'Accuracy',
      weakTopics: 'Topics Recommended for Review',
      reviewIncorrect: 'Review Incorrect Answers',
      quizHistory: 'Recent Assessment History',
      recommendation: 'Recommended Study Action',
    },
    cli: {
      title: 'Interactive Cisco CLI Practice Lab',
      subtitle: 'Practice IOS configuration workflows with syntax verification, contextual explanations, and state simulation.',
      simNotice: 'Educational Simulation Engine: Outputs simulate Cisco IOS behavior for structured learning and differ from live physical hardware.',
      selectLab: 'Select Lab Scenario',
      completedSteps: 'Lab Tasks Completed',
      terminalPromptHint: 'Type a Cisco IOS command (e.g., enable, configure terminal, show ip interface brief, help)',
      clearTerminal: 'Clear Output',
      resetLab: 'Reset Lab',
      showHint: 'Step Hint',
      commandFeedbackOk: 'Verified',
      commandFeedbackErr: 'Check Syntax',
    },
    calc: {
      title: 'Verified IP Engineering Calculators',
      subtitle: 'Programmatically validated IPv4, IPv6, FLSM, VLSM, and CIDR math with binary inspection.',
      tabIpv4: 'IPv4 Subnet',
      tabIpv6: 'IPv6 Planner',
      tabFlsm: 'FLSM Splitter',
      tabVlsm: 'VLSM Allocator',
      tabCidr: 'CIDR Explorer',
      ipAddress: 'IPv4 Address',
      subnetMask: 'Subnet Mask',
      prefixLength: 'Prefix (CIDR)',
      networkAddress: 'Network Address',
      broadcastAddress: 'Broadcast Address',
      firstHost: 'First Usable Host',
      lastHost: 'Last Usable Host',
      totalAddresses: 'Total Addresses',
      usableHosts: 'Usable Hosts',
      wildcardMask: 'Wildcard Mask',
      binaryView: '32-Bit Binary Representation',
      expandedIpv6: 'Expanded 128-Bit Address',
      compressedIpv6: 'RFC 5952 Compressed Format',
      addressType: 'Address Classification',
      numSubnets: 'Number of Equal Subnets',
      mainNetwork: 'Main Network Block (CIDR)',
      departmentName: 'Department / Segment',
      hostsNeeded: 'Hosts Required',
      overlapStatus: 'Allocation Integrity',
      overlapVerified: 'Zero Overlap Verified',
      networkBits: 'Network Bits',
      hostBits: 'Host Bits',
    },
    topology: {
      title: 'Interactive Network Topology Workspace',
      subtitle: 'Design multi-tier LAN/WAN topologies, inspect interfaces, and trace visual packet paths.',
      simDisclaimer: 'Educational Visual Simulator: Displays logical packet paths and interface configurations for conceptual clarity.',
      guidedLabs: 'Guided Topology Labs',
      addDevice: 'Add Device',
      connectMode: 'Connect Devices',
      cancelConnect: 'Cancel Connection',
      simulatePacket: 'Simulate Packet Flow',
      inspector: 'Device Inspector',
      deviceName: 'Hostname',
      ipAddress: 'IP Address',
      subnetMask: 'Subnet Mask',
      vlan: 'VLAN ID',
      interfaces: 'Interfaces',
      clearCanvas: 'Clear Canvas',
    },
    tutor: {
      title: 'AI Network Engineering Tutor',
      subtitle: 'Context-aware multilingual mentoring for subnetting, VLSM, Cisco CLI review, and study roadmaps.',
      skillAdaptive: 'Adaptive Level',
      modeChat: 'General Q&A',
      modeExplain: 'Concept Breakdown',
      modeSubnet: 'Subnetting Solver',
      modeVlsm: 'VLSM Planner',
      modeCli: 'CLI Config Review',
      modeQuiz: 'Practice Quiz',
      modeRoadmap: 'Study Roadmap',
      inputPlaceholder: 'Ask about OSPF states, calculate 172.16.40.0/21, or paste Cisco CLI config to review...',
      thinking: 'Analyzing network topology & protocols...',
      quickPrompts: [
        'Explain VLAN trunking 802.1Q vs Native VLAN simply',
        'Design a VLSM plan from 192.168.10.0/24 for 60, 25, and 10 hosts',
        'Review: interface g0/0 -> ip address 10.0.0.1 255.255.255.0 (missing no shutdown?)',
        'Create a 4-week CCNA study roadmap for my level',
      ],
    },
    dashboard: {
      title: 'Student Analytics & Mastery Dashboard',
      subtitle: 'Live progress metrics, quiz accuracy charts, weak-topic diagnostics, and earned credentials.',
      signInPrompt: 'Sign in with Google or Email to sync your progress, notes, quiz history, and certificates across devices.',
      overallProgress: 'Overall Curriculum Mastery',
      completedLessons: 'Lessons Completed',
      quizAverage: 'Quiz Accuracy Avg',
      studyTime: 'Study Time',
      totalPoints: 'Engineering Points',
      performanceChart: 'Performance by Academy',
      excellentLegend: 'Excellent (80%+)',
      averageLegend: 'Average (60–79%)',
      improveLegend: 'Needs Improvement (<60%)',
      weakTopicsTitle: 'Topics to Strengthen',
      recentActivity: 'Recent Quiz Attempts',
      achievementsTitle: 'Badges & Certificates',
      recommendedNext: 'Recommended Next Lessons',
      emptyState: 'Complete your first interactive lesson or assessment to populate live analytics.',
    },
    admin: {
      title: 'Academy Administration & Content CMS',
      subtitle: 'Manage curriculum courses, assessment banks, educational resources, and learner roles.',
      restricted: 'Administrator access required. Sign in with an authorized administrator account.',
      tabCourses: 'Courses',
      tabQuestions: 'Quiz Bank',
      tabResources: 'Resources',
      tabUsers: 'Learners & Roles',
      createCourse: 'Create Course Module',
      createQuestion: 'Add Quiz Question',
      addResource: 'Publish Resource',
      uploadFile: 'Upload Resource File',
    },
    theme: {
      title: 'Interface Customization',
      mode: 'Appearance Mode',
      light: 'Light Mode',
      dark: 'Dark Mode',
      primaryColor: 'Primary Brand Color',
      secondaryColor: 'Secondary Accent',
      accentColor: 'Interactive Accent',
      backgroundPreset: 'Canvas Tone',
      density: 'Interface Density',
      fontSize: 'Typography Scale',
    },
    auth: {
      title: 'Sign In to NETMASTER ACADEMY',
      googleBtn: 'Continue with Google',
      orEmail: 'or use email & password',
      emailLabel: 'Email Address',
      passwordLabel: 'Password',
      nameLabel: 'Full Name',
      loginTab: 'Sign In',
      registerTab: 'Create Account',
      verifyNotice: 'Please verify your email address if prompted so your progress saves securely.',
    },
  },
  ar: {
    dir: 'rtl',
    brand: 'NETMASTER ACADEMY',
    tagline: 'أتقن هندسة الشبكات. ابنِ مستقبلك.',
    nav: {
      academies: 'الأكاديميات',
      quizzes: 'الاختبارات',
      cliTerminal: 'مختبر CLI',
      calculators: 'حاسبات IP',
      topology: 'مخطط الشبكة',
      aiTutor: 'المعلم الذكي',
      dashboard: 'لوحة الطالب',
      labs: 'المختبرات',
      admin: 'الإدارة CMS',
    },
    actions: {
      startLearning: 'ابدأ التعلم',
      signIn: 'تسجيل الدخول',
      signOut: 'تسجيل الخروج',
      customizeTheme: 'المظهر والخطوط',
      save: 'حفظ',
      reset: 'إعادة ضبط',
      cancel: 'إلغاء',
      retry: 'إعادة المحاولة',
      submit: 'إرسال الإجابة',
      next: 'التالي',
      previous: 'السابق',
      hint: 'إظهار تلميح',
      bookmark: 'إضافة إشارة',
      bookmarked: 'تم الحفظ بالإشارة',
      copy: 'نسخ',
      copied: 'تم النسخ',
      pause: 'إيقاف مؤقت',
      resume: 'استئناف الدرس',
      askAiTutor: 'اسأل المعلم الذكي',
      replay: 'إعادة العرض',
      calculate: 'احسب الآن',
      addDepartment: 'إضافة قسم',
      remove: 'حذف',
      send: 'إرسال',
      close: 'إغلاق',
      publish: 'نشر',
      unpublish: 'إلغاء النشر',
    },
    hero: {
      title: 'أتقن هندسة الشبكات عبر مختبرات تفاعلية ومحاكاة واقعية',
      subtitle:
        'منصة عالمية متعددة اللغات تغطي أساسيات الشبكات، التقسيم الفرعي Subnetting، التبديل Switching، التوجيه Routing، الأمن السيبراني، الشبكات اللاسلكية، SD-WAN، الأتمتة، السحابة، وشهادات Cisco.',
      exploreTracks: 'استكشف 10 أكاديميات',
      launchLab: 'افتح مختبر Cisco CLI',
      statAcademies: '10 أكاديميات متخصصة',
      statCalculators: '5 حاسبات IP دقيقة ومحققة',
      statModes: '13 نوعاً من الأسئلة التفاعلية',
      statLanguages: 'العربية RTL · الإنجليزية · الفرنسية',
    },
    academies: {
      title: 'أكاديميات الشبكات ومسارات الشهادات',
      subtitle: 'مسارات تعليمية متدرجة من النظام الثنائي Binary حتى مستويات CCNP Enterprise و Security وأتمتة Python.',
      filterAll: 'جميع المسارات',
      beginner: 'مبتدئ',
      intermediate: 'متوسط',
      advanced: 'متقدم',
      lessonsAvailable: 'دروس تفاعلية',
      openLesson: 'فتح الدرس التفاعلي',
      topicsCovered: 'موضوعات المنهج',
      examAlignment: 'توافق الاختبار الرسمي',
    },
    lesson: {
      progress: 'تقدم الدرس',
      pausedNotice: 'الدرس متوقف مؤقتاً — يتم الاحتفاظ بخطوتك الحالية وملاحظاتك.',
      objectives: 'أهداف التعلم',
      simpleDef: 'التعريف المبسط',
      detailedExp: 'الشرح الهندسي المفصل',
      visualDiagram: 'مخطط معماري تفاعلي',
      clickNodeHint: 'انقر على أي جهاز في المخطط لعرض دوره وسلوك الحزم Packets.',
      realWorld: 'أمثلة عملية من بيئات الشركات',
      stepByStep: 'شرح عملي خطوة بخطوة',
      interactiveActivity: 'نشاط تفاعلي تطبيقي',
      knowledgeCheck: 'اختبار سريع للفهم',
      cliPractice: 'تطبيق عملي على أوامر Cisco CLI',
      finalAssessment: 'التقييم النهائي للدرس',
      summary: 'ملخص الدرس',
      nextRecommended: 'الدرس الموصى به تالياً',
      notesTitle: 'ملاحظات الطالب الشخصية',
      notesPlaceholder: 'دوّن الأوامر المهمة أو معادلات Subnetting الخاصة بهذا الدرس...',
      saveNote: 'حفظ الملاحظة',
      markComplete: 'إتمام الدرس',
      completedLabel: 'مكتمل',
    },
    quiz: {
      title: 'محرك الاختبارات التفاعلي المتقدم',
      subtitle: 'اختبر مهاراتك عبر 13 نمطاً من الأسئلة التقنية مع أوضاع التعلم والامتحان والتحدي الموقوت.',
      modeLearning: 'وضع التعلم (شرح فوري)',
      modeExam: 'وضع الامتحان',
      modeChallenge: 'وضع التحدي الموقوت',
      selectAcademy: 'تصفية حسب الأكاديمية',
      selectDifficulty: 'المستوى',
      startQuiz: 'بدء الاختبار',
      questionOf: 'السؤال',
      timeRemaining: 'الوقت المتبقي',
      correctBanner: 'إجابة صحيحة',
      incorrectBanner: 'إجابة غير صحيحة',
      partialBanner: 'إجابة صحيحة جزئياً',
      hintBanner: 'تلميح هندسي',
      revealAnswer: 'الحل الصحيح',
      pointsEarned: 'النقاط المكتسبة',
      finalReport: 'تقرير الأداء التفصيلي',
      accuracy: 'نسبة الدقة',
      weakTopics: 'موضوعات تحتاج إلى مراجعة',
      reviewIncorrect: 'مراجعة الإجابات الخاطئة',
      quizHistory: 'سجل الاختبارات السابقة',
      recommendation: 'التوصية التعليمية',
    },
    cli: {
      title: 'محاكي أوامر Cisco CLI التفاعلي',
      subtitle: 'تدرّب على إعدادات IOS مع فحص الأخطاء الإملائية وشرح كل أمر وحفظ حالة المحاكاة.',
      simNotice: 'محرك محاكاة تعليمي: المخرجات تحاكي بيئة Cisco IOS لأغراض التدريب ولا تمثل اتصالاً بجهاز مادي فعلي.',
      selectLab: 'اختر التمرين العملي',
      completedSteps: 'المهام المنجزة',
      terminalPromptHint: 'اكتب أمر Cisco IOS (مثل: enable، configure terminal، show ip interface brief، help)',
      clearTerminal: 'مسح الشاشة',
      resetLab: 'إعادة تشغيل المختبر',
      showHint: 'تلميح الخطوة',
      commandFeedbackOk: 'تم التحقق',
      commandFeedbackErr: 'تحقق من الصيغة',
    },
    calc: {
      title: 'حاسبات هندسة IP المحققة برمجياً',
      subtitle: 'حسابات دقيقة وموثوقة لـ IPv4 و IPv6 و FLSM و VLSM و CIDR مع التمثيل الثنائي Binary.',
      tabIpv4: 'حاسبة IPv4',
      tabIpv6: 'حاسبة IPv6',
      tabFlsm: 'تقسيم FLSM',
      tabVlsm: 'توزيع VLSM',
      tabCidr: 'مستكشف CIDR',
      ipAddress: 'عنوان IPv4',
      subnetMask: 'قناع الشبكة Subnet Mask',
      prefixLength: 'البادئة Prefix (CIDR)',
      networkAddress: 'عنوان الشبكة Network Address',
      broadcastAddress: 'عنوان البث Broadcast Address',
      firstHost: 'أول مضيف صالح First Host',
      lastHost: 'آخر مضيف صالح Last Host',
      totalAddresses: 'إجمالي العناوين',
      usableHosts: 'العناوين الصالحة للمضيفين',
      wildcardMask: 'قناع Wildcard Mask',
      binaryView: 'التمثيل الثنائي 32-Bit Binary',
      expandedIpv6: 'العنوان الكامل 128-Bit',
      compressedIpv6: 'الصيغة المختصرة RFC 5952',
      addressType: 'تصنيف العنوان',
      numSubnets: 'عدد الشبكات الفرعية المتساوية',
      mainNetwork: 'الشبكة الرئيسية (CIDR)',
      departmentName: 'القسم / القطاع',
      hostsNeeded: 'عدد الأجهزة المطلوب',
      overlapStatus: 'سلامة التوزيع',
      overlapVerified: 'لا يوجد تداخل Overlap',
      networkBits: 'بتات الشبكة Network Bits',
      hostBits: 'بتات المضيف Host Bits',
    },
    topology: {
      title: 'مساحة تصميم مخططات الشبكات التفاعلية',
      subtitle: 'أنشئ مخططات LAN/WAN، افحص الواجهات وعناوين IP، وتتبّع مسار الحزم Packets بصرياً.',
      simDisclaimer: 'محاكي بصري تعليمي: يوضح مسارات الحزم وإعدادات الواجهات لتبسيط المفاهيم المعمارية.',
      guidedLabs: 'مختبرات المخططات الموجهة',
      addDevice: 'إضافة جهاز',
      connectMode: 'ربط الأجهزة',
      cancelConnect: 'إلغاء الربط',
      simulatePacket: 'محاكاة تدفق الحزمة',
      inspector: 'فاحص الجهاز',
      deviceName: 'اسم الجهاز Hostname',
      ipAddress: 'عنوان IP',
      subnetMask: 'قناع الشبكة Subnet Mask',
      vlan: 'رقم VLAN',
      interfaces: 'الواجهات Interfaces',
      clearCanvas: 'مسح اللوحة',
    },
    tutor: {
      title: 'المعلم الذكي لهندسة الشبكات',
      subtitle: 'دعم تعليمي ذكي بالعربية والإنجليزية والفرنسية لحل تمارين Subnetting و VLSM ومراجعة Cisco CLI.',
      skillAdaptive: 'المستوى التكيفي',
      modeChat: 'سؤال وجواب',
      modeExplain: 'تبسيط المفهوم',
      modeSubnet: 'حل Subnetting',
      modeVlsm: 'تخطيط VLSM',
      modeCli: 'مراجعة أوامر CLI',
      modeQuiz: 'توليد اختبار',
      modeRoadmap: 'خطة دراسة',
      inputPlaceholder: 'اسأل عن حالات OSPF، أو احسب 172.16.40.0/21، أو الصق إعدادات Cisco CLI لمراجعتها...',
      thinking: 'جارٍ تحليل البروتوكول والمخطط...',
      quickPrompts: [
        'اشرح الفرق بين Access Port و Trunk 802.1Q و Native VLAN ببساطة',
        'صمم خطة VLSM من 192.168.10.0/24 لـ 60 و 25 و 10 أجهزة',
        'راجع هذا الإعداد: interface g0/0 ثم ip address 10.0.0.1 255.255.255.0',
        'أنشئ خطة دراسة CCNA لمدة 4 أسابيع تناسب مستواي',
      ],
    },
    dashboard: {
      title: 'لوحة تحليلات الطالب والإنجازات',
      subtitle: 'تقدم فعلي في الدروس، رسوم بيانية لنسب النجاح، تشخيص نقاط الضعف، والشهادات المكتسبة.',
      signInPrompt: 'سجّل الدخول عبر Google أو البريد الإلكتروني لحفظ تقدمك وملاحظاتك وسجل اختباراتك وشهاداتك.',
      overallProgress: 'نسبة الإنجاز الكلية',
      completedLessons: 'الدروس المكتملة',
      quizAverage: 'متوسط دقة الاختبارات',
      studyTime: 'وقت الدراسة',
      totalPoints: 'نقاط الهندسة',
      performanceChart: 'الأداء حسب الأكاديمية',
      excellentLegend: 'أداء ممتاز (80%+)',
      averageLegend: 'أداء متوسط (60–79%)',
      improveLegend: 'يحتاج إلى تحسين (<60%)',
      weakTopicsTitle: 'موضوعات موصى بتقويتها',
      recentActivity: 'أحدث محاولات الاختبار',
      achievementsTitle: 'الشارات والشهادات',
      recommendedNext: 'الدروس المقترحة تالياً',
      emptyState: 'أكمل أول درس تفاعلي أو اختبار لتظهر تحليلاتك الفعلية هنا.',
    },
    admin: {
      title: 'لوحة الإدارة وإدارة المحتوى CMS',
      subtitle: 'إدارة الدورات، بنوك الأسئلة، الموارد التعليمية، وصلاحيات المتعلمين.',
      restricted: 'هذه المنطقة مخصصة للمسؤولين فقط. يرجى تسجيل الدخول بحساب مسؤول معتمد.',
      tabCourses: 'الدورات',
      tabQuestions: 'بنك الأسئلة',
      tabResources: 'الموارد',
      tabUsers: 'المستخدمون والأدوار',
      createCourse: 'إنشاء وحدة دراسية',
      createQuestion: 'إضافة سؤال جديد',
      addResource: 'نشر مورد تعليمي',
      uploadFile: 'رفع ملف المورد',
    },
    theme: {
      title: 'تخصيص الواجهة والمظهر',
      mode: 'وضع العرض',
      light: 'الوضع الفاتح',
      dark: 'الوضع الداكن',
      primaryColor: 'اللون الأساسي',
      secondaryColor: 'اللون الثانوي',
      accentColor: 'لون التمييز التفاعلي',
      backgroundPreset: 'خلفية الواجهة',
      density: 'كثافة العناصر',
      fontSize: 'حجم الخط',
    },
    auth: {
      title: 'تسجيل الدخول إلى NETMASTER ACADEMY',
      googleBtn: 'المتابعة باستخدام Google',
      orEmail: 'أو عبر البريد الإلكتروني وكلمة المرور',
      emailLabel: 'البريد الإلكتروني',
      passwordLabel: 'كلمة المرور',
      nameLabel: 'الاسم الكامل',
      loginTab: 'تسجيل الدخول',
      registerTab: 'إنشاء حساب',
      verifyNotice: 'يرجى تأكيد بريدك الإلكتروني عند الطلب لضمان حفظ بياناتك بشكل آمن.',
    },
  },
  fr: {
    dir: 'ltr',
    brand: 'NETMASTER ACADEMY',
    tagline: 'Maîtrisez les Réseaux. Construisez Votre Avenir.',
    nav: {
      academies: 'Académies',
      quizzes: 'Évaluations',
      cliTerminal: 'Labo CLI',
      calculators: 'Outils IP',
      topology: 'Topologie',
      aiTutor: 'Tuteur IA',
      dashboard: 'Tableau',
      labs: 'Labos',
      admin: 'Admin CMS',
    },
    actions: {
      startLearning: 'Commencer',
      signIn: 'Connexion',
      signOut: 'Déconnexion',
      customizeTheme: 'Thème & Affichage',
      save: 'Enregistrer',
      reset: 'Réinitialiser',
      cancel: 'Annuler',
      retry: 'Réessayer',
      submit: 'Valider',
      next: 'Suivant',
      previous: 'Précédent',
      hint: 'Indice',
      bookmark: 'Marquer',
      bookmarked: 'Marqué',
      copy: 'Copier',
      copied: 'Copié',
      pause: 'Mettre en pause',
      resume: 'Reprendre',
      askAiTutor: 'Demander au Tuteur IA',
      replay: 'Rejouer',
      calculate: 'Calculer',
      addDepartment: 'Ajouter Département',
      remove: 'Supprimer',
      send: 'Envoyer',
      close: 'Fermer',
      publish: 'Publier',
      unpublish: 'Dépublier',
    },
    hero: {
      title: 'Maîtrisez l’Ingénierie Réseau par la Pratique Interactive',
      subtitle:
        'Une académie multilingue couvrant les fondamentaux réseau, le Subnetting, le Switching, le Routage, la Sécurité, le Sans-fil, SD-WAN, l’Automatisation Python, le Cloud et les certifications Cisco.',
      exploreTracks: 'Explorer les 10 Académies',
      launchLab: 'Ouvrir le Labo Cisco CLI',
      statAcademies: '10 Académies Spécialisées',
      statCalculators: '5 Calculateurs IP Vérifiés',
      statModes: '13 Types de Questions',
      statLanguages: 'Arabe RTL · Anglais · Français',
    },
    academies: {
      title: 'Académies Réseau & Parcours de Certification',
      subtitle: 'Des bases binaires jusqu’aux niveaux CCNP Enterprise, Sécurité, Cloud et Automatisation.',
      filterAll: 'Tous les parcours',
      beginner: 'Débutant',
      intermediate: 'Intermédiaire',
      advanced: 'Avancé',
      lessonsAvailable: 'Leçons Interactives',
      openLesson: 'Ouvrir la Leçon',
      topicsCovered: 'Programme',
      examAlignment: 'Alignement Certification',
    },
    lesson: {
      progress: 'Progression de la leçon',
      pausedNotice: 'Leçon en pause — votre étape et vos notes sont conservées.',
      objectives: 'Objectifs d’apprentissage',
      simpleDef: 'Définition simple',
      detailedExp: 'Explication technique détaillée',
      visualDiagram: 'Schéma d’architecture interactif',
      clickNodeHint: 'Cliquez sur un nœud du schéma pour inspecter son rôle.',
      realWorld: 'Cas réels d’entreprise',
      stepByStep: 'Démonstration étape par étape',
      interactiveActivity: 'Activité interactive pratique',
      knowledgeCheck: 'Vérification des acquis',
      cliPractice: 'Pratique Cisco CLI intégrée',
      finalAssessment: 'Évaluation finale de la leçon',
      summary: 'Résumé de la leçon',
      nextRecommended: 'Leçon suivante recommandée',
      notesTitle: 'Notes d’étude personnelles',
      notesPlaceholder: 'Notez vos commandes clés ou formules de sous-réseaux...',
      saveNote: 'Enregistrer la note',
      markComplete: 'Terminer la leçon',
      completedLabel: 'Terminée',
    },
    quiz: {
      title: 'Moteur d’Évaluation Réseau Avancé',
      subtitle: 'Testez vos connaissances sur 13 formats techniques avec modes Apprentissage, Examen et Défi.',
      modeLearning: 'Mode Apprentissage',
      modeExam: 'Mode Examen',
      modeChallenge: 'Mode Défi (Chrono)',
      selectAcademy: 'Filtrer par Académie',
      selectDifficulty: 'Difficulté',
      startQuiz: 'Démarrer le Test',
      questionOf: 'Question',
      timeRemaining: 'Temps restant',
      correctBanner: 'Correct',
      incorrectBanner: 'Incorrect',
      partialBanner: 'Partiellement Correct',
      hintBanner: 'Indice technique',
      revealAnswer: 'Solution attendue',
      pointsEarned: 'Points gagnés',
      finalReport: 'Rapport de performance détaillé',
      accuracy: 'Précision',
      weakTopics: 'Sujets à renforcer',
      reviewIncorrect: 'Revoir les erreurs',
      quizHistory: 'Historique récent',
      recommendation: 'Recommandation d’étude',
    },
    cli: {
      title: 'Simulateur Interactif Cisco CLI',
      subtitle: 'Pratiquez les configurations IOS avec vérification de syntaxe et explications contextuelles.',
      simNotice: 'Moteur de simulation pédagogique : les sorties simulent Cisco IOS pour la pratique et ne proviennent pas d’un matériel réel.',
      selectLab: 'Choisir un scénario',
      completedSteps: 'Étapes validées',
      terminalPromptHint: 'Entrez une commande Cisco IOS (ex: enable, configure terminal, show ip interface brief, help)',
      clearTerminal: 'Effacer',
      resetLab: 'Réinitialiser le labo',
      showHint: 'Indice d’étape',
      commandFeedbackOk: 'Validé',
      commandFeedbackErr: 'Vérifier la syntaxe',
    },
    calc: {
      title: 'Calculateurs d’Ingénierie IP Vérifiés',
      subtitle: 'Calculs validés par programme pour IPv4, IPv6, FLSM, VLSM et CIDR avec vue binaire.',
      tabIpv4: 'Sous-réseau IPv4',
      tabIpv6: 'Planificateur IPv6',
      tabFlsm: 'Découpage FLSM',
      tabVlsm: 'Allocation VLSM',
      tabCidr: 'Explorateur CIDR',
      ipAddress: 'Adresse IPv4',
      subnetMask: 'Masque de sous-réseau',
      prefixLength: 'Préfixe (CIDR)',
      networkAddress: 'Adresse réseau',
      broadcastAddress: 'Adresse de diffusion',
      firstHost: 'Premier hôte',
      lastHost: 'Dernier hôte',
      totalAddresses: 'Adresses totales',
      usableHosts: 'Hôtes utilisables',
      wildcardMask: 'Masque générique (Wildcard)',
      binaryView: 'Représentation binaire 32 bits',
      expandedIpv6: 'Adresse IPv6 complète (128 bits)',
      compressedIpv6: 'Format compressé RFC 5952',
      addressType: 'Classification',
      numSubnets: 'Nombre de sous-réseaux égaux',
      mainNetwork: 'Bloc réseau principal (CIDR)',
      departmentName: 'Département / Segment',
      hostsNeeded: 'Hôtes requis',
      overlapStatus: 'Intégrité d’allocation',
      overlapVerified: 'Aucun chevauchement vérifié',
      networkBits: 'Bits réseau',
      hostBits: 'Bits hôte',
    },
    topology: {
      title: 'Espace de Topologie Réseau Interactive',
      subtitle: 'Concevez des topologies LAN/WAN, inspectez les interfaces et suivez le flux de paquets.',
      simDisclaimer: 'Simulateur visuel pédagogique : illustre le cheminement logique des paquets et les configurations.',
      guidedLabs: 'Labos de topologie guidés',
      addDevice: 'Ajouter appareil',
      connectMode: 'Relier appareils',
      cancelConnect: 'Annuler liaison',
      simulatePacket: 'Simuler flux de paquets',
      inspector: 'Inspecteur d’appareil',
      deviceName: 'Nom d’hôte',
      ipAddress: 'Adresse IP',
      subnetMask: 'Masque',
      vlan: 'ID VLAN',
      interfaces: 'Interfaces',
      clearCanvas: 'Effacer',
    },
    tutor: {
      title: 'Tuteur IA en Ingénierie Réseau',
      subtitle: 'Accompagnement multilingue contextuel : subnetting, plans VLSM, revue CLI et feuilles de route.',
      skillAdaptive: 'Niveau adaptatif',
      modeChat: 'Questions libres',
      modeExplain: 'Explication',
      modeSubnet: 'Calcul Subnetting',
      modeVlsm: 'Plan VLSM',
      modeCli: 'Revue CLI',
      modeQuiz: 'Mini-Quiz',
      modeRoadmap: 'Feuille de route',
      inputPlaceholder: 'Posez une question sur OSPF, calculez 172.16.40.0/21 ou collez votre config Cisco CLI...',
      thinking: 'Analyse réseau en cours...',
      quickPrompts: [
        'Explique simplement le trunking 802.1Q vs Native VLAN',
        'Conçois un plan VLSM depuis 192.168.10.0/24 pour 60, 25 et 10 hôtes',
        'Vérifie : interface g0/0 -> ip address 10.0.0.1 255.255.255.0',
        'Crée un plan d’étude CCNA sur 4 semaines adapté à mon niveau',
      ],
    },
    dashboard: {
      title: 'Tableau d’Analyse & Maîtrise Étudiant',
      subtitle: 'Progression en direct, graphiques de réussite, points à renforcer et certificats.',
      signInPrompt: 'Connectez-vous avec Google ou par e-mail pour synchroniser votre progression et vos certificats.',
      overallProgress: 'Maîtrise globale',
      completedLessons: 'Leçons terminées',
      quizAverage: 'Précision moyenne',
      studyTime: 'Temps d’étude',
      totalPoints: 'Points obtenus',
      performanceChart: 'Performance par Académie',
      excellentLegend: 'Excellent (80%+)',
      averageLegend: 'Moyen (60–79%)',
      improveLegend: 'À améliorer (<60%)',
      weakTopicsTitle: 'Sujets à retravailler',
      recentActivity: 'Dernières évaluations',
      achievementsTitle: 'Badges & Certificats',
      recommendedNext: 'Prochaines leçons recommandées',
      emptyState: 'Terminez votre première leçon ou évaluation pour afficher vos statistiques réelles.',
    },
    admin: {
      title: 'Administration & Gestion de Contenu CMS',
      subtitle: 'Gérez les cours, questions, ressources pédagogiques et rôles des utilisateurs.',
      restricted: 'Accès administrateur requis. Connectez-vous avec un compte autorisé.',
      tabCourses: 'Cours',
      tabQuestions: 'Questions',
      tabResources: 'Ressources',
      tabUsers: 'Utilisateurs',
      createCourse: 'Créer un module',
      createQuestion: 'Ajouter une question',
      addResource: 'Publier une ressource',
      uploadFile: 'Téléverser un fichier',
    },
    theme: {
      title: 'Personnalisation de l’interface',
      mode: 'Mode d’affichage',
      light: 'Mode Clair',
      dark: 'Mode Sombre',
      primaryColor: 'Couleur Principale',
      secondaryColor: 'Couleur Secondaire',
      accentColor: 'Couleur d’Accent',
      backgroundPreset: 'Thème de fond',
      density: 'Densité',
      fontSize: 'Taille du texte',
    },
    auth: {
      title: 'Connexion à NETMASTER ACADEMY',
      googleBtn: 'Continuer avec Google',
      orEmail: 'ou avec e-mail et mot de passe',
      emailLabel: 'Adresse e-mail',
      passwordLabel: 'Mot de passe',
      nameLabel: 'Nom complet',
      loginTab: 'Connexion',
      registerTab: 'Créer un compte',
      verifyNotice: 'Veuillez vérifier votre adresse e-mail si demandé pour sauvegarder votre progression.',
    },
  },
};

export function pickLang<T extends { en: string; ar: string; fr: string }>(
  obj: T | undefined,
  lang: Language
): string {
  if (!obj) return '';
  return obj[lang] || obj.en;
}
