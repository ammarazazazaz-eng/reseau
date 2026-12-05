import React, { useState, useEffect } from 'react';
import {
  Plus,
  Link2,
  Play,
  Trash2,
  Info,
  Router,
  Network,
  Monitor,
  Server,
  Shield,
  Wifi,
} from 'lucide-react';
import { GUIDED_TOPOLOGY_LABS } from '../data/labs';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';
import type { TopologyDevice, TopologyLink } from '../types';

export const TopologyWorkspace: React.FC = () => {
  const { language, t } = useApp();
  const [selectedLabId, setSelectedLabId] = useState(GUIDED_TOPOLOGY_LABS[0].id);
  const currentLab = GUIDED_TOPOLOGY_LABS.find((l) => l.id === selectedLabId) || GUIDED_TOPOLOGY_LABS[0];

  const [devices, setDevices] = useState<TopologyDevice[]>(currentLab.devices);
  const [links, setLinks] = useState<TopologyLink[]>(currentLab.links);
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>(currentLab.devices[0]?.id || '');
  const [connectSourceId, setConnectSourceId] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);

  // Packet Flow Simulation
  const [packetHopIndex, setPacketHopIndex] = useState<number>(-1);
  const [isSimulating, setIsSimulating] = useState(false);

  const loadLab = (labId: string) => {
    const lab = GUIDED_TOPOLOGY_LABS.find((l) => l.id === labId);
    if (!lab) return;
    setSelectedLabId(labId);
    setDevices(lab.devices.map((d) => ({ ...d, interfaces: [...d.interfaces] })));
    setLinks(lab.links.map((l) => ({ ...l })));
    setSelectedDeviceId(lab.devices[0]?.id || '');
    setConnectSourceId(null);
    setIsConnecting(false);
    setIsSimulating(false);
    setPacketHopIndex(-1);
  };

  useEffect(() => {
    if (!isSimulating) return;
    const path = currentLab.packetPathIds;
    if (path.length === 0) {
      setIsSimulating(false);
      return;
    }
    const timer = setInterval(() => {
      setPacketHopIndex((idx) => {
        if (idx + 1 >= path.length) {
          setIsSimulating(false);
          return -1;
        }
        return idx + 1;
      });
    }, 900);
    return () => clearInterval(timer);
  }, [isSimulating, currentLab]);

  const handleAddDevice = (type: TopologyDevice['type']) => {
    const count = devices.filter((d) => d.type === type).length + 1;
    const prefixMap: Record<TopologyDevice['type'], string> = {
      router: 'R',
      switch: 'SW',
      pc: 'PC',
      server: 'SRV',
      firewall: 'FW',
      ap: 'AP',
    };
    const newId = `${type}_${Date.now()}`;
    const newDev: TopologyDevice = {
      id: newId,
      type,
      name: `${prefixMap[type]}-${count}`,
      x: 18 + ((devices.length * 19) % 68),
      y: 24 + ((devices.length * 17) % 55),
      ip: `192.168.1.${100 + devices.length}`,
      subnetMask: '255.255.255.0',
      interfaces: [{ name: 'Eth0/0', status: 'up' }],
    };
    setDevices((prev) => [...prev, newDev]);
    setSelectedDeviceId(newId);
  };

  const handleNodeClick = (devId: string) => {
    if (!isConnecting) {
      setSelectedDeviceId(devId);
      return;
    }
    if (!connectSourceId) {
      setConnectSourceId(devId);
      return;
    }
    if (connectSourceId === devId) {
      setConnectSourceId(null);
      return;
    }
    const newLink: TopologyLink = {
      id: `lnk_${Date.now()}`,
      fromId: connectSourceId,
      toId: devId,
      fromIf: 'Gi0/1',
      toIf: 'Gi0/1',
      linkType: 'ethernet',
    };
    setLinks((prev) => [...prev, newLink]);
    setConnectSourceId(null);
    setIsConnecting(false);
  };

  const selectedDevice = devices.find((d) => d.id === selectedDeviceId);

  const updateSelectedDevice = (field: 'name' | 'ip' | 'subnetMask', value: string) => {
    if (!selectedDevice) return;
    setDevices((prev) =>
      prev.map((d) => (d.id === selectedDevice.id ? { ...d, [field]: value } : d))
    );
  };

  const renderDeviceIcon = (type: TopologyDevice['type']) => {
    switch (type) {
      case 'router':
        return <Router className="w-4 h-4" />;
      case 'switch':
        return <Network className="w-4 h-4" />;
      case 'server':
        return <Server className="w-4 h-4" />;
      case 'firewall':
        return <Shield className="w-4 h-4" />;
      case 'ap':
        return <Wifi className="w-4 h-4" />;
      default:
        return <Monitor className="w-4 h-4" />;
    }
  };

  const activeHopDeviceId =
    isSimulating && packetHopIndex >= 0 ? currentLab.packetPathIds[packetHopIndex] : null;

  return (
    <div className="space-y-5">
      {/* Honest Visual Simulator Disclaimer */}
      <div className="p-3.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-400 flex items-start gap-2.5 text-xs">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>{t.topology.simDisclaimer}</span>
      </div>

      {/* Top Controls & Guided Lab Selector */}
      <div className="nm-card space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <h2 className="nm-section-title font-bold">{t.topology.title}</h2>
            <p className="text-xs text-[var(--nm-text-muted)]">{t.topology.subtitle}</p>
          </div>
          <select
            value={selectedLabId}
            onChange={(e) => loadLab(e.target.value)}
            aria-label={t.topology.guidedLabs}
            className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm font-medium"
          >
            {GUIDED_TOPOLOGY_LABS.map((lab) => (
              <option key={lab.id} value={lab.id}>
                {pickLang(lab.title, language)}
              </option>
            ))}
          </select>
        </div>

        {/* Add Device & Link Toolbar */}
        <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--nm-border)]">
          {(
            [
              { type: 'router', label: 'Router' },
              { type: 'switch', label: 'Switch' },
              { type: 'pc', label: 'PC' },
              { type: 'server', label: 'Server' },
              { type: 'firewall', label: 'Firewall' },
              { type: 'ap', label: 'AP' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.type}
              type="button"
              onClick={() => handleAddDevice(btn.type)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{btn.label}</span>
            </button>
          ))}

          <button
            type="button"
            onClick={() => {
              setIsConnecting((c) => !c);
              setConnectSourceId(null);
            }}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border ${
              isConnecting
                ? 'border-[var(--nm-accent)] bg-[var(--nm-accent)] text-white'
                : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
            }`}
          >
            <Link2 className="w-3.5 h-3.5" />
            <span>{isConnecting ? t.topology.cancelConnect : t.topology.connectMode}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setPacketHopIndex(0);
              setIsSimulating(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg nm-btn-primary text-xs font-medium"
          >
            <Play className="w-3.5 h-3.5" />
            <span>{t.topology.simulatePacket}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setDevices([]);
              setLinks([]);
              setSelectedDeviceId('');
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs text-red-400 hover:bg-red-500/10"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.topology.clearCanvas}</span>
          </button>
        </div>
      </div>

      {/* Main Split: Topology Stage + Device Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 nm-card space-y-3">
          <div className="text-xs text-[var(--nm-text-muted)]">
            {pickLang(currentLab.verificationGoal, language)}
            {isConnecting && (
              <span className="ms-2 font-semibold text-[var(--nm-accent)]">
                {connectSourceId ? 'Click target device...' : 'Click first device to link...'}
              </span>
            )}
          </div>

          <div className="relative w-full h-80 sm:h-96 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] overflow-hidden" dir="ltr">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
              {links.map((lnk) => {
                const a = devices.find((d) => d.id === lnk.fromId);
                const b = devices.find((d) => d.id === lnk.toId);
                if (!a || !b) return null;
                const strokeColor =
                  lnk.linkType === 'trunk'
                    ? '#8b5cf6'
                    : lnk.linkType === 'wan'
                      ? '#f59e0b'
                      : '#0891b2';
                return (
                  <line
                    key={lnk.id}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke={strokeColor}
                    strokeWidth="0.6"
                    strokeDasharray={lnk.linkType === 'wan' ? '1.5 1' : undefined}
                  />
                );
              })}
            </svg>

            {devices.map((dev) => {
              const isSelected = dev.id === selectedDeviceId;
              const isHop = dev.id === activeHopDeviceId;
              const isConnSrc = dev.id === connectSourceId;

              return (
                <button
                  key={dev.id}
                  type="button"
                  onClick={() => handleNodeClick(dev.id)}
                  style={{ left: `${dev.x}%`, top: `${dev.y}%` }}
                  className={`absolute -translate-x-1/2 -translate-y-1/2 px-2.5 py-2 rounded-lg border text-center transition-all min-w-[92px] ${
                    isHop
                      ? 'border-emerald-400 bg-emerald-600 text-white scale-110 z-20'
                      : isConnSrc
                        ? 'border-amber-400 bg-amber-500/20 z-20'
                        : isSelected
                          ? 'border-[var(--nm-accent)] bg-[var(--nm-surface)] ring-2 ring-[var(--nm-accent)]/50 z-10'
                          : 'border-[var(--nm-border)] bg-[var(--nm-surface)] hover:border-[var(--nm-secondary)]'
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5 text-xs font-bold">
                    {renderDeviceIcon(dev.type)}
                    <span className="truncate max-w-[96px]">{dev.name}</span>
                  </div>
                  <div className="text-[10px] font-mono text-[var(--nm-text-muted)] truncate max-w-[110px]">
                    {dev.ip}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Device Inspector */}
        <aside className="nm-card space-y-4">
          <h3 className="text-sm font-bold border-b border-[var(--nm-border)] pb-2">
            {t.topology.inspector}
          </h3>
          {!selectedDevice ? (
            <p className="text-xs text-[var(--nm-text-muted)]">Select a device on the canvas to inspect or edit.</p>
          ) : (
            <div className="space-y-3">
              <div>
                <label className="text-xs font-medium block mb-1">{t.topology.deviceName}</label>
                <input
                  type="text"
                  value={selectedDevice.name}
                  onChange={(e) => updateSelectedDevice('name', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">{t.topology.ipAddress}</label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedDevice.ip}
                  onChange={(e) => updateSelectedDevice('ip', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
                />
              </div>
              <div>
                <label className="text-xs font-medium block mb-1">{t.topology.subnetMask}</label>
                <input
                  type="text"
                  dir="ltr"
                  value={selectedDevice.subnetMask}
                  onChange={(e) => updateSelectedDevice('subnetMask', e.target.value)}
                  className="w-full px-3 py-1.5 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-xs font-mono"
                />
              </div>

              <div className="pt-2 border-t border-[var(--nm-border)] space-y-1.5">
                <div className="text-xs font-semibold">{t.topology.interfaces}</div>
                {selectedDevice.interfaces.map((iface, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between text-xs font-mono p-2 rounded bg-[var(--nm-surface-subtle)]"
                  >
                    <span>{iface.name}</span>
                    <span className="text-emerald-500 uppercase">{iface.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
};
