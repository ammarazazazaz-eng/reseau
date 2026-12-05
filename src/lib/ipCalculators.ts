export interface IPv4Result {
  valid: boolean;
  error?: string;
  ip: string;
  prefix: number;
  subnetMask: string;
  wildcardMask: string;
  networkAddress: string;
  broadcastAddress: string;
  firstHost: string;
  lastHost: string;
  totalAddresses: number;
  usableHosts: number;
  ipClass: string;
  addressScope: 'Private (RFC 1918)' | 'Loopback' | 'Link-Local (APIPA)' | 'CGNAT (RFC 6598)' | 'Public' | 'Multicast' | 'Reserved';
  binaryIp: string;
  binaryMask: string;
  binaryNetwork: string;
  binaryBroadcast: string;
}

export interface IPv6Result {
  valid: boolean;
  error?: string;
  input: string;
  expanded: string;
  compressed: string;
  prefixLength: number;
  networkPrefix: string;
  addressType: string;
  subnetSuggestions: Array<{ cidr: string; rangeStart: string; rangeEnd: string }>;
}

export interface FLSMSubnetRow {
  index: number;
  networkAddress: string;
  prefix: number;
  subnetMask: string;
  firstHost: string;
  lastHost: string;
  broadcastAddress: string;
  usableHosts: number;
}

export interface FLSMResult {
  valid: boolean;
  error?: string;
  originalNetwork: string;
  originalPrefix: number;
  newPrefix: number;
  newMask: string;
  borrowedBits: number;
  actualSubnets: number;
  usableHostsPerSubnet: number;
  subnets: FLSMSubnetRow[];
}

export interface VLSMDepartmentInput {
  id: string;
  name: string;
  hosts: number;
}

export interface VLSMAllocationRow {
  name: string;
  requestedHosts: number;
  allocatedHosts: number;
  wastedHosts: number;
  prefix: number;
  subnetMask: string;
  networkAddress: string;
  firstHost: string;
  lastHost: string;
  broadcastAddress: string;
}

export interface VLSMResult {
  valid: boolean;
  error?: string;
  mainNetwork: string;
  totalSpaceAddresses: number;
  usedAddresses: number;
  utilizationPercent: number;
  overlapVerified: boolean;
  allocations: VLSMAllocationRow[];
}

export function isValidIPv4(ip: string): boolean {
  const parts = ip.trim().split('.');
  if (parts.length !== 4) return false;
  return parts.every((part) => {
    if (!/^\d+$/.test(part)) return false;
    const num = Number(part);
    return num >= 0 && num <= 255;
  });
}

export function ipToInt(ip: string): number {
  const parts = ip.trim().split('.').map(Number);
  return (((parts[0] << 24) >>> 0) + ((parts[1] << 16) >>> 0) + ((parts[2] << 8) >>> 0) + parts[3]) >>> 0;
}

export function intToIp(intVal: number): string {
  const u = intVal >>> 0;
  return [(u >>> 24) & 255, (u >>> 16) & 255, (u >>> 8) & 255, u & 255].join('.');
}

export function intToBinaryDotted(intVal: number): string {
  const u = intVal >>> 0;
  const bin = u.toString(2).padStart(32, '0');
  return `${bin.slice(0, 8)}.${bin.slice(8, 16)}.${bin.slice(16, 24)}.${bin.slice(24, 32)}`;
}

export function prefixToMaskInt(prefix: number): number {
  if (prefix <= 0) return 0;
  if (prefix >= 32) return 0xffffffff >>> 0;
  return (0xffffffff << (32 - prefix)) >>> 0;
}

export function maskIpToPrefix(mask: string): number | null {
  if (!isValidIPv4(mask)) return null;
  const maskInt = ipToInt(mask);
  const bin = maskInt.toString(2).padStart(32, '0');
  if (!/^1*0*$/.test(bin)) return null;
  return bin.indexOf('0') === -1 ? 32 : bin.indexOf('0');
}

