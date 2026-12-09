import { FaWhatsapp } from 'react-icons/fa';
import { FiMenu, FiMinus, FiPlus, FiRotateCcw, FiRotateCw, FiSearch, FiShare, FiSliders, FiX } from 'react-icons/fi';
import { LuArrowDownUp } from 'react-icons/lu';

// Ikon halaman toko, dari react-icons. Halaman admin memakai lucide-react. Selalu aria-hidden: teks/label di sebelahnya yang memberi nama.
const IKON = {
  cari: FiSearch,
  menu: FiMenu,
  tutup: FiX,
  wa: FaWhatsapp,
  urut: LuArrowDownUp,
  filter: FiSliders,
  bagikan: FiShare,
  kurang: FiMinus,
  tambah: FiPlus,
  ulang: FiRotateCw,
  semua: FiRotateCcw,
};

export function Ikon({ nama, ukuran = 18 }: { nama: keyof typeof IKON; ukuran?: number }) {
  const Gambar = IKON[nama];
  return <Gambar size={ukuran} aria-hidden="true" />;
}
