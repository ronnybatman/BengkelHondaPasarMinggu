"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { FileText, Plus, Search, Printer, CheckCircle, Clock, Eye } from "lucide-react";
import Link from "next/link";
import { formatRupiah, formatDateShort } from "@/lib/utils";

const invoiceData = [
  { id: "1", nomor: "INV/2505/0042", spk: "SPK/250502/1001", pelanggan: "Budi Santoso", kendaraan: "B 1234 ABC", tanggal: "2025-05-02", total: 285000, status_bayar: "lunas", metode: "Cash" },
  { id: "2", nomor: "INV/2505/0041", spk: "SPK/250501/0998", pelanggan: "Rina Wati", kendaraan: "B 2345 PQR", tanggal: "2025-05-01", total: 1250000, status_bayar: "lunas", metode: "Transfer BCA" },
  { id: "3", nomor: "INV/2505/0040", spk: "SPK/250430/0995", pelanggan: "Tono Prasetyo", kendaraan: "B 6789 STU", tanggal: "2025-04-30", total: 450000, status_bayar: "belum", metode: null },
  { id: "4", nomor: "INV/2505/0039", spk: "SPK/250430/0994", pelanggan: "Maya Sari", kendaraan: "B 4567 VWX", tanggal: "2025-04-30", total: 175000, status_bayar: "lunas", metode: "Cash" },
  { id: "5", nomor: "INV/2505/0038", spk: "SPK/250429/0990", pelanggan: "Hendra Gunawan", kendaraan: "B 7890 MNO", tanggal: "2025-04-29", total: 685000, status_bayar: "lunas", metode: "QRIS" },
  { id: "6", nomor: "INV/2505/0037", spk: "SPK/250429/0989", pelanggan: "Dewi Lestari", kendaraan: "B 3456 JKL", tanggal: "2025-04-29", total: 320000, status_bayar: "belum", metode: null },
];

export default function InvoicePage() {
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("Semua");

  const filtered = invoiceData.filter((inv) => {
    const matchSearch =
      inv.nomor.toLowerCase().includes(search.toLowerCase()) ||
      inv.pelanggan.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "Semua" || inv.status_bayar === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalLunas = invoiceData.filter((i) => i.status_bayar === "lunas").reduce((s, i) => s + i.total, 0);
  const totalBelum = invoiceData.filter((i) => i.status_bayar === "belum").reduce((s, i) => s + i.total, 0);

  return (
    <div className="flex-1">
      <Header title="Invoice" subtitle="Kelola tagihan dan pembayaran" />

      <div className="p-6 space-y-5">
        {/* Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <p className="text-sm text-gray-500 mb-1">Total Invoice</p>
            <p className="text-2xl font-bold text-gray-800">{invoiceData.length}</p>
            <p className="text-xs text-gray-400">{formatRupiah(totalLunas + totalBelum)}</p>
          </div>
          <div className="bg-green-50 rounded-xl border border-green-100 shadow-sm p-5">
            <p className="text-sm text-green-600 mb-1">Sudah Lunas</p>
            <p className="text-2xl font-bold text-green-700">{invoiceData.filter((i) => i.status_bayar === "lunas").length}</p>
            <p className="text-xs text-green-500">{formatRupiah(totalLunas)}</p>
          </div>
          <div className="bg-red-50 rounded-xl border border-red-100 shadow-sm p-5">
            <p className="text-sm text-red-500 mb-1">Belum Bayar</p>
            <p className="text-2xl font-bold text-red-600">{invoiceData.filter((i) => i.status_bayar === "belum").length}</p>
            <p className="text-xs text-red-400">{formatRupiah(totalBelum)}</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nomor invoice, pelanggan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none bg-white text-gray-700"
            >
              <option>Semua</option>
              <option value="lunas">Lunas</option>
              <option value="belum">Belum Bayar</option>
            </select>
          </div>
          <Link
            href="/invoice/baru"
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            Buat Invoice
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">No. Invoice</th>
                  <th className="text-left px-5 py-3 font-medium">No. SPK</th>
                  <th className="text-left px-5 py-3 font-medium">Pelanggan</th>
                  <th className="text-left px-5 py-3 font-medium">Kendaraan</th>
                  <th className="text-left px-5 py-3 font-medium">Tanggal</th>
                  <th className="text-right px-5 py-3 font-medium">Total</th>
                  <th className="text-left px-5 py-3 font-medium">Metode</th>
                  <th className="text-center px-5 py-3 font-medium">Status</th>
                  <th className="text-center px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5 font-mono text-xs font-medium text-gray-700">{inv.nomor}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-gray-500">{inv.spk}</td>
                    <td className="px-5 py-3.5 font-medium text-gray-800">{inv.pelanggan}</td>
                    <td className="px-5 py-3.5 text-gray-600">{inv.kendaraan}</td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{formatDateShort(inv.tanggal)}</td>
                    <td className="px-5 py-3.5 text-right font-semibold text-gray-800">{formatRupiah(inv.total)}</td>
                    <td className="px-5 py-3.5 text-gray-600">{inv.metode || <span className="text-gray-300">-</span>}</td>
                    <td className="px-5 py-3.5 text-center">
                      {inv.status_bayar === "lunas" ? (
                        <span className="flex items-center justify-center gap-1 text-xs font-medium text-green-600">
                          <CheckCircle size={12} /> Lunas
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-1 text-xs font-medium text-red-500">
                          <Clock size={12} /> Belum Bayar
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500"><Eye size={14} /></button>
                        <button className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-500"><Printer size={14} /></button>
                        {inv.status_bayar === "belum" && (
                          <button className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded-lg hover:bg-green-200 font-medium">
                            Bayar
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
