import type { Lesson } from '../types';

export const LESSONS_PART_2: Lesson[] = [
  {
    id: 'sec-acl-nat-zerotrust',
    academyId: 'security',
    moduleNumber: 5,
    title: {
      en: 'ACLs, NAT/PAT, IPsec VPNs & Zero Trust SASE',
      ar: 'قوائم ACL و NAT/PAT وشبكات IPsec VPN ونموذج Zero Trust',
      fr: 'ACL, NAT/PAT, VPN IPsec & Architecture Zero Trust',
    },
    difficulty: 'intermediate',
    durationMinutes: 25,
    introduction: {
      en: 'Perimeter security combines packet-filtering ACLs, stateful NGFWs, NAT/PAT address translation, encrypted IPsec tunnels, and modern Zero Trust SASE inspection.',
      ar: 'تجمع الحماية الشبكية الحديثة بين قوائم ACL، وجدران الحماية NGFW، وترجمة العناوين NAT/PAT، وأنفاق IPsec المشفرة، ونموذج Zero Trust و SASE.',
      fr: 'La sécurité réseau combine ACL, pare-feux NGFW, NAT/PAT, tunnels IPsec chiffrés et principes Zero Trust / SASE.',
    },
    objectives: [
      {
        en: 'Differentiate Standard ACLs (1–99, placed near destination) from Extended ACLs (100–199, placed near source).',
        ar: 'التمييز بين Standard ACL (تُوضع قرب الوجهة) و Extended ACL (تُوضع قرب المصدر).',
        fr: 'Placer correctement une ACL Standard (près de la destination) et Étendue (près de la source).',
      },
      {
        en: 'Contrast Static NAT, Dynamic NAT, and PAT (NAT Overload).',
        ar: 'المقارنة بين Static NAT و Dynamic NAT و PAT (استخدام المنافذ).',
        fr: 'Comparer NAT statique, dynamique et PAT (NAT Overload).',
      },
      {
        en: 'Explain Zero Trust micro-segmentation and SASE cloud-delivered edge security.',
        ar: 'فهم مبادئ العزل الدقيق Zero Trust ومعمارية SASE السحابية.',
        fr: 'Expliquer la micro-segmentation Zero Trust et SASE.',
      },
    ],
    simpleDefinition: {
      en: 'ACLs filter traffic using wildcard masks; PAT translates thousands of private IPs into one public IP using unique TCP/UDP port numbers; Zero Trust verifies every identity continuously.',
      ar: 'تُرشح قوائم ACL المرور باستخدام Wildcard Mask، بينما يترجم PAT آلاف العناوين الخاصة إلى عنوان عام واحد عبر المنافذ، ولا يثق Zero Trust بأي طلب دون تحقق مستمر.',
      fr: 'Les ACL filtrent les paquets, PAT multiplexe les IP privées sur une IP publique via les ports, et Zero Trust vérifie chaque accès.',
    },
    detailedExplanation: [
      {
        en: 'Every Cisco ACL ends with an invisible "implicit deny any". If you only add deny rules without at least one permit statement, all traffic on that interface direction will be dropped.',
        ar: 'تنتهي كل قائمة ACL بقاعدة ضمنية خفية deny any؛ لذا يجب وجود قاعدة permit واحدة على الأقل وإلا ستُسقط جميع الحزم.',
        fr: 'Toute ACL se termine par un « deny any » implicite : il faut au moins une règle « permit ».',
      },
      {
        en: 'IPsec VPNs protect confidentiality (AES-GCM), integrity (SHA-256 HMAC), and peer authentication (IKEv2 certificates/PSK). SASE converges SD-WAN with ZTNA, SWG, and CASB in the cloud.',
        ar: 'تحمي شبكات IPsec السرية والسلامة والمصادقة عبر IKEv2، بينما تدمج SASE تقنية SD-WAN مع خدمات الأمان السحابية.',
        fr: 'IPsec assure confidentialité et intégrité via IKEv2 ; SASE unifie SD-WAN et sécurité cloud.',
      },
    ],
    diagram: {
      title: {
        en: 'Zero Trust Perimeter, PAT & IPsec VPN Flow',
        ar: 'تدفق الحماية: ACL و PAT ونفق IPsec VPN',
        fr: 'Flux Sécurité : ACL, PAT & Tunnel IPsec',
      },
      nodes: [
        {
          id: 'lan',
          label: 'Internal VLANs',
          sublabel: '10.10.0.0/16 · Extended ACL',
          x: 18,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Extended ACL placed inbound near the source blocks unauthorized lateral access before packets consume WAN bandwidth.',
            ar: 'قائمة Extended ACL عند المصدر تمنع الحركة الجانبية غير المصرح بها مبكراً.',
            fr: 'ACL étendue placée près de la source pour bloquer le trafic indésirable dès l’entrée.',
          },
        },
        {
          id: 'ngfw',
          label: 'NGFW / PAT Edge',
          sublabel: 'Stateful Inspect + NAT Overload',
          x: 50,
          y: 50,
          color: '#6d28d9',
          explanation: {
            en: 'Translates private RFC 1918 source IPs to public WAN IP using PAT and enforces Layer 7 application policies.',
            ar: 'تترجم العناوين الخاصة إلى عنوان عام عبر PAT مع فحص عميق للتطبيقات.',
            fr: 'Traduit les IP privées en IP publique via PAT et inspecte les applications L7.',
          },
        },
        {
          id: 'branch',
          label: 'Remote Branch / Cloud',
          sublabel: 'IKEv2 IPsec Tunnel',
          x: 82,
          y: 50,
          color: '#059669',
          explanation: {
            en: 'Site-to-site encrypted ESP tunnel protecting corporate traffic over untrusted public internet.',
            ar: 'نفق IPsec ESP مشفر يحمي بيانات الشركة عبر الإنترنت العام.',
            fr: 'Tunnel IPsec ESP chiffré reliant les succursales via Internet.',
          },
        },
      ],
      links: [
        { from: 'lan', to: 'ngfw', label: 'Zero Trust Policy' },
        { from: 'ngfw', to: 'branch', label: 'IPsec AES-256' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Use wildcard mask 0.0.0.255 to match 192.168.10.0/24 in an ACL: access-list 101 permit tcp 192.168.10.0 0.0.0.255 any eq 443.',
        ar: 'للسماح بتصفح HTTPS لشبكة 192.168.10.0/24 نستخدم Wildcard 0.0.0.255 في Extended ACL 101.',
        fr: 'Pour autoriser HTTPS sur 192.168.10.0/24 : access-list 101 permit tcp 192.168.10.0 0.0.0.255 any eq 443.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Configuring PAT & Extended ACL Verification',
        ar: 'تطبيق PAT والتحقق من قوائم ACL',
        fr: 'Vérification PAT et ACL étendue',
      },
      steps: [
        {
          stepTitle: { en: '1. Define Extended ACL', ar: '1. إنشاء قائمة Extended ACL', fr: '1. Créer l’ACL étendue' },
          detail: {
            en: 'Permit HTTPS and DNS, then remember implicit deny blocks everything else.',
            ar: 'السماح بـ HTTPS و DNS مع تذكر أن القاعدة النهائية تمنع ما سواهما.',
            fr: 'Autorisez HTTPS et DNS ; le reste est bloqué implicitement.',
          },
          command: 'access-list 100 permit tcp 192.168.1.0 0.0.0.255 any eq 443',
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Match Security Mechanisms to Roles',
        ar: 'طابق آليات الأمان مع وظيفتها',
        fr: 'Associez chaque mécanisme de sécurité',
      },
      instruction: {
        en: 'Categorize each security technology accurately.',
        ar: 'اختر الدور الصحيح لكل تقنية أمنية.',
        fr: 'Classez chaque technologie de sécurité.',
      },
      categories: [
        { id: 'acl', label: { en: 'Packet Filtering (ACL)', ar: 'ترشيح الحزم ACL', fr: 'Filtrage ACL' } },
        { id: 'nat', label: { en: 'Address Translation', ar: 'ترجمة العناوين NAT/PAT', fr: 'Translation NAT/PAT' } },
        { id: 'vpn', label: { en: 'Encrypted Tunnel', ar: 'نفق مشفر IPsec', fr: 'Tunnel chiffré' } },
        { id: 'zt', label: { en: 'Zero Trust / SASE', ar: 'Zero Trust / SASE', fr: 'Zero Trust / SASE' } },
      ],
      items: [
        { id: 'x1', label: 'Wildcard Mask 0.0.0.63', detail: { en: 'Matches /26 block in ACL rules', ar: 'يطابق كتلة /26 في قوائم ACL', fr: 'Correspond à un bloc /26' }, category: 'acl' },
        { id: 'x2', label: 'NAT Overload (PAT)', detail: { en: 'Maps many private IPs via ports', ar: 'يربط عدة عناوين خاصة بعناوين المنافذ', fr: 'Multiplexe plusieurs IP privées via ports' }, category: 'nat' },
        { id: 'x3', label: 'IKEv2 + ESP AES-GCM', detail: { en: 'Site-to-site VPN encryption', ar: 'تشفير الربط بين الفروع', fr: 'Chiffrement VPN site-à-site' }, category: 'vpn' },
        { id: 'x4', label: 'Least-Privilege Identity Verification', detail: { en: 'Never trust, always verify', ar: 'تحقق مستمر لكل جلسة ومستخدم', fr: 'Vérification continue par identité' }, category: 'zt' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Where should a Cisco Extended ACL be placed according to Cisco best practices?',
        ar: 'أين يُفضل تطبيق قائمة Extended ACL وفق أفضل ممارسات Cisco؟',
        fr: 'Où placer une ACL étendue selon les bonnes pratiques Cisco ?',
      },
      options: [
        { en: 'As close to the source of the traffic as possible', ar: 'أقرب ما يمكن إلى مصدر الحركة (Source)', fr: 'Au plus près de la source du trafic' },
        { en: 'As close to the destination as possible', ar: 'أقرب ما يمكن إلى الوجهة (Destination)', fr: 'Au plus près de la destination' },
        { en: 'Only on loopback interfaces', ar: 'على واجهات Loopback فقط', fr: 'Uniquement sur les interfaces loopback' },
        { en: 'Inside the STP BPDU header', ar: 'داخل ترويسة STP BPDU', fr: 'Dans l’en-tête BPDU STP' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Extended ACLs match source, destination, and ports—placing them near the source drops unwanted traffic before it wastes network bandwidth.',
        ar: 'تفحص Extended ACL المصدر والوجهة والمنافذ، لذا وضعها قرب المصدر يمنع إهدار النطاق الترددي.',
        fr: 'Les ACL étendues filtrent précisément dès la source pour économiser la bande passante.',
      },
    },
    cliLabId: 'cli-security-acl',
    finalAssessmentQuizId: 'security',
    summary: {
      en: 'Layered defense combines Extended ACLs at the source, PAT for public IP efficiency, IPsec for transport encryption, and Zero Trust identity verification.',
      ar: 'الدفاع المتعدد الطبقات يجمع ACL و PAT و IPsec ومبدأ Zero Trust لحماية البنية المؤسسية.',
      fr: 'La défense en profondeur combine ACL, PAT, IPsec et Zero Trust.',
    },
    nextLessonId: 'wifi-standards-wlc',
  },
  {
    id: 'wifi-standards-wlc',
    academyId: 'wireless',
    moduleNumber: 6,
    title: {
      en: 'Wi-Fi 6/7 Standards, WLC Architecture & WPA3 Security',
      ar: 'معايير Wi-Fi 6/7 ووحدات التحكم WLC وأمان WPA3',
      fr: 'Normes Wi-Fi 6/7, Contrôleurs WLC & Sécurité WPA3',
    },
    difficulty: 'beginner',
    durationMinutes: 18,
    introduction: {
      en: 'Enterprise wireless depends on clean RF channel planning (non-overlapping 2.4 GHz channels 1, 6, 11 and 5/6 GHz), CAPWAP WLC management, and WPA3 SAE encryption.',
      ar: 'تعتمد الشبكات اللاسلكية المؤسسية على تخطيط القنوات غير المتداخلة (1 و 6 و 11 في 2.4 GHz) وإدارة WLC عبر CAPWAP وتشفير WPA3.',
      fr: 'Le Wi-Fi d’entreprise repose sur la planification des canaux (1, 6, 11), le tunnel CAPWAP vers le WLC et la sécurité WPA3.',
    },
    objectives: [
      {
        en: 'Compare 802.11ac (Wi-Fi 5), 802.11ax (Wi-Fi 6/6E), and 802.11be (Wi-Fi 7).',
        ar: 'المقارنة بين معايير Wi-Fi 5 و Wi-Fi 6/6E و Wi-Fi 7.',
        fr: 'Comparer Wi-Fi 5, Wi-Fi 6/6E et Wi-Fi 7.',
      },
      {
        en: 'Explain Split-MAC CAPWAP tunnels between Lightweight Access Points and a WLC.',
        ar: 'فهم معمارية Split-MAC ونفق CAPWAP بين نقاط الوصول AP ووحدة التحكم WLC.',
        fr: 'Comprendre l’architecture Split-MAC CAPWAP entre AP et WLC.',
      },
    ],
    simpleDefinition: {
      en: 'A Wireless LAN Controller (WLC) centrally manages hundreds of Lightweight Access Points via CAPWAP tunnels, automating channel, power, and WPA3 policies.',
      ar: 'وحدة التحكم WLC تدير نقاط الوصول اللاسلكية مركزياً عبر أنفاق CAPWAP لتوزيع الترددات وإعدادات SSID وأمان WPA3.',
      fr: 'Un WLC administre centralement les points d’accès légers via CAPWAP pour automatiser canaux, puissance et sécurité WPA3.',
    },
    detailedExplanation: [
      {
        en: 'In 2.4 GHz, only channels 1, 6, and 11 do not overlap. In 5 GHz and 6 GHz (Wi-Fi 6E/7), wider non-overlapping channels and OFDMA drastically reduce contention in dense offices.',
        ar: 'في نطاق 2.4 GHz القنوات غير المتداخلة هي 1 و 6 و 11 فقط، بينما يوفر 5 GHz و 6 GHz قنوات واسعة وتقنية OFDMA لتقليل التداخل.',
        fr: 'En 2,4 GHz, seuls les canaux 1, 6 et 11 ne se chevauchent pas ; les bandes 5 et 6 GHz utilisent OFDMA.',
      },
      {
        en: 'WPA3 replaces vulnerable 4-way handshake PSK with Simultaneous Authentication of Equals (SAE) and mandates Protected Management Frames (PMF).',
        ar: 'يستبدل WPA3 آلية PSK التقليدية ببروتوكول SAE المقاوم لهجمات القاموس مع تفعيل PMF إجبارياً.',
        fr: 'WPA3 remplace le PSK classique par SAE et rend les trames de gestion protégées (PMF) obligatoires.',
      },
    ],
    diagram: {
      title: {
        en: 'CAPWAP Split-MAC Enterprise Wireless Topology',
        ar: 'بنية الشبكة اللاسلكية المؤسسية عبر CAPWAP',
        fr: 'Architecture Wi-Fi d’Entreprise CAPWAP',
      },
      nodes: [
        {
          id: 'ap',
          label: 'Lightweight AP (802.11ax)',
          sublabel: 'Real-time RF & Beacons',
          x: 20,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Handles real-time wireless beacons, acknowledgments, and RF modulation.',
            ar: 'تتولى إشارات RF الفورية واستقبال إطارات العملاء اللاسلكيين.',
            fr: 'Gère les trames RF temps réel et les balises SSID.',
          },
        },
        {
          id: 'sw',
          label: 'PoE+ Access Switch',
          sublabel: 'VLAN 50 AP Management',
          x: 50,
          y: 50,
          color: '#0f4c81',
          explanation: {
            en: 'Powers the Access Point via PoE+ (802.3at) and carries CAPWAP UDP 5246/5247 traffic.',
            ar: 'يمد نقطة الوصول بالطاقة عبر PoE+ وينقل حزم CAPWAP.',
            fr: 'Alimente l’AP en PoE+ et achemine le trafic CAPWAP.',
          },
        },
        {
          id: 'wlc',
          label: 'WLC + RADIUS (802.1X)',
          sublabel: 'WPA3 Enterprise Policy',
          x: 82,
          y: 50,
          color: '#6d28d9',
          explanation: {
            en: 'Enforces centralized SSID authentication against RADIUS/ISE and RRM channel tuning.',
            ar: 'يطبق سياسات المصادقة المركزية عبر RADIUS ويضبط القنوات تلقائياً.',
            fr: 'Applique l’authentification 802.1X/RADIUS et gère les canaux radio.',
          },
        },
      ],
      links: [
        { from: 'ap', to: 'sw', label: 'PoE+ 802.3at' },
        { from: 'sw', to: 'wlc', label: 'CAPWAP UDP 5246/5247' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Corporate offices use WPA3-Enterprise with 802.1X/RADIUS certificates so each employee receives unique session encryption keys.',
        ar: 'تعتمد الشركات WPA3-Enterprise مع 802.1X/RADIUS لمنح كل موظف مفاتيح تشفير فريدة لكل جلسة.',
        fr: 'Les entreprises utilisent WPA3-Enterprise avec certificats 802.1X/RADIUS.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Troubleshooting Wireless Client Dropouts',
        ar: 'استكشاف انقطاع اتصال العميل اللاسلكي',
        fr: 'Diagnostiquer les coupures Wi-Fi',
      },
      steps: [
        {
          stepTitle: { en: '1. Verify Co-Channel Interference', ar: '1. فحص تداخل القنوات', fr: '1. Vérifier les canaux' },
          detail: { en: 'Ensure adjacent 2.4 GHz APs alternate strictly between channels 1, 6, and 11.', ar: 'تأكد من توزيع قنوات 1 و 6 و 11 دون تداخل.', fr: 'Alternez strictement les canaux 1, 6 et 11 en 2,4 GHz.' },
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Wireless Standards & Security Classifier',
        ar: 'تصنيف معايير الشبكات اللاسلكية والأمان',
        fr: 'Classer les normes et protocoles Wi-Fi',
      },
      instruction: {
        en: 'Match each wireless term to its domain.',
        ar: 'طابق كل مصطلح لاسلكي مع فئته.',
        fr: 'Associez chaque terme sans fil à sa catégorie.',
      },
      categories: [
        { id: 'std', label: { en: 'IEEE 802.11 Standards', ar: 'معايير IEEE 802.11', fr: 'Normes 802.11' } },
        { id: 'sec', label: { en: 'Wireless Security', ar: 'الأمان اللاسلكي', fr: 'Sécurité Wi-Fi' } },
      ],
      items: [
        { id: 'w1', label: '802.11ax (Wi-Fi 6 / 6E)', detail: { en: 'OFDMA & 6 GHz support', ar: 'يدعم OFDMA ونطاق 6 GHz', fr: 'OFDMA et bande 6 GHz' }, category: 'std' },
        { id: 'w2', label: 'WPA3-SAE & 802.1X', detail: { en: 'Resistant to offline dictionary attacks', ar: 'يحمي ضد هجمات تخمين كلمات المرور', fr: 'Protection contre attaques par dictionnaire' }, category: 'sec' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Which three 2.4 GHz Wi-Fi channels are non-overlapping in North America and standard global deployments?',
        ar: 'ما هي القنوات الثلاث غير المتداخلة في نطاق 2.4 GHz؟',
        fr: 'Quels sont les trois canaux Wi-Fi 2,4 GHz sans chevauchement ?',
      },
      options: [
        { en: 'Channels 1, 6, and 11', ar: 'القنوات 1 و 6 و 11', fr: 'Canaux 1, 6 et 11' },
        { en: 'Channels 1, 2, and 3', ar: 'القنوات 1 و 2 و 3', fr: 'Canaux 1, 2 et 3' },
        { en: 'Channels 3, 7, and 10', ar: 'القنوات 3 و 7 و 10', fr: 'Canaux 3, 7 et 10' },
        { en: 'Channels 2, 5, and 9', ar: 'القنوات 2 و 5 و 9', fr: 'Canaux 2, 5 et 9' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Each 20 MHz channel spans 5 channel numbers; 1, 6, and 11 have 5 channels of separation with zero spectral overlap.',
        ar: 'كل قناة بعرض 20 MHz تحتاج فاصلاً بمقدار 5 قنوات، لذا القنوات 1 و 6 و 11 لا تتداخل.',
        fr: 'Les canaux 1, 6 et 11 sont espacés de 25 MHz, évitant tout chevauchement spectral.',
      },
    },
    finalAssessmentQuizId: 'wireless',
    summary: {
      en: 'Clean RF channel planning, centralized CAPWAP WLC control, and WPA3 authentication build reliable enterprise Wi-Fi.',
      ar: 'التخطيط السليم للقنوات مع WLC وتشفير WPA3 يضمن شبكة لاسلكية مستقرة وآمنة.',
      fr: 'Planification RF, CAPWAP et WPA3 assurent un Wi-Fi d’entreprise fiable et sécurisé.',
    },
    nextLessonId: 'sdn-sdwan-arch',
  },
  {
    id: 'sdn-sdwan-arch',
    academyId: 'sdwan',
    moduleNumber: 7,
    title: {
      en: 'SDN Planes, Controllers & SD-WAN Fabrics',
      ar: 'معمارية SDN وفصل مستويات التحكم والبيانات و SD-WAN',
      fr: 'Plans SDN, Contrôleurs & Fabrics SD-WAN',
    },
    difficulty: 'advanced',
    durationMinutes: 20,
    introduction: {
      en: 'Traditional switches run distributed control planes on every box. SDN centralizes intelligence into programmable controllers, while SD-WAN abstracts MPLS and broadband links into an encrypted application-aware overlay.',
      ar: 'تفصل شبكات SDN مستوى التحكم Control Plane إلى وحدة مركزية قابلة للبرمجة، بينما توحد SD-WAN روابط MPLS والإنترنت في شبكة متراكبة ذكية.',
      fr: 'Le SDN centralise le plan de contrôle dans un contrôleur programmable ; le SD-WAN crée un overlay chiffré sur MPLS et Internet.',
    },
    objectives: [
      {
        en: 'Separate Management Plane, Control Plane, and Data (Forwarding) Plane.',
        ar: 'التمييز بين Management Plane و Control Plane و Data Plane.',
        fr: 'Séparer les plans Management, Contrôle et Données.',
      },
      {
        en: 'Explain Underlay vs Overlay in SD-WAN and northbound/southbound APIs.',
        ar: 'فهم الفرق بين Underlay و Overlay وواجهات Northbound/Southbound.',
        fr: 'Expliquer Underlay vs Overlay et APIs Northbound/Southbound.',
      },
    ],
    simpleDefinition: {
      en: 'SDN decouples the network brain (Control Plane) from the packet-forwarding hardware (Data Plane) so centralized software controllers program all switches/routers via APIs.',
      ar: 'تفصل SDN عقل الشبكة (Control Plane) عن عتاد تمرير الحزم (Data Plane) لإدارة الشبكة برمجياً من نقطة مركزية.',
      fr: 'Le SDN sépare le cerveau réseau (plan de contrôle) du transfert matériel (plan de données) via des contrôleurs logiciels.',
    },
    detailedExplanation: [
      {
        en: 'Northbound APIs (REST/JSON) connect applications/orchestrators to the SDN Controller; Southbound APIs (OpenFlow, NETCONF, RESTCONF, OMP) push policies to network devices.',
        ar: 'تربط Northbound APIs التطبيقات بالمتحكم، بينما توصل Southbound APIs مثل NETCONF و OpenFlow السياسات إلى الأجهزة.',
        fr: 'Les APIs Northbound (REST) relient les applications au contrôleur ; Southbound (NETCONF, OpenFlow) programment les équipements.',
      },
    ],
    diagram: {
      title: {
        en: 'SDN Three-Plane & SD-WAN Overlay Architecture',
        ar: 'معمارية الطبقات الثلاث في SDN و SD-WAN',
        fr: 'Architecture 3 Plans SDN & SD-WAN',
      },
      nodes: [
        {
          id: 'app',
          label: 'Orchestration & Apps',
          sublabel: 'Northbound REST API',
          x: 50,
          y: 18,
          color: '#6d28d9',
          explanation: {
            en: 'Business intent policies (QoS, security SLA) sent over REST JSON.',
            ar: 'تطبيقات الأتمتة وسياسات الأعمال عبر REST API.',
            fr: 'Politiques d’intention envoyées via API REST.',
          },
        },
        {
          id: 'ctrl',
          label: 'SDN / SD-WAN Controller',
          sublabel: 'Centralized Control Plane',
          x: 50,
          y: 50,
          color: '#2563eb',
          explanation: {
            en: 'Computes global routing/overlay topology and distributes policies.',
            ar: 'يحسب المسارات المركزية ويوزع السياسات على الفروع.',
            fr: 'Calcule la topologie globale et distribue les politiques.',
          },
        },
        {
          id: 'dp',
          label: 'Edge Routers / Switches',
          sublabel: 'Data Plane · IPsec Overlay',
          x: 50,
          y: 82,
          color: '#059669',
          explanation: {
            en: 'Forwards packets in hardware ASICs over MPLS and Broadband underlays.',
            ar: 'تمرّر الحزم بسرعة عالية عبر روابط MPLS و Broadband.',
            fr: 'Transfère les paquets en matériel sur MPLS et Internet.',
          },
        },
      ],
      links: [
        { from: 'app', to: 'ctrl', label: 'Northbound API' },
        { from: 'ctrl', to: 'dp', label: 'Southbound (NETCONF/OMP)' },
      ],
    },
    realWorldExamples: [
      {
        en: 'SD-WAN measures real-time jitter and packet loss across MPLS and ISP fiber, automatically steering VoIP traffic onto the cleanest path.',
        ar: 'يقيس SD-WAN نسبة الفقد والتأخير لحظياً ويوجه مكالمات الفيديو تلقائياً نحو المسار الأفضل.',
        fr: 'Le SD-WAN mesure gigue et perte de paquets en continu pour basculer la VoIP sur le meilleur lien.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Tracing an SD-WAN Application SLA Failover',
        ar: 'تتبع تحويل المسار التلقائي في SD-WAN',
        fr: 'Bascule automatique SLA en SD-WAN',
      },
      steps: [
        {
          stepTitle: { en: '1. Probe Underlay Paths (BFD)', ar: '1. فحص جودة الروابط عبر BFD', fr: '1. Mesure BFD des liens' },
          detail: { en: 'Edge routers send BFD probes over both MPLS and Broadband tunnels.', ar: 'ترسل الموجهات نبضات BFD لقياس التأخير وفقدان الحزم.', fr: 'Les routeurs envoient des sondes BFD sur MPLS et Internet.' },
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Map Components to SDN Planes',
        ar: 'طابق المكونات مع مستويات SDN الثلاثة',
        fr: 'Associez les composants aux plans SDN',
      },
      instruction: {
        en: 'Assign each item to Data, Control, or Management Plane.',
        ar: 'حدد المستوى الصحيح لكل عنصر.',
        fr: 'Attribuez chaque élément au bon plan.',
      },
      categories: [
        { id: 'data', label: { en: 'Data Plane', ar: 'مستوى البيانات Data', fr: 'Plan de Données' } },
        { id: 'ctrl', label: { en: 'Control Plane', ar: 'مستوى التحكم Control', fr: 'Plan de Contrôle' } },
        { id: 'mgmt', label: { en: 'Management Plane', ar: 'مستوى الإدارة Management', fr: 'Plan de Gestion' } },
      ],
      items: [
        { id: 'p1', label: 'ASIC Frame Forwarding & ACL Drop', detail: { en: 'Packet-by-packet transit', ar: 'تمرير الحزم الفعلي', fr: 'Transfert matériel de paquets' }, category: 'data' },
        { id: 'p2', label: 'OSPF / BGP / SDN Controller RIB', detail: { en: 'Computes paths & tables', ar: 'يحسب جداول التوجيه', fr: 'Calcule les routes' }, category: 'ctrl' },
        { id: 'p3', label: 'SSH, SNMP, Syslog & NETCONF', detail: { en: 'Configures & monitors device', ar: 'تهيئة ومراقبة الجهاز', fr: 'Configuration et supervision' }, category: 'mgmt' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Which API direction connects an SDN Controller downward to physical or virtual switches and routers?',
        ar: 'ما هو اتجاه الواجهة API التي تربط متحكم SDN بالموجهات والمبدلات؟',
        fr: 'Quelle interface relie le contrôleur SDN aux équipements réseau ?',
      },
      options: [
        { en: 'Southbound API (e.g. OpenFlow, NETCONF)', ar: 'Southbound API (مثل OpenFlow و NETCONF)', fr: 'API Southbound (OpenFlow, NETCONF)' },
        { en: 'Northbound API', ar: 'Northbound API', fr: 'API Northbound' },
        { en: 'East-West Trunking', ar: 'East-West Trunking', fr: 'Trunking Est-Ouest' },
        { en: 'ARP Broadcast', ar: 'ARP Broadcast', fr: 'Diffusion ARP' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Southbound APIs communicate downward from the SDN controller to the forwarding plane devices; Northbound APIs expose the controller to applications.',
        ar: 'واجهات Southbound تصل المتحكم بالأجهزة الشبكية، بينما Northbound تربطه بالتطبيقات العليا.',
        fr: 'Southbound descend vers les équipements ; Northbound monte vers les applications.',
      },
    },
    finalAssessmentQuizId: 'sdwan',
    summary: {
      en: 'SDN centralizes the Control Plane via Northbound/Southbound APIs, enabling agile SD-WAN overlays across hybrid WAN circuits.',
      ar: 'يوحد SDN مستوى التحكم برمجياً لتمكين شبكات SD-WAN المرنة عبر الروابط الهجينة.',
      fr: 'SDN et SD-WAN apportent agilité logicielle et résilience WAN multi-liens.',
    },
    nextLessonId: 'auto-python-rest-ansible',
  },
  {
    id: 'auto-python-rest-ansible',
    academyId: 'automation',
    moduleNumber: 8,
    title: {
      en: 'Python, REST APIs, JSON & Ansible Automation',
      ar: 'أتمتة الشبكات باستخدام Python و REST API و JSON و Ansible',
      fr: 'Automatisation : Python, APIs REST, JSON & Ansible',
    },
    difficulty: 'intermediate',
    durationMinutes: 22,
    introduction: {
      en: 'Modern network engineers replace manual CLI copy-pasting with idempotent Ansible playbooks, Python scripts, JSON payloads, and RESTCONF/REST APIs.',
      ar: 'يستبدل مهندسو الشبكات اليوم النسخ واللصق اليدوي بأتمتة Ansible و Python وتنسيق JSON وواجهات REST API.',
      fr: 'Les ingénieurs réseau automatisent les déploiements grâce à Python, JSON, les APIs REST et les playbooks Ansible idempotents.',
    },
    objectives: [
      {
        en: 'Parse structured JSON responses returned by network controller REST APIs.',
        ar: 'تحليل مخرجات JSON المنظمة من واجهات REST API.',
        fr: 'Analyser les réponses JSON des APIs REST.',
      },
      {
        en: 'Understand HTTP verbs (GET, POST, PUT, PATCH, DELETE) and Ansible agentless SSH/NETCONF automation.',
        ar: 'فهم أفعال HTTP وآلية عمل Ansible دون تثبيت عميل Agentless.',
        fr: 'Maîtriser les méthodes HTTP et l’automatisation sans agent Ansible.',
      },
    ],
    simpleDefinition: {
      en: 'Network automation uses structured data (JSON/YAML), REST APIs, Python, and tools like Ansible to configure hundreds of switches consistently without human typos.',
      ar: 'أتمتة الشبكات تعتمد على بيانات منظمة (JSON/YAML) ولغة Python وأدوات مثل Ansible لتهيئة مئات الأجهزة بدقة واتساق.',
      fr: 'L’automatisation utilise JSON, Python, REST et Ansible pour déployer des configurations fiables à grande échelle.',
    },
    detailedExplanation: [
      {
        en: 'JSON represents objects in {"key": "value"} pairs and arrays [...]. Unlike raw CLI text, JSON is natively parsed into Python dictionaries for zero-error auditing.',
        ar: 'يمثل JSON البيانات بأزواج مفتاح وقيمة، مما يسمح لـ Python بقراءتها مباشرة دون الحاجة لتحليل النصوص المعقدة.',
        fr: 'JSON structure les données en paires clé-valeur directement exploitables par Python.',
      },
      {
        en: 'Ansible is agentless—using YAML playbooks over SSH or NETCONF—and enforces idempotency: running the same playbook twice changes nothing if the target state is already compliant.',
        ar: 'تعمل أداة Ansible بدون تثبيت عملاء (Agentless) عبر SSH أو NETCONF وتضمن Idempotency أي عدم تغيير الإعداد إذا كان مطابقاً مسبقاً.',
        fr: 'Ansible fonctionne sans agent via SSH/NETCONF et garantit l’idempotence des configurations.',
      },
    ],
    diagram: {
      title: {
        en: 'Automated Configuration Pipeline',
        ar: 'مسار أتمتة تهيئة الشبكات',
        fr: 'Pipeline d’Automatisation Réseau',
      },
      nodes: [
        {
          id: 'git',
          label: 'YAML / JSON Inventory',
          sublabel: 'Source of Truth',
          x: 20,
          y: 50,
          color: '#0f4c81',
          explanation: {
            en: 'Version-controlled desired VLANs, subnets, and NTP servers.',
            ar: 'ملفات YAML/JSON تحدد الحالة المرغوبة للشبكة.',
            fr: 'Définition déclarative des VLAN et sous-réseaux.',
          },
        },
        {
          id: 'ans',
          label: 'Python / Ansible Engine',
          sublabel: 'Idempotent Playbook',
          x: 50,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Reads inventory and pushes declarative changes over RESTCONF or SSH.',
            ar: 'يقرأ البيانات ويطبق التغييرات برمجياً عبر RESTCONF أو SSH.',
            fr: 'Pousse les configurations via RESTCONF ou SSH.',
          },
        },
        {
          id: 'dev',
          label: 'Network Fleet',
          sublabel: 'HTTP 200 OK · Verified',
          x: 82,
          y: 50,
          color: '#059669',
          explanation: {
            en: 'Switches and routers return JSON operational telemetry confirming compliance.',
            ar: 'تُرجع الأجهزة بيانات JSON تؤكد نجاح التهيئة.',
            fr: 'Les équipements confirment la conformité en JSON.',
          },
        },
      ],
      links: [
        { from: 'git', to: 'ans', label: 'YAML Variables' },
        { from: 'ans', to: 'dev', label: 'REST / SSH' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Rotating SNMP/NTP/Syslog settings across 150 branch routers takes 45 seconds with Ansible vs hours of risky manual CLI sessions.',
        ar: 'تحديث إعدادات NTP و Syslog على 150 موجهاً يستغرق 45 ثانية عبر Ansible بدلاً من ساعات من العمل اليدوي.',
        fr: 'Mettre à jour NTP/Syslog sur 150 routeurs prend 45 secondes avec Ansible.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Sample Python REST API Call & JSON Output',
        ar: 'مثال استدعاء REST API بلغة Python',
        fr: 'Exemple d’appel REST API en Python',
      },
      steps: [
        {
          stepTitle: { en: '1. Send HTTP GET for Interfaces', ar: '1. إرسال طلب GET للواجهات', fr: '1. Requête HTTP GET' },
          detail: { en: 'Request operational state in application/yang-data+json.', ar: 'طلب حالة الواجهات بصيغة JSON.', fr: 'Récupérer l’état des interfaces en JSON.' },
          command: 'curl -X GET https://router1/restconf/data/ietf-interfaces:interfaces',
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Automation Tools & Data Formats',
        ar: 'أدوات الأتمتة وتنسيقات البيانات',
        fr: 'Outils d’automatisation et formats',
      },
      instruction: {
        en: 'Match each automation component to its category.',
        ar: 'صنّف كل أداة أو صيغة ضمن فئتها.',
        fr: 'Classez chaque composant.',
      },
      categories: [
        { id: 'fmt', label: { en: 'Data Serialization', ar: 'تمثيل البيانات', fr: 'Formats de données' } },
        { id: 'tool', label: { en: 'Automation Engine', ar: 'محركات الأتمتة', fr: 'Outils d’exécution' } },
      ],
      items: [
        { id: 'a1', label: 'JSON & YAML', detail: { en: 'Human/machine readable key-value data', ar: 'صيغ منظمة للبيانات والمتغيرات', fr: 'Formats structurés clé-valeur' }, category: 'fmt' },
        { id: 'a2', label: 'Ansible & Netmiko (Python)', detail: { en: 'Agentless orchestration & SSH automation', ar: 'تنفيذ المهام وأتمتة الأجهزة عن بُعد', fr: 'Orchestration sans agent et scripts SSH' }, category: 'tool' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Which HTTP method is used in a REST API to retrieve device interface status without modifying configuration?',
        ar: 'أي فعل HTTP يُستخدم في REST API لقراءة حالة الواجهات دون تعديل الإعدادات؟',
        fr: 'Quelle méthode HTTP permet de lire l’état d’une interface sans la modifier ?',
      },
      options: [
        { en: 'GET', ar: 'GET', fr: 'GET' },
        { en: 'POST', ar: 'POST', fr: 'POST' },
        { en: 'DELETE', ar: 'DELETE', fr: 'DELETE' },
        { en: 'PUT', ar: 'PUT', fr: 'PUT' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'HTTP GET is a read-only idempotent method used to query resource state.',
        ar: 'الأمر GET مخصص للقراءة فقط دون تعديل موارد الخادم أو الجهاز.',
        fr: 'GET est la méthode de lecture seule utilisée pour interroger une ressource REST.',
      },
    },
    finalAssessmentQuizId: 'automation',
    summary: {
      en: 'Python, REST APIs, JSON, and Ansible transform network operations into repeatable, auditable software workflows.',
      ar: 'تدمج Python و REST و JSON و Ansible بين الشبكات والبرمجة لتحقيق تشغيل موثوق وقابل للتدقيق.',
      fr: 'Python, REST, JSON et Ansible fiabilisent l’exploitation réseau à grande échelle.',
    },
    nextLessonId: 'cloud-vpc-hybrid',
  },
  {
    id: 'cloud-vpc-hybrid',
    academyId: 'cloud',
    moduleNumber: 9,
    title: {
      en: 'Cloud VPCs, Subnets, Security Groups & Hybrid Connectivity',
      ar: 'الشبكات السحابية VPC والشبكات الفرعية و Security Groups والربط الهجين',
      fr: 'VPC Cloud, Sous-réseaux, Security Groups & Hybride',
    },
    difficulty: 'intermediate',
    durationMinutes: 20,
    introduction: {
      en: 'AWS VPC and Azure VNet bring virtualized Layer 3 subnets, route tables, stateful Security Groups, and hybrid Direct Connect/ExpressRoute links into cloud architecture.',
      ar: 'توفر شبكات AWS VPC و Azure VNet بيئة معزولة تشمل الشبكات الفرعية وجداول التوجيه ومجموعات الأمان Stateful Security Groups والربط الهجين.',
      fr: 'AWS VPC et Azure VNet fournissent sous-réseaux virtuels, tables de routage, Security Groups et liaisons hybrides.',
    },
    objectives: [
      {
        en: 'Design public vs private VPC subnets with Internet Gateways (IGW) and NAT Gateways.',
        ar: 'تصميم الشبكات السحابية العامة والخاصة مع Internet Gateway و NAT Gateway.',
        fr: 'Concevoir des sous-réseaux publics et privés avec IGW et NAT Gateway.',
      },
      {
        en: 'Contrast Stateful Security Groups with Stateless Network ACLs.',
        ar: 'المقارنة بين Security Groups (Stateful) و Network ACLs (Stateless).',
        fr: 'Différencier Security Groups (stateful) et Network ACLs (stateless).',
      },
    ],
    simpleDefinition: {
      en: 'A VPC (Virtual Private Cloud) is your logically isolated virtual network inside a cloud provider where you define CIDR blocks, subnets, route tables, and firewall rules.',
      ar: 'الـ VPC هي شبكتك الافتراضية المعزولة داخل السحابة، حيث تحدد نطاق CIDR والشبكات الفرعية وجداول التوجيه وجدران الحماية.',
      fr: 'Un VPC est un réseau virtuel isolé dans le cloud où vous définissez CIDR, sous-réseaux, routage et pare-feux.',
    },
    detailedExplanation: [
      {
        en: 'A subnet is public only if its Route Table has a default route (0.0.0.0/0) pointing to an Internet Gateway (IGW). Private subnets route outbound internet traffic through a NAT Gateway located in a public subnet.',
        ar: 'تصبح الشبكة الفرعية عامة عندما يشير جدول توجيهها للمسار 0.0.0.0/0 نحو Internet Gateway، بينما تستخدم الشبكة الخاصة NAT Gateway للخروج الآمن.',
        fr: 'Un sous-réseau est public s’il route 0.0.0.0/0 vers un IGW ; un sous-réseau privé passe par une NAT Gateway.',
      },
    ],
    diagram: {
      title: {
        en: 'Multi-Tier Cloud VPC & Hybrid Enterprise Link',
        ar: 'معمارية VPC متعددة الطبقات والربط الهجين',
        fr: 'Architecture VPC Multi-Niveaux & Hybride',
      },
      nodes: [
        {
          id: 'onprem',
          label: 'On-Prem Data Center',
          sublabel: 'IPsec VPN / Direct Connect',
          x: 18,
          y: 50,
          color: '#0f4c81',
          explanation: {
            en: 'Corporate headquarters connected via BGP over Direct Connect / ExpressRoute.',
            ar: 'مركز البيانات المحلي متصل بالسحابة عبر Direct Connect وبروتوكول BGP.',
            fr: 'Datacenter local relié au cloud via Direct Connect / BGP.',
          },
        },
        {
          id: 'priv',
          label: 'Private App/DB Subnet',
          sublabel: '10.50.2.0/24 · Stateful SG',
          x: 50,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Protected workloads with no public IPs; outbound patches traverse NAT Gateway.',
            ar: 'خوادم وتطبيقات معزولة بدون IP عام وتصل للإنترنت للخروج فقط عبر NAT.',
            fr: 'Instances sans IP publique protégées par Security Groups.',
          },
        },
        {
          id: 'pub',
          label: 'Public Edge Subnet',
          sublabel: '10.50.1.0/24 · IGW + ALB',
          x: 82,
          y: 50,
          color: '#059669',
          explanation: {
            en: 'Hosts Load Balancers and NAT Gateways with route 0.0.0.0/0 -> Internet Gateway.',
            ar: 'يستضيف موازنات الأحمال وبوابات NAT مع مسار نحو Internet Gateway.',
            fr: 'Héberge Load Balancers et NAT Gateway vers l’Internet Gateway.',
          },
        },
      ],
      links: [
        { from: 'onprem', to: 'priv', label: 'Hybrid BGP Tunnel' },
        { from: 'priv', to: 'pub', label: '0.0.0.0/0 -> NAT GW' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Keep database servers in a private subnet allowing inbound TCP 5432 solely from the Application Security Group ID.',
        ar: 'ضع قواعد البيانات في شبكة خاصة تسمح بالمنفذ 5432 فقط من مجموعة أمان خوادم التطبيقات.',
        fr: 'Placez les bases de données en sous-réseau privé avec accès autorisé uniquement depuis le SG applicatif.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Auditing VPC Reachability',
        ar: 'مراجعة الوصول في شبكة VPC',
        fr: 'Audit de connectivité VPC',
      },
      steps: [
        {
          stepTitle: { en: '1. Check Route Table & SG Rules', ar: '1. فحص جدول التوجيه وقواعد SG', fr: '1. Vérifier Route Table et SG' },
          detail: { en: 'Verify both Route Table next-hop and Stateful Security Group inbound rules.', ar: 'تأكد من وجود مسار عودة صحيح وقواعد دخول مسموحة في Security Group.', fr: 'Vérifiez la table de routage et les règles entrantes du Security Group.' },
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Cloud Firewall & Gateway Classification',
        ar: 'تصنيف مكونات شبكات السحابة',
        fr: 'Classer les composants réseau Cloud',
      },
      instruction: {
        en: 'Match each cloud component to its behavior.',
        ar: 'اختر الوصف الصحيح لكل عنصر سحابي.',
        fr: 'Associez chaque composant cloud.',
      },
      categories: [
        { id: 'sg', label: { en: 'Stateful (Security Group)', ar: 'Stateful (تتبع الحالة)', fr: 'Stateful (SG)' } },
        { id: 'nacl', label: { en: 'Stateless (Network ACL)', ar: 'Stateless (فحص مستقل)', fr: 'Stateless (NACL)' } },
      ],
      items: [
        { id: 'c1', label: 'Return traffic automatically allowed', detail: { en: 'Tracks active connections', ar: 'يسمح بعودة الرد تلقائياً', fr: 'Autorise le trafic retour' }, category: 'sg' },
        { id: 'c2', label: 'Requires explicit Inbound & Outbound rules', detail: { en: 'Evaluates rules in number order', ar: 'يتطلب قواعد صريحة للدخول والخروج', fr: 'Règles entrantes et sortantes explicites' }, category: 'nacl' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'In AWS VPC, what happens when an instance in a private subnet initiates an HTTPS download through a NAT Gateway?',
        ar: 'في شبكة AWS VPC، ماذا يحدث عند اتصال خادم داخل شبكة خاصة بالإنترنت عبر NAT Gateway؟',
        fr: 'Dans un VPC AWS, quel composant permet à une instance privée de joindre Internet sans IP publique ?',
      },
      options: [
        { en: 'Traffic routes through the NAT Gateway in a public subnet to the IGW', ar: 'يمر عبر NAT Gateway في الشبكة العامة نحو IGW', fr: 'Passe par la NAT Gateway publique vers l’IGW' },
        { en: 'It connects directly to the IGW without translation', ar: 'يتصل مباشرة بـ IGW دون ترجمة', fr: 'Passe directement par l’IGW' },
        { en: 'Security Groups block all outbound HTTPS by default', ar: 'تمنع Security Groups الخروج تلقائياً', fr: 'Les Security Groups bloquent tout par défaut' },
        { en: 'It uses Spanning Tree Protocol', ar: 'يستخدم بروتوكول STP', fr: 'Utilise le protocole STP' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Private subnets use a NAT Gateway (hosted inside a public subnet) to translate private IPs for outbound-only internet access.',
        ar: 'تعتمد الشبكة الخاصة على NAT Gateway داخل شبكة عامة لتمكين الخروج فقط نحو الإنترنت.',
        fr: 'La NAT Gateway publique traduit l’IP privée pour les connexions sortantes.',
      },
    },
    finalAssessmentQuizId: 'cloud',
    summary: {
      en: 'VPCs combine CIDR subnetting, route tables, Stateful Security Groups, and hybrid BGP interconnects to mirror enterprise topologies in the cloud.',
      ar: 'تجمع الشبكات السحابية VPC بين تقسيم CIDR وجداول التوجيه و Security Groups لتطبيق المبادئ الشبكية نفسها في السحابة.',
      fr: 'Les VPC appliquent les concepts de sous-réseaux, routage et pare-feux au cloud.',
    },
    nextLessonId: 'cert-ccna-blueprint',
  },
  {
    id: 'cert-ccna-blueprint',
    academyId: 'certifications',
    moduleNumber: 10,
    title: {
      en: 'Cisco CCNA 200-301 & CCNP Exam Blueprint Mastery',
      ar: 'خطة اجتياز شهادات CCNA 200-301 و CCNP Enterprise/Security',
      fr: 'Maîtrise des Certifications CCNA 200-301 & CCNP',
    },
    difficulty: 'advanced',
    durationMinutes: 20,
    introduction: {
      en: 'Certification success requires aligning study time proportionally to official Cisco exam blueprint weights: Network Fundamentals (20%), Network Access (20%), IP Connectivity (25%), IP Services (10%), Security (15%), and Automation (10%).',
      ar: 'النجاح في الشهادات يتطلب توزيع الجهد حسب أوزان المخطط الرسمي لاختبار CCNA 200-301 ومواضيع CCNP ENCOR و SCOR.',
      fr: 'Réussir les certifications exige de respecter les pondérations officielles du blueprint Cisco CCNA et CCNP.',
    },
    objectives: [
      {
        en: 'Map all 6 CCNA 200-301 exam domains and CCNP core exams (ENCOR 350-401, SCOR 350-701).',
        ar: 'استيعاب محاور CCNA الستة ومسارات CCNP Enterprise و CCNP Security.',
        fr: 'Maîtriser les 6 domaines CCNA 200-301 et les examens CCNP ENCOR / SCOR.',
      },
      {
        en: 'Apply timed troubleshooting and CLI simulation strategies for exam day.',
        ar: 'تطبيق استراتيجيات إدارة الوقت ومحاكاة Cisco CLI يوم الاختبار.',
        fr: 'Appliquer les stratégies de gestion du temps et laboratoires CLI.',
      },
    ],
    simpleDefinition: {
      en: 'Cisco certification blueprints define exact exam domain weights and hands-on lab expectations from CCNA associate fundamentals to CCNP enterprise & security engineering.',
      ar: 'تحدد مخططات Cisco الرسمية أوزان كل محور ومهارات المختبر العملي المطلوبة لاجتياز CCNA و CCNP بنجاح.',
      fr: 'Les blueprints officiels Cisco fixent les pondérations de chaque domaine et les compétences pratiques attendues.',
    },
    detailedExplanation: [
      {
        en: 'IP Connectivity (25%) and Network Access (20%) make up nearly half of the CCNA 200-301 score—meaning subnetting speed, routing table lookup, VLAN trunks, and OSPF verification are high-leverage skills.',
        ar: 'يمثل محورا IP Connectivity (25%) و Network Access (20%) قرابة نصف درجة CCNA، مما يجعل سرعة Subnetting و OSPF و VLANs حاسمة.',
        fr: 'IP Connectivity (25%) et Network Access (20%) pèsent près de la moitié du CCNA.',
      },
    ],
    diagram: {
      title: {
        en: 'Cisco Certification Progression Ladder',
        ar: 'مسار التدرج في شهادات هندسة الشبكات',
        fr: 'Parcours de Progression des Certifications',
      },
      nodes: [
        {
          id: 'ccna',
          label: 'CCNA 200-301',
          sublabel: 'Core Switching, Routing & Sec',
          x: 20,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Associate baseline covering 6 domains including Automation and Wireless.',
            ar: 'شهادة الأساس الشاملة لمحاور الشبكات الستة.',
            fr: 'Certification fondamentale couvrant les 6 domaines clés.',
          },
        },
        {
          id: 'encor',
          label: 'CCNP Enterprise (ENCOR)',
          sublabel: '350-401 + ENARSI',
          x: 52,
          y: 50,
          color: '#2563eb',
          explanation: {
            en: 'Dual-stack architecture, SD-WAN, SD-Access, BGP, and Python/REST automation.',
            ar: 'معمارية المؤسسات المتقدمة، SD-WAN و BGP والأتمتة.',
            fr: 'Architecture avancée, SD-WAN, BGP et automatisation.',
          },
        },
        {
          id: 'scor',
          label: 'CCNP Security (SCOR)',
          sublabel: '350-701 Zero Trust & NGFW',
          x: 84,
          y: 50,
          color: '#6d28d9',
          explanation: {
            en: 'Perimeter defense, ISE 802.1X, IPsec/FlexVPN, SASE, and cloud security.',
            ar: 'الدفاع السيبراني المؤسسي، ISE و IPsec و SASE.',
            fr: 'Sécurité avancée, ISE 802.1X, VPN et SASE.',
          },
        },
      ],
      links: [
        { from: 'ccna', to: 'encor', label: 'Enterprise Track' },
        { from: 'encor', to: 'scor', label: 'Security Specialization' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Pair every theoretical chapter with a hands-on CLI lab and an Exam Mode quiz in NETMASTER ACADEMY to build both speed and diagnostic accuracy.',
        ar: 'ادمج كل درس نظري بمختبر CLI عملي واختبار Exam Mode في المنصة لرفع سرعتك ودقتك يوم الامتحان.',
        fr: 'Associez chaque leçon à un labo CLI et un test en Mode Examen pour maximiser votre réussite.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Exam Simulation Checklist',
        ar: 'قائمة التحقق قبل الاختبار الرسمي',
        fr: 'Checklist de préparation à l’examen',
      },
      steps: [
        {
          stepTitle: { en: '1. Master Subnetting Under 30 Seconds', ar: '1. حل Subnetting في أقل من 30 ثانية', fr: '1. Subnetting en moins de 30s' },
          detail: { en: 'Practice IPv4 & VLSM drills until prefix-to-block conversion is instant.', ar: 'تدرّب على حاسبات IP واختبارات التحدي حتى تتقنها فوراً.', fr: 'Entraînez-vous avec les défis IPv4/VLSM.' },
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'CCNA 200-301 Domain Alignment',
        ar: 'ربط المهارات بمحاور CCNA 200-301',
        fr: 'Associer les compétences aux domaines CCNA',
      },
      instruction: {
        en: 'Place each exam objective into its official blueprint domain.',
        ar: 'وزّع كل مهارة على محور الاختبار الرسمي الصحيح.',
        fr: 'Classez chaque compétence dans son domaine officiel.',
      },
      categories: [
        { id: 'conn', label: { en: 'IP Connectivity (25%)', ar: 'الاتصال وتوجيه IP (25%)', fr: 'Connectivité IP (25%)' } },
        { id: 'acc', label: { en: 'Network Access (20%)', ar: 'الوصول والتبديل (20%)', fr: 'Accès Réseau (20%)' } },
        { id: 'auto', label: { en: 'Automation (10%)', ar: 'الأتمتة والبرمجة (10%)', fr: 'Automatisation (10%)' } },
      ],
      items: [
        { id: 'b1', label: 'Single-Area OSPFv2 & Routing Table Lookup', detail: { en: 'AD, Metric, Longest Prefix Match', ar: 'أطول مطابقة للبادئة و OSPF', fr: 'OSPFv2 et table de routage' }, category: 'conn' },
        { id: 'b2', label: '802.1Q Trunks, RSTP & EtherChannel', detail: { en: 'L2 switching & wireless WLC', ar: 'التبديل L2 والشبكات اللاسلكية', fr: 'Commutation L2 et Wi-Fi' }, category: 'acc' },
        { id: 'b3', label: 'JSON, REST APIs & Ansible', detail: { en: 'Programmable network management', ar: 'إدارة الشبكة برمجياً', fr: 'Gestion réseau programmable' }, category: 'auto' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Which domain carries the single highest percentage weight (25%) in the Cisco CCNA 200-301 exam blueprint?',
        ar: 'أي محور يمتلك النسبة الأعلى (25%) في مخطط اختبار CCNA 200-301؟',
        fr: 'Quel domaine possède le poids le plus élevé (25%) dans le blueprint CCNA 200-301 ?',
      },
      options: [
        { en: 'IP Connectivity (Routing & OSPF)', ar: 'IP Connectivity (التوجيه و OSPF)', fr: 'IP Connectivity (Routage & OSPF)' },
        { en: 'Automation and Programmability', ar: 'Automation and Programmability', fr: 'Automatisation et programmabilité' },
        { en: 'IP Services (DHCP/DNS/NTP)', ar: 'IP Services (DHCP/DNS/NTP)', fr: 'Services IP' },
        { en: 'Security Fundamentals', ar: 'أساسيات الأمان', fr: 'Fondamentaux sécurité' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'IP Connectivity accounts for 25% of CCNA 200-301, focusing heavily on routing tables, static routes, and OSPFv2.',
        ar: 'يمثل محور IP Connectivity نسبة 25% من الاختبار ويركز على جداول التوجيه و OSPF.',
        fr: 'IP Connectivity représente 25% du score CCNA (tables de routage et OSPFv2).',
      },
    },
    finalAssessmentQuizId: 'certifications',
    summary: {
      en: 'Aligning hands-on labs with official CCNA & CCNP domain weights ensures efficient preparation and real-world engineering readiness.',
      ar: 'مواءمة التدريب العملي مع أوزان الشهادات الرسمية تضمن الجاهزية للاختبار وسوق العمل.',
      fr: 'Aligner la pratique sur le blueprint officiel maximise votre réussite aux examens Cisco.',
    },
  },
];
