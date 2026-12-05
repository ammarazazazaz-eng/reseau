import type { QuizQuestion } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // 1. Multiple Choice (Fundamentals)
  {
    id: 'q-osi-pdu',
    academyId: 'fundamentals',
    topicTag: 'OSI Model & Encapsulation',
    type: 'mcq',
    difficulty: 'beginner',
    points: 10,
    prompt: {
      en: 'What is the Protocol Data Unit (PDU) name at OSI Layer 2 (Data Link)?',
      ar: 'ما هو اسم وحدة البيانات PDU في الطبقة الثانية من نموذج OSI؟',
      fr: 'Quel est le nom du PDU au niveau de la couche 2 (Liaison) du modèle OSI ?',
    },
    options: [
      { en: 'Frame', ar: 'Frame (إطار)', fr: 'Trame (Frame)' },
      { en: 'Packet', ar: 'Packet (حزمة)', fr: 'Paquet (Packet)' },
      { en: 'Segment', ar: 'Segment (مقطع)', fr: 'Segment' },
      { en: 'Bit', ar: 'Bit (بت)', fr: 'Bit' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Layer 4 = Segment, Layer 3 = Packet, Layer 2 = ?',
      ar: 'الطبقة 4 = Segment، الطبقة 3 = Packet، فماذا تكون الطبقة 2؟',
      fr: 'Couche 4 = Segment, Couche 3 = Paquet, Couche 2 = ?',
    },
    explanation: {
      en: 'Layer 2 encapsulates the Layer 3 Packet with MAC addresses and an FCS trailer to form an Ethernet Frame.',
      ar: 'تضيف الطبقة الثانية عناوين MAC وذيل FCS لتكوين الإطار Frame.',
      fr: 'La couche 2 encapsule le paquet avec les adresses MAC et le FCS pour former une Trame.',
    },
  },

  // 2. Multiple Select (Fundamentals)
  {
    id: 'q-tcp-features',
    academyId: 'fundamentals',
    topicTag: 'TCP vs UDP',
    type: 'multiple_select',
    difficulty: 'beginner',
    points: 15,
    prompt: {
      en: 'Select ALL characteristics that apply to TCP (Transmission Control Protocol):',
      ar: 'اختر جميع الخصائص التي تنطبق على بروتوكول TCP:',
      fr: 'Sélectionnez TOUTES les caractéristiques propres au protocole TCP :',
    },
    options: [
      { en: 'Three-way handshake (SYN, SYN-ACK, ACK)', ar: 'المصافحة الثلاثية (SYN, SYN-ACK, ACK)', fr: 'Poignée de main en 3 temps (SYN, SYN-ACK, ACK)' },
      { en: 'Sequence numbers & acknowledgments', ar: 'أرقام التسلسل Sequence والإشعارات ACK', fr: 'Numéros de séquence et acquittements' },
      { en: 'Connectionless best-effort delivery', ar: 'نقل بدون اتصال وبلا ضمان وصول', fr: 'Livraison sans connexion au meilleur effort' },
      { en: 'Flow control using sliding window', ar: 'التحكم بالتدفق عبر النافذة المنزلقة Windowing', fr: 'Contrôle de flux par fenêtre glissante' },
    ],
    correctOptionIndices: [0, 1, 3],
    hint: {
      en: 'UDP is connectionless; TCP guarantees ordered, reliable delivery.',
      ar: 'بروتوكول UDP هو الذي يعمل بدون اتصال؛ بينما يضمن TCP الموثوقية.',
      fr: 'UDP est sans connexion ; TCP assure fiabilité et contrôle de flux.',
    },
    explanation: {
      en: 'TCP uses a 3-way handshake, sequence/ACK numbers, and sliding window flow control. Connectionless delivery describes UDP.',
      ar: 'يستخدم TCP المصافحة الثلاثية وأرقام التسلسل والتحكم بالتدفق، بينما النقل بدون اتصال يصف UDP.',
      fr: 'TCP utilise le handshake 3-way, les numéros de séquence et le fenêtrage ; UDP est sans connexion.',
    },
  },

  // 3. True or False (Fundamentals)
  {
    id: 'q-arp-broadcast',
    academyId: 'fundamentals',
    topicTag: 'ARP Protocol',
    type: 'true_false',
    difficulty: 'beginner',
    points: 10,
    prompt: {
      en: 'True or False: ARP Requests are sent as Layer 2 broadcasts (FF:FF:FF:FF:FF:FF) to discover a host MAC address on the local subnet.',
      ar: 'صح أم خطأ: تُرسل طلبات ARP كبث شامل Broadcast في الطبقة الثانية لاكتشاف عنوان MAC لمضيف في نفس الشبكة.',
      fr: 'Vrai ou Faux : Une requête ARP est envoyée en diffusion L2 (FF:FF:FF:FF:FF:FF) pour résoudre une adresse MAC locale.',
    },
    options: [
      { en: 'True', ar: 'صح (True)', fr: 'Vrai' },
      { en: 'False', ar: 'خطأ (False)', fr: 'Faux' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'The sender knows the IPv4 address but does not yet know the target MAC.',
      ar: 'يعرف المرسل عنوان IP ولكنه لا يعرف عنوان MAC المستهدف بعد.',
      fr: 'L’émetteur connaît l’IP cible mais ignore encore son adresse MAC.',
    },
    explanation: {
      en: 'True. An ARP Request is broadcast to all hosts on the local VLAN, and the matching host sends a unicast ARP Reply.',
      ar: 'صحيح. يُرسل طلب ARP بالبث لجميع الأجهزة، ويرد الجهاز المعني برسالة Unicast.',
      fr: 'Vrai. La requête ARP est diffusée sur le VLAN local et la réponse est envoyée en unicast.',
    },
  },

  // 4. IP Calculation (Subnetting)
  {
    id: 'q-ipcalc-network',
    academyId: 'subnetting',
    topicTag: 'IPv4 Subnetting',
    type: 'ip_calc',
    difficulty: 'intermediate',
    points: 15,
    prompt: {
      en: 'Calculate the Network Address for the IPv4 host 192.168.50.200/26:',
      ar: 'احسب عنوان الشبكة Network Address للمضيف 192.168.50.200/26:',
      fr: 'Calculez l’adresse réseau pour l’hôte 192.168.50.200/26 :',
    },
    acceptedAnswers: ['192.168.50.192', '192.168.50.192/26'],
    hint: {
      en: '/26 uses mask 255.255.255.192, giving a block size of 64 (0, 64, 128, 192).',
      ar: 'البادئة /26 قناعها 255.255.255.192 وحجم الكتلة 64 (0، 64، 128، 192).',
      fr: '/26 correspond à un pas de 64 (0, 64, 128, 192).',
    },
    explanation: {
      en: 'Multiples of 64 are 0, 64, 128, 192. Because 200 falls in 192–255, the Network Address is 192.168.50.192.',
      ar: 'بما أن 200 يقع ضمن النطاق 192–255، فإن عنوان الشبكة هو 192.168.50.192.',
      fr: '200 est compris entre 192 et 255 : l’adresse réseau est donc 192.168.50.192.',
    },
  },

  // 5. Subnetting Challenge (Subnetting)
  {
    id: 'q-vlsm-mask',
    academyId: 'subnetting',
    topicTag: 'VLSM & Host Sizing',
    type: 'subnet_challenge',
    difficulty: 'intermediate',
    points: 15,
    prompt: {
      en: 'A branch office needs a subnet supporting at least 45 usable hosts with minimal wasted IPv4 addresses. Which subnet mask should you assign?',
      ar: 'يحتاج فرع شركة إلى شبكة فرعية تدعم 45 جهازاً صالحاً على الأقل بأقل هدر ممكن. أي قناع شبكة يجب استخدامه؟',
      fr: 'Une succursale requiert au moins 45 hôtes utilisables avec un gaspillage minimal. Quel masque choisir ?',
    },
    options: [
      { en: '255.255.255.192 (/26 — 62 hosts)', ar: '255.255.255.192 (/26 — 62 مضيفاً)', fr: '255.255.255.192 (/26 — 62 hôtes)' },
      { en: '255.255.255.224 (/27 — 30 hosts)', ar: '255.255.255.224 (/27 — 30 مضيفاً)', fr: '255.255.255.224 (/27 — 30 hôtes)' },
      { en: '255.255.255.128 (/25 — 126 hosts)', ar: '255.255.255.128 (/25 — 126 مضيفاً)', fr: '255.255.255.128 (/25 — 126 hôtes)' },
      { en: '255.255.255.240 (/28 — 14 hosts)', ar: '255.255.255.240 (/28 — 14 مضيفاً)', fr: '255.255.255.240 (/28 — 14 hôtes)' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Find the smallest power of 2 such that 2^h - 2 >= 45.',
      ar: 'ابحث عن أصغر قيمة تحقق 2^h - 2 >= 45.',
      fr: 'Trouvez la plus petite puissance de 2 telle que 2^h - 2 >= 45.',
    },
    explanation: {
      en: '2^5 - 2 = 30 (too small), whereas 2^6 - 2 = 62. Using 6 host bits leaves 26 network bits (/26 = 255.255.255.192).',
      ar: 'يعطي /27 فقط 30 جهازاً، بينما /26 يعطي 62 جهازاً وهو الأنسب بأقل هدر.',
      fr: '/27 ne donne que 30 hôtes ; /26 offre 62 hôtes et reste le choix optimal.',
    },
  },

  // 6. Ordering (Fundamentals / TCP Handshake or Encapsulation)
  {
    id: 'q-dhcp-dora',
    academyId: 'fundamentals',
    topicTag: 'DHCP Process',
    type: 'ordering',
    difficulty: 'beginner',
    points: 15,
    prompt: {
      en: 'Arrange the four DHCP lease negotiation messages in exact chronological order (DORA):',
      ar: 'رتب رسائل بروتوكول DHCP الأربع بالترتيب الزمني الصحيح (DORA):',
      fr: 'Ordonnez chronologiquement les 4 messages d’attribution DHCP (DORA) :',
    },
    correctOrder: ['DHCP Discover', 'DHCP Offer', 'DHCP Request', 'DHCP Acknowledge'],
    hint: {
      en: 'Remember the acronym D-O-R-A starting from client broadcast.',
      ar: 'تذكر الاختصار D-O-R-A بدءاً من رسالة البحث Discover.',
      fr: 'Pensez à l’acronyme D-O-R-A.',
    },
    explanation: {
      en: 'Client sends Discover -> Server replies Offer -> Client selects with Request -> Server confirms with Acknowledge.',
      ar: 'يرسل العميل Discover، يعرض الخادم Offer، يطلب العميل Request، ويؤكد الخادم Acknowledge.',
      fr: 'Le client envoie Discover, le serveur répond Offer, le client confirme Request, puis le serveur valide Acknowledge.',
    },
  },

  // 7. Matching (Fundamentals / Ports)
  {
    id: 'q-port-matching',
    academyId: 'fundamentals',
    topicTag: 'Well-Known TCP/UDP Ports',
    type: 'matching',
    difficulty: 'beginner',
    points: 15,
    prompt: {
      en: 'Match each networking protocol on the left to its standard TCP/UDP port on the right:',
      ar: 'طابق كل بروتوكول في اليسار مع رقم المنفذ القياسي في اليمين:',
      fr: 'Associez chaque protocole à son numéro de port standard :',
    },
    pairs: [
      { left: 'SSH (Secure Shell)', right: 'TCP 22' },
      { left: 'DNS Resolution', right: 'UDP/TCP 53' },
      { left: 'HTTPS (TLS)', right: 'TCP 443' },
      { left: 'OSPF / SNMP Monitoring', right: 'UDP 161' },
    ],
    hint: {
      en: 'Encrypted remote CLI uses 22; encrypted web uses 443.',
      ar: 'بروتوكول SSH المشفر يستخدم 22 و HTTPS يستخدم 443.',
      fr: 'SSH utilise le port 22, DNS le 53, HTTPS le 443 et SNMP le 161.',
    },
    explanation: {
      en: 'Standard assignments: SSH = 22, DNS = 53, HTTPS = 443, SNMP = 161.',
      ar: 'المنافذ القياسية هي: SSH=22 و DNS=53 و HTTPS=443 و SNMP=161.',
      fr: 'Ports officiels : SSH=22, DNS=53, HTTPS=443, SNMP=161.',
    },
  },

  // 8. Drag and Drop (Switching)
  {
    id: 'q-stp-states-dd',
    academyId: 'switching',
    topicTag: 'Spanning Tree Protocol',
    type: 'drag_drop',
    difficulty: 'intermediate',
    points: 15,
    prompt: {
      en: 'Match each Switching concept to its exact behavior:',
      ar: 'طابق كل مفهوم في التبديل Switching مع سلوكه الصحيح:',
      fr: 'Associez chaque mécanisme de commutation à son rôle :',
    },
    pairs: [
      { left: 'Access Port', right: 'Belongs to a single untagged VLAN' },
      { left: '802.1Q Trunk Port', right: 'Tags frames with 4-byte VLAN ID' },
      { left: 'Root Bridge', right: 'Switch with lowest Bridge ID' },
      { left: 'Port Security', right: 'Limits MAC addresses per interface' },
    ],
    hint: {
      en: '802.1Q adds a 4-byte tag; Root Bridge election picks the lowest Priority+MAC.',
      ar: 'تضيف تقنية 802.1Q وسماً من 4 بايت، ويفوز بأدنى Bridge ID كـ Root Bridge.',
      fr: '802.1Q ajoute 4 octets ; le Root Bridge a le plus petit Bridge ID.',
    },
    explanation: {
      en: 'Access ports serve endpoints on one VLAN; 802.1Q trunks carry multiple tagged VLANs; STP elects lowest Bridge ID as Root.',
      ar: 'منافذ Access للأجهزة الطرفية، و 802.1Q لنقل عدة VLANs، و Port Security لتقييد MAC.',
      fr: 'Chaque mécanisme sécurise ou segmente la couche 2.',
    },
  },

  // 9. Fill in the Blank (Switching)
  {
    id: 'q-fill-8021q',
    academyId: 'switching',
    topicTag: '802.1Q Trunking',
    type: 'fill_blank',
    difficulty: 'beginner',
    points: 10,
    prompt: {
      en: 'Fill in the blank: The IEEE industry-standard VLAN trunking encapsulation protocol is ________.',
      ar: 'أكمل الفراغ: البروتوكول القياسي IEEE لتغليف حزم VLAN عبر وصلات Trunk هو ________.',
      fr: 'Complétez : Le protocole standard IEEE de trunking VLAN est ________.',
    },
    acceptedAnswers: ['802.1q', 'ieee 802.1q', 'dot1q'],
    hint: {
      en: 'Starts with 802.1...',
      ar: 'يبدأ بالرقم 802.1...',
      fr: 'Commence par 802.1...',
    },
    explanation: {
      en: 'IEEE 802.1Q (dot1Q) is the universal open standard for VLAN tagging across switches.',
      ar: 'معيار IEEE 802.1Q (dot1Q) هو المعيار العالمي لوسم إطارات VLAN.',
      fr: 'IEEE 802.1Q (dot1Q) est la norme universelle de marquage VLAN.',
    },
  },

  // 10. CLI Command Completion (Switching / Routing)
  {
    id: 'q-cli-no-shut',
    academyId: 'routing',
    topicTag: 'Cisco IOS Interface Configuration',
    type: 'cli_completion',
    difficulty: 'beginner',
    points: 10,
    prompt: {
      en: 'Complete the Cisco IOS command required inside interface configuration mode to administratively enable a router interface:',
      ar: 'أكمل أمر Cisco IOS المطلوب داخل وضع تهيئة الواجهة لتفعيل منفذ الموجه إدارياً:',
      fr: 'Complétez la commande Cisco IOS permettant d’activer administrativement une interface de routeur :',
    },
    acceptedAnswers: ['no shutdown', 'no shut'],
    hint: {
      en: 'By default, Cisco router interfaces are administratively down until you negate shutdown.',
      ar: 'تكون منافذ الموجه معطلة افتراضياً حتى تكتب نفي shutdown.',
      fr: 'Les interfaces routeur sont désactivées par défaut : il faut annuler « shutdown ».',
    },
    explanation: {
      en: 'Entering "no shutdown" brings the physical interface out of administratively down state.',
      ar: 'الأمر no shutdown يرفع الواجهة من حالة administratively down.',
      fr: 'La commande « no shutdown » active l’interface.',
    },
  },

  // 11. Configuration Challenge (Security)
  {
    id: 'q-config-acl',
    academyId: 'security',
    topicTag: 'Wildcard Masks & ACLs',
    type: 'config_challenge',
    difficulty: 'intermediate',
    points: 15,
    prompt: {
      en: 'Configuration Challenge: What wildcard mask matches the entire subnet 10.10.20.0/24 inside a Cisco ACL statement?',
      ar: 'تحدي التهيئة: ما هو قناع Wildcard Mask الذي يطابق كامل الشبكة 10.10.20.0/24 في قائمة ACL؟',
      fr: 'Défi de configuration : Quel masque générique (wildcard) correspond au réseau 10.10.20.0/24 dans une ACL Cisco ?',
    },
    acceptedAnswers: ['0.0.0.255'],
    hint: {
      en: 'Subtract the subnet mask (255.255.255.0) from 255.255.255.255.',
      ar: 'اطرح قناع الشبكة 255.255.255.0 من 255.255.255.255.',
      fr: 'Soustrayez 255.255.255.0 de 255.255.255.255.',
    },
    explanation: {
      en: '255.255.255.255 - 255.255.255.0 = 0.0.0.255. Zero bits must match exactly; 255 ignores the last octet.',
      ar: 'الناتج هو 0.0.0.255 حيث تعني الأصفار مطابقة دقيقة و 255 تجاهل أي قيمة في الخانة الأخيرة.',
      fr: '255.255.255.255 - 255.255.255.0 = 0.0.0.255.',
    },
  },

  // 12. Diagram Interpretation (Routing)
  {
    id: 'q-diagram-ospf',
    academyId: 'routing',
    topicTag: 'OSPF Neighbor Adjacency',
    type: 'diagram_interpretation',
    difficulty: 'intermediate',
    points: 15,
    diagramContext: {
      nodes: [
        { name: 'R1 (Gi0/0)', ip: '10.0.12.1/30 · Hello 10s · Area 0', role: 'OSPF Router' },
        { name: 'R2 (Gi0/0)', ip: '10.0.12.2/30 · Hello 30s · Area 0', role: 'OSPF Router' },
      ],
      issueSummary: 'R1 and R2 remain stuck and fail to form an OSPF adjacency.',
    },
    prompt: {
      en: 'Inspect the diagram parameters between R1 and R2. Why do they fail to establish an OSPF adjacency?',
      ar: 'افحص معطيات المخطط بين R1 و R2. لماذا فشل الموجهان في تكوين علاقة جوار OSPF؟',
      fr: 'Inspectez le schéma entre R1 et R2. Pourquoi le voisinage OSPF échoue-t-il ?',
    },
    options: [
      { en: 'OSPF Hello/Dead timer mismatch (10s vs 30s)', ar: 'عدم تطابق مؤقتات Hello/Dead في OSPF (10s مقابل 30s)', fr: 'Incompatibilité des minuteurs Hello/Dead (10s vs 30s)' },
      { en: 'The /30 subnet mask is invalid for OSPF', ar: 'قناع /30 غير صالح لـ OSPF', fr: 'Le masque /30 est invalide' },
      { en: 'Both routers are in Area 0', ar: 'كلا الموجهين في Area 0', fr: 'Les deux routeurs sont dans l’Area 0' },
      { en: 'OSPF requires BGP first', ar: 'يتطلب OSPF تشغيل BGP أولاً', fr: 'OSPF exige BGP au préalable' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Compare the Hello intervals shown on Gi0/0 of R1 and R2.',
      ar: 'قارن قيمة Hello على واجهتي Gi0/0 في الموجهين.',
      fr: 'Comparez les intervalles Hello sur Gi0/0.',
    },
    explanation: {
      en: 'OSPF neighbors MUST have matching Hello and Dead timers, Area IDs, Subnet Masks, and Authentication settings to reach Full state.',
      ar: 'يشترط OSPF تطابق مؤقتات Hello/Dead و Area ID وقناع الشبكة لإنشاء الجوار.',
      fr: 'OSPF exige des minuteurs Hello/Dead identiques des deux côtés du lien.',
    },
  },

  // 13. Troubleshooting Scenario (Switching / Routing)
  {
    id: 'q-troubleshoot-gateway',
    academyId: 'certifications',
    topicTag: 'Inter-VLAN Troubleshooting',
    type: 'troubleshooting',
    difficulty: 'advanced',
    points: 20,
    diagramContext: {
      nodes: [
        { name: 'PC-A', ip: '192.168.10.25/24 · GW: 192.168.10.1', role: 'VLAN 10 Host' },
        { name: 'SW1 -> R1', ip: 'Gi0/1 Trunk · Allowed VLANs: 20,30', role: '802.1Q Uplink' },
        { name: 'R1 (Gi0/0.10)', ip: '192.168.10.1/24 · dot1Q 10', role: 'Router-on-a-Stick' },
      ],
      issueSummary: 'PC-A can ping PC-B in VLAN 10 on SW1, but cannot ping its default gateway 192.168.10.1.',
    },
    prompt: {
      en: 'Diagnose the root cause preventing PC-A from reaching its default gateway 192.168.10.1:',
      ar: 'حدد السبب الجذري الذي يمنع PC-A من الوصول إلى البوابة 192.168.10.1:',
      fr: 'Diagnostiquez la cause empêchant PC-A de joindre sa passerelle 192.168.10.1 :',
    },
    options: [
      { en: 'VLAN 10 is missing from the trunk allowed VLAN list on SW1 -> R1', ar: 'شبكة VLAN 10 غير مسموحة على وصلة Trunk بين SW1 و R1', fr: 'Le VLAN 10 manque dans la liste autorisée du trunk SW1 -> R1' },
      { en: 'PC-A has an invalid subnet mask', ar: 'قناع الشبكة على PC-A غير صحيح', fr: 'Le masque de PC-A est erroné' },
      { en: 'VLAN 10 hosts cannot ping each other', ar: 'أجهزة VLAN 10 لا تستطيع التواصل فيما بينها', fr: 'Les hôtes du VLAN 10 ne communiquent pas' },
      { en: 'Router-on-a-Stick only supports IPv6', ar: 'Router-on-a-Stick يدعم IPv6 فقط', fr: 'Router-on-a-Stick ne gère que IPv6' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Look closely at the allowed VLAN list configured on the SW1 -> R1 trunk.',
      ar: 'انظر بدقة إلى قائمة VLANs المسموحة على وصلة Trunk.',
      fr: 'Vérifiez la liste des VLAN autorisés sur le trunk.',
    },
    explanation: {
      en: 'SW1 trunk only allows VLANs 20 and 30, dropping VLAN 10 frames destined for subinterface R1 Gi0/0.10.',
      ar: 'تسمح الوصلة بمرور VLAN 20 و 30 فقط وتمنع VLAN 10 من الوصول إلى الموجه R1.',
      fr: 'Le trunk n’autorise que les VLAN 20 et 30, bloquant le VLAN 10 vers R1.',
    },
  },

  // Extra Questions across Academies F, G, H, I
  {
    id: 'q-wifi-wpa3',
    academyId: 'wireless',
    topicTag: 'WPA3 Wireless Security',
    type: 'mcq',
    difficulty: 'beginner',
    points: 10,
    prompt: {
      en: 'Which cryptographic handshake replaces the traditional 4-way PSK handshake in WPA3-Personal to defeat offline dictionary attacks?',
      ar: 'أي آلية مصادقة تستبدل PSK التقليدي في WPA3-Personal للحماية من هجمات القاموس؟',
      fr: 'Quel mécanisme remplace le PSK classique dans WPA3-Personal contre les attaques par dictionnaire ?',
    },
    options: [
      { en: 'SAE (Simultaneous Authentication of Equals)', ar: 'SAE (Simultaneous Authentication of Equals)', fr: 'SAE (Simultaneous Authentication of Equals)' },
      { en: 'WEP-128 IV', ar: 'WEP-128 IV', fr: 'WEP-128 IV' },
      { en: 'TKIP RC4', ar: 'TKIP RC4', fr: 'TKIP RC4' },
      { en: 'Telnet Clear Auth', ar: 'Telnet Clear Auth', fr: 'Telnet en clair' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Also known as Dragonfly key exchange.',
      ar: 'تُعرف أيضاً بتبادل مفاتيح Dragonfly.',
      fr: 'Également appelé échange de clés Dragonfly.',
    },
    explanation: {
      en: 'WPA3-Personal uses SAE (Dragonfly) to provide forward secrecy and resist offline brute-force cracking.',
      ar: 'يعتمد WPA3-Personal على بروتوكول SAE لتأمين تبادل المفاتيح ومقاومة التخمين.',
      fr: 'WPA3-Personal utilise SAE pour empêcher le cassage hors ligne du mot de passe.',
    },
  },
  {
    id: 'q-sdwan-planes',
    academyId: 'sdwan',
    topicTag: 'SDN Planes',
    type: 'mcq',
    difficulty: 'advanced',
    points: 15,
    prompt: {
      en: 'Which plane is responsible for forwarding user packets through hardware ASICs using CEF/FIB tables?',
      ar: 'أي مستوى هو المسؤول عن تمرير حزم المستخدمين فعلياً عبر العتاد باستخدام جداول CEF/FIB؟',
      fr: 'Quel plan assure le transfert effectif des paquets via les tables CEF/FIB ?',
    },
    options: [
      { en: 'Data Plane (Forwarding Plane)', ar: 'Data Plane (مستوى البيانات)', fr: 'Plan de Données (Data Plane)' },
      { en: 'Control Plane', ar: 'Control Plane (مستوى التحكم)', fr: 'Plan de Contrôle' },
      { en: 'Management Plane', ar: 'Management Plane (مستوى الإدارة)', fr: 'Plan de Gestion' },
      { en: 'Orchestration Plane', ar: 'Orchestration Plane', fr: 'Plan d’Orchestration' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Control Plane builds the routing table; this plane moves the packets.',
      ar: 'يبني Control Plane الجداول، وهذا المستوى ينقل الحزم.',
      fr: 'Le plan de contrôle calcule les routes ; celui-ci transfère les paquets.',
    },
    explanation: {
      en: 'The Data Plane performs high-speed packet/frame forwarding based on tables programmed by the Control Plane.',
      ar: 'يقوم Data Plane بالتوجيه الفوري للحزم استناداً إلى الجداول التي يجهزها Control Plane.',
      fr: 'Le Data Plane exécute le transfert rapide des paquets selon la FIB.',
    },
  },
  {
    id: 'q-auto-rest',
    academyId: 'automation',
    topicTag: 'Network Automation & Ansible',
    type: 'true_false',
    difficulty: 'intermediate',
    points: 10,
    prompt: {
      en: 'True or False: Ansible requires installing a proprietary software agent on every Cisco switch before running YAML playbooks.',
      ar: 'صح أم خطأ: يتطلب Ansible تثبيت برنامج عميل Agent على كل جهاز Cisco قبل تشغيل ملفات Playbook.',
      fr: 'Vrai ou Faux : Ansible nécessite l’installation d’un agent sur chaque switch Cisco avant d’exécuter un playbook.',
    },
    options: [
      { en: 'True', ar: 'صح (True)', fr: 'Vrai' },
      { en: 'False', ar: 'خطأ (False)', fr: 'Faux' },
    ],
    correctOptionIndex: 1,
    hint: {
      en: 'Think about how Ansible connects to network devices using SSH or NETCONF.',
      ar: 'تذكر كيف يتصل Ansible بالأجهزة عبر SSH أو NETCONF.',
      fr: 'Ansible utilise SSH ou NETCONF directement depuis le nœud de contrôle.',
    },
    explanation: {
      en: 'False. Ansible is agentless and manages network devices remotely over SSH, NETCONF, or RESTCONF.',
      ar: 'خطأ. يعمل Ansible بدون عميل Agentless ويتواصل عبر SSH أو NETCONF أو RESTCONF.',
      fr: 'Faux. Ansible est sans agent (agentless) et utilise SSH, NETCONF ou RESTCONF.',
    },
  },
  {
    id: 'q-cloud-sg',
    academyId: 'cloud',
    topicTag: 'Cloud VPC Security',
    type: 'mcq',
    difficulty: 'intermediate',
    points: 15,
    prompt: {
      en: 'When configuring an AWS VPC Security Group to allow inbound HTTPS (443), do you need to add an explicit outbound rule for the return traffic?',
      ar: 'عند السماح بدخول HTTPS (443) في AWS Security Group، هل تحتاج لإضافة قاعدة خروج صريحة لحركة الرد؟',
      fr: 'Lorsqu’un Security Group AWS autorise HTTPS (443) en entrée, faut-il ajouter une règle de sortie pour le trafic retour ?',
    },
    options: [
      { en: 'No — Security Groups are stateful and allow return traffic automatically', ar: 'لا — لأن Security Groups تتبع الحالة Stateful وتسمح بالرد تلقائياً', fr: 'Non — les Security Groups sont stateful' },
      { en: 'Yes — Security Groups are stateless like Network ACLs', ar: 'نعم — لأنها Stateless مثل Network ACLs', fr: 'Oui — ils sont stateless comme les NACL' },
      { en: 'Only if using IPv6', ar: 'فقط مع IPv6', fr: 'Uniquement en IPv6' },
      { en: 'Only for private subnets', ar: 'فقط للشبكات الخاصة', fr: 'Uniquement en sous-réseau privé' },
    ],
    correctOptionIndex: 0,
    hint: {
      en: 'Contrast Stateful Security Groups with Stateless NACLs.',
      ar: 'قارن بين سلوك Security Group و Network ACL.',
      fr: 'Comparez Security Groups (stateful) et Network ACL (stateless).',
    },
    explanation: {
      en: 'AWS Security Groups are stateful firewalls: allowed inbound connections automatically permit the corresponding outbound response.',
      ar: 'مجموعات Security Groups هي جدران حماية Stateful تسمح بعودة الرد تلقائياً.',
      fr: 'Les Security Groups sont stateful et autorisent automatiquement le trafic retour.',
    },
  },
];
