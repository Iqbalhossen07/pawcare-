import type { SidebarNavItem } from "@/components/DashboardShell";

export const ADMIN_NAV_ITEMS: SidebarNavItem[] = [
  { label: "Overview", icon: "/assets/09355.svg", href: "/dashboard/admin" },
  { label: "User Management", icon: "/assets/47d11.svg", href: "/dashboard/admin?view=users" },
  {
    label: "Rescue Case Management",
    icon: "/assets/ea480.svg",
    href: "/dashboard/admin/rescue-cases",
  },
  {
    label: "Adoption Management",
    icon: "/assets/42ad8.svg",
    href: "/dashboard/admin/adoptions",
  },
  {
    label: "Donation Management",
    icon: "/assets/e04ab.svg",
    href: "/dashboard/admin/donations",
  },
  { label: "Role Management", icon: "/assets/ac294.svg", href: "/dashboard/admin?view=roles" },
  { label: "Reports & Analytics", icon: "/assets/53185.svg", href: "/dashboard/admin?view=analytics" },
  { label: "Notifications", icon: "/assets/e04ab.svg", href: "/dashboard/admin?view=notifications" },
  { label: "Settings", icon: "/assets/ac294.svg", href: "/dashboard/admin?view=settings" },
  { label: "My Profile", icon: "/assets/53185.svg", href: "/dashboard/admin?view=profile" },
];
