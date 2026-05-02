"use client";

import { Header } from "@/components/header";
import { useState } from "react";
import { Plus, Trash2, ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import { generateNomorSPK, formatRupiah } from "@/lib/utils";

interface Item {
  id: number;
  tipe: "jasa" | "part";
  nama: string;
  qty: number;
  harga: number;
}

const nomorSPK = generateNomorSPK();

export default function SPKBaruPage() {
  const [items, setItems] = useState<Item[]>([
    { id: 1, tipe: "jasa", nama: "Biaya Servis", qty: 1, harga: 50000 },
  ]);

  const addItem = (tipe: "jasa" | "part") => {
    setItems((prev) => [...prev, { id: Date.now(), tipe, nama: "", qty: 1, harga: 0 }]);
  };

  const removeItem = (id: number) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateItem = (id: number, field: keyof Item, value: string | number) => {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, [field]: value } : i)));
  };

  const totalJasa = items.filter((i) => i.tipe === "jasa").reduce((s, i) => s + i.qty * i.harga, 0);
  const totalPart = items.filter((i) => i.tipe === "part").reduce((s, i) => s + i.qty * i.harga, 0);
  const total = totalJasa + totalPart;

  return (
    <div className="flex-1">
      <Header title="SPK Baru" subtitle={`No. SPK: ${nomorSPK}`} />

      <div className="p-6 max-w-4xl space-y-6">
        <Link href="/spk" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-700">
          <ArrowLeft size={16} /> Kembali ke daftar SPK
        </Link>

        {/* Data Kendaraan & Pelanggan */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Data Kendaraan & Pelanggan</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Pelanggan *</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                <option>Pilih pelanggan...</option>
                <option>Budi Santoso</option>
                <option>Siti Rahayu</option>
                <option>Ahmad Fauzi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Kendaraan *</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                <option>Pilih kendaraan...</option>
                <option>Honda Beat - B 1234 ABC</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Mekanik</label>
              <select className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]">
                <option>Pilih mekanik...</option>
                <option>Agus Triyono</option>
                <option>Rudi Hartono</option>
                <option>Dedi Supriadi</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">KM Masuk</label>
              <input type="number" className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000]" placeholder="0" />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Keluhan / Permintaan *</label>
              <textarea rows={3} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] resize-none" placeholder="Deskripsi keluhan atau permintaan servis..." />
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Diagnosa Awal</label>
              <textarea rows={2} className="w-full border border-gray-200 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[#cc0000] resize-none" placeholder="Catatan diagnosa mekanik..." />
            </div>
          </div>
        </div>

        {/* Items Jasa & Part */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <h3 className="font-semibold text-gray-800 mb-4">Rincian Pekerjaan & Suku Cadang</h3>

          <div className="space-y-2 mb-4">
            {items.length === 0 && (
              <p className="text-center text-gray-400 py-8 text-sm">Belum ada item. Tambahkan jasa atau spare part.</p>
            )}
            {items.map((item) => (
              <div key={item.id} className={`flex gap-3 p-3 rounded-lg border ${item.tipe === "jasa" ? "bg-blue-50 border-blue-100" : "bg-orange-50 border-orange-100"}`}>
                <span className={`text-xs font-semibold px-2 py-1 rounded flex-shrink-0 self-start mt-0.5 ${item.tipe === "jasa" ? "bg-blue-200 text-blue-700" : "bg-orange-200 text-orange-700"}`}>
                  {item.tipe === "jasa" ? "JASA" : "PART"}
                </span>
                <input
                  type="text"
                  value={item.nama}
                  onChange={(e) => updateItem(item.id, "nama", e.target.value)}
                  className="flex-1 border border-white/50 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                  placeholder={item.tipe === "jasa" ? "Nama pekerjaan..." : "Nama spare part..."}
                />
                <input
                  type="number"
                  value={item.qty}
                  onChange={(e) => updateItem(item.id, "qty", parseInt(e.target.value) || 1)}
                  className="w-16 border border-white/50 rounded-lg px-2 py-2 text-sm text-center bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                  min="1"
                />
                <input
                  type="number"
                  value={item.harga}
                  onChange={(e) => updateItem(item.id, "harga", parseInt(e.target.value) || 0)}
                  className="w-28 border border-white/50 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                  placeholder="Harga"
                />
                <span className="text-sm font-semibold text-gray-700 self-center w-28 text-right flex-shrink-0">
                  {formatRupiah(item.qty * item.harga)}
                </span>
                <button onClick={() => removeItem(item.id)} className="p-2 hover:bg-red-100 rounded-lg text-red-400 flex-shrink-0">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button onClick={() => addItem("jasa")} className="flex items-center gap-2 text-sm text-blue-600 border border-blue-200 bg-blue-50 px-3 py-2 rounded-lg hover:bg-blue-100">
              <Plus size={14} /> Tambah Jasa
            </button>
            <button onClick={() => addItem("part")} className="flex items-center gap-2 text-sm text-orange-600 border border-orange-200 bg-orange-50 px-3 py-2 rounded-lg hover:bg-orange-100">
              <Plus size={14} /> Tambah Part
            </button>
          </div>
        </div>

        {/* Total & Submit */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex flex-col items-end gap-2 text-sm mb-5">
            <div className="flex justify-between w-48 text-gray-600">
              <span>Subtotal Jasa</span>
              <span>{formatRupiah(totalJasa)}</span>
            </div>
            <div className="flex justify-between w-48 text-gray-600">
              <span>Subtotal Part</span>
              <span>{formatRupiah(totalPart)}</span>
            </div>
            <div className="flex justify-between w-48 font-bold text-gray-800 text-base border-t border-gray-200 pt-2">
              <span>Total</span>
              <span className="text-[#cc0000]">{formatRupiah(total)}</span>
            </div>
          </div>
          <div className="flex gap-3 justify-end">
            <Link href="/spk" className="px-5 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50">
              Batal
            </Link>
            <button className="flex items-center gap-2 px-5 py-2.5 bg-[#cc0000] text-white rounded-lg text-sm font-medium hover:bg-red-700">
              <Save size={16} /> Simpan SPK
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
