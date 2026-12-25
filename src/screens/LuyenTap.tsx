/* Màn: Quiz tình huống – tự học (Figma "Quiz · Tự học · Chưa trả lời" và 9:19)
   Tự học: không tính giờ, mỗi câu đúng 100 điểm, có lời giải sau mỗi câu. */
import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { DanhSachDapAn, TheCauHoi, TheGiaiThich, TrangThaiQuiz, quizStyles as qs, type TrangThaiO } from '../components/quiz';
import { BIEU_TUONG_BO_DE, TheBoDe, TheMoDau } from '../components/phong';
import { Nut } from '../components/ui';
import { lienKetCamNang, timCauHoi, type ChuCai } from '../data';
import { useHoSo, luuTam } from '../logic/hoSo';
import { BO_DE, boDeTheoVaiTro, chonCauHoi, type BoDe } from '../logic/chonCauHoi';
import { chuoiDungHienTai, diemMotCau, type CauTraLoi } from '../logic/tinhDiem';
import s from './man.module.css';

export interface KetQuaTuHoc { boDe: BoDe; traLoi: CauTraLoi[]; luc: number }

export function LuyenTap() {
  const hoSo = useHoSo()!;
  const [boDe, setBoDe] = useState<BoDe | null>(hoSo.vaiTro === 'GV' ? null : boDeTheoVaiTro(hoSo.vaiTro));
  if (!boDe) return <ChonBo onChon={setBoDe} />;
  return <ChoiTuHoc key={boDe} boDe={boDe} />;
}

function ChonBo({ onChon }: { onChon: (b: BoDe) => void }) {
  const [chon, setChon] = useState<BoDe>('TAT_CA');
  return (
    <>
      <Header />
      <main className="page page--narrow" style={{ gap: 16 }}>
        <TheMoDau kicker="LUYỆN TẬP CÁ NHÂN" tieuDe="Chọn bộ câu hỏi" moTa="Tự học không tính giờ, có lời giải ngay sau mỗi câu." thongSo={[['20', 'câu mỗi lượt'], ['100', 'điểm/câu đúng']]} />
        <div className="stack" role="radiogroup" style={{ gap: 10 }}>
          {(Object.keys(BO_DE) as BoDe[]).map((b) => <TheBoDe key={b} bieuTuong={BIEU_TUONG_BO_DE[b]} ten={BO_DE[b].ten} moTa={BO_DE[b].moTa} chon={chon === b} onClick={() => setChon(b)} />)}
        </div>
        <Nut rong onClick={() => onChon(chon)}>Bắt đầu<ArrowRight size={18} /></Nut>
      </main>
    </>
  );
}

function ChoiTuHoc({ boDe }: { boDe: BoDe }) {
  const ds = useMemo(() => chonCauHoi(boDe), [boDe]);
  const [index, setIndex] = useState(0);
  const [chon, setChon] = useState<ChuCai | null>(null);
  const [traLoi, setTraLoi] = useState<CauTraLoi[]>([]);
  const nav = useNavigate();
  const cau = timCauHoi(ds[index])!;
  const daTraLoi = chon !== null;
  const diem = traLoi.reduce((t, x) => t + diemMotCau(x.dung, x.giayDaDung, x.giayCuaCau, 'tuhoc'), 0);
  const tienDo: TrangThaiO[] = ds.map((_, i) => (i < traLoi.length ? (traLoi[i].dung ? 'dung' : 'sai') : i === index ? 'hienTai' : 'chua'));
  const lk = lienKetCamNang(cau.so);

  const bamChon = (c: ChuCai) => {
    if (daTraLoi) return;
    setChon(c);
    setTraLoi((t) => [...t, { soCau: cau.so, chon: c, dung: c === cau.dapAn, giayDaDung: 0, giayCuaCau: 20 }]);
  };
  const tiep = () => {
    if (index + 1 >= ds.length) {
      luuTam<KetQuaTuHoc>('ket-qua-tu-hoc', { boDe, traLoi, luc: Date.now() });
      nav('/ket-qua-ca-nhan');
      return;
    }
    setIndex(index + 1); setChon(null); window.scrollTo(0, 0);
  };

  return (
    <>
      <Header />
      <TrangThaiQuiz cau={index + 1} tong={ds.length} giayConLai={null} diem={diem} chuoi={chuoiDungHienTai(traLoi)} tienDo={tienDo} />
      <main className={qs.content}>
        <TheCauHoi cau={cau} nhan={`Câu ${cau.so} · Bộ ${cau.bo}`} />
        <DanhSachDapAn cau={cau} chon={chon} hienKetQua={daTraLoi} onChon={bamChon} khoa={false} />
        {daTraLoi
          ? <TheGiaiThich cau={cau} chon={chon} diemCau={100} lienKet={lk ? { to: lk.duongDan, nhan: `Xem trong cẩm nang: ${lk.ten}` } : null} />
          : <p className={qs.hint}>Chế độ tự học không tính giờ. Đọc kỹ tình huống rồi chọn một đáp án.</p>}
      </main>
      {daTraLoi && (
        <div className={s.nextBar}><div className={s.nextBarInner}>
          <Nut rong onClick={tiep}>{index + 1 >= ds.length ? 'Xem kết quả' : 'Câu tiếp theo'}<ArrowRight size={18} /></Nut>
        </div></div>
      )}
    </>
  );
}
