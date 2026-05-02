"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Users,
  Car,
  ClipboardList,
  Package,
  Wrench,
  FileText,
  BarChart3,
  ChevronRight,
} from "lucide-react";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/pelanggan", label: "Pelanggan", icon: Users },
  { href: "/kendaraan", label: "Kendaraan", icon: Car },
  { href: "/spk", label: "Servis (SPK)", icon: ClipboardList },
  { href: "/spare-parts", label: "Spare Parts", icon: Package },
  { href: "/mekanik", label: "Mekanik", icon: Wrench },
  { href: "/invoice", label: "Invoice", icon: FileText },
  { href: "/laporan", label: "Laporan", icon: BarChart3 },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 h-screen w-60 bg-[#cc0000] text-white flex flex-col z-30 shadow-xl">
      <div className="px-5 py-6 border-b border-red-700">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center flex-shrink-0">
            <span className="text-[#cc0000] font-black text-xs">H</span>
          </div>
          <div>
            <p className="font-bold text-sm leading-tight">AHASS Honda</p>
            <p className="text-red-200 text-xs leading-tight">Pasar Minggu</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 py-4 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-5 py-3 text-sm font-medium transition-all group",
                active
                  ? "bg-white/20 text-white"
                  : "text-red-100 hover:bg-white/10 hover:text-white"
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <span className="flex-1">{item.label}</span>
              {active && <ChevronRight size={14} className="flex-shrink-0" />}
            </Link>
          );
        })}
      </nav>

      <div className="px-5 py-4 border-t border-red-700 text-xs text-red-200">
        <p>v1.0.0 &copy; 2025</p>
        <p>Bengkel Honda Pasar Minggu</p>
      </div>
    </aside>
  );
}
