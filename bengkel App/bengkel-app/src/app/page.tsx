import { Header } from "@/components/header";
import { formatRupiah } from "@/lib/utils";
import {
  Users,
  Car,
  ClipboardList,
  Package,
  TrendingUp,
} from "lucide-react";

const stats = [
  { label: "Total Pelanggan", value: "248", icon: Users, color: "bg-blue-500", change: "+12 bulan ini" },
  { label: "Kendaraan Terdaftar", value: "312", icon: Car, color: "bg-green-500", change: "+8 bulan ini" },
  { label: "SPK Hari Ini", value: "14", icon: ClipboardList, color: "bg-[#cc0000]", change: "3 selesai" },
  { label: "Stok Part Menipis", value: "7", icon: Package, color: "bg-orange-500", change: "perlu restock" },
];

const antrian = [
  { nomor: "SPK/250502/1001", pelanggan: "Budi Santoso", kendaraan: "Honda Beat - B 1234 ABC", mekanik: "Agus Triyono", status: "proses" },
  { nomor: "SPK/250502/1002", pelanggan: "Siti Rahayu", kendaraan: "Honda Vario 125 - B 5678 DEF", mekanik: "Rudi Hartono", status: "antri" },
  { nomor: "SPK/250502/1003", pelanggan: "Ahmad Fauzi", kendaraan: "Honda PCX 160 - B 9012 GHI", mekanik: "Dedi Supriadi", status: "selesai" },
  { nomor: "SPK/250502/1004", pelanggan: "Dewi Lestari", kendaraan: "Honda Scoopy - B 3456 JKL", mekanik: "-", status: "antri" },
  { nomor: "SPK/250502/1005", pelanggan: "Hendra Gunawan", kendaraan: "Honda CB150R - B 7890 MNO", mekanik: "Agus Triyono", status: "proses" },
];

const statusConfig = {
  antri: { label: "Antri", color: "bg-yellow-100 text-yellow-700" },
  proses: { label: "Diproses", color: "bg-blue-100 text-blue-700" },
  selesai: { label: "Selesai", color: "bg-green-100 text-green-700" },
  diserahkan: { label: "Diserahkan", color: "bg-gray-100 text-gray-600" },
};

const recentInvoice = [
  { nomor: "INV/2505/0042", pelanggan: "Budi Santoso", total: 285000, status: "lunas" },
  { nomor: "INV/2505/0041", pelanggan: "Rina Wati", total: 1250000, status: "lunas" },
  { nomor: "INV/2505/0040", pelanggan: "Tono Prasetyo", total: 450000, status: "belum" },
  { nomor: "INV/2505/0039", pelanggan: "Maya Sari", total: 175000, status: "lunas" },
];

export default function DashboardPage() {
  return (
    <div className="flex-1">
      <Header title="Dashboard" subtitle="Selamat datang di sistem manajemen AHASS Honda Pasar Minggu" />

      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((s) => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex items-center gap-4">
                <div className={`${s.color} w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon size={22} className="text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                  <p className="text-sm text-gray-500">{s.label}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{s.change}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Antrian SPK */}
          <div className="xl:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                <ClipboardList size={18} className="text-[#cc0000]" />
                Antrian Servis Hari Ini
              </h2>
              <a href="/spk" className="text-sm text-[#cc0000] hover:underline font-medium">Lihat semua</a>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-xs text-gray-500 border-b border-gray-100">
                    <th className="text-left px-5 py-3 font-medium">No SPK</th>
                    <th className="text-left px-5 py-3 font-medium">Pelanggan</th>
                    <th className="text-left px-5 py-3 font-medium">Kendaraan</th>
                    <th className="text-left px-5 py-3 font-medium">Mekanik</th>
                    <th className="text-left px-5 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {antrian.map((row) => {
                    const sc = statusConfig[row.status as keyof typeof statusConfig];
                    return (
                      <tr key={row.nomor} className="hover:bg-gray-50">
                        <td className="px-5 py-3 font-mono text-xs text-gray-600">{row.nomor}</td>
                        <td className="px-5 py-3 font-medium text-gray-800">{row.pelanggan}</td>
                        <td className="px-5 py-3 text-gray-600 text-xs">{row.kendaraan}</td>
                        <td className="px-5 py-3 text-gray-600">{row.mekanik}</td>
                        <td className="px-5 py-3">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${sc.color}`}>{sc.label}</span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Invoice Terbaru */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h2 className="font-semibold text-gray-800 flex items-center gap-2">
                <TrendingUp size={18} className="text-[#cc0000]" />
                Invoice Terbaru
              </h2>
              <a href="/invoice" className="text-sm text-[#cc0000] hover:underline font-medium">Lihat semua</a>
            </div>
            <div className="p-5 space-y-3">
              {recentInvoice.map((inv) => (
                <div key={inv.nomor} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                  <div>
                    <p className="font-medium text-sm text-gray-800">{inv.pelanggan}</p>
                    <p className="text-xs text-gray-500 font-mono">{inv.nomor}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-sm text-gray-800">{formatRupiah(inv.total)}</p>
                    <span className={`text-xs font-medium ${inv.status === "lunas" ? "text-green-600" : "text-red-500"}`}>
                      {inv.status === "lunas" ? "Lunas" : "Belum Bayar"}
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-5 py-3 border-t border-gray-100 bg-gray-50 rounded-b-xl">
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Pendapatan Hari Ini</span>
                <span className="font-bold text-gray-800">{formatRupiah(2160000)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { label: "SPK Baru", href: "/spk/baru", icon: ClipboardList, color: "bg-[#cc0000]" },
            { label: "Tambah Pelanggan", href: "/pelanggan/baru", icon: Users, color: "bg-blue-500" },
            { label: "Cek Stok Part", href: "/spare-parts", icon: Package, color: "bg-orange-500" },
            { label: "Buat Invoice", href: "/invoice/baru", icon: TrendingUp, color: "bg-green-500" },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <a
                key={action.label}
                href={action.href}
                className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col items-center gap-3 hover:shadow-md transition-shadow text-center"
              >
                <div className={`${action.color} w-10 h-10 rounded-xl flex items-center justify-center`}>
                  <Icon size={18} className="text-white" />
                </div>
                <span className="text-sm font-medium text-gray-700">{action.label}</span>
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
