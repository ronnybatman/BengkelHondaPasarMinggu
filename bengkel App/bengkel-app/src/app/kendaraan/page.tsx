"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { Car, Plus, Search, Edit2, Trash2, Eye } from "lucide-react";

const kendaraanData = [
  { id: "1", no_polisi: "B 1234 ABC", merk: "Honda", tipe: "Beat Street", tahun: 2022, warna: "Hitam", no_rangka: "MH1JFP119NK000123", pelanggan: "Budi Santoso", km: 12500 },
  { id: "2", no_polisi: "B 5678 DEF", merk: "Honda", tipe: "Vario 125", tahun: 2021, warna: "Biru", no_rangka: "MH1JFZ115MK000456", pelanggan: "Siti Rahayu", km: 18200 },
  { id: "3", no_polisi: "B 9012 GHI", merk: "Honda", tipe: "PCX 160", tahun: 2023, warna: "Abu-abu", no_rangka: "MH1KF7119PK000789", pelanggan: "Ahmad Fauzi", km: 5600 },
  { id: "4", no_polisi: "B 3456 JKL", merk: "Honda", tipe: "Scoopy", tahun: 2020, warna: "Putih", no_rangka: "MH1JF9113LK000234", pelanggan: "Dewi Lestari", km: 24100 },
  { id: "5", no_polisi: "B 7890 MNO", merk: "Honda", tipe: "CB150R", tahun: 2022, warna: "Merah", no_rangka: "MH1KC1111NK000567", pelanggan: "Hendra Gunawan", km: 9800 },
  { id: "6", no_polisi: "B 2345 PQR", merk: "Honda", tipe: "Vario 160", tahun: 2023, warna: "Hitam", no_rangka: "MH1KF5117PK000890", pelanggan: "Rina Wati", km: 3200 },
  { id: "7", no_polisi: "B 6789 STU", merk: "Honda", tipe: "Revo X", tahun: 2019, warna: "Merah Putih", no_rangka: "MH1JB5119KK000345", pelanggan: "Tono Prasetyo", km: 35600 },
];

const tipeList = ["Semua Tipe", "Beat Street", "Vario 125", "Vario 160", "PCX 160", "Scoopy", "CB150R", "Revo X"];

export default function KendaraanPage() {
  const [search, setSearch] = useState("");
  const [filterTipe, setFilterTipe] = useState("Semua Tipe");
  const [showModal, setShowModal] = useState(false);

  const filtered = kendaraanData.filter((k) => {
    const matchSearch =
      k.no_polisi.toLowerCase().includes(search.toLowerCase()) ||
      k.tipe.toLowerCase().includes(search.toLowerCase()) ||
      k.pelanggan.toLowerCase().includes(search.toLowerCase());
    const matchTipe = filterTipe === "Semua Tipe" || k.tipe === filterTipe;
    return matchSearch && matchTipe;
  });

  return (
    <div className="flex-1">
      <Header title="Data Kendaraan" subtitle="Kelola data kendaraan pelanggan" />

      <div className="p-6 space-y-5">
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="flex gap-3 flex-1">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Cari no. polisi, tipe, pelanggan..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white"
              />
            </div>
            <select
              value={filterTipe}
              onChange={(e) => setFilterTipe(e.target.value)}
              className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white text-gray-700"
            >
              {tipeList.map((t) => <option key={t}>{t}</option>)}
            </select>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            Tambah Kendaraan
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">No. Polisi</th>
                  <th className="text-left px-5 py-3 font-medium">Tipe</th>
                  <th className="text-left px-5 py-3 font-medium">Tahun</th>
                  <th className="text-left px-5 py-3 font-medium">Warna</th>
                  <th className="text-left px-5 py-3 font-medium">No. Rangka</th>
                  <th className="text-left px-5 py-3 font-medium">Pemilik</th>
                  <th className="text-right px-5 py-3 font-medium">KM Terakhir</th>
                  <th className="text-center px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((k) => (
                  <tr key={k.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Car size={14} className="text-green-600" />
                        </div>
                        <span className="font-bold text-gray-800 tracking-wide">{k.no_polisi}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5">
                      <div>
                        <p className="font-medium text-gray-800">{k.tipe}</p>
                        <p className="text-xs text-gray-400">{k.merk}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">{k.tahun}</td>
                    <td className="px-5 py-3.5 text-gray-600">{k.warna}</td>
                    <td className="px-5 py-3.5 font-mono text-xs text-gray-500">{k.no_rangka}</td>
                    <td className="px-5 py-3.5 text-gray-700 font-medium">{k.pelanggan}</td>
                    <td className="px-5 py-3.5 text-right text-gray-600">{k.km.toLocaleString("id-ID")} km</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500"><Eye size={14} /></button>
                        <button className="p-1.5 hover:bg-yellow-50 rounded-lg text-yellow-600"><Edit2 size={14} /></button>
                        <button className="p-1.5 hover:bg-red-50 rounded-lg text-red-500"><Trash2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Car size={36} className="mx-auto mb-2 opacity-30" />
              <p>Tidak ada data kendaraan</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-lg">Tambah Kendaraan Baru</h3>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Pemilik (Pelanggan) *</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                  <option>Pilih pelanggan...</option>
                  <option>Budi Santoso</option>
                  <option>Siti Rahayu</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">No. Polisi *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] uppercase" placeholder="B 1234 ABC" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tipe *</label>
                <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                  <option>Pilih tipe...</option>
                  {tipeList.slice(1).map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Tahun</label>
                <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="2023" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Warna</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="Hitam" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">No. Rangka</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] uppercase font-mono text-xs" placeholder="MH1..." />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">No. Mesin</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] font-mono text-xs" placeholder="JFP1..." />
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