function classifyIPv4(ipInt: number): { ipClass: string; scope: IPv4Result['addressScope'] } {
  const firstOctet = (ipInt >>> 24) & 255;
  const secondOctet = (ipInt >>> 16) & 255;

  let ipClass = 'Class A';
  if (firstOctet >= 128 && firstOctet <= 191) ipClass = 'Class B';
  else if (firstOctet >= 192 && firstOctet <= 223) ipClass = 'Class C';
  else if (firstOctet >= 224 && firstOctet <= 239) ipClass = 'Class D (Multicast)';
  else if (firstOctet >= 240) ipClass = 'Class E (Experimental)';

  let scope: IPv4Result['addressScope'] = 'Public';
  if (firstOctet === 10) scope = 'Private (RFC 1918)';
  else if (firstOctet === 172 && secondOctet >= 16 && secondOctet <= 31) scope = 'Private (RFC 1918)';
  else if (firstOctet === 192 && secondOctet === 168) scope = 'Private (RFC 1918)';
  else if (firstOctet === 127) scope = 'Loopback';
  else if (firstOctet === 169 && secondOctet === 254) scope = 'Link-Local (APIPA)';
  else if (firstOctet === 100 && secondOctet >= 64 && secondOctet <= 127) scope = 'CGNAT (RFC 6598)';
  else if (firstOctet >= 224 && firstOctet <= 239) scope = 'Multicast';
  else if (firstOctet >= 240 || firstOctet === 0) scope = 'Reserved';

  return { ipClass, scope };
}

