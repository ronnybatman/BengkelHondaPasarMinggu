"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { Package, Plus, Search, AlertTriangle, Edit2, Trash2, TrendingDown } from "lucide-react";
import { formatRupiah } from "@/lib/utils";

const sparePartData = [
  { id: "1", kode: "OLI-AHM-10W30-1L", nama: "Oli Mesin AHM 10W-30 1 Liter", kategori: "Oli", harga_beli: 45000, harga_jual: 65000, stok: 48, stok_minimum: 20, satuan: "botol" },
  { id: "2", kode: "OLI-AHM-10W30-800", nama: "Oli Mesin AHM 10W-30 800ml", kategori: "Oli", harga_beli: 38000, harga_jual: 55000, stok: 35, stok_minimum: 20, satuan: "botol" },
  { id: "3", kode: "FILTER-OLI-BEAT", nama: "Filter Oli Honda Beat", kategori: "Filter", harga_beli: 15000, harga_jual: 25000, stok: 12, stok_minimum: 15, satuan: "pcs" },
  { id: "4", kode: "BUSI-NGK-CPR6EA", nama: "Busi NGK CPR6EA-9 Honda Vario", kategori: "Busi", harga_beli: 22000, harga_jual: 38000, stok: 24, stok_minimum: 10, satuan: "pcs" },
  { id: "5", kode: "KAMPAS-REM-BEAT-D", nama: "Kampas Rem Depan Honda Beat", kategori: "Rem", harga_beli: 35000, harga_jual: 55000, stok: 8, stok_minimum: 10, satuan: "set" },
  { id: "6", kode: "KAMPAS-REM-BEAT-B", nama: "Kampas Rem Belakang Honda Beat", kategori: "Rem", harga_beli: 30000, harga_jual: 50000, stok: 6, stok_minimum: 10, satuan: "set" },
  { id: "7", kode: "BAN-IRC-80/90-14", nama: "Ban Tubeless IRC 80/90-14", kategori: "Ban", harga_beli: 135000, harga_jual: 195000, stok: 15, stok_minimum: 8, satuan: "pcs" },
  { id: "8", kode: "RANTAI-BEAT", nama: "Rantai Honda Beat Original", kategori: "Transmisi", harga_beli: 85000, harga_jual: 130000, stok: 5, stok_minimum: 5, satuan: "pcs" },
  { id: "9", kode: "AIR-FILTER-VARIO", nama: "Filter Udara Honda Vario 125/160", kategori: "Filter", harga_beli: 28000, harga_jual: 45000, stok: 18, stok_minimum: 10, satuan: "pcs" },
  { id: "10", kode: "KOIL-BEAT", nama: "Koil Pengapian Honda Beat", kategori: "Elektrik", harga_beli: 95000, harga_jual: 145000, stok: 4, stok_minimum: 5, satuan: "pcs" },
];

const kategoriList = ["Semua", "Oli", "Filter", "Busi", "Rem", "Ban", "Transmisi", "Elektrik"];

export default function SparePartsPage() {
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("Semua");
  const [showLow, setShowLow] = useState(false);
  const [showModal, setShowModal] = useState(false);

  const filtered = sparePartData.filter((p) => {
    const matchSearch =
      p.nama.toLowerCase().includes(search.toLowerCase()) ||
      p.kode.toLowerCase().includes(search.toLowerCase());
    const matchKategori = filterKategori === "Semua" || p.kategori === filterKategori;
    const matchLow = !showLow || p.stok <= p.stok_minimum;
    return matchSearch && matchKategori && matchLow;
  });

  const lowStockCount = sparePartData.filter((p) => p.stok <= p.stok_minimum).length;

  return (
    <div className="flex-1">
      <Header title="Stok Spare Parts" subtitle="Kelola inventaris suku cadang" />

      <div className="p-6 space-y-5">
        {lowStockCount > 0 && (
          <div className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3">
            <AlertTriangle size={20} className="text-orange-500 flex-shrink-0" />
            <div className="flex-1">
              <p className="font-medium text-orange-800 text-sm">
                {lowStockCount} part membutuhkan restock segera
              </p>
              <p className="text-orange-600 text-xs mt-0.5">Stok beberapa item sudah di bawah batas minimum</p>
            </div>
            <button
              onClick={() => setShowLow(!showLow)}
              className={`text-sm font-medium px-3 py-1.5 rounded-lg transition-colors ${showLow ? "bg-orange-500 text-white" : "text-orange-600 hover:bg-orange-100"}`}
            >
              {showLow ? "Tampilkan semua" : "Lihat item"}
            </button>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari nama atau kode part..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white"
              />
            </div>
            <select
              value={filterKategori}
              onChange={(e) => setFilterKategori(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none bg-white text-gray-700"
            >
              {kategoriList.map((k) => <option key={k}>{k}</option>)}
            </select>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            Tambah Part
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">Kode</th>
                  <th className="text-left px-5 py-3 font-medium">Nama Part</th>
                  <th className="text-left px-5 py-3 font-medium">Kategori</th>
                  <th className="text-right px-5 py-3 font-medium">Harga Beli</th>
                  <th className="text-right px-5 py-3 font-medium">Harga Jual</th>
                  <th className="text-right px-5 py-3 font-medium">Stok</th>
                  <th className="text-right px-5 py-3 font-medium">Min. Stok</th>
                  <th className="text-center px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((p) => {
                  const isLow = p.stok <= p.stok_minimum;
                  return (
                    <tr key={p.id} className={`hover:bg-gray-50 ${isLow ? "bg-orange-50/30" : ""}`}>
                      <td className="px-5 py-3.5 font-mono text-xs text-gray-500">{p.kode}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center gap-2">
                          {isLow && <TrendingDown size={14} className="text-orange-500 flex-shrink-0" />}
                          <span className={`font-medium ${isLow ? "text-orange-700" : "text-gray-800"}`}>{p.nama}</span>
                        </div>
                      </td>
                      <td className="px-5 py-3.5">
                        <span className="bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs">{p.kategori}</span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-gray-600">{formatRupiah(p.harga_beli)}</td>
                      <td className="px-5 py-3.5 text-right font-medium text-gray-800">{formatRupiah(p.harga_jual)}</td>
                      <td className="px-5 py-3.5 text-right">
                        <span className={`font-bold ${isLow ? "text-orange-600" : "text-gray-800"}`}>
                          {p.stok} {p.satuan}
                        </span>
                      </td>
                      <td className="px-5 py-3.5 text-right text-gray-400">{p.stok_minimum} {p.satuan}</td>
                      <td className="px-5 py-3.5">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 hover:bg-yellow-50 rounded-lg text-yellow-600"><Edit2 size={14} /></button>
                          <button className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={14} /></button>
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

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-lg">Tambah Spare Part</h3>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Part *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Kode Part *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] uppercase" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Kategori</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                  {kategoriList.slice(1).map((k) => <option key={k}>{k}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Harga Beli (Rp)</label>
                <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Harga Jual (Rp)</label>
                <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Stok Awal</label>
                <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="0" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Stok Minimum</label>
                <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="5" />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">Batal</button>
              <button className="px-4 py-2 text-sm bg-[#cc0000] text-white rounded-lg hover:bg-red-700 font-medium">Simpan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
