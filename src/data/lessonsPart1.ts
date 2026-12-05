import type { Lesson } from '../types';

export const LESSONS_PART_1: Lesson[] = [
  {
    id: 'fund-osi-tcpip',
    academyId: 'fundamentals',
    moduleNumber: 1,
    title: {
      en: 'OSI & TCP/IP Encapsulation Models',
      ar: 'نموذج OSI ونموذج TCP/IP وتغليف البيانات',
      fr: 'Modèles OSI & TCP/IP et Encapsulation',
    },
    difficulty: 'beginner',
    durationMinutes: 20,
    introduction: {
      en: 'Every packet traversing the internet follows a layered contract. Understanding OSI and TCP/IP transforms troubleshooting from guesswork into systematic layer-by-layer isolation.',
      ar: 'كل حزمة بيانات تعبر الشبكة تتبع عقداً طبقياً دقيقاً. فهم نموذجي OSI و TCP/IP يحوّل استكشاف الأعطال من التخمين إلى عزل منهجي طبقة تلو الأخرى.',
      fr: 'Chaque paquet traversant le réseau suit une architecture en couches. Comprendre OSI et TCP/IP rend le diagnostic systématique.',
    },
    objectives: [
      {
        en: 'Map all 7 OSI layers to the 4 TCP/IP model layers and their Protocol Data Units (PDUs).',
        ar: 'ربط طبقات OSI السبع بطبقات TCP/IP الأربع وتحديد وحدات البيانات PDU لكل طبقة.',
        fr: 'Associer les 7 couches OSI aux 4 couches TCP/IP et identifier chaque PDU.',
      },
      {
        en: 'Trace data encapsulation from application payload down to electrical/optical bits.',
        ar: 'تتبع تغليف البيانات Encapsulation من طبقة التطبيق حتى البتات الفيزيائية.',
        fr: 'Suivre l’encapsulation des données jusqu’aux signaux physiques.',
      },
      {
        en: 'Diagnose Layer 1, Layer 2, and Layer 3 failures using Cisco IOS verification commands.',
        ar: 'تشخيص أعطال الطبقات L1 و L2 و L3 باستخدام أوامر الفحص في Cisco IOS.',
        fr: 'Diagnostiquer les pannes L1, L2 et L3 via les commandes de vérification.',
      },
    ],
    simpleDefinition: {
      en: 'The OSI model is a 7-layer reference framework describing how data moves from an application on one device through physical cabling to an application on another device.',
      ar: 'نموذج OSI هو إطار مرجعي من 7 طبقات يصف كيفية انتقال البيانات من التطبيق على جهاز مرسل عبر الوسائط الفيزيائية إلى التطبيق على الجهاز المستقبل.',
      fr: 'Le modèle OSI est un cadre de référence en 7 couches décrivant l’acheminement des données d’une application à une autre.',
    },
    detailedExplanation: [
      {
        en: 'Upper layers (Application, Presentation, Session) prepare user data—handling HTTPS TLS encryption, JSON formatting, and session state. In TCP/IP, these three are unified into the Application layer.',
        ar: 'الطبقات العليا (Application و Presentation و Session) تجهز بيانات المستخدم مثل تشفير HTTPS/TLS وتنسيق JSON وإدارة الجلسات، وتُدمج في نموذج TCP/IP ضمن طبقة Application.',
        fr: 'Les couches hautes (Application, Présentation, Session) préparent les données applicatives, le chiffrement TLS et la gestion de session.',
      },
      {
        en: 'Layer 4 (Transport) adds TCP or UDP port headers creating a Segment (TCP) or Datagram (UDP). Layer 3 (Network) wraps this in an IPv4/IPv6 Packet with source/destination IP addresses for routing across networks.',
        ar: 'الطبقة الرابعة Transport تضيف منافذ TCP أو UDP لتكوين Segment. والطبقة الثالثة Network تغلفه بعنوان IP لتكوين Packet يُوجَّه عبر الموجهات Routers.',
        fr: 'La couche 4 ajoute les ports TCP/UDP (Segment). La couche 3 ajoute les adresses IP (Paquet) pour le routage.',
      },
      {
        en: 'Layer 2 (Data Link) adds a source/destination MAC header and FCS trailer creating an Ethernet Frame, which Layer 1 (Physical) transmits as copper voltage pulses, fiber light pulses, or RF waves.',
        ar: 'الطبقة الثانية Data Link تضيف ترويسة MAC وذيل التحقق FCS لتكوين Frame، ثم تحوله الطبقة الأولى Physical إلى إشارات كهربائية أو ضوئية.',
        fr: 'La couche 2 ajoute les adresses MAC et le FCS (Trame Ethernet), transmise en bits par la couche physique.',
      },
    ],
    diagram: {
      title: {
        en: 'Interactive Encapsulation Stack (Click any layer)',
        ar: 'مخطط التغليف التفاعلي (انقر على أي طبقة)',
        fr: 'Pile d’Encapsulation Interactive (Cliquez un nœud)',
      },
      nodes: [
        {
          id: 'l7',
          label: 'L7–L5 Application',
          sublabel: 'HTTP / DNS / SSH · Data',
          x: 50,
          y: 16,
          color: '#6d28d9',
          explanation: {
            en: 'Generates user payload (e.g., GET /index.html) and negotiates TLS encryption.',
            ar: 'تولّد بيانات التطبيق (مثل طلب HTTPS) وتدير التشفير وتنسيق البيانات.',
            fr: 'Génère la charge utile applicative et négocie le chiffrement TLS.',
          },
        },
        {
          id: 'l4',
          label: 'L4 Transport',
          sublabel: 'TCP/UDP Ports · Segment',
          x: 50,
          y: 38,
          color: '#2563eb',
          explanation: {
            en: 'Adds Source Port (ephemeral) and Destination Port (e.g., 443), enabling reliable sequencing (TCP) or low-latency delivery (UDP).',
            ar: 'تضيف منفذ المصدر والوجهة (مثل 443) مع موثوقية TCP أو سرعة UDP.',
            fr: 'Ajoute les ports source/destination (ex. 443) et gère la fiabilité TCP ou la rapidité UDP.',
          },
        },
        {
          id: 'l3',
          label: 'L3 Network',
          sublabel: 'IPv4/IPv6 · Packet',
          x: 50,
          y: 60,
          color: '#0891b2',
          explanation: {
            en: 'Attaches Logical Source/Destination IP addresses; Routers inspect this header to forward packets across subnets.',
            ar: 'تضيف عناوين IP المنطقية؛ وتعتمد أجهزة Router على هذه الطبقة لاختيار المسار.',
            fr: 'Ajoute les adresses IP source/destination utilisées par les routeurs.',
          },
        },
        {
          id: 'l2',
          label: 'L2 Data Link + L1 Physical',
          sublabel: 'MAC + FCS · Frame -> Bits',
          x: 50,
          y: 83,
          color: '#059669',
          explanation: {
            en: 'Switches inspect Destination MAC addresses inside the Ethernet Frame and send bits over Cat6 copper or single-mode fiber.',
            ar: 'تفحص أجهزة Switch عنوان MAC داخل الإطار Frame وتُرسل البتات عبر الكابلات النحاسية أو الألياف الضوئية.',
            fr: 'Les switches inspectent l’adresse MAC dans la trame Ethernet avant transmission physique.',
          },
        },
      ],
      links: [
        { from: 'l7', to: 'l4', label: '+ TCP Header' },
        { from: 'l4', to: 'l3', label: '+ IP Header' },
        { from: 'l3', to: 'l2', label: '+ MAC & FCS' },
      ],
    },
    realWorldExamples: [
      {
        en: 'When a user reports "Website unreachable", check Layer 1 (link LED), Layer 2 (VLAN/MAC), Layer 3 (ping default gateway), and Layer 7 (DNS resolution with nslookup).',
        ar: 'عند انقطاع موقع ما، نفحص بالترتيب: L1 (حالة الكابل)، L2 (منفذ Switch و VLAN)، L3 (ping للبوابة Gateway)، ثم L7 (حل أسماء DNS).',
        fr: 'Face à une panne web, vérifiez dans l’ordre L1 (câble), L2 (VLAN), L3 (ping passerelle) et L7 (résolution DNS).',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Bottom-Up Cisco Troubleshooting Sequence',
        ar: 'تسلسل الفحص من الأسفل للأعلى في Cisco IOS',
        fr: 'Séquence de dépannage ascendante Cisco IOS',
      },
      steps: [
        {
          stepTitle: { en: '1. Verify Layer 1 & Layer 2 Link State', ar: '1. فحص حالة الطبقة الأولى والثانية', fr: '1. Vérifier L1 et L2' },
          detail: {
            en: 'Check whether status is "up" (Layer 1) and protocol is "up" (Layer 2).',
            ar: 'تحقق من أن status هو up (L1) وأن protocol هو up (L2).',
            fr: 'Vérifiez que Status (L1) et Protocol (L2) sont bien « up ».',
          },
          command: 'show ip interface brief',
        },
        {
          stepTitle: { en: '2. Inspect Layer 3 Reachability', ar: '2. اختبار الاتصال في الطبقة الثالثة', fr: '2. Tester la connectivité L3' },
          detail: {
            en: 'Send ICMP Echo packets to the default gateway to verify L3 IP forwarding.',
            ar: 'أرسل حزم ICMP Echo إلى البوابة الافتراضية للتحقق من عمل الطبقة الثالثة.',
            fr: 'Envoyez un ping ICMP vers la passerelle par défaut.',
          },
          command: 'ping 192.168.1.1',
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Classify Protocols by OSI Layer',
        ar: 'صنّف البروتوكولات حسب طبقة OSI المناسبة',
        fr: 'Classez les protocoles par couche OSI',
      },
      instruction: {
        en: 'Select the matching OSI layer for each networking technology.',
        ar: 'اختر طبقة OSI الصحيحة لكل بروتوكول أو تقنية شبكية.',
        fr: 'Sélectionnez la couche OSI correspondant à chaque protocole.',
      },
      categories: [
        { id: 'l2', label: { en: 'Layer 2 (Data Link)', ar: 'الطبقة 2 (Data Link)', fr: 'Couche 2 (Liaison)' } },
        { id: 'l3', label: { en: 'Layer 3 (Network)', ar: 'الطبقة 3 (Network)', fr: 'Couche 3 (Réseau)' } },
        { id: 'l4', label: { en: 'Layer 4 (Transport)', ar: 'الطبقة 4 (Transport)', fr: 'Couche 4 (Transport)' } },
        { id: 'l7', label: { en: 'Layer 7 (Application)', ar: 'الطبقة 7 (Application)', fr: 'Couche 7 (Application)' } },
      ],
      items: [
        { id: 'i1', label: '802.1Q Ethernet Frame', detail: { en: 'Carries MAC & VLAN Tag', ar: 'يحمل عنوان MAC ووسم VLAN', fr: 'Contient MAC et tag VLAN' }, category: 'l2' },
        { id: 'i2', label: 'IPv4 / ICMP', detail: { en: 'Logical addressing & echo test', ar: 'العنونة المنطقية وفحص الاتصال', fr: 'Adressage logique et test echo' }, category: 'l3' },
        { id: 'i3', label: 'TCP Port 443 / UDP 53', detail: { en: 'Process-to-process port delivery', ar: 'التسليم عبر أرقام المنافذ Ports', fr: 'Livraison par ports applicatifs' }, category: 'l4' },
        { id: 'i4', label: 'DNS / HTTPS', detail: { en: 'End-user network services', ar: 'خدمات الشبكة للمستخدم النهائي', fr: 'Services réseau utilisateur' }, category: 'l7' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'If "show ip interface brief" shows Status: up and Protocol: down on a router interface, which OSI layer is most likely failing?',
        ar: 'إذا أظهر أمر show ip interface brief الحالة Status: up و Protocol: down، فأي طبقة هي المرجح تعطلها؟',
        fr: 'Si Status est « up » et Protocol est « down », quelle couche pose probablement problème ?',
      },
      options: [
        { en: 'Layer 1 (Physical cable unplugged)', ar: 'الطبقة 1 (الكابل مفصول)', fr: 'Couche 1 (câble débranché)' },
        { en: 'Layer 2 (Data Link encapsulation / keepalive mismatch)', ar: 'الطبقة 2 (عدم تطابق التغليف أو Data Link)', fr: 'Couche 2 (encapsulation / keepalive)' },
        { en: 'Layer 4 (TCP port blocked)', ar: 'الطبقة 4 (منفذ TCP محظور)', fr: 'Couche 4 (port TCP bloqué)' },
        { en: 'Layer 7 (DNS failure)', ar: 'الطبقة 7 (عطل DNS)', fr: 'Couche 7 (panne DNS)' },
      ],
      correctIndex: 1,
      explanation: {
        en: 'Status reflects Layer 1 physical signal detection; Protocol reflects Layer 2 Data Link framing and keepalives.',
        ar: 'يمثل Status الطبقة الأولى الفيزيائية، بينما يمثل Protocol نجاح الطبقة الثانية Data Link.',
        fr: 'Status reflète la couche physique (L1), et Protocol la couche liaison de données (L2).',
      },
    },
    cliLabId: 'cli-router-basics',
    finalAssessmentQuizId: 'fundamentals',
    summary: {
      en: 'OSI separates physical signals (L1), MAC framing (L2), IP routing (L3), TCP/UDP ports (L4), and application services (L5–L7) for modular design and rapid fault isolation.',
      ar: 'يفصل نموذج OSI بين الإشارات الفيزيائية (L1) وإطارات MAC (L2) وتوجيه IP (L3) ومنافذ TCP/UDP (L4) والتطبيقات (L5–L7) لتبسيط التصميم وعزل الأعطال.',
      fr: 'Le modèle OSI isole chaque responsabilité réseau de la couche physique aux applications.',
    },
    nextLessonId: 'sub-ipv4-vlsm',
  },
  {
    id: 'sub-ipv4-vlsm',
    academyId: 'subnetting',
    moduleNumber: 2,
    title: {
      en: 'IPv4 CIDR, FLSM & VLSM Subnet Engineering',
      ar: 'هندسة الشبكات الفرعية IPv4 و CIDR و VLSM',
      fr: 'Ingénierie Sous-réseaux CIDR, FLSM & VLSM',
    },
    difficulty: 'beginner',
    durationMinutes: 25,
    introduction: {
      en: 'Efficient IPv4 allocation prevents address exhaustion and minimizes broadcast domains. Variable Length Subnet Masking (VLSM) tailors each subnet mask precisely to department size.',
      ar: 'التوزيع الذكي لعناوين IPv4 يمنع استنزاف العناوين ويقلل نطاقات البث Broadcast. تتيح تقنية VLSM تفصيل قناع الشبكة حسب حاجة كل قسم بدقة.',
      fr: 'Le découpage VLSM adapte précisément chaque masque à la taille réelle des départements pour économiser les adresses IPv4.',
    },
    objectives: [
      {
        en: 'Convert CIDR prefix notation (/24, /26, /28) to dotted-decimal masks and binary bit boundaries.',
        ar: 'تحويل بادئة CIDR مثل /26 إلى قناع عشري منقط وتمثيل ثنائي Binary.',
        fr: 'Convertir la notation CIDR en masque décimal et binaire.',
      },
      {
        en: 'Calculate Network Address, Broadcast Address, and Usable Host Range.',
        ar: 'حساب عنوان الشبكة Network وعنوان البث Broadcast ونطاق الأجهزة الصالح.',
        fr: 'Calculer adresse réseau, broadcast et plage d’hôtes utilisables.',
      },
      {
        en: 'Design zero-overlap VLSM plans sorted from largest to smallest host requirement.',
        ar: 'تصميم خطط VLSM خالية من التداخل بترتيب الأقسام من الأكبر إلى الأصغر.',
        fr: 'Concevoir des plans VLSM sans chevauchement du plus grand au plus petit besoin.',
      },
    ],
    simpleDefinition: {
      en: 'Subnetting divides one large IP network into smaller isolated sub-networks by borrowing host bits from the right side of the IPv4 address for the network prefix.',
      ar: 'التقسيم الفرعي Subnetting هو تقسيم شبكة IP كبيرة إلى شبكات فرعية أصغر عبر استعارة بتات من جزء المضيف Host Bits لصالح جزء الشبكة.',
      fr: 'Le subnetting divise un grand réseau IP en sous-réseaux plus petits en empruntant des bits d’hôte pour le préfixe réseau.',
    },
    detailedExplanation: [
      {
        en: 'Every IPv4 address has 32 bits split into Network Bits (mask = 1) and Host Bits (mask = 0). With h host bits remaining, total addresses = 2^h and usable hosts = 2^h - 2 (reserving Network ID and Broadcast Address).',
        ar: 'يتكون عنوان IPv4 من 32 بتاً تنقسم إلى بتات الشبكة وبتات المضيف h. عدد العناوين الصالحة هو 2^h - 2 (بعد استثناء عنوان الشبكة وعنوان البث).',
        fr: 'Chaque adresse IPv4 comporte 32 bits : avec h bits d’hôte, on obtient 2^h - 2 adresses utilisables.',
      },
      {
        en: 'Unlike FLSM (equal-sized subnets), VLSM sorts departments largest-first so large blocks align cleanly on powers-of-two boundaries without overlapping smaller allocations.',
        ar: 'بخلاف FLSM ذات الأحجام المتساوية، يرتب VLSM الأقسام من الأكبر للأصغر لضمان عدم تداخل الكتل والحفاظ على المحاذاة الثنائية.',
        fr: 'Contrairement au FLSM, le VLSM trie les besoins par ordre décroissant afin d’éviter tout chevauchement.',
      },
    ],
    diagram: {
      title: {
        en: '32-Bit Subnet Boundary Breakdown (192.168.10.0/26)',
        ar: 'تقسيم البتات للشبكة 192.168.10.0/26',
        fr: 'Découpage 32 bits pour 192.168.10.0/26',
      },
      nodes: [
        {
          id: 'net',
          label: '24 Base Network Bits',
          sublabel: '192.168.10',
          x: 20,
          y: 45,
          color: '#0f4c81',
          explanation: {
            en: 'Fixed organization prefix assigned to the site (first 3 octets).',
            ar: 'البادئة الأساسية الثابتة للموقع (أول 3 خانات Octets).',
            fr: 'Préfixe fixe de l’organisation sur les 3 premiers octets.',
          },
        },
        {
          id: 'borrowed',
          label: '2 Borrowed Subnet Bits',
          sublabel: '4 Subnets (00, 01, 10, 11)',
          x: 52,
          y: 45,
          color: '#0891b2',
          explanation: {
            en: 'Borrowing 2 bits from the 4th octet creates 2^2 = 4 subnets (.0, .64, .128, .192).',
            ar: 'استعارة بتّين من الخانة الرابعة تنشئ 4 شبكات فرعية (.0 و .64 و .128 و .192).',
            fr: 'Emprunter 2 bits crée 4 sous-réseaux (.0, .64, .128, .192).',
          },
        },
        {
          id: 'host',
          label: '6 Host Bits',
          sublabel: '62 Usable Hosts Each',
          x: 84,
          y: 45,
          color: '#059669',
          explanation: {
            en: 'Remaining 6 bits give 2^6 = 64 total addresses, or 62 usable host IPs per subnet.',
            ar: 'تبقى 6 بتات تعطي 64 عنواناً إجمالياً، أي 62 جهازاً صالحاً لكل شبكة فرعية.',
            fr: 'Les 6 bits restants fournissent 2^6 - 2 = 62 hôtes utilisables par sous-réseau.',
          },
        },
      ],
      links: [
        { from: 'net', to: 'borrowed', label: '/24 -> /26' },
        { from: 'borrowed', to: 'host', label: 'Block Size = 64' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Enterprise Branch Design: Assign /26 (62 hosts) to Sales Wi-Fi, /27 (30 hosts) to Engineering, and /30 (2 hosts) to the point-to-point router WAN link.',
        ar: 'في فرع شركة: نخصص /26 لقسم المبيعات (62 جهازاً)، و /27 للهندسة (30 جهازاً)، و /30 لربط الموجهين WAN.',
        fr: 'En entreprise : /26 pour le Wi-Fi (62 hôtes), /27 pour la R&D (30 hôtes) et /30 pour le lien WAN point-à-point.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Solve 172.16.5.130/26 in 3 Steps',
        ar: 'حل العنوان 172.16.5.130/26 في 3 خطوات',
        fr: 'Résoudre 172.16.5.130/26 en 3 étapes',
      },
      steps: [
        {
          stepTitle: { en: '1. Find Subnet Mask & Block Size', ar: '1. إيجاد القناع وحجم الكتلة', fr: '1. Trouver le masque et le pas' },
          detail: {
            en: '/26 leaves 2 bits in the 4th octet (128+64 = 192), so Mask = 255.255.255.192 and Block Size = 256 - 192 = 64.',
            ar: 'القناع /26 يعني 255.255.255.192 وحجم الكتلة هو 256 - 192 = 64.',
            fr: '/26 donne 255.255.255.192 et un pas de bloc de 256 - 192 = 64.',
          },
        },
        {
          stepTitle: { en: '2. Identify Subnet Multiples', ar: '2. تحديد مضاعفات الشبكة', fr: '2. Identifier le bloc' },
          detail: {
            en: 'Multiples of 64 are 0, 64, 128, 192. Since 130 falls between 128 and 191, Network ID is 172.16.5.128.',
            ar: 'مضاعفات 64 هي 0، 64، 128، 192. يقع 130 ضمن نطاق 128–191، لذا عنوان الشبكة 172.16.5.128.',
            fr: '130 se situe entre 128 et 191 : le réseau est donc 172.16.5.128/26.',
          },
        },
        {
          stepTitle: { en: '3. Determine Hosts & Broadcast', ar: '3. تحديد الأجهزة والبث', fr: '3. Plage et Broadcast' },
          detail: {
            en: 'First Host: .129, Last Host: .190, Broadcast Address: .191.',
            ar: 'أول مضيف .129، آخر مضيف .190، وعنوان البث Broadcast هو .191.',
            fr: 'Premier hôte .129, dernier hôte .190, broadcast .191.',
          },
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Match Host Requirements to Minimum CIDR Prefix',
        ar: 'طابق عدد الأجهزة المطلوب مع أصغر بادئة CIDR مناسبة',
        fr: 'Associez le besoin en hôtes au préfixe CIDR minimal',
      },
      instruction: {
        en: 'Assign each department requirement to the most efficient VLSM prefix.',
        ar: 'اختر البادئة الأكثر كفاءة لكل متطلب عددي من الأجهزة.',
        fr: 'Choisissez le préfixe VLSM optimal pour chaque besoin.',
      },
      categories: [
        { id: 'p26', label: { en: '/26 (62 hosts)', ar: '/26 (62 مضيفاً)', fr: '/26 (62 hôtes)' } },
        { id: 'p27', label: { en: '/27 (30 hosts)', ar: '/27 (30 مضيفاً)', fr: '/27 (30 hôtes)' } },
        { id: 'p28', label: { en: '/28 (14 hosts)', ar: '/28 (14 مضيفاً)', fr: '/28 (14 hôtes)' } },
        { id: 'p30', label: { en: '/30 (2 hosts)', ar: '/30 (مضيفان)', fr: '/30 (2 hôtes)' } },
      ],
      items: [
        { id: 'v1', label: 'Point-to-Point WAN Link (2 routers)', detail: { en: 'Requires 2 usable IPs', ar: 'يتطلب عنوانين فقط', fr: 'Nécessite 2 IP' }, category: 'p30' },
        { id: 'v2', label: 'IT Server Rack (12 servers)', detail: { en: 'Fits inside 14 usable IPs', ar: 'يكفيه 14 عنواناً متاحاً', fr: 'Tient dans 14 IP' }, category: 'p28' },
        { id: 'v3', label: 'Finance Floor (28 workstations)', detail: { en: 'Needs at least 28 hosts', ar: 'يحتاج 28 عنواناً على الأقل', fr: 'Nécessite au moins 28 hôtes' }, category: 'p27' },
        { id: 'v4', label: 'Campus Wi-Fi (55 clients)', detail: { en: 'Needs at least 55 hosts', ar: 'يحتاج 55 عنواناً على الأقل', fr: 'Nécessite au moins 55 hôtes' }, category: 'p26' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'What is the Broadcast Address for the subnet containing 10.20.30.75/28?',
        ar: 'ما هو عنوان البث Broadcast Address للشبكة التي تحتوي على 10.20.30.75/28؟',
        fr: 'Quelle est l’adresse de diffusion (Broadcast) du sous-réseau contenant 10.20.30.75/28 ?',
      },
      options: [
        { en: '10.20.30.79', ar: '10.20.30.79', fr: '10.20.30.79' },
        { en: '10.20.30.80', ar: '10.20.30.80', fr: '10.20.30.80' },
        { en: '10.20.30.95', ar: '10.20.30.95', fr: '10.20.30.95' },
        { en: '10.20.30.255', ar: '10.20.30.255', fr: '10.20.30.255' },
      ],
      correctIndex: 0,
      explanation: {
        en: '/28 has block size 16. Multiples of 16: 64, 80. The subnet for .75 is 10.20.30.64–10.20.30.79, so Broadcast is .79.',
        ar: 'البادئة /28 حجم كتلتها 16. يقع .75 بين .64 و .79، لذا فإن Broadcast هو 10.20.30.79.',
        fr: '/28 a un pas de 16. Le bloc de .75 est .64 à .79, donc le broadcast est 10.20.30.79.',
      },
    },
    cliLabId: 'cli-router-basics',
    finalAssessmentQuizId: 'subnetting',
    summary: {
      en: 'Mastery of block sizes (256 - mask octet) and VLSM descending allocation allows engineers to verify any subnet range mentally in seconds.',
      ar: 'إتقان حساب حجم الكتلة وترتيب VLSM التنازلي يمكّن المهندس من حساب أي شبكة فرعية في ثوانٍ.',
      fr: 'La maîtrise des pas de bloc et du tri décroissant VLSM permet de concevoir des plans d’adressage optimaux.',
    },
    nextLessonId: 'sw-vlan-trunk-stp',
  },
  {
    id: 'sw-vlan-trunk-stp',
    academyId: 'switching',
    moduleNumber: 3,
    title: {
      en: 'VLANs, 802.1Q Trunking & Spanning Tree (STP)',
      ar: 'شبكات VLAN وربط Trunk 802.1Q وبروتوكول STP',
      fr: 'VLAN, Trunking 802.1Q & Spanning Tree (STP)',
    },
    difficulty: 'intermediate',
    durationMinutes: 25,
    introduction: {
      en: 'Layer 2 switches segment collision domains per port, while VLANs segment broadcast domains logically. 802.1Q trunks carry multiple VLANs between switches, and STP prevents Layer 2 broadcast storms.',
      ar: 'تفصل المبدلات Switches نطاقات التصادم، بينما تفصل شبكات VLAN نطاقات البث منطقياً. وتنقل وصلات 802.1Q Trunk عدة شبكات VLAN مع حماية STP ضد الحلقات Loops.',
      fr: 'Les VLAN isolent les domaines de diffusion, le 802.1Q transporte plusieurs VLAN sur un même lien, et STP empêche les boucles L2.',
    },
    objectives: [
      {
        en: 'Distinguish Access ports (untagged single VLAN) from 802.1Q Trunk ports (4-byte VLAN tag).',
        ar: 'التمييز بين منافذ Access ومنافذ Trunk 802.1Q ومفهوم Native VLAN.',
        fr: 'Différencier un port Access d’un port Trunk 802.1Q et comprendre le Native VLAN.',
      },
      {
        en: 'Configure Inter-VLAN Routing via Router-on-a-Stick or Layer 3 SVI interfaces.',
        ar: 'تهيئة التوجيه بين الشبكات الافتراضية عبر Router-on-a-Stick أو واجهات SVI.',
        fr: 'Configurer le routage Inter-VLAN (Router-on-a-Stick ou SVI).',
      },
      {
        en: 'Verify STP Root Bridge election and port states using Cisco CLI.',
        ar: 'التحقق من انتخاب Root Bridge وحالات المنافذ في بروتوكول STP.',
        fr: 'Vérifier l’élection du Root Bridge et les états de ports STP.',
      },
    ],
    simpleDefinition: {
      en: 'A VLAN is a virtual broadcast domain inside a switch; 802.1Q adds a 4-byte tag inside Ethernet frames so one uplink cable can carry multiple VLANs safely.',
      ar: 'الـ VLAN هي شبكة بث افتراضية مستقلة داخل الـ Switch، بينما يضيف 802.1Q وسماً من 4 بايت لتمييز الإطارات عبر كابل Trunk واحد.',
      fr: 'Un VLAN est un domaine de diffusion logique ; 802.1Q insère une étiquette de 4 octets pour multiplexer plusieurs VLAN sur un lien Trunk.',
    },
    detailedExplanation: [
      {
        en: 'Native VLAN frames traverse an 802.1Q trunk untagged. Both ends of a trunk MUST agree on the Native VLAN (and avoid VLAN 1 in production) to prevent VLAN hopping attacks.',
        ar: 'تمر إطارات Native VLAN بدون وسم عبر وصلة Trunk؛ لذا يجب تطابق رقم Native VLAN على طرفي الوصلة لتجنب هجمات VLAN Hopping.',
        fr: 'Le Native VLAN circule sans tag sur un trunk 802.1Q et doit être identique des deux côtés pour éviter le VLAN hopping.',
      },
      {
        en: 'Spanning Tree Protocol (802.1D / RSTP 802.1w) elects a Root Bridge (lowest Bridge ID = Priority + MAC) and blocks redundant links logically so broadcast frames never loop endlessly.',
        ar: 'ينتخب بروتوكول STP/RSTP جسراً رئيسياً Root Bridge بأقل Bridge ID ويضع المسارات الاحتياطية في حالة Blocking لمنع العواصف البثية.',
        fr: 'STP/RSTP élit un Root Bridge (plus petit Bridge ID) et bloque les liens redondants pour éviter les tempêtes de diffusion.',
      },
    ],
    diagram: {
      title: {
        en: 'Multi-VLAN Trunk & STP Topology (Click devices)',
        ar: 'مخطط VLAN و Trunk و STP التفاعلي',
        fr: 'Topologie Trunk Multi-VLAN & STP',
      },
      nodes: [
        {
          id: 'core',
          label: 'Core-SW1 (Root Bridge)',
          sublabel: 'Priority 4096 · SVI 10/20',
          x: 50,
          y: 22,
          color: '#0f4c81',
          explanation: {
            en: 'Elected STP Root Bridge with lowest priority (4096). All ports are Designated Forwarding.',
            ar: 'الجسر الرئيسي Root Bridge بأولوية 4096، وتعمل منافذه في حالة Forwarding.',
            fr: 'Root Bridge élu avec priorité 4096. Tous ses ports sont Designated Forwarding.',
          },
        },
        {
          id: 'acc1',
          label: 'Access-SW1',
          sublabel: 'VLAN 10 Sales · Gi0/1 Trunk',
          x: 24,
          y: 72,
          color: '#0891b2',
          explanation: {
            en: 'Uplink Gi0/1 is Root Port (Forwarding) carrying VLAN 10 & 20 tagged via 802.1Q.',
            ar: 'المنفذ الصاعد Gi0/1 هو Root Port ينقل إطارات VLAN 10 و 20 موسومة.',
            fr: 'Le port montant Gi0/1 est Root Port et transporte les VLAN 10 et 20.',
          },
        },
        {
          id: 'acc2',
          label: 'Access-SW2',
          sublabel: 'VLAN 20 Eng · STP Alt Block',
          x: 76,
          y: 72,
          color: '#6d28d9',
          explanation: {
            en: 'Cross-link to Access-SW1 is placed in Alternate/Blocking state by RSTP to break the Layer 2 loop.',
            ar: 'الوصلة العرضية بين المبدلين في حالة Blocking لمنع حلقة الطبقة الثانية.',
            fr: 'Le lien redondant entre Access-SW1 et SW2 est bloqué par RSTP.',
          },
        },
      ],
      links: [
        { from: 'core', to: 'acc1', label: '802.1Q Trunk' },
        { from: 'core', to: 'acc2', label: '802.1Q Trunk' },
        { from: 'acc1', to: 'acc2', label: 'STP Blocked Loop Link' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Isolate IP phones (Voice VLAN 150) from Guest Wi-Fi (VLAN 99) and Corporate PCs (VLAN 10) across campus switches using 802.1Q trunks and LACP EtherChannel.',
        ar: 'عزل هواتف VoIP في VLAN 150 عن شبكة الضيوف VLAN 99 وأجهزة الموظفين VLAN 10 عبر وصلات Trunk وتجميع EtherChannel.',
        fr: 'Séparer VoIP (VLAN 150), Wi-Fi Invité (VLAN 99) et postes internes (VLAN 10) via des trunks 802.1Q.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Verify VLANs, Trunks & Spanning Tree',
        ar: 'التحقق من VLAN و Trunk و Spanning Tree',
        fr: 'Vérifier les VLAN, Trunks et STP',
      },
      steps: [
        {
          stepTitle: { en: '1. Inspect VLAN Database', ar: '1. فحص قاعدة بيانات VLAN', fr: '1. Inspecter les VLAN' },
          detail: { en: 'Lists active VLAN IDs and assigned Access ports.', ar: 'يعرض أرقام VLAN النشطة والمنافذ المخصصة لها.', fr: 'Affiche les VLAN actifs et leurs ports d’accès.' },
          command: 'show vlan brief',
        },
        {
          stepTitle: { en: '2. Inspect 802.1Q Trunks', ar: '2. فحص منافذ Trunk', fr: '2. Inspecter les Trunks' },
          detail: { en: 'Displays trunk encapsulation, Native VLAN, and allowed VLANs.', ar: 'يعرض نوع التغليف 802.1Q و Native VLAN.', fr: 'Affiche l’encapsulation 802.1Q et le Native VLAN.' },
          command: 'show interfaces trunk',
        },
        {
          stepTitle: { en: '3. Verify STP Root & Port Roles', ar: '3. فحص جسر STP وحالة المنافذ', fr: '3. Vérifier STP' },
          detail: { en: 'Confirms Root Bridge MAC and Forwarding/Blocking port roles.', ar: 'يؤكد هوية Root Bridge وحالة كل منفذ (FWD / BLK).', fr: 'Confirme le Root Bridge et l’état FWD/BLK des ports.' },
          command: 'show spanning-tree',
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Switch Port & Protocol Role Check',
        ar: 'تحديد دور كل تقنية في طبقة Switching',
        fr: 'Associer chaque mécanisme de commutation',
      },
      instruction: {
        en: 'Match each switching feature to its exact function.',
        ar: 'طابق كل تقنية تبديل مع وظيفتها الدقيقة.',
        fr: 'Associez chaque fonctionnalité à son rôle exact.',
      },
      categories: [
        { id: 'seg', label: { en: 'Broadcast Segmentation', ar: 'عزل نطاقات البث', fr: 'Segmentation' } },
        { id: 'loop', label: { en: 'Loop Prevention', ar: 'منع الحلقات Loops', fr: 'Anti-boucle' } },
        { id: 'bw', label: { en: 'Link Aggregation', ar: 'تجميع الروابط', fr: 'Agrégation de liens' } },
        { id: 'sec', label: { en: 'Port Access Control', ar: 'حماية المنافذ', fr: 'Sécurité de port' } },
      ],
      items: [
        { id: 's1', label: '802.1Q VLAN Tagging', detail: { en: 'Separates L2 traffic domains', ar: 'يفصل شبكات البث منطقياً', fr: 'Isole les domaines de diffusion' }, category: 'seg' },
        { id: 's2', label: 'RSTP (802.1w)', detail: { en: 'Rapidly converges loop-free tree', ar: 'يتقارب بسرعة لمنع الحلقات', fr: 'Convergence rapide sans boucle' }, category: 'loop' },
        { id: 's3', label: 'LACP EtherChannel (802.3ad)', detail: { en: 'Bundles up to 8 physical links', ar: 'يدمج حتى 8 كابلات كرابط منطقي واحد', fr: 'Agrège jusqu’à 8 liens physiques' }, category: 'bw' },
        { id: 's4', label: 'Port Security (Sticky MAC)', detail: { en: 'Limits MAC addresses per switchport', ar: 'يقيد عدد عناوين MAC على المنفذ', fr: 'Limite les adresses MAC par port' }, category: 'sec' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'Which command displays all active 802.1Q trunk ports along with their Native VLAN and allowed VLAN list?',
        ar: 'أي أمر يعرض جميع منافذ 802.1Q Trunk النشطة مع رقم Native VLAN وقائمة VLAN المسموح بها؟',
        fr: 'Quelle commande affiche les ports Trunk 802.1Q actifs et leur Native VLAN ?',
      },
      options: [
        { en: 'show interfaces trunk', ar: 'show interfaces trunk', fr: 'show interfaces trunk' },
        { en: 'show ip route', ar: 'show ip route', fr: 'show ip route' },
        { en: 'show mac address-table', ar: 'show mac address-table', fr: 'show mac address-table' },
        { en: 'show arp', ar: 'show arp', fr: 'show arp' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'show interfaces trunk summarizes trunking mode, 802.1Q status, Native VLAN, and VLANs allowed.',
        ar: 'الأمر show interfaces trunk يعرض حالة Trunk والتغليف 802.1Q و Native VLAN.',
        fr: 'show interfaces trunk résume l’état du trunking, 802.1Q et le Native VLAN.',
      },
    },
    cliLabId: 'cli-vlan-trunk',
    finalAssessmentQuizId: 'switching',
    summary: {
      en: 'VLANs isolate broadcast domains, 802.1Q multiplexes traffic across uplinks, and RSTP guarantees loop-free Layer 2 resilience.',
      ar: 'تفصل VLANs نطاقات البث، وينقلها 802.1Q عبر وصلات Trunk، ويحمي RSTP الشبكة من الحلقات.',
      fr: 'VLAN, 802.1Q et RSTP forment le socle d’une commutation d’entreprise résiliente.',
    },
    nextLessonId: 'rt-ospf-bgp',
  },
  {
    id: 'rt-ospf-bgp',
    academyId: 'routing',
    moduleNumber: 4,
    title: {
      en: 'Static Routing, OSPF & BGP Path Selection',
      ar: 'التوجيه الثابت وبروتوكول OSPF و BGP',
      fr: 'Routage Statique, OSPF & Sélection BGP',
    },
    difficulty: 'intermediate',
    durationMinutes: 25,
    introduction: {
      en: 'Routers forward packets using longest prefix match, Administrative Distance, and routing metrics. Learn how Static Routes, OSPF Link-State, and BGP coordinate enterprise connectivity.',
      ar: 'تعتمد أجهزة التوجيه على أطول مطابقة للبادئة Longest Prefix Match والمسافة الإدارية AD والمقاييس. تعرّف على التوجيه الثابت و OSPF و BGP.',
      fr: 'Les routeurs utilisent le plus long préfixe, la distance administrative et la métrique. Découvrez routes statiques, OSPF et BGP.',
    },
    objectives: [
      {
        en: 'Interpret Cisco routing table codes (C, L, S, O, D, B) and longest prefix match.',
        ar: 'قراءة رموز جدول التوجيه (C, L, S, O, D, B) وفهم Longest Prefix Match.',
        fr: 'Lire les codes de table de routage et appliquer le Longest Prefix Match.',
      },
      {
        en: 'Explain OSPF neighbor states (2-Way, ExStart, Full) and DR/BDR election.',
        ar: 'شرح حالات جوار OSPF وانتخاب DR و BDR.',
        fr: 'Expliquer les états de voisinage OSPF et l’élection DR/BDR.',
      },
      {
        en: 'Compare EIGRP (AD 90), OSPF (AD 110), RIP (AD 120), and eBGP (AD 20).',
        ar: 'المقارنة بين المسافة الإدارية لـ eBGP (20) و EIGRP (90) و OSPF (110) و RIP (120).',
        fr: 'Comparer les distances administratives eBGP, EIGRP, OSPF et RIP.',
      },
    ],
    simpleDefinition: {
      en: 'Routing is the Layer 3 decision process of selecting the best path across interconnected networks based on longest prefix match, Administrative Distance, and protocol metric.',
      ar: 'التوجيه Routing هو عملية الطبقة الثالثة لاختيار أفضل مسار عبر الشبكات اعتماداً على طول البادئة والمسافة الإدارية AD ومقياس البروتوكول.',
      fr: 'Le routage est le processus L3 qui choisit le meilleur chemin selon le préfixe, la distance administrative et la métrique.',
    },
    detailedExplanation: [
      {
        en: 'Rule #1 of forwarding: Longest Prefix Match always wins before Administrative Distance or Metric. A /28 route is chosen over a /24 route for a matching destination IP.',
        ar: 'القاعدة الذهبية: أطول مطابقة للبادئة (/28 مقابل /24) تفوز دائماً قبل النظر إلى AD أو Metric.',
        fr: 'Règle n°1 : le préfixe le plus spécifique (/28 vs /24) l’emporte toujours avant l’AD.',
      },
      {
        en: 'OSPF is an open-standard Link-State IGP using Dijkstra SPF and Area 0 backbone. BGP is the Exterior Gateway Protocol (Path-Vector) governing internet routing across Autonomous Systems (AS).',
        ar: 'بروتوكول OSPF يعتمد على حالة الوصلة Link-State وخوارزمية Dijkstra مع Area 0، بينما BGP هو بروتوكول الإنترنت بين الأنظمة المستقلة AS.',
        fr: 'OSPF est un IGP Link-State basé sur Dijkstra et l’Area 0 ; BGP est le protocole Path-Vector reliant les systèmes autonomes (AS).',
      },
    ],
    diagram: {
      title: {
        en: 'Enterprise IGP (OSPF) to WAN Edge (BGP) Architecture',
        ar: 'معمارية التوجيه الداخلي OSPF والربط الخارجي BGP',
        fr: 'Architecture IGP OSPF vers Edge BGP',
      },
      nodes: [
        {
          id: 'r1',
          label: 'Core-R1 (OSPF Area 0)',
          sublabel: 'AD 110 · Cost 10',
          x: 20,
          y: 50,
          color: '#0f4c81',
          explanation: {
            en: 'Internal campus router exchanging LSAs inside OSPF Area 0.',
            ar: 'موجه داخلي يتبادل رسائل LSA ضمن منطقة OSPF Area 0.',
            fr: 'Routeur interne échangeant des LSA dans l’Area 0 OSPF.',
          },
        },
        {
          id: 'edge',
          label: 'Edge-R2 (ASBR)',
          sublabel: 'OSPF + eBGP (AD 20)',
          x: 52,
          y: 50,
          color: '#0891b2',
          explanation: {
            en: 'Autonomous System Boundary Router injecting default route 0.0.0.0/0 into OSPF.',
            ar: 'موجه الحدود الذي يوزع المسار الافتراضي 0.0.0.0/0 إلى داخل OSPF.',
            fr: 'Routeur ASBR redistribuant la route par défaut dans OSPF.',
          },
        },
        {
          id: 'isp',
          label: 'ISP Peer (AS 65001)',
          sublabel: 'eBGP Session TCP 179',
          x: 84,
          y: 50,
          color: '#6d28d9',
          explanation: {
            en: 'External BGP neighbor exchanging public prefixes over TCP port 179.',
            ar: 'جار BGP خارجي يتبادل البادئات العامة عبر منفذ TCP 179.',
            fr: 'Voisin eBGP échangeant les préfixes publics via TCP 179.',
          },
        },
      ],
      links: [
        { from: 'r1', to: 'edge', label: 'OSPF Area 0' },
        { from: 'edge', to: 'isp', label: 'eBGP TCP/179' },
      ],
    },
    realWorldExamples: [
      {
        en: 'Dual-ISP enterprises run eBGP at the internet edge for failover and OSPF internally for sub-second LAN/WAN convergence.',
        ar: 'تستخدم المؤسسات ذات مزودَي إنترنت بروتوكول eBGP على الحافة لتحقيق التكرار وبروتوكول OSPF داخلياً للتقارب السريع.',
        fr: 'Les entreprises multi-opérateurs utilisent eBGP en bordure WAN et OSPF en cœur de réseau.',
      },
    ],
    stepByStepExample: {
      title: {
        en: 'Reading Routing Table Entries',
        ar: 'تحليل مخرجات جدول التوجيه',
        fr: 'Analyser la table de routage',
      },
      steps: [
        {
          stepTitle: { en: '1. Inspect Active Routes', ar: '1. عرض المسارات النشطة', fr: '1. Afficher les routes actives' },
          detail: {
            en: 'Check [AD/Metric] brackets, e.g. O 10.10.20.0/24 [110/20] via 192.168.1.2.',
            ar: 'لاحظ القوسين [110/20] حيث 110 هي المسافة الإدارية لـ OSPF و 20 هي التكلفة Cost.',
            fr: 'Lisez [110/20] : 110 est la distance administrative OSPF et 20 le coût.',
          },
          command: 'show ip route',
        },
      ],
    },
    interactiveActivity: {
      type: 'protocol_sort',
      title: {
        en: 'Sort Routing Protocols by Classification & AD',
        ar: 'صنّف بروتوكولات التوجيه حسب النوع والمسافة الإدارية',
        fr: 'Classez les protocoles par famille',
      },
      instruction: {
        en: 'Group each protocol into its correct routing category.',
        ar: 'اختر الفئة الصحيحة لكل بروتوكول توجيه.',
        fr: 'Associez chaque protocole à sa catégorie.',
      },
      categories: [
        { id: 'ls', label: { en: 'Link-State (OSPF)', ar: 'Link-State (حالة الوصلة)', fr: 'État de liens (Link-State)' } },
        { id: 'dv', label: { en: 'Distance-Vector / Hybrid', ar: 'Distance-Vector / هجين', fr: 'Vecteur de distance / Hybride' } },
        { id: 'pv', label: { en: 'Path-Vector (BGP)', ar: 'Path-Vector (مسار AS)', fr: 'Vecteur de chemin (BGP)' } },
        { id: 'st', label: { en: 'Static / Default', ar: 'توجيه ثابت / افتراضي', fr: 'Statique / Par défaut' } },
      ],
      items: [
        { id: 'r1', label: 'OSPFv2 / OSPFv3 (AD 110)', detail: { en: 'Uses SPF & Area 0', ar: 'يستخدم خوارزمية SPF و Area 0', fr: 'Utilise SPF et Area 0' }, category: 'ls' },
        { id: 'r2', label: 'RIPv2 (AD 120) & EIGRP (AD 90)', detail: { en: 'Metric: Hop count / Bandwidth+Delay', ar: 'المقياس: القفزات أو النطاق والتأخير', fr: 'Métrique sauts ou bande passante' }, category: 'dv' },
        { id: 'r3', label: 'eBGP (AD 20) / iBGP (AD 200)', detail: { en: 'Uses AS-Path attribute over TCP 179', ar: 'يعتمد على AS-Path عبر TCP 179', fr: 'Utilise AS-Path sur TCP 179' }, category: 'pv' },
        { id: 'r4', label: 'ip route 0.0.0.0 0.0.0.0 (AD 1)', detail: { en: 'Gateway of Last Resort', ar: 'بوابة الملاذ الأخير الافتراضية', fr: 'Route par défaut manuelle' }, category: 'st' },
      ],
    },
    knowledgeCheck: {
      question: {
        en: 'A router learns 10.1.1.0/26 via OSPF (AD 110) and 10.1.1.0/24 via Static Route (AD 1). Which route is used for packet destination 10.1.1.5?',
        ar: 'تعلّم الموجه 10.1.1.0/26 عبر OSPF (AD 110) و 10.1.1.0/24 كمسار ثابت (AD 1). أيهما يختار لوجهة 10.1.1.5؟',
        fr: 'Un routeur possède 10.1.1.0/26 (OSPF, AD 110) et 10.1.1.0/24 (Statique, AD 1). Laquelle choisit-il pour 10.1.1.5 ?',
      },
      options: [
        { en: '10.1.1.0/26 via OSPF (Longest Prefix Match)', ar: '10.1.1.0/26 عبر OSPF (أطول مطابقة للبادئة)', fr: '10.1.1.0/26 via OSPF (Préfixe le plus long)' },
        { en: '10.1.1.0/24 via Static (Lower AD)', ar: '10.1.1.0/24 الثابت (أقل AD)', fr: '10.1.1.0/24 statique (AD plus basse)' },
        { en: 'Load balances both routes equally', ar: 'يوازن الحمل بينهما بالتساوي', fr: 'Équilibrage de charge égal' },
        { en: 'Drops packet due to overlap', ar: 'يرفض الحزمة لتعارض المسارات', fr: 'Rejette le paquet' },
      ],
      correctIndex: 0,
      explanation: {
        en: 'Longest Prefix Match (/26 is more specific than /24) always takes precedence over Administrative Distance during packet forwarding.',
        ar: 'قاعدة أطول مطابقة للبادئة (/26 أدق من /24) تُطبّق دائماً قبل مقارنة المسافة الإدارية AD.',
        fr: 'Le préfixe le plus spécifique (/26) est toujours prioritaire devant la distance administrative.',
      },
    },
    cliLabId: 'cli-ospf-routing',
    finalAssessmentQuizId: 'routing',
    summary: {
      en: 'Longest Prefix Match selects the most specific route, AD resolves equal-prefix ties between protocols, and OSPF/BGP scale internal and internet routing.',
      ar: 'أطول بادئة تحسم اختيار المسار، و AD يفصل بين البروتوكولات لنفس البادئة، بينما يدير OSPF و BGP الشبكات الكبيرة.',
      fr: 'Longest Prefix Match, AD, OSPF et BGP assurent le routage hiérarchique d’entreprise.',
    },
    nextLessonId: 'sec-acl-nat-zerotrust',
  },
];
