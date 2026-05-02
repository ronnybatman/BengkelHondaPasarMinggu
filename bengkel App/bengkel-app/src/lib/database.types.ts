export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

export interface Database {
  public: {
    Tables: {
      pelanggan: {
        Row: {
          id: string;
          nama: string;
          no_telp: string;
          alamat: string | null;
          email: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["pelanggan"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["pelanggan"]["Insert"]>;
      };
      kendaraan: {
        Row: {
          id: string;
          pelanggan_id: string;
          no_polisi: string;
          merk: string;
          tipe: string;
          tahun: number;
          warna: string | null;
          no_rangka: string | null;
          no_mesin: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["kendaraan"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["kendaraan"]["Insert"]>;
      };
      mekanik: {
        Row: {
          id: string;
          nama: string;
          no_telp: string | null;
          spesialisasi: string | null;
          aktif: boolean;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["mekanik"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["mekanik"]["Insert"]>;
      };
      spare_part: {
        Row: {
          id: string;
          kode: string;
          nama: string;
          kategori: string | null;
          harga_beli: number;
          harga_jual: number;
          stok: number;
          stok_minimum: number;
          satuan: string;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["spare_part"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["spare_part"]["Insert"]>;
      };
      spk: {
        Row: {
          id: string;
          nomor_spk: string;
          pelanggan_id: string;
          kendaraan_id: string;
          mekanik_id: string | null;
          tanggal_masuk: string;
          tanggal_selesai: string | null;
          keluhan: string;
          diagnosa: string | null;
          status: "antri" | "proses" | "selesai" | "diserahkan";
          km_masuk: number | null;
          catatan: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["spk"]["Row"], "id" | "created_at" | "updated_at">;
        Update: Partial<Database["public"]["Tables"]["spk"]["Insert"]>;
      };
      spk_item: {
        Row: {
          id: string;
          spk_id: string;
          tipe: "jasa" | "part";
          nama: string;
          spare_part_id: string | null;
          qty: number;
          harga_satuan: number;
          subtotal: number;
        };
        Insert: Omit<Database["public"]["Tables"]["spk_item"]["Row"], "id">;
        Update: Partial<Database["public"]["Tables"]["spk_item"]["Insert"]>;
      };
      invoice: {
        Row: {
          id: string;
          nomor_invoice: string;
          spk_id: string;
          tanggal: string;
          subtotal_jasa: number;
          subtotal_part: number;
          diskon: number;
          total: number;
          status_bayar: "belum" | "lunas";
          metode_bayar: string | null;
          catatan: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["invoice"]["Row"], "id" | "created_at">;
        Update: Partial<Database["public"]["Tables"]["invoice"]["Insert"]>;
      };
    };
    Views: {};
    Functions: {};
    Enums: {};
  };
}

export type Pelanggan = Database["public"]["Tables"]["pelanggan"]["Row"];
export type Kendaraan = Database["public"]["Tables"]["kendaraan"]["Row"];
export type Mekanik = Database["public"]["Tables"]["mekanik"]["Row"];
export type SparePart = Database["public"]["Tables"]["spare_part"]["Row"];
export type SPK = Database["public"]["Tables"]["spk"]["Row"];
export type SPKItem = Database["public"]["Tables"]["spk_item"]["Row"];
export type Invoice = Database["public"]["Tables"]["invoice"]["Row"];
