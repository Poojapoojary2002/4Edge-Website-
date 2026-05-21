import * as React from "react";
import * as LucideIcons from "lucide-react";

type IconNode = Array<[tag: string, attrs: Record<string, string | number | undefined>]>;

export type LucideProps = React.SVGProps<SVGSVGElement> & {
  size?: number | string;
  strokeWidth?: number | string;
};

function createLucideIcon(name: string) {
  return LucideIcons[name as keyof typeof LucideIcons];
}

export const ArrowRight = createLucideIcon("ArrowRight");
export const ArrowUpCircle = createLucideIcon("ArrowUpCircle");
export const BadgeCheck = createLucideIcon("BadgeCheck");
export const BarChart3 = createLucideIcon("BarChart3");
export const BookOpen = createLucideIcon("BookOpen");
export const Bot = createLucideIcon("Bot");
export const Briefcase = createLucideIcon("Briefcase");
export const Building2 = createLucideIcon("Building2");
export const ChevronRight = createLucideIcon("ChevronRight");
export const ClipboardCheck = createLucideIcon("ClipboardCheck");
export const Cpu = createLucideIcon("Cpu");
export const Factory = createLucideIcon("Factory");
export const FileCheck = createLucideIcon("FileCheck");
export const FileText = createLucideIcon("FileText");
export const FileX = createLucideIcon("FileX");
export const GalleryVertical = createLucideIcon("GalleryVertical");
export const Gamepad2 = createLucideIcon("Gamepad2");
export const GraduationCap = createLucideIcon("GraduationCap");
export const HeartPulse = createLucideIcon("HeartPulse");
export const Landmark = createLucideIcon("Landmark");
export const Layers3 = createLucideIcon("Layers3");
export const MonitorSmartphone = createLucideIcon("MonitorSmartphone");
export const MousePointerClick = createLucideIcon("MousePointerClick");
export const RefreshCw = createLucideIcon("RefreshCw");
export const ShieldCheck = createLucideIcon("ShieldCheck");
export const Sparkles = createLucideIcon("Sparkles");
export const Users = createLucideIcon("Users");
export const Waypoints = createLucideIcon("Waypoints");
export const Workflow = createLucideIcon("Workflow");
