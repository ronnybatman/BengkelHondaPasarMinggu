"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { Wrench, Plus, Phone, CheckCircle, XCircle, Edit2, Trash2 } from "lucide-react";

const mekanikData = [
  { id: "1", nama: "Agus Triyono", no_telp: "081234001001", spesialisasi: "Mesin & Tune Up", aktif: true, spk_bulan: 48, rating: 4.8 },
  { id: "2", nama: "Rudi Hartono", no_telp: "081234001002", spesialisasi: "Kelistrikan & Injeksi", aktif: true, spk_bulan: 42, rating: 4.7 },
  { id: "3", nama: "Dedi Supriadi", no_telp: "081234001003", spesialisasi: "Kaki-kaki & Rem", aktif: true, spk_bulan: 39, rating: 4.6 },
  { id: "4", nama: "Wahyu Pratama", no_telp: "081234001004", spesialisasi: "Servis Berkala", aktif: true, spk_bulan: 35, rating: 4.5 },
  { id: "5", nama: "Eko Susanto", no_telp: "081234001005", spesialisasi: "Servis Umum", aktif: false, spk_bulan: 0, rating: 4.3 },
];

export default function MekanikPage() {
  const [showModal, setShowModal] = useState(false);

  const aktif = mekanikData.filter((m) => m.aktif);
  const nonAktif = mekanikData.filter((m) => !m.aktif);

  return (
    <div className="flex-1">
      <Header title="Data Mekanik" subtitle="Kelola data teknisi bengkel" />

      <div className="p-6 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-4 text-sm text-gray-600">
            <span><strong className="text-gray-800">{aktif.length}</strong> mekanik aktif</span>
            <span>•</span>
            <span><strong className="text-gray-800">{nonAktif.length}</strong> tidak aktif</span>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-[#cc0000] text-white px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-red-700 transition-colors"
          >
            <Plus size={16} />
            Tambah Mekanik
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {mekanikData.map((m) => (
            <div key={m.id} className={`bg-white rounded-xl border shadow-sm overflow-hidden ${m.aktif ? "border-gray-100" : "border-gray-200 opacity-60"}`}>
              <div className={`h-2 ${m.aktif ? "bg-[#cc0000]" : "bg-gray-300"}`} />
              <div className="p-5">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold text-lg ${m.aktif ? "bg-[#cc0000]" : "bg-gray-400"}`}>
                      {m.nama.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{m.nama}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                        <Phone size={10} />
                        {m.no_telp}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    {m.aktif
                      ? <CheckCircle size={16} className="text-green-500" />
                      : <XCircle size={16} className="text-gray-400" />}
                    <span className={`text-xs font-medium ${m.aktif ? "text-green-600" : "text-gray-400"}`}>
                      {m.aktif ? "Aktif" : "Non-aktif"}
                    </span>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-3 mb-3">
                  <div className="flex items-center gap-2">
                    <Wrench size={14} className="text-[#cc0000]" />
                    <span className="text-sm text-gray-700">{m.spesialisasi}</span>
                  </div>
                </div>

                {m.aktif && (
                  <div className="grid grid-cols-2 gap-3 text-center mb-3">
                    <div>
                      <p className="text-xl font-bold text-gray-800">{m.spk_bulan}</p>
                      <p className="text-xs text-gray-500">SPK bulan ini</p>
                    </div>
                    <div>
                      <p className="text-xl font-bold text-gray-800">{m.rating}</p>
                      <p className="text-xs text-gray-500">Rating ★</p>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 pt-3 border-t border-gray-100">
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs text-yellow-600 hover:bg-yellow-50 rounded-lg border border-yellow-200 font-medium">
                    <Edit2 size={12} /> Edit
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-1.5 py-1.5 text-xs text-red-500 hover:bg-red-50 rounded-lg border border-red-200 font-medium">
                    <Trash2 size={12} /> Hapus
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl">
            <div className="px-6 py-5 border-b border-gray-100">
              <h3 className="font-semibold text-gray-800 text-lg">Tambah Mekanik</h3>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Nama Lengkap *</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">No. Telepon</label>
                <input type="tel" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="08xxxxxxxxxx" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Spesialisasi</label>
                <input type="text" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="Contoh: Mesin & Tune Up" />
              </div>
              <div className="flex items-center gap-3">
                <input type="checkbox" id="aktif" defaultChecked className="w-4 h-4 accent-[#cc0000]" />
                <label htmlFor="aktif" className="text-sm text-gray-700">Mekanik aktif</label>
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
