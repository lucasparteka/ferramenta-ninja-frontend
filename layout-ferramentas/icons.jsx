// Minimal inline icons used across the tools.
const Icon = ({ d, size = 14, fill = false, sw = 1.6, children }) => (
  <svg className="ic" style={{ width: size, height: size, strokeWidth: sw }} viewBox="0 0 24 24" aria-hidden="true">
    {children || <path d={d} fill={fill ? 'currentColor' : 'none'} />}
  </svg>
);

const Icons = {
  Diff: (p) => <Icon {...p}><path d="M9 4v16M15 4v16"/><path d="M5 8h2M5 12h2M5 16h2M17 8h2M17 12h2M17 16h2"/></Icon>,
  Json: (p) => <Icon {...p}><path d="M9 4c-3 0-3 4-3 4s0 4-3 4c3 0 3 4 3 4s0 4 3 4"/><path d="M15 4c3 0 3 4 3 4s0 4 3 4c-3 0-3 4-3 4s0 4-3 4"/></Icon>,
  Dice: (p) => <Icon {...p}><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1" fill="currentColor"/><circle cx="15.5" cy="15.5" r="1" fill="currentColor"/><circle cx="12" cy="12" r="1" fill="currentColor"/></Icon>,
  Copy: (p) => <Icon {...p}><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 0 1 2-2h9"/></Icon>,
  Check: (p) => <Icon {...p}><path d="M5 12l4 4 10-10"/></Icon>,
  X: (p) => <Icon {...p}><path d="M6 6l12 12M18 6l-12 12"/></Icon>,
  Play: (p) => <Icon {...p} sw={0}><path d="M7 4l13 8-13 8z" fill="currentColor"/></Icon>,
  Search: (p) => <Icon {...p}><circle cx="11" cy="11" r="6"/><path d="M20 20l-4-4"/></Icon>,
  Settings: (p) => <Icon {...p}><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1"/></Icon>,
  Shuffle: (p) => <Icon {...p}><path d="M3 6h3l12 12h3M21 6h-3L6 18H3M16 3l5 3-5 3M16 21l5-3-5-3"/></Icon>,
  Plus: (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>,
  Minus: (p) => <Icon {...p}><path d="M5 12h14"/></Icon>,
  ArrowDown: (p) => <Icon {...p}><path d="M12 5v14M6 13l6 6 6-6"/></Icon>,
  ArrowRight: (p) => <Icon {...p}><path d="M5 12h14M13 6l6 6-6 6"/></Icon>,
  ArrowLeftRight: (p) => <Icon {...p}><path d="M8 5l-5 5 5 5M3 10h13M16 19l5-5-5-5M21 14H8"/></Icon>,
  Tree: (p) => <Icon {...p}><path d="M6 4v16M6 8h6M6 14h6M12 8h6M12 14h6"/></Icon>,
  Eye: (p) => <Icon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></Icon>,
  Trash: (p) => <Icon {...p}><path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/></Icon>,
  Upload: (p) => <Icon {...p}><path d="M12 16V4M6 10l6-6 6 6"/><path d="M4 20h16"/></Icon>,
  Download: (p) => <Icon {...p}><path d="M12 4v12M6 12l6 6 6-6"/><path d="M4 20h16"/></Icon>,
  Bolt: (p) => <Icon {...p}><path d="M13 3L4 14h6l-1 7 9-11h-6z"/></Icon>,
  Crown: (p) => <Icon {...p}><path d="M3 7l4 4 5-7 5 7 4-4-2 13H5z"/></Icon>,
  Hash: (p) => <Icon {...p}><path d="M5 9h14M5 15h14M10 4l-2 16M16 4l-2 16"/></Icon>,
  Users: (p) => <Icon {...p}><circle cx="9" cy="8" r="3"/><path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6"/><circle cx="17" cy="9" r="2.5"/><path d="M14.5 14.5c1-.3 1.6-.5 2.5-.5 2.8 0 5 2 5 5"/></Icon>,
  History: (p) => <Icon {...p}><path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v4h4"/><path d="M12 7v5l3 2"/></Icon>,
  Chevron: (p) => <Icon {...p}><path d="M9 6l6 6-6 6"/></Icon>,
  Dot: (p) => <Icon {...p}><circle cx="12" cy="12" r="3" fill="currentColor"/></Icon>,
  Star: (p) => <Icon {...p}><path d="M12 3l2.7 6 6.3.5-4.8 4.2 1.5 6.3L12 17l-5.7 3 1.5-6.3L3 9.5 9.3 9z"/></Icon>,
  Lock: (p) => <Icon {...p}><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></Icon>,
  Refresh: (p) => <Icon {...p}><path d="M3 12a9 9 0 0 1 15-6.7L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-15 6.7L3 16"/><path d="M3 21v-5h5"/></Icon>,
  Sun: (p) => <Icon {...p}><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></Icon>,
  Moon: (p) => <Icon {...p}><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></Icon>,
  Coffee: (p) => <Icon {...p}><path d="M5 8h12v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8z"/><path d="M17 10h2a2 2 0 0 1 0 4h-2"/><path d="M8 3v2M11 3v2M14 3v2"/></Icon>,
  Power: (p) => <Icon {...p}><path d="M12 4v8"/><path d="M7.5 6.5a7 7 0 1 0 9 0"/></Icon>,
  Eye2: (p) => <Icon {...p}><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></Icon>,
  EyeOff: (p) => <Icon {...p}><path d="M3 3l18 18"/><path d="M10.6 6.1A10 10 0 0 1 12 6c6.5 0 10 6 10 6a17 17 0 0 1-3 3.7"/><path d="M6.7 6.7A17 17 0 0 0 2 12s3.5 6 10 6c1.6 0 3-.3 4.3-.9"/></Icon>,
  Calendar: (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 9h18"/><path d="M8 3v4M16 3v4"/></Icon>,
  Clock: (p) => <Icon {...p}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></Icon>,
  Car: (p) => <Icon {...p}><path d="M5 17v-4l2-5h10l2 5v4"/><path d="M3 17h18"/><circle cx="7.5" cy="17.5" r="1.5"/><circle cx="16.5" cy="17.5" r="1.5"/></Icon>,
  Sparkle: (p) => <Icon {...p}><path d="M12 3v6M12 15v6M3 12h6M15 12h6"/></Icon>,
  Filter: (p) => <Icon {...p}><path d="M3 5h18l-7 9v5l-4 2v-7z"/></Icon>,
  Play2: (p) => <Icon {...p}><polygon points="6 4 20 12 6 20 6 4" fill="currentColor" stroke="none"/></Icon>,
  Pause: (p) => <Icon {...p}><rect x="6" y="4" width="4" height="16" fill="currentColor" stroke="none"/><rect x="14" y="4" width="4" height="16" fill="currentColor" stroke="none"/></Icon>,
  Stop: (p) => <Icon {...p}><rect x="5" y="5" width="14" height="14" rx="2" fill="currentColor" stroke="none"/></Icon>,
  Battery: (p) => <Icon {...p}><rect x="2" y="8" width="18" height="8" rx="1.5"/><path d="M22 11v2"/><rect x="4" y="10" width="10" height="4" fill="currentColor" stroke="none"/></Icon>,
  Briefcase: (p) => <Icon {...p}><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 13h18"/></Icon>,
  Plus2: (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>,
  Maximize: (p) => <Icon {...p}><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></Icon>,
};

window.Icon = Icon;
window.Icons = Icons;
