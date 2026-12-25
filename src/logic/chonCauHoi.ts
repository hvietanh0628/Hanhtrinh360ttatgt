/*
  CHỌN CÂU HỎI CHO MỘT LƯỢT (luôn 20 câu):
  - Bộ THCS: đúng câu 1–20, giữ thứ tự của nhà trường.
  - Bộ THPT: ngẫu nhiên 20 câu trong câu 21–50.
  - Cả 50 câu: ngẫu nhiên 20 câu trong 50 câu (nhóm hỗn hợp).
  Khi lấy ngẫu nhiên, không để các câu gần như trùng ý ra cùng một lượt (CAP_TRUNG_Y).
  Nội dung câu hỏi và thứ tự đáp án A–D giữ nguyên như file của trường.
*/
import { cauHoi } from '../data';
import { CAU_HINH } from './tinhDiem';

export type BoDe = 'THCS' | 'THPT' | 'TAT_CA';

export const BO_DE: Record<BoDe, { ten: string; moTa: string }> = {
  THCS: { ten: 'Bộ THCS · câu 1–20', moTa: 'Học sinh 12–15 tuổi · 20 câu cố định' },
  THPT: { ten: 'Bộ THPT · câu 21–50', moTa: 'Học sinh 16–18 tuổi · 20 câu ngẫu nhiên trong 30 câu' },
  TAT_CA: { ten: 'Cả 50 câu', moTa: 'Nhóm hỗn hợp · 20 câu ngẫu nhiên trong 50 câu' }
};

/** Các cặp câu gần như cùng một ý: không ra chung một lượt. */
export const CAP_TRUNG_Y: [number, number][] = [[30, 49]];

function tronNgauNhien<T>(ds: T[], rand: () => number): T[] {
  const a = [...ds];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function chonCauHoi(bo: BoDe, rand: () => number = Math.random, soCau = CAU_HINH.SO_CAU_MOI_LUOT): number[] {
  if (bo === 'THCS') return cauHoi.filter((c) => c.bo === 'THCS').map((c) => c.so).slice(0, soCau);
  const nguon = cauHoi.filter((c) => (bo === 'THPT' ? c.bo === 'THPT' : true)).map((c) => c.so);
  const chon: number[] = [];
  for (const so of tronNgauNhien(nguon, rand)) {
    if (chon.length >= soCau) break;
    const biTrung = CAP_TRUNG_Y.some(([a, b]) => (so === a && chon.includes(b)) || (so === b && chon.includes(a)));
    if (!biTrung) chon.push(so);
  }
  return chon.sort((a, b) => a - b);
}

/** Bộ đề mặc định theo vai trò đã chọn ở màn Thông tin cá nhân. */
export const boDeTheoVaiTro = (vaiTro: 'THCS' | 'THPT' | 'GV'): BoDe => (vaiTro === 'THPT' ? 'THPT' : vaiTro === 'GV' ? 'TAT_CA' : 'THCS');