export function calculateIPv4(ipInput: string, maskOrPrefix: string | number): IPv4Result {
  const cleanIp = ipInput.trim();
  if (!isValidIPv4(cleanIp)) {
    return {
      valid: false,
      error: 'Invalid IPv4 address format (expected x.x.x.x where each octet is 0–255).',
      ip: cleanIp,
      prefix: 24,
      subnetMask: '',
      wildcardMask: '',
      networkAddress: '',
      broadcastAddress: '',
      firstHost: '',
      lastHost: '',
      totalAddresses: 0,
      usableHosts: 0,
      ipClass: '',
      addressScope: 'Public',
      binaryIp: '',
      binaryMask: '',
      binaryNetwork: '',
      binaryBroadcast: '',
    };
  }

  let prefix: number | null = null;
  if (typeof maskOrPrefix === 'number') {
    prefix = maskOrPrefix;
  } else {
    const trimmed = maskOrPrefix.trim().replace(/^\//, '');
    if (/^\d+$/.test(trimmed)) {
      prefix = Number(trimmed);
    } else {
      prefix = maskIpToPrefix(trimmed);
    }
  }

  if (prefix === null || prefix < 0 || prefix > 32 || Number.isNaN(prefix)) {
    return {
      valid: false,
      error: 'Invalid prefix length (/0 to /32) or contiguous subnet mask.',
      ip: cleanIp,
      prefix: 24,
      subnetMask: '',
      wildcardMask: '',
      networkAddress: '',
      broadcastAddress: '',
      firstHost: '',
      lastHost: '',
      totalAddresses: 0,
      usableHosts: 0,
      ipClass: '',
      addressScope: 'Public',
      binaryIp: '',
      binaryMask: '',
      binaryNetwork: '',
      binaryBroadcast: '',
    };
  }

  const ipInt = ipToInt(cleanIp);
  const maskInt = prefixToMaskInt(prefix);
  const wildcardInt = (~maskInt) >>> 0;
  const networkInt = (ipInt & maskInt) >>> 0;
  const broadcastInt = (networkInt | wildcardInt) >>> 0;
  const totalAddresses = Math.pow(2, 32 - prefix);

  let usableHosts = Math.max(0, totalAddresses - 2);
  let firstHostInt = networkInt + 1;
  let lastHostInt = broadcastInt - 1;

  if (prefix === 32) {
    usableHosts = 1;
    firstHostInt = networkInt;
    lastHostInt = networkInt;
  } else if (prefix === 31) {
    // RFC 3021 Point-to-Point link
    usableHosts = 2;
    firstHostInt = networkInt;
    lastHostInt = broadcastInt;
  }

  const { ipClass, scope } = classifyIPv4(ipInt);

  return {
    valid: true,
    ip: cleanIp,
    prefix,
    subnetMask: intToIp(maskInt),
    wildcardMask: intToIp(wildcardInt),
    networkAddress: intToIp(networkInt),
    broadcastAddress: intToIp(broadcastInt),
    firstHost: intToIp(firstHostInt),
    lastHost: intToIp(lastHostInt),
    totalAddresses,
    usableHosts,
    ipClass,
    addressScope: scope,
    binaryIp: intToBinaryDotted(ipInt),
    binaryMask: intToBinaryDotted(maskInt),
    binaryNetwork: intToBinaryDotted(networkInt),
    binaryBroadcast: intToBinaryDotted(broadcastInt),
  };
}

export function calculateFLSM(networkCidr: string, requestedSubnets: number): FLSMResult {
  const [ipPart, prefixPart] = networkCidr.trim().split('/');
  const basePrefix = Number(prefixPart);
  if (!ipPart || !prefixPart || Number.isNaN(basePrefix) || basePrefix < 1 || basePrefix > 30) {
    return {
      valid: false,
      error: 'Enter a valid base CIDR network such as 192.168.10.0/24 (prefix /1 to /30).',
      originalNetwork: networkCidr,
      originalPrefix: 24,
      newPrefix: 24,
      newMask: '',
      borrowedBits: 0,
      actualSubnets: 0,
      usableHostsPerSubnet: 0,
      subnets: [],
    };
  }

  const baseInfo = calculateIPv4(ipPart, basePrefix);
  if (!baseInfo.valid) {
    return {
      valid: false,
      error: baseInfo.error,
      originalNetwork: networkCidr,
      originalPrefix: basePrefix,
      newPrefix: basePrefix,
      newMask: '',
      borrowedBits: 0,
      actualSubnets: 0,
      usableHostsPerSubnet: 0,
      subnets: [],
    };
  }

  const count = Math.max(1, Math.floor(requestedSubnets));
  const borrowedBits = Math.ceil(Math.log2(count));
  const newPrefix = basePrefix + borrowedBits;

  if (newPrefix > 30) {
    return {
      valid: false,
      error: `Borrowing ${borrowedBits} bits from /${basePrefix} yields /${newPrefix}, leaving insufficient host bits (max /30 for standard LANs).`,
      originalNetwork: `${baseInfo.networkAddress}/${basePrefix}`,
      originalPrefix: basePrefix,
      newPrefix,
      newMask: '',
      borrowedBits,
      actualSubnets: 0,
      usableHostsPerSubnet: 0,
      subnets: [],
    };
  }

  const actualSubnets = Math.pow(2, borrowedBits);
  const blockSize = Math.pow(2, 32 - newPrefix);
  const usableHostsPerSubnet = Math.max(0, blockSize - 2);
  const newMask = intToIp(prefixToMaskInt(newPrefix));
  const startInt = ipToInt(baseInfo.networkAddress);

  const maxDisplay = Math.min(actualSubnets, 64);
  const subnets: FLSMSubnetRow[] = [];
  for (let i = 0; i < maxDisplay; i++) {
    const netInt = (startInt + i * blockSize) >>> 0;
    const bcastInt = (netInt + blockSize - 1) >>> 0;
    subnets.push({
      index: i + 1,
      networkAddress: intToIp(netInt),
      prefix: newPrefix,
      subnetMask: newMask,
      firstHost: intToIp(netInt + 1),
      lastHost: intToIp(bcastInt - 1),
      broadcastAddress: intToIp(bcastInt),
      usableHosts: usableHostsPerSubnet,
    });
  }

  return {
    valid: true,
    originalNetwork: `${baseInfo.networkAddress}/${basePrefix}`,
    originalPrefix: basePrefix,
    newPrefix,
    newMask,
    borrowedBits,
    actualSubnets,
    usableHostsPerSubnet,
    subnets,
  };
}

export function calculateVLSM(
  mainNetworkCidr: string,
  departments: VLSMDepartmentInput[]
): VLSMResult {
  const [ipPart, prefixPart] = mainNetworkCidr.trim().split('/');
  const basePrefix = Number(prefixPart);
  if (!ipPart || !prefixPart || Number.isNaN(basePrefix) || basePrefix < 8 || basePrefix > 30) {
    return {
      valid: false,
      error: 'Enter a valid main CIDR block (e.g., 192.168.0.0/22 or 10.0.0.0/16).',
      mainNetwork: mainNetworkCidr,
      totalSpaceAddresses: 0,
      usedAddresses: 0,
      utilizationPercent: 0,
      overlapVerified: false,
      allocations: [],
    };
  }

  const baseInfo = calculateIPv4(ipPart, basePrefix);
  if (!baseInfo.valid) {
    return {
      valid: false,
      error: baseInfo.error,
      mainNetwork: mainNetworkCidr,
      totalSpaceAddresses: 0,
      usedAddresses: 0,
      utilizationPercent: 0,
      overlapVerified: false,
      allocations: [],
    };
  }

  const validDepts = departments
    .filter((d) => d.name.trim().length > 0 && d.hosts >= 1)
    .sort((a, b) => b.hosts - a.hosts);

  if (validDepts.length === 0) {
    return {
      valid: false,
      error: 'Add at least one department with >= 1 required host.',
      mainNetwork: `${baseInfo.networkAddress}/${basePrefix}`,
      totalSpaceAddresses: baseInfo.totalAddresses,
      usedAddresses: 0,
      utilizationPercent: 0,
      overlapVerified: true,
      allocations: [],
    };
  }

  let cursor = ipToInt(baseInfo.networkAddress);
  const blockEnd = ipToInt(baseInfo.broadcastAddress);
  let usedAddresses = 0;
  const allocations: VLSMAllocationRow[] = [];

  for (const dept of validDepts) {
    // Need hosts + 2 (network + broadcast)
    let hostBits = 2;
    while (Math.pow(2, hostBits) - 2 < dept.hosts && hostBits < 24) {
      hostBits++;
    }
    const blockSize = Math.pow(2, hostBits);
    const prefix = 32 - hostBits;

    // Align cursor to blockSize boundary (guaranteed when sorted descending from base boundary, but verify)
    if (cursor % blockSize !== 0) {
      cursor = Math.ceil(cursor / blockSize) * blockSize;
    }

    const bcastInt = (cursor + blockSize - 1) >>> 0;
    if (bcastInt > blockEnd) {
      return {
        valid: false,
        error: `Insufficient address space in ${baseInfo.networkAddress}/${basePrefix} to allocate "${dept.name}" (${dept.hosts} hosts).`,
        mainNetwork: `${baseInfo.networkAddress}/${basePrefix}`,
        totalSpaceAddresses: baseInfo.totalAddresses,
        usedAddresses,
        utilizationPercent: Math.round((usedAddresses / baseInfo.totalAddresses) * 100),
        overlapVerified: false,
        allocations,
      };
    }

    const allocatedHosts = blockSize - 2;
    allocations.push({
      name: dept.name,
      requestedHosts: dept.hosts,
      allocatedHosts,
      wastedHosts: allocatedHosts - dept.hosts,
      prefix,
      subnetMask: intToIp(prefixToMaskInt(prefix)),
      networkAddress: intToIp(cursor),
      firstHost: intToIp(cursor + 1),
      lastHost: intToIp(bcastInt - 1),
      broadcastAddress: intToIp(bcastInt),
    });

    usedAddresses += blockSize;
    cursor = (bcastInt + 1) >>> 0;
  }

  return {
    valid: true,
    mainNetwork: `${baseInfo.networkAddress}/${basePrefix}`,
    totalSpaceAddresses: baseInfo.totalAddresses,
    usedAddresses,
    utilizationPercent: Number(((usedAddresses / baseInfo.totalAddresses) * 100).toFixed(1)),
    overlapVerified: true,
    allocations,
  };
}

export function calculateIPv6(input: string, overridePrefix?: number): IPv6Result {
  const raw = input.trim();
  const [addrPart, prefixPart] = raw.split('/');
  const prefixLength =
    overridePrefix !== undefined
      ? overridePrefix
      : prefixPart !== undefined
        ? Number(prefixPart)
        : 64;

  if (!addrPart || Number.isNaN(prefixLength) || prefixLength < 0 || prefixLength > 128) {
    return {
      valid: false,
      error: 'Enter a valid IPv6 address and prefix (e.g., 2001:db8:acad:1::10/64).',
      input: raw,
      expanded: '',
      compressed: '',
      prefixLength: 64,
      networkPrefix: '',
      addressType: '',
      subnetSuggestions: [],
    };
  }

  // Expand ::
  const doubleColonParts = addrPart.split('::');
  if (doubleColonParts.length > 2) {
    return {
      valid: false,
      error: 'Invalid IPv6 syntax: "::" can appear at most once.',
      input: raw,
      expanded: '',
      compressed: '',
      prefixLength,
      networkPrefix: '',
      addressType: '',
      subnetSuggestions: [],
    };
  }

  let hextets: string[] = [];
  if (doubleColonParts.length === 2) {
    const left = doubleColonParts[0] ? doubleColonParts[0].split(':') : [];
    const right = doubleColonParts[1] ? doubleColonParts[1].split(':') : [];
    const missing = 8 - (left.length + right.length);
    if (missing < 1) {
      return {
        valid: false,
        error: 'Invalid IPv6 hextet count.',
        input: raw,
        expanded: '',
        compressed: '',
        prefixLength,
        networkPrefix: '',
        addressType: '',
        subnetSuggestions: [],
      };
    }
    hextets = [...left, ...Array(missing).fill('0000'), ...right];
  } else {
    hextets = addrPart.split(':');
  }

  if (hextets.length !== 8 || hextets.some((h) => !/^[0-9a-fA-F]{1,4}$/.test(h))) {
    return {
      valid: false,
      error: 'Invalid IPv6 hextets (must be 8 groups of 1–4 hex digits).',
      input: raw,
      expanded: '',
      compressed: '',
      prefixLength,
      networkPrefix: '',
      addressType: '',
      subnetSuggestions: [],
    };
  }

  const expandedHextets = hextets.map((h) => h.toLowerCase().padStart(4, '0'));
  const expanded = expandedHextets.join(':');

  // Compress RFC 5952
  const stripped = expandedHextets.map((h) => h.replace(/^0+/, '') || '0');
  let bestStart = -1;
  let bestLen = 0;
  let curStart = -1;
  let curLen = 0;
  for (let i = 0; i < 8; i++) {
    if (stripped[i] === '0') {
      if (curStart === -1) {
        curStart = i;
        curLen = 1;
      } else {
        curLen++;
      }
      if (curLen > bestLen) {
        bestStart = curStart;
        bestLen = curLen;
      }
    } else {
      curStart = -1;
      curLen = 0;
    }
  }

  let compressed = '';
  if (bestLen > 1) {
    const left = stripped.slice(0, bestStart).join(':');
    const right = stripped.slice(bestStart + bestLen).join(':');
    compressed = `${left}::${right}`;
  } else {
    compressed = stripped.join(':');
  }

  // Compute network prefix by masking 128 bits
  const fullBin = expandedHextets.map((h) => parseInt(h, 16).toString(2).padStart(16, '0')).join('');
  const maskedBin = fullBin.slice(0, prefixLength).padEnd(128, '0');
  const netHextets: string[] = [];
  for (let i = 0; i < 8; i++) {
    const chunk = maskedBin.slice(i * 16, (i + 1) * 16);
    netHextets.push(parseInt(chunk, 2).toString(16).padStart(4, '0'));
  }
  const netExpanded = netHextets.join(':');

  // Classification
  const firstWord = parseInt(expandedHextets[0], 16);
  let addressType = 'Global Unicast (2000::/3)';
  if (expanded === '0000:0000:0000:0000:0000:0000:0000:0001') {
    addressType = 'Loopback (::1/128)';
  } else if (expanded === '0000:0000:0000:0000:0000:0000:0000:0000') {
    addressType = 'Unspecified (::/128)';
  } else if ((firstWord & 0xff00) === 0xff00) {
    addressType = 'Multicast (ff00::/8)';
  } else if ((firstWord & 0xffc0) === 0xfe80) {
    addressType = 'Link-Local Unicast (fe80::/10)';
  } else if ((firstWord & 0xfe00) === 0xfc00) {
    addressType = 'Unique Local Address (fc00::/7)';
  } else if (expandedHextets[0] === '2001' && expandedHextets[1] === '0db8') {
    addressType = 'Documentation Prefix (2001:db8::/32)';
  }

  // Generate 4 sample /64 subnets if prefix <= 60
  const subnetSuggestions: IPv6Result['subnetSuggestions'] = [];
  const nextPrefix = Math.min(64, Math.max(prefixLength + 4, 48));
  for (let i = 0; i < 4; i++) {
    const hexIdx = i.toString(16);
    const base3 = netHextets.slice(0, 3).map((h) => h.replace(/^0+/, '') || '0').join(':');
    subnetSuggestions.push({
      cidr: `${base3}:${hexIdx === '0' ? '' : hexIdx}::/${nextPrefix}`.replace(':::', '::'),
      rangeStart: `${netHextets.slice(0, 3).join(':')}:${i.toString(16).padStart(4, '0')}:0000:0000:0000:0000`,
      rangeEnd: `${netHextets.slice(0, 3).join(':')}:${i.toString(16).padStart(4, '0')}:ffff:ffff:ffff:ffff`,
    });
  }

  return {
    valid: true,
    input: raw,
    expanded,
    compressed,
    prefixLength,
    networkPrefix: `${netExpanded}/${prefixLength}`,
    addressType,
    subnetSuggestions,
  };
}
