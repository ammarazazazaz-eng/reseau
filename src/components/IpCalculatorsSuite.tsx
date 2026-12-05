import React, { useState } from 'react';
import { Plus, Trash2, CheckCircle2, AlertCircle } from 'lucide-react';
import {
  calculateFLSM,
  calculateIPv4,
  calculateIPv6,
  calculateVLSM,
  intToIp,
  prefixToMaskInt,
  type VLSMDepartmentInput,
} from '../lib/ipCalculators';
import { useApp } from '../context/AppContext';

type CalcTab = 'ipv4' | 'ipv6' | 'flsm' | 'vlsm' | 'cidr';

export const IpCalculatorsSuite: React.FC = () => {
  const { t } = useApp();
  const [tab, setTab] = useState<CalcTab>('ipv4');

  // IPv4 State
  const [ipv4Addr, setIpv4Addr] = useState('192.168.10.45');
  const [ipv4MaskOrPrefix, setIpv4MaskOrPrefix] = useState('/26');
  const ipv4Res = calculateIPv4(ipv4Addr, ipv4MaskOrPrefix);

  // IPv6 State
  const [ipv6Input, setIpv6Input] = useState('2001:db8:acad:0001::10/64');
  const ipv6Res = calculateIPv6(ipv6Input);

  // FLSM State
  const [flsmNet, setFlsmNet] = useState('192.168.100.0/24');
  const [flsmCount, setFlsmCount] = useState(4);
  const flsmRes = calculateFLSM(flsmNet, flsmCount);

  // VLSM State
  const [vlsmNet, setVlsmNet] = useState('172.16.0.0/22');
  const [departments, setDepartments] = useState<VLSMDepartmentInput[]>([
    { id: 'd1', name: 'Engineering Campus', hosts: 240 },
    { id: 'd2', name: 'Sales & Support', hosts: 110 },
    { id: 'd3', name: 'Server VLAN', hosts: 28 },
    { id: 'd4', name: 'WAN P2P Link', hosts: 2 },
  ]);
  const vlsmRes = calculateVLSM(vlsmNet, departments);

  // CIDR Explorer State
  const [cidrPrefix, setCidrPrefix] = useState(24);
  const cidrMask = intToIp(prefixToMaskInt(cidrPrefix));
  const cidrWildcard = intToIp((~prefixToMaskInt(cidrPrefix)) >>> 0);
  const cidrTotal = Math.pow(2, 32 - cidrPrefix);
  const cidrUsable = cidrPrefix === 32 ? 1 : cidrPrefix === 31 ? 2 : Math.max(0, cidrTotal - 2);

  return (
    <div className="space-y-6">
      <div className="nm-card space-y-4">
        <div>
          <h2 className="nm-section-title font-bold">{t.calc.title}</h2>
          <p className="text-sm text-[var(--nm-text-muted)]">{t.calc.subtitle}</p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap gap-1.5 p-1 rounded-lg bg-[var(--nm-surface-subtle)] border border-[var(--nm-border)]">
          {(
            [
              { id: 'ipv4', label: t.calc.tabIpv4 },
              { id: 'ipv6', label: t.calc.tabIpv6 },
              { id: 'flsm', label: t.calc.tabFlsm },
              { id: 'vlsm', label: t.calc.tabVlsm },
              { id: 'cidr', label: t.calc.tabCidr },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-3.5 py-2 rounded-md text-xs font-semibold whitespace-nowrap transition-colors ${
                tab === item.id
                  ? 'bg-[var(--nm-accent)] text-white'
                  : 'text-[var(--nm-text-muted)] hover:text-[var(--nm-text)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* 1. IPv4 Calculator */}
      {tab === 'ipv4' && (
        <div className="nm-card space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold block mb-1.5">{t.calc.ipAddress}</label>
              <input
                type="text"
                dir="ltr"
                value={ipv4Addr}
                onChange={(e) => setIpv4Addr(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1.5">
                {t.calc.subnetMask} / {t.calc.prefixLength}
              </label>
              <input
                type="text"
                dir="ltr"
                value={ipv4MaskOrPrefix}
                onChange={(e) => setIpv4MaskOrPrefix(e.target.value)}
                placeholder="/26 or 255.255.255.192"
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
              />
            </div>
          </div>

          {!ipv4Res.valid ? (
            <div className="p-3.5 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{ipv4Res.error}</span>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3" dir="ltr">
                {[
                  { label: t.calc.networkAddress, val: `${ipv4Res.networkAddress}/${ipv4Res.prefix}` },
                  { label: t.calc.broadcastAddress, val: ipv4Res.broadcastAddress },
                  { label: t.calc.firstHost, val: ipv4Res.firstHost },
                  { label: t.calc.lastHost, val: ipv4Res.lastHost },
                  { label: t.calc.subnetMask, val: ipv4Res.subnetMask },
                  { label: t.calc.wildcardMask, val: ipv4Res.wildcardMask },
                  { label: t.calc.totalAddresses, val: ipv4Res.totalAddresses.toLocaleString() },
                  { label: t.calc.usableHosts, val: ipv4Res.usableHosts.toLocaleString() },
                ].map((cell) => (
                  <div
                    key={cell.label}
                    className="p-3 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]"
                  >
                    <div className="text-[11px] text-[var(--nm-text-muted)]">{cell.label}</div>
                    <div className="font-mono text-sm font-bold tabular-nums mt-0.5">{cell.val}</div>
                  </div>
                ))}
              </div>

              <div className="text-xs text-[var(--nm-text-muted)] flex flex-wrap gap-3">
                <span>Classification: {ipv4Res.ipClass}</span>
                <span>·</span>
                <span>Scope: {ipv4Res.addressScope}</span>
              </div>

              <div className="p-4 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] space-y-2" dir="ltr">
                <div className="text-xs font-bold">{t.calc.binaryView}</div>
                <div className="overflow-x-auto space-y-1 font-mono text-xs tabular-nums">
                  <div>
                    <span className="inline-block w-24 text-[var(--nm-text-muted)]">IP:</span>
                    <span className="text-[var(--nm-accent)]">{ipv4Res.binaryIp}</span>
                  </div>
                  <div>
                    <span className="inline-block w-24 text-[var(--nm-text-muted)]">Mask:</span>
                    <span className="text-[var(--nm-secondary)]">{ipv4Res.binaryMask}</span>
                  </div>
                  <div>
                    <span className="inline-block w-24 text-[var(--nm-text-muted)]">Network:</span>
                    <span className="text-emerald-500">{ipv4Res.binaryNetwork}</span>
                  </div>
                  <div>
                    <span className="inline-block w-24 text-[var(--nm-text-muted)]">Broadcast:</span>
                    <span className="text-amber-500">{ipv4Res.binaryBroadcast}</span>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* 2. IPv6 Calculator */}
      {tab === 'ipv6' && (
        <div className="nm-card space-y-5">
          <div>
            <label className="text-xs font-semibold block mb-1.5">IPv6 Address / Prefix</label>
            <input
              type="text"
              dir="ltr"
              value={ipv6Input}
              onChange={(e) => setIpv6Input(e.target.value)}
              placeholder="2001:db8:acad:1::10/64"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
            />
          </div>

          {!ipv6Res.valid ? (
            <div className="p-3.5 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs">
              {ipv6Res.error}
            </div>
          ) : (
            <div className="space-y-4" dir="ltr">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-3.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]">
                  <div className="text-xs text-[var(--nm-text-muted)]">{t.calc.expandedIpv6}</div>
                  <div className="font-mono text-sm font-bold break-all mt-1">{ipv6Res.expanded}</div>
                </div>
                <div className="p-3.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]">
                  <div className="text-xs text-[var(--nm-text-muted)]">{t.calc.compressedIpv6}</div>
                  <div className="font-mono text-sm font-bold break-all mt-1">{ipv6Res.compressed}</div>
                </div>
                <div className="p-3.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]">
                  <div className="text-xs text-[var(--nm-text-muted)]">Network Prefix</div>
                  <div className="font-mono text-sm font-bold break-all mt-1">{ipv6Res.networkPrefix}</div>
                </div>
                <div className="p-3.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]">
                  <div className="text-xs text-[var(--nm-text-muted)]">{t.calc.addressType}</div>
                  <div className="font-mono text-sm font-bold mt-1">{ipv6Res.addressType}</div>
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-bold">IPv6 Subnet Planning Sample</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs font-mono">
                    <thead>
                      <tr className="border-b border-[var(--nm-border)] text-[var(--nm-text-muted)]">
                        <th className="py-2 text-start">Subnet Prefix</th>
                        <th className="py-2 text-start">Range Start</th>
                        <th className="py-2 text-start">Range End</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ipv6Res.subnetSuggestions.map((s, i) => (
                        <tr key={i} className="border-b border-[var(--nm-border)]/60">
                          <td className="py-2 text-[var(--nm-accent)]">{s.cidr}</td>
                          <td className="py-2">{s.rangeStart}</td>
                          <td className="py-2">{s.rangeEnd}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 3. FLSM Calculator */}
      {tab === 'flsm' && (
        <div className="nm-card space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-semibold block mb-1.5">{t.calc.mainNetwork}</label>
              <input
                type="text"
                dir="ltr"
                value={flsmNet}
                onChange={(e) => setFlsmNet(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
              />
            </div>
            <div>
              <label className="text-xs font-semibold block mb-1.5">{t.calc.numSubnets}</label>
              <input
                type="number"
                min={1}
                max={64}
                value={flsmCount}
                onChange={(e) => setFlsmCount(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
              />
            </div>
          </div>

          {!flsmRes.valid ? (
            <div className="p-3.5 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs">
              {flsmRes.error}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap gap-4 text-xs text-[var(--nm-text-muted)]" dir="ltr">
                <span>New Prefix: /{flsmRes.newPrefix}</span>
                <span>·</span>
                <span>Mask: {flsmRes.newMask}</span>
                <span>·</span>
                <span>Subnets Created: {flsmRes.actualSubnets}</span>
                <span>·</span>
                <span>Usable Hosts/Subnet: {flsmRes.usableHostsPerSubnet}</span>
              </div>

              <div className="overflow-x-auto" dir="ltr">
                <table className="w-full text-xs font-mono tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--nm-border)] text-[var(--nm-text-muted)] text-start">
                      <th className="py-2 pe-3">#</th>
                      <th className="py-2 pe-3">Network</th>
                      <th className="py-2 pe-3">Usable Range</th>
                      <th className="py-2 pe-3">Broadcast</th>
                      <th className="py-2 text-end">Hosts</th>
                    </tr>
                  </thead>
                  <tbody>
                    {flsmRes.subnets.map((row) => (
                      <tr key={row.index} className="border-b border-[var(--nm-border)]/60">
                        <td className="py-2 pe-3">{row.index}</td>
                        <td className="py-2 pe-3 font-semibold text-[var(--nm-accent)]">
                          {row.networkAddress}/{row.prefix}
                        </td>
                        <td className="py-2 pe-3">
                          {row.firstHost} – {row.lastHost}
                        </td>
                        <td className="py-2 pe-3">{row.broadcastAddress}</td>
                        <td className="py-2 text-end">{row.usableHosts}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 4. VLSM Calculator */}
      {tab === 'vlsm' && (
        <div className="nm-card space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="w-full sm:w-72">
              <label className="text-xs font-semibold block mb-1.5">{t.calc.mainNetwork}</label>
              <input
                type="text"
                dir="ltr"
                value={vlsmNet}
                onChange={(e) => setVlsmNet(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-sm"
              />
            </div>
            <button
              type="button"
              onClick={() =>
                setDepartments((prev) => [
                  ...prev,
                  { id: `d_${Date.now()}`, name: `Segment ${prev.length + 1}`, hosts: 14 },
                ])
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg nm-btn-primary text-xs font-medium"
            >
              <Plus className="w-4 h-4" />
              <span>{t.actions.addDepartment}</span>
            </button>
          </div>

          <div className="space-y-2">
            {departments.map((d) => (
              <div key={d.id} className="grid grid-cols-12 gap-2 items-center">
                <input
                  type="text"
                  value={d.name}
                  onChange={(e) =>
                    setDepartments((prev) =>
                      prev.map((x) => (x.id === d.id ? { ...x, name: e.target.value } : x))
                    )
                  }
                  placeholder={t.calc.departmentName}
                  className="col-span-6 sm:col-span-7 px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs"
                />
                <input
                  type="number"
                  min={1}
                  max={65534}
                  value={d.hosts}
                  onChange={(e) =>
                    setDepartments((prev) =>
                      prev.map((x) => (x.id === d.id ? { ...x, hosts: Math.max(1, Number(e.target.value)) } : x))
                    )
                  }
                  placeholder={t.calc.hostsNeeded}
                  className="col-span-4 sm:col-span-3 px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] font-mono text-xs"
                />
                <button
                  type="button"
                  onClick={() => setDepartments((prev) => prev.filter((x) => x.id !== d.id))}
                  disabled={departments.length <= 1}
                  className="col-span-2 p-2 rounded-lg border border-[var(--nm-border)] text-red-400 hover:bg-red-500/10 flex justify-center disabled:opacity-40"
                  aria-label={t.actions.remove}
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>

          {!vlsmRes.valid ? (
            <div className="p-3.5 rounded-lg border border-red-500/40 bg-red-500/10 text-red-400 text-xs">
              {vlsmRes.error}
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/40 text-xs text-emerald-500">
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <CheckCircle2 className="w-4 h-4" />
                  {t.calc.overlapStatus}: {t.calc.overlapVerified}
                </span>
                <span className="font-mono tabular-nums">
                  Utilization: {vlsmRes.usedAddresses}/{vlsmRes.totalSpaceAddresses} ({vlsmRes.utilizationPercent}%)
                </span>
              </div>

              <div className="overflow-x-auto" dir="ltr">
                <table className="w-full text-xs font-mono tabular-nums">
                  <thead>
                    <tr className="border-b border-[var(--nm-border)] text-[var(--nm-text-muted)] text-start">
                      <th className="py-2 pe-3">Department</th>
                      <th className="py-2 pe-3">Req / Alloc</th>
                      <th className="py-2 pe-3">Network / CIDR</th>
                      <th className="py-2 pe-3">Mask</th>
                      <th className="py-2 pe-3">Usable Range</th>
                      <th className="py-2">Broadcast</th>
                    </tr>
                  </thead>
                  <tbody>
                    {vlsmRes.allocations.map((row, idx) => (
                      <tr key={idx} className="border-b border-[var(--nm-border)]/60">
                        <td className="py-2 pe-3 font-sans font-semibold">{row.name}</td>
                        <td className="py-2 pe-3">
                          {row.requestedHosts} / {row.allocatedHosts}
                        </td>
                        <td className="py-2 pe-3 font-bold text-[var(--nm-accent)]">
                          {row.networkAddress}/{row.prefix}
                        </td>
                        <td className="py-2 pe-3">{row.subnetMask}</td>
                        <td className="py-2 pe-3">
                          {row.firstHost} – {row.lastHost}
                        </td>
                        <td className="py-2">{row.broadcastAddress}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 5. CIDR Explorer */}
      {tab === 'cidr' && (
        <div className="nm-card space-y-5">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm font-bold">
              <label htmlFor="cidr-slider">CIDR Prefix Slider</label>
              <span className="font-mono text-lg text-[var(--nm-accent)] tabular-nums">
                /{cidrPrefix}
              </span>
            </div>
            <input
              id="cidr-slider"
              type="range"
              min={1}
              max={32}
              value={cidrPrefix}
              onChange={(e) => setCidrPrefix(Number(e.target.value))}
              className="w-full accent-[var(--nm-accent)]"
            />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3" dir="ltr">
            {[
              { label: t.calc.subnetMask, val: cidrMask },
              { label: t.calc.wildcardMask, val: cidrWildcard },
              { label: t.calc.networkBits, val: String(cidrPrefix) },
              { label: t.calc.hostBits, val: String(32 - cidrPrefix) },
              { label: t.calc.totalAddresses, val: cidrTotal.toLocaleString() },
              { label: t.calc.usableHosts, val: cidrUsable.toLocaleString() },
            ].map((item) => (
              <div key={item.label} className="p-3 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-surface-subtle)]">
                <div className="text-[11px] text-[var(--nm-text-muted)]">{item.label}</div>
                <div className="font-mono text-xs sm:text-sm font-bold tabular-nums mt-0.5">{item.val}</div>
              </div>
            ))}
          </div>

          {/* 32-Bit Visual Bit Split */}
          <div className="space-y-2" dir="ltr">
            <div className="text-xs font-semibold text-[var(--nm-text-muted)]">
              32-Bit Boundary (Blue = Network Bits · Emerald = Host Bits)
            </div>
            <div className="grid grid-cols-8 sm:grid-cols-16 md:grid-cols-32 gap-1 font-mono text-[11px]">
              {Array.from({ length: 32 }, (_, idx) => {
                const isNet = idx < cidrPrefix;
                return (
                  <div
                    key={idx}
                    className={`py-1.5 text-center rounded font-bold ${
                      isNet
                        ? 'bg-[var(--nm-accent)] text-white'
                        : 'bg-emerald-500/20 text-emerald-500 border border-emerald-500/40'
                    }`}
                  >
                    {isNet ? '1' : '0'}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
