import { LayoutDashboard, GraduationCap, Network, Newspaper, ListChecks, Users, Dumbbell, ClipboardList, Settings, FolderOpen, TrendingUp, LayoutGrid, FileText, Bell, Workflow, TerminalSquare, type LucideIcon } from 'lucide-react';
import type { UserRole } from '@/lib/roles';

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

// Communities is deliberately NOT here — it moved out of the authenticated dashboard
// shell into its own public route group (src/app/(communities)), linked from the site's
// main nav (see communities-header.tsx) instead of this sidebar.
const STUDENT_NAV: NavItem[] = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/progress', label: 'Progress', icon: TrendingUp },
  { href: '/mocks', label: 'Mock Tests', icon: ClipboardList },
  { href: '/practice', label: 'Practice', icon: Dumbbell },
  { href: '/sql-playground', label: 'SQL Playground', icon: TerminalSquare },
  { href: '/media', label: 'My Media', icon: FolderOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const TEACHER_NAV: NavItem[] = [
  { href: '/teacher', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/progress', label: 'Progress', icon: TrendingUp },
  { href: '/mocks', label: 'Mock Tests', icon: ClipboardList },
  { href: '/practice', label: 'Practice', icon: Dumbbell },
  { href: '/sql-playground', label: 'SQL Playground', icon: TerminalSquare },
  { href: '/media', label: 'My Media', icon: FolderOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
];

const ADMIN_NAV: NavItem[] = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/curriculum', label: 'Curriculum & Exams', icon: GraduationCap },
  { href: '/admin/curriculum/graph', label: 'Syllabus Graph', icon: Network },
  { href: '/admin/questions', label: 'Question Bank', icon: ListChecks },
  { href: '/admin/blog', label: 'Blog', icon: Newspaper },
  { href: '/admin/page-cards', label: 'Page Cards', icon: LayoutGrid },
  { href: '/admin/sample-papers', label: 'Sample Papers', icon: FileText },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell },
  { href: '/admin/mind-maps', label: 'Mind Maps', icon: Workflow },
  { href: '/mocks', label: 'Mock Tests', icon: ClipboardList },
  { href: '/admin/users', label: 'User Management', icon: Users },
  { href: '/practice', label: 'Practice', icon: Dumbbell },
  { href: '/sql-playground', label: 'SQL Playground', icon: TerminalSquare },
  { href: '/media', label: 'My Media', icon: FolderOpen },
  { href: '/settings', label: 'Settings', icon: Settings },
];

// One role-aware config driving a single shell component, instead of three duplicated
// sidebar components (admin/student/teacher) each hand-maintaining their own link list.
export const NAV_BY_ROLE: Record<UserRole, NavItem[]> = {
  STUDENT: STUDENT_NAV,
  TEACHER: TEACHER_NAV,
  ADMIN: ADMIN_NAV,
  SUPER_ADMIN: ADMIN_NAV,
};
