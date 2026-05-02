"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { ClipboardList, Plus, Search, Filter, Eye, Edit2, Printer } from "lucide-react";
import Link from "next/link";
import { formatDateShort } from "@/lib/utils";

const spkData = [
  { id: "1", nomor: "SPK/250502/1001", pelanggan: "Budi Santoso", kendaraan: "Honda Beat - B 1234 ABC", mekanik: "Agus Triyono", tanggal: "2025-05-02", keluhan: "Ganti oli + tune up", status: "proses", km: 12500 },
  { id: "2", nomor: "SPK/250502/1002", pelanggan: "Siti Rahayu", kendaraan: "Honda Vario 125 - B 5678 DEF", mekanik: "Rudi Hartono", tanggal: "2025-05-02", keluhan: "Rem bunyi, ban bocor", status: "antri", km: 18200 },
  { id: "3", nomor: "SPK/250502/1003", pelanggan: "Ahmad Fauzi", kendaraan: "Honda PCX 160 - B 9012 GHI", mekanik: "Dedi Supriadi", tanggal: "2025-05-02", keluhan: "Servis berkala 6000km", status: "selesai", km: 5600 },
  { id: "4", nomor: "SPK/250502/1004", pelanggan: "Dewi Lestari", kendaraan: "Honda Scoopy - B 3456 JKL", mekanik: "-", tanggal: "2025-05-02", keluhan: "Mesin mati mendadak", status: "antri", km: 24100 },
  { id: "5", nomor: "SPK/250501/0998", pelanggan: "Hendra Gunawan", kendaraan: "Honda CB150R - B 7890 MNO", mekanik: "Agus Triyono", tanggal: "2025-05-01", keluhan: "Karburator bersihkan", status: "diserahkan", km: 9800 },
  { id: "6", nomor: "SPK/250501/0999", pelanggan: "Rina Wati", kendaraan: "Honda Vario 160 - B 2345 PQR", mekanik: "Dedi Supriadi", tanggal: "2025-05-01", keluhan: "Ganti kampas rem depan belakang", status: "diserahkan", km: 3200 },
  { id: "7", nomor: "SPK/250430/0995", pelanggan: "Tono Prasetyo", kendaraan: "Honda Revo X - B 6789 STU", mekanik: "Rudi Hartono", tanggal: "2025-04-30", keluhan: "Servis besar 36000km", status: "selesai", km: 35600 },
];

const statusConfig = {
  antri: { label: "Antri", color: "bg-yellow-100 text-yellow-700" },
  proses: { label: "Diproses", color: "bg-blue-100 text-blue-700" },
  selesai: { label: "Selesai", color: "bg-green-100 text-green-700" },
  diserahkan: { label: "Diserahkan", color: "bg-gray-100 text-gray-600" },
};

const statusList = ["Semua", "antri", "proses", "selesai", "diserahkan"];

export default function SPKPage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const filtered = spkData.filter((s) => {
    const matchSearch =
      s.nomor.toLowerCase().includes(search.toLowerCase()) ||
      s.pelanggan.toLowerCase().includes(search.toLowerCase()) ||
      s.kendaraan.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "Semua" || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const counts = {
    antri: spkData.filter((s) => s.status === "antri").length,
    proses: spkData.filter((s) => s.status === "proses").length,
    selesai: spkData.filter((s) => s.status === "selesai").length,
    diserahkan: spkData.filter((s) => s.status === "diserahkan").length,
  };

  return (
    <div className="flex-1">
      <Header title="Surat Perintah Kerja (SPK)" subtitle="Kelola antrian dan pekerjaan servis" />

      <div className="p-6 space-y-5">
        {/* Status cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { status: "antri", label: "Antri", color: "bg-yellow-50 border-yellow-200", textColor: "text-yellow-700", count: counts.antri },
            { status: "proses", label: "Diproses", color: "bg-blue-50 border-blue-200", textColor: "text-blue-700", count: counts.proses },
            { status: "selesai", label: "Selesai", color: "bg-green-50 border-green-200", textColor: "text-green-700", count: counts.selesai },
            { status: "diserahkan", label: "Diserahkan", color: "bg-gray-50 border-gray-200", textColor: "text-gray-600", count: counts.diserahkan },
          ].map((item) => (
            <button
              key={item.status}
              onClick={() => setFilterStatus(filterStatus === item.status ? "Semua" : item.status)}
              className={`${item.color} border rounded-xl p-4 text-left transition-all ${filterStatus === item.status ? "ring-2 ring-offset-1 ring-[#cc0000]" : "hover:shadow-sm"}`}
            >
              <p className={`text-3xl font-bold ${item.textColor}`}>{item.count}</p>
              <p className="text-sm text-gray-500 mt-1">{item.label}</p>
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nomor SPK, pelanggan, kendaraan..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white"
            />
          </div>
          <Link
            href="/spk/baru"
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            SPK Baru
          </Link>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">No. SPK</th>
                  <th className="text-left px-5 py-3 font-medium">Pelanggan</th>
                  <th className="text-left px-5 py-3 font-medium">Kendaraan</th>
                  <th className="text-left px-5 py-3 font-medium">Keluhan</th>
                  <th className="text-left px-5 py-3 font-medium">Mekanik</th>
                  <th className="text-left px-5 py-3 font-medium">Tanggal</th>
                  <th className="text-right px-5 py-3 font-medium">KM</th>
                  <th className="text-center px-5 py-3 font-medium">Status</th>
                  <th className="text-center px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((s) => {
                  const sc = statusConfig[s.status as keyof typeof statusConfig];
                  return (
                    <tr key={s.id} className="hover:bg-gray-50">
                      <td className="px-5 py-3.5 font-mono text-xs text-gray-700 font-medium">{s.nomor}</td>
                      <td className="px-5 py-3.5 font-medium text-gray-800">{s.pelanggan}</td>
                      <td className="px-5 py-3.5 text-gray-600 text-xs">{s.kendaraan}</td>
                      <td className="px-5 py-3.5 text-gray-600 max-w-[200px]">
                        <span className="line-clamp-1">{s.keluhan}</span>
                      </td>
                      <td className="px-5 py-3.5 text-gray-600">{s.mekanik}</td>
                      <td className="px-5 py-3.5 text-gray-500 text-xs">{formatDateShort(s.tanggal)}</td>
                      <td className="px-5 py-3.5 text-right text-gray-600 text-xs">{s.km.toLocaleString()} km</td>
                      <td className="px-5 py-3.5 text-center">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${sc.color}`}>{sc.label}</span>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500"><Eye size={14} /></button>
                          <button className="p-1.5 hover:bg-yellow-50 rounded-lg text-yellow-600"><Edit2 size={14} /></button>
                          <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"><Printer size={14} /></button>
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
