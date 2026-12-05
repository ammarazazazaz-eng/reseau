import React, { useState, useEffect, useRef } from 'react';
import { Terminal, RotateCcw, Trash2, HelpCircle, CheckCircle2, Sparkles, Info } from 'lucide-react';
import { CLI_EXERCISES } from '../data/labs';
import { pickLang } from '../lib/i18n';
import { useApp } from '../context/AppContext';

interface TerminalLine {
  id: string;
  type: 'cmd' | 'output' | 'success' | 'error' | 'info';
  text: string;
}

interface SimDeviceState {
  hostname: string;
  mode: 'user' | 'privileged' | 'config' | 'interface';
  activeInterface: string;
  interfaces: Record<string, { ip: string; mask: string; up: boolean }>;
  acls: string[];
}

export const CliSimulator: React.FC = () => {
  const { activeCliLabId, openCliLab, language, t, askAiTutor } = useApp();
  const exercise = CLI_EXERCISES.find((e) => e.id === activeCliLabId) || CLI_EXERCISES[0];

  const [device, setDevice] = useState<SimDeviceState>({
    hostname: exercise.deviceHostname,
    mode: exercise.initialMode,
    activeInterface: 'GigabitEthernet0/0',
    interfaces: {
      'GigabitEthernet0/0': { ip: 'unassigned', mask: '', up: false },
      'GigabitEthernet0/1': { ip: '10.0.12.1', mask: '255.255.255.252', up: true },
    },
    acls: [],
  });

  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [inputCmd, setInputCmd] = useState('');
  const [cmdHistory, setCmdHistory] = useState<string[]>([]);
  const [historyIdx, setHistoryIdx] = useState(-1);
  const [completedStepIds, setCompletedStepIds] = useState<string[]>([]);
  const [showStepHint, setShowStepHint] = useState(false);

  const endRef = useRef<HTMLDivElement>(null);

  const resetLab = () => {
    setDevice({
      hostname: exercise.deviceHostname,
      mode: exercise.initialMode,
      activeInterface: 'GigabitEthernet0/0',
      interfaces: {
        'GigabitEthernet0/0': { ip: 'unassigned', mask: '', up: false },
        'GigabitEthernet0/1': { ip: '10.0.12.1', mask: '255.255.255.252', up: true },
      },
      acls: [],
    });
    setCompletedStepIds([]);
    setShowStepHint(false);
    setLines([
      {
        id: 'boot-1',
        type: 'info',
        text: `NETMASTER Educational IOS Simulator — ${exercise.deviceHostname} Ready. Type "help" for supported commands.`,
      },
    ]);
  };

  useEffect(() => {
    resetLab();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const getPrompt = () => {
    if (device.mode === 'user') return `${device.hostname}>`;
    if (device.mode === 'privileged') return `${device.hostname}#`;
    if (device.mode === 'config') return `${device.hostname}(config)#`;
    return `${device.hostname}(config-if)#`;
  };

  const appendLines = (newLines: Omit<TerminalLine, 'id'>[]) => {
    setLines((prev) => [
      ...prev,
      ...newLines.map((l, idx) => ({ ...l, id: `${Date.now()}_${idx}_${Math.random()}` })),
    ]);
  };

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = inputCmd.trim();
    if (!raw) return;

    const promptStr = getPrompt();
    const lower = raw.toLowerCase();
    const nextHistory = [raw, ...cmdHistory.slice(0, 29)];
    setCmdHistory(nextHistory);
    setHistoryIdx(-1);
    setInputCmd('');

    const out: Omit<TerminalLine, 'id'>[] = [{ type: 'cmd', text: `${promptStr} ${raw}` }];

    // Check against exercise steps
    const matchedStep = exercise.requiredSteps.find((st) =>
      new RegExp(st.expectedPattern, 'i').test(raw)
    );
    if (matchedStep && !completedStepIds.includes(matchedStep.id)) {
      setCompletedStepIds((prev) => [...prev, matchedStep.id]);
    }

    // Command Simulation Engine
    if (lower === 'help' || lower === '?') {
      out.push({
        type: 'info',
        text: 'Supported educational commands: enable, configure terminal, hostname <name>, interface gigabitEthernet 0/0, ip address <ip> <mask>, no shutdown, exit, access-list 100 ..., show ip interface brief, show running-config, show vlan brief, show interfaces trunk, show ip route, show ip ospf neighbor, show spanning-tree, show access-lists',
      });
    } else if (lower === 'enable' || lower === 'en') {
      setDevice((d) => ({ ...d, mode: 'privileged' }));
      out.push({ type: 'success', text: 'Entered Privileged EXEC mode (#). Verification commands unlocked.' });
    } else if (lower === 'configure terminal' || lower === 'conf t') {
      if (device.mode === 'user') {
        out.push({ type: 'error', text: '% Invalid command at ">" user mode. Type "enable" first.' });
      } else {
        setDevice((d) => ({ ...d, mode: 'config' }));
        out.push({ type: 'success', text: 'Enter configuration commands, one per line. End with exit.' });
      }
    } else if (/^hostname\s+([a-zA-Z0-9_-]+)$/i.test(raw)) {
      const match = raw.match(/^hostname\s+([a-zA-Z0-9_-]+)$/i);
      if (device.mode === 'config' || device.mode === 'interface') {
        const newHost = match![1];
        setDevice((d) => ({ ...d, hostname: newHost }));
        out.push({ type: 'success', text: `Device hostname updated to ${newHost}.` });
      } else {
        out.push({ type: 'error', text: '% Must be in global configuration mode (configure terminal).' });
      }
    } else if (/^int(erface)?\s+g(igabitethernet)?\s*0\/0$/i.test(raw)) {
      if (device.mode === 'config' || device.mode === 'interface') {
        setDevice((d) => ({ ...d, mode: 'interface', activeInterface: 'GigabitEthernet0/0' }));
        out.push({ type: 'success', text: 'Entered interface configuration for GigabitEthernet0/0.' });
      } else {
        out.push({ type: 'error', text: '% Must be in global configuration mode (configure terminal).' });
      }
    } else if (/^ip\s+address\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)$/i.test(raw)) {
      const m = raw.match(/^ip\s+address\s+(\d+\.\d+\.\d+\.\d+)\s+(\d+\.\d+\.\d+\.\d+)$/i)!;
      if (device.mode === 'interface') {
        setDevice((d) => ({
          ...d,
          interfaces: {
            ...d.interfaces,
            [d.activeInterface]: { ...d.interfaces[d.activeInterface], ip: m[1], mask: m[2] },
          },
        }));
        out.push({ type: 'success', text: `Assigned IPv4 ${m[1]} ${m[2]} to ${device.activeInterface}.` });
      } else {
        out.push({ type: 'error', text: '% Enter interface mode first (interface gigabitEthernet 0/0).' });
      }
    } else if (/^no\s+shut(down)?$/i.test(raw)) {
      if (device.mode === 'interface') {
        setDevice((d) => ({
          ...d,
          interfaces: {
            ...d.interfaces,
            [d.activeInterface]: { ...d.interfaces[d.activeInterface], up: true },
          },
        }));
        out.push({
          type: 'output',
          text: `%LINK-3-UPDOWN: Interface ${device.activeInterface}, changed state to up`,
        });
      } else {
        out.push({ type: 'error', text: '% Enter interface mode first.' });
      }
    } else if (lower === 'exit' || lower === 'end') {
      setDevice((d) => ({
        ...d,
        mode: lower === 'end' ? 'privileged' : d.mode === 'interface' ? 'config' : 'privileged',
      }));
    } else if (/^access-list\s+\d+\s+.+$/i.test(raw)) {
      if (device.mode === 'config') {
        setDevice((d) => ({ ...d, acls: [...d.acls, raw] }));
        out.push({ type: 'success', text: `Added ACL entry: ${raw}` });
      } else {
        out.push({ type: 'error', text: '% Enter global configuration mode (configure terminal).' });
      }
    } else if (/^(do\s+)?show\s+ip\s+int(erface)?\s+br(ief)?$/i.test(raw)) {
      const rows = Object.entries(device.interfaces)
        .map(([name, info]) => {
          const st = info.up ? 'up                    up' : 'administratively down down';
          return `${name.padEnd(22)} ${info.ip.padEnd(16)} YES manual ${st}`;
        })
        .join('\n');
      out.push({
        type: 'output',
        text: `Interface              IP-Address      OK? Method Status                Protocol\n${rows}`,
      });
    } else if (/^(do\s+)?show\s+(running-config|run)$/i.test(raw)) {
      const intBlocks = Object.entries(device.interfaces)
        .map(
          ([name, info]) =>
            `interface ${name}\n ${info.ip !== 'unassigned' ? `ip address ${info.ip} ${info.mask}` : 'no ip address'}\n ${info.up ? 'no shutdown' : 'shutdown'}`
        )
        .join('\n!\n');
      const aclBlock = device.acls.length > 0 ? `\n!\n${device.acls.join('\n')}` : '';
      out.push({
        type: 'output',
        text: `Building simulated configuration...\n!\nhostname ${device.hostname}\n!\n${intBlocks}${aclBlock}\n!\nend`,
      });
    } else if (/^show\s+vlan(\s+brief)?$/i.test(raw)) {
      out.push({
        type: 'output',
        text: `VLAN Name                             Status    Ports\n1    default                          active    Gi0/2, Gi0/3\n10   SALES                            active    Fa0/1, Fa0/2\n20   ENGINEERING                      active    Fa0/3, Fa0/4\n99   MANAGEMENT                       active    Gi0/1`,
      });
    } else if (/^show\s+int(erfaces)?\s+trunk$/i.test(raw)) {
      out.push({
        type: 'output',
        text: `Port        Mode             Encapsulation  Status        Native vlan\nGi0/1       on               802.1q         trunking      99\n\nPort        Vlans allowed on trunk\nGi0/1       10,20,99`,
      });
    } else if (/^show\s+spanning-tree$/i.test(raw)) {
      out.push({
        type: 'output',
        text: `VLAN0010\n  Spanning tree enabled protocol rstp\n  Root ID    Priority    4106\n             Address     001a.a1b2.c3d4\n             This bridge is the root\nInterface           Role Sts Cost      Prio.Nbr Type\n------------------- ---- --- --------- -------- --------\nGi0/1               Desg FWD 4         128.1    P2p`,
      });
    } else if (/^show\s+ip\s+route$/i.test(raw)) {
      out.push({
        type: 'output',
        text: `Codes: C - connected, L - local, S - static, O - OSPF, B - BGP\n\n      10.0.0.0/8 is variably subnetted, 3 subnets\nC        10.0.12.0/30 is directly connected, GigabitEthernet0/1\nO        10.20.0.0/24 [110/20] via 10.0.12.2, 00:14:12, GigabitEthernet0/1\nS*    0.0.0.0/0 [1/0] via 10.0.12.2`,
      });
    } else if (/^show\s+ip\s+ospf\s+neighbor$/i.test(raw)) {
      out.push({
        type: 'output',
        text: `Neighbor ID     Pri   State           Dead Time   Address         Interface\n10.0.0.2          1   FULL/DR         00:00:34    10.0.12.2       GigabitEthernet0/1`,
      });
    } else if (/^show\s+access-lists$/i.test(raw)) {
      out.push({
        type: 'output',
        text:
          device.acls.length > 0
            ? `Extended IP access list 100\n    ${device.acls.join('\n    ')}`
            : 'No user-configured access lists active yet.',
      });
    } else {
      out.push({
        type: 'error',
        text: `% Unrecognized or unsupported command "${raw}". Check spelling or type "help" / click Step Hint.`,
      });
    }

    appendLines(out);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowUp' && cmdHistory.length > 0) {
      e.preventDefault();
      const next = Math.min(cmdHistory.length - 1, historyIdx + 1);
      setHistoryIdx(next);
      setInputCmd(cmdHistory[next]);
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInputCmd('');
      } else {
        const next = historyIdx - 1;
        setHistoryIdx(next);
        setInputCmd(cmdHistory[next]);
      }
    }
  };

  const nextPendingStep = exercise.requiredSteps.find((s) => !completedStepIds.includes(s.id));

  return (
    <div className="space-y-5">
      {/* Educational Simulator Disclaimer */}
      <div className="p-3.5 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-400 flex items-start gap-2.5 text-xs">
        <Info className="w-4 h-4 shrink-0 mt-0.5" />
        <span>{t.cli.simNotice}</span>
      </div>

      {/* Lab Picker Header */}
      <div className="nm-card flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <select
            value={exercise.id}
            onChange={(e) => openCliLab(e.target.value)}
            aria-label={t.cli.selectLab}
            className="px-3 py-2 rounded-lg border border-[var(--nm-border)] bg-[var(--nm-bg)] text-sm font-medium max-w-full"
          >
            {CLI_EXERCISES.map((ex) => (
              <option key={ex.id} value={ex.id}>
                {pickLang(ex.title, language)} ({ex.difficulty})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowStepHint((h) => !h)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-blue-500/40 text-blue-400 text-xs font-medium"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{t.cli.showHint}</span>
          </button>
          <button
            type="button"
            onClick={() => setLines([])}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{t.cli.clearTerminal}</span>
          </button>
          <button
            type="button"
            onClick={resetLab}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--nm-border)] text-xs font-medium hover:bg-[var(--nm-surface-subtle)]"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>{t.cli.resetLab}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Left: Interactive Terminal Window (Always LTR monospace) */}
        <div className="lg:col-span-2 nm-card p-0 overflow-hidden border border-slate-700 bg-slate-950 text-slate-100" dir="ltr">
          <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-300">
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-cyan-400" />
              <span>{device.hostname} — Simulated IOS Console</span>
            </div>
            <span className="text-slate-400">{device.mode.toUpperCase()} MODE</span>
          </div>

          <div className="p-4 h-80 sm:h-96 overflow-y-auto font-mono text-xs sm:text-sm space-y-1.5">
            {lines.map((line) => (
              <pre
                key={line.id}
                className={`whitespace-pre-wrap break-words font-mono ${
                  line.type === 'cmd'
                    ? 'text-cyan-300 font-semibold'
                    : line.type === 'success'
                      ? 'text-emerald-400'
                      : line.type === 'error'
                        ? 'text-red-400'
                        : line.type === 'info'
                          ? 'text-blue-300'
                          : 'text-slate-200'
                }`}
              >
                {line.text}
              </pre>
            ))}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={handleCommand}
            className="px-4 py-3 bg-slate-900 border-t border-slate-800 flex items-center gap-2 font-mono text-xs sm:text-sm"
          >
            <span className="text-cyan-400 font-bold shrink-0">{getPrompt()}</span>
            <input
              type="text"
              value={inputCmd}
              onChange={(e) => setInputCmd(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={t.cli.terminalPromptHint}
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              className="flex-1 bg-transparent text-white outline-none placeholder:text-slate-500 min-w-0"
            />
            <button
              type="submit"
              className="px-3 py-1 rounded bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-sans font-medium shrink-0"
            >
              Run
            </button>
          </form>
        </div>

        {/* Right: Lab Checklist & Contextual Help */}
        <aside className="nm-card space-y-4">
          <div>
            <h3 className="text-sm font-bold">{pickLang(exercise.title, language)}</h3>
            <p className="text-xs text-[var(--nm-text-muted)] mt-1">
              {pickLang(exercise.scenario, language)}
            </p>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t border-[var(--nm-border)]">
            <span className="font-semibold">{t.cli.completedSteps}</span>
            <span className="font-mono tabular-nums font-bold text-[var(--nm-accent)]">
              {completedStepIds.length} / {exercise.requiredSteps.length}
            </span>
          </div>

          <ul className="space-y-2">
            {exercise.requiredSteps.map((st, idx) => {
              const done = completedStepIds.includes(st.id);
              return (
                <li
                  key={st.id}
                  onClick={() => setInputCmd(st.exampleCommand)}
                  className={`p-2.5 rounded-lg border text-xs cursor-pointer transition-colors ${
                    done
                      ? 'border-emerald-500/40 bg-emerald-500/10'
                      : 'border-[var(--nm-border)] hover:bg-[var(--nm-surface-subtle)]'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-0.5 ${
                        done ? 'text-emerald-500' : 'text-[var(--nm-text-muted)]'
                      }`}
                    />
                    <div>
                      <div className="font-medium">
                        {idx + 1}. {pickLang(st.description, language)}
                      </div>
                      <code className="text-[11px] font-mono text-[var(--nm-secondary)] block mt-0.5">
                        {st.exampleCommand}
                      </code>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>

          {showStepHint && nextPendingStep && (
            <div className="p-3 rounded-lg border border-blue-500/40 bg-blue-500/10 text-blue-400 text-xs">
              {pickLang(nextPendingStep.hint, language)}
            </div>
          )}

          <button
            type="button"
            onClick={() =>
              askAiTutor(
                `Review my Cisco CLI session for "${pickLang(exercise.title, language)}". Recent commands: ${cmdHistory.slice(0, 6).join('; ') || 'none yet'}.`
              )
            }
            className="w-full py-2 px-3 rounded-lg nm-btn-primary text-xs font-medium flex items-center justify-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{t.actions.askAiTutor}</span>
          </button>
        </aside>
      </div>
    </div>
  );
};
