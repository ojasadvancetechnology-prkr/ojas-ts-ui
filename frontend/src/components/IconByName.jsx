import {
  Activity, BarChart3, BrainCircuit, CalendarCheck, CircuitBoard, ClipboardList, Cloud,
  Cog, Cpu, Eye, FlaskConical, Gauge, Globe, HardDrive, Layers, Lock, MonitorSmartphone,
  Network, Radio, ScanSearch, Server, ShieldCheck, SlidersHorizontal, TrendingUp, Users,
  Wallet, Wifi, Zap, Bot, Factory, Boxes, Microscope,
} from "lucide-react";

// String -> icon map so page content can stay in plain data files.
const ICONS = {
  Activity, BarChart3, BrainCircuit, CalendarCheck, CircuitBoard, ClipboardList, Cloud,
  Cog, Cpu, Eye, FlaskConical, Gauge, Globe, HardDrive, Layers, Lock, MonitorSmartphone,
  Network, Radio, ScanSearch, Server, ShieldCheck, SlidersHorizontal, TrendingUp, Users,
  Wallet, Wifi, Zap, Bot, Factory, Boxes, Microscope,
};

export default function IconByName({ name, size = 20, strokeWidth = 1.6 }) {
  const Cmp = ICONS[name] || Cpu;
  return <Cmp size={size} strokeWidth={strokeWidth} aria-hidden="true" />;
}
