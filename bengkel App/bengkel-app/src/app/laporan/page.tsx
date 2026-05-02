"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { BarChart3, TrendingUp, Download, Calendar, DollarSign, Wrench, Package, Users } from "lucide-react";
import { formatRupiah } from "@/lib/utils";

const pendapatanBulanan = [
  { bulan: "Jan", jasa: 8500000, part: 4200000 },
  { bulan: "Feb", jasa: 9200000, part: 4800000 },
  { bulan: "Mar", jasa: 11500000, part: 5600000 },
  { bulan: "Apr", jasa: 10800000, part: 5100000 },
  { bulan: "Mei", jasa: 13200000, part: 6400000 },
];

const topPart = [
  { nama: "Oli Mesin AHM 10W-30", terjual: 124, pendapatan: 8060000 },
  { nama: "Filter Oli Honda Beat", terjual: 86, pendapatan: 2150000 },
  { nama: "Kampas Rem Depan Beat", terjual: 64, pendapatan: 3520000 },
  { nama: "Busi NGK CPR6EA-9", terjual: 58, pendapatan: 2204000 },
  { nama: "Ban Tubeless IRC 80/90-14", terjual: 42, pendapatan: 8190000 },
];

const topMekanik = [
  { nama: "Agus Triyono", spk: 48, pendapatan: 6240000 },
  { nama: "Rudi Hartono", spk: 42, pendapatan: 5460000 },
  { nama: "Dedi Supriadi", spk: 39, pendapatan: 5070000 },
  { nama: "Wahyu Pratama", spk: 35, pendapatan: 4550000 },
];

export default function LaporanPage() {
  const [periode, setPeriode] = useState("bulan-ini");

  const totalJasa = pendapatanBulanan.reduce((s, b) => s + b.jasa, 0);
  const totalPart = pendapatanBulanan.reduce((s, b) => s + b.part, 0);
  const maxBar = Math.max(...pendapatanBulanan.map((b) => b.jasa + b.part));

  return (
    <div className="flex-1">
      <Header title="Laporan" subtitle="Analisis performa dan pendapatan bengkel" />

      <div className="p-6 space-y-6">
        {/* Filter */}
        <div className="flex items-center justify-between">
          <div className="flex gap-2">
            {[
              { value: "hari-ini", label: "Hari Ini" },
              { value: "minggu-ini", label: "Minggu Ini" },
              { value: "bulan-ini", label: "Bulan Ini" },
              { value: "tahun-ini", label: "Tahun Ini" },
            ].map((p) => (
              <button
                key={p.value}
                onClick={() => setPeriode(p.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  periode === p.value
                    ? "bg-[#cc0000] text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:bg-gray-50"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <button className="flex items-center gap-2 border border-gray-200 text-gray-600 px-3 py-1.5 rounded-lg text-sm hover:bg-gray-50">
            <Download size={14} />
            Export Excel
          </button>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            { label: "Total Pendapatan", value: formatRupiah(totalJasa + totalPart), icon: DollarSign, color: "text-green-600", bg: "bg-green-50" },
            { label: "Pendapatan Jasa", value: formatRupiah(totalJasa), icon: Wrench, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Pendapatan Part", value: formatRupiah(totalPart), icon: Package, color: "text-orange-600", bg: "bg-orange-50" },
            { label: "Total SPK", value: "164 unit", icon: Users, color: "text-[#cc0000]", bg: "bg-red-50" },
          ].map((kpi) => {
            const Icon = kpi.icon;
            return (
              <div key={kpi.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
                <div className={`w-10 h-10 ${kpi.bg} rounded-xl flex items-center justify-center mb-3`}>
                  <Icon size={18} className={kpi.color} />
                </div>
                <p className="text-xl font-bold text-gray-800">{kpi.value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{kpi.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          {/* Chart Pendapatan */}
          <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-800 mb-5 flex items-center gap-2">
              <BarChart3 size={18} className="text-[#cc0000]" />
              Grafik Pendapatan 5 Bulan Terakhir
            </h3>
            <div className="flex items-end gap-3 h-48">
              {pendapatanBulanan.map((b) => {
                const total = b.jasa + b.part;
                const heightPct = (total / maxBar) * 100;
                const jasaPct = (b.jasa / total) * 100;
                return (
                  <div key={b.bulan} className="flex-1 flex flex-col items-center gap-2">
                    <div className="text-xs font-medium text-gray-600">{formatRupiah(total)}</div>
                    <div className="w-full rounded-t-lg overflow-hidden flex flex-col-reverse" style={{ height: `${heightPct * 1.6}px` }}>
                      <div className="bg-[#cc0000]" style={{ height: `${jasaPct}%` }} />
                      <div className="bg-orange-300 flex-1" />
                    </div>
                    <span className="text-xs text-gray-500">{b.bulan}</span>
                  </div>
                );
              })}
            </div>
            <div className="flex gap-4 mt-4 text-xs text-gray-500">
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-[#cc0000]" /> Jasa</div>
              <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded-sm bg-orange-300" /> Part</div>
            </div>
          </div>

          {/* Top Mekanik */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp size={18} className="text-[#cc0000]" />
              Performa Mekanik
            </h3>
            <div className="space-y-4">
              {topMekanik.map((m, i) => (
                <div key={m.nama} className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 ${i === 0 ? "bg-yellow-500" : i === 1 ? "bg-gray-400" : "bg-orange-400"}`}>
                    {i + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-gray-800 truncate">{m.nama}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className="bg-[#cc0000] h-1.5 rounded-full" style={{ width: `${(m.spk / topMekanik[0].spk) * 100}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 flex-shrink-0">{m.spk} SPK</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Spare Parts */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
          <div className="px-5 py-4 border-b border-gray-100">
            <h3 className="font-semibold text-gray-800 flex items-center gap-2">
              <Package size={18} className="text-[#cc0000]" />
              Top 5 Spare Part Terlaris
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-50 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">#</th>
                  <th className="text-left px-5 py-3 font-medium">Nama Part</th>
                  <th className="text-right px-5 py-3 font-medium">Terjual</th>
                  <th className="text-right px-5 py-3 font-medium">Pendapatan</th>
                  <th className="text-left px-5 py-3 font-medium">Proporsi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {topPart.map((p, i) => {
                  const maxPend = Math.max(...topPart.map((x) => x.pendapatan));
                  return (
                    <tr key={p.nama} className="hover:bg-gray-50">
                      <td className="px-5 py-3 text-gray-400 font-medium">{i + 1}</td>
                      <td className="px-5 py-3 font-medium text-gray-800">{p.nama}</td>
                      <td className="px-5 py-3 text-right text-gray-600">{p.terjual} pcs</td>
                      <td className="px-5 py-3 text-right font-semibold text-gray-800">{formatRupiah(p.pendapatan)}</td>
                      <td className="px-5 py-3">
                        <div className="w-32 bg-gray-100 rounded-full h-2">
                          <div className="bg-[#cc0000] h-2 rounded-full" style={{ width: `${(p.pendapatan / maxPend) * 100}%` }} />
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
