"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { Users, Plus, Search, Phone, Mail, MapPin, Edit2, Trash2, Eye } from "lucide-react";
import { formatDateShort } from "@/lib/utils";

const pelangganData = [
  { id: "1", nama: "Budi Santoso", no_telp: "081234567890", email: "budi@email.com", alamat: "Jl. Raya Pasar Minggu No. 12, Jakarta Selatan", kendaraan: 2, created_at: "2024-01-15" },
  { id: "2", nama: "Siti Rahayu", no_telp: "082345678901", email: "siti@email.com", alamat: "Jl. Mampang Prapatan Raya No. 5, Jakarta Selatan", kendaraan: 1, created_at: "2024-02-20" },
  { id: "3", nama: "Ahmad Fauzi", no_telp: "083456789012", email: "", alamat: "Jl. TB Simatupang No. 18, Jakarta Selatan", kendaraan: 1, created_at: "2024-03-10" },
  { id: "4", nama: "Dewi Lestari", no_telp: "084567890123", email: "dewi@email.com", alamat: "Jl. Pancoran No. 7, Jakarta Selatan", kendaraan: 3, created_at: "2024-04-05" },
  { id: "5", nama: "Hendra Gunawan", no_telp: "085678901234", email: "hendra@email.com", alamat: "Jl. Kalibata No. 22, Jakarta Selatan", kendaraan: 1, created_at: "2024-04-18" },
  { id: "6", nama: "Rina Wati", no_telp: "086789012345", email: "rina@email.com", alamat: "Jl. Duren Tiga No. 9, Jakarta Selatan", kendaraan: 2, created_at: "2024-05-01" },
  { id: "7", nama: "Tono Prasetyo", no_telp: "087890123456", email: "", alamat: "Jl. Cilandak No. 14, Jakarta Selatan", kendaraan: 1, created_at: "2024-05-12" },
  { id: "8", nama: "Maya Sari", no_telp: "088901234567", email: "maya@email.com", alamat: "Jl. Fatmawati No. 31, Jakarta Selatan", kendaraan: 1, created_at: "2024-05-20" },
];

export default function PelangganPage() {
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);

  const filtered = pelangganData.filter(
    (p) =>
      p.nama.toLowerCase().includes(search.toLowerCase()) ||
      p.no_telp.includes(search) ||
      (p.email && p.email.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="flex-1">
      <Header title="Data Pelanggan" subtitle="Kelola data pelanggan bengkel" />

      <div className="p-6 space-y-5">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama, telepon, email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] bg-white"
            />
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            Tambah Pelanggan
          </button>
        </div>

        {/* Stats bar */}
        <div className="flex gap-4 text-sm text-gray-600">
          <span className="font-medium text-gray-800">{filtered.length} pelanggan</span>
          <span>•</span>
          <span>{pelangganData.reduce((s, p) => s + p.kendaraan, 0)} kendaraan terdaftar</span>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-xs text-gray-500 border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-5 py-3 font-medium">Nama</th>
                  <th className="text-left px-5 py-3 font-medium">No. Telepon</th>
                  <th className="text-left px-5 py-3 font-medium">Email</th>
                  <th className="text-left px-5 py-3 font-medium">Alamat</th>
                  <th className="text-center px-5 py-3 font-medium">Kendaraan</th>
                  <th className="text-left px-5 py-3 font-medium">Terdaftar</th>
                  <th className="text-center px-5 py-3 font-medium">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                          <span className="text-[#cc0000] font-bold text-xs">{p.nama.charAt(0)}</span>
                        </div>
                        <span className="font-medium text-gray-800">{p.nama}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">
                      <div className="flex items-center gap-1.5">
                        <Phone size={12} className="text-gray-400" />
                        {p.no_telp}
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-gray-600">
                      {p.email ? (
                        <div className="flex items-center gap-1.5">
                          <Mail size={12} className="text-gray-400" />
                          {p.email}
                        </div>
                      ) : (
                        <span className="text-gray-300">-</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-gray-600 max-w-[200px] truncate">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={12} className="text-gray-400 flex-shrink-0" />
                        <span className="truncate">{p.alamat}</span>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 text-center">
                      <span className="bg-blue-100 text-blue-700 px-2.5 py-0.5 rounded-full text-xs font-medium">
                        {p.kendaraan} unit
                      </span>
                    </td>
                    <td className="px-5 py-3.5 text-gray-500 text-xs">{formatDateShort(p.created_at)}</td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center gap-1">
                        <button className="p-1.5 hover:bg-blue-50 rounded-lg text-blue-500" title="Lihat detail">
                          <Eye size={14} />
                        </button>
                        <button className="p-1.5 hover:bg-yellow-50 rounded-lg text-yellow-600" title="Edit">
                          <Edit2 size={14} />
                        </button>
                        <button className="p-1.5 hover:bg-red-50 rounded-lg text-red-500" title="Hapus">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <Users size={36} className="mx-auto mb-2 opacity-30" />
              <p>Tidak ada data pelanggan</p>
            </div>
          )}
        </div>
      </div>

      {/* Modal Tambah Pelanggan */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-lg">Tambah Pelanggan Baru</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="Masukkan nama lengkap" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">No. Telepon *</label>
                <input type="tel" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="08xxxxxxxxxx" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input type="email" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="email@contoh.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Alamat</label>
                <textarea rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] resize-none" placeholder="Alamat lengkap" />
              </div>
            </div>
            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setShowModal(false)} className="px-4 py-2 text-sm text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50">
                Batal
              </button>
              <button className="px-4 py-2 text-sm bg-[#cc0000] text-white rounded-lg hover:bg-red-700 font-medium">
                Simpan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
