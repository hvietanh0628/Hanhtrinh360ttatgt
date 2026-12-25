/* Màn: Giáo viên · Tạo phòng (Figma "Giáo viên · Tạo phòng · mới") */
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Header } from '../components/layout/Header';
import { BIEU_TUONG_BO_DE, TheBoDe, TheMoDau } from '../components/phong';
import { Nut, NutLink, ONhap, ThongBao, TieuDeMan } from '../components/ui';
import { useHoSo } from '../logic/hoSo';
import { BO_DE, chonCauHoi, type BoDe } from '../logic/chonCauHoi';
import { CAU_HINH } from '../logic/tinhDiem';
import { dichVuPhong } from '../logic/phong';
import { coFirebase } from '../config/firebase';
import { hoanTatDangNhapEmail, laGiaoVienDaDangNhap } from '../logic/phong/phongFirebase';

export function TaoPhong() {
  const hoSo = useHoSo()!;
  const nav = useNavigate();
  const [ten, setTen] = useState('');
  const [boDe, setBoDe] = useState<BoDe>('THCS');
  const [dangTao, setDangTao] = useState(false);
  const [loi, setLoi] = useState('');
  const [daDangNhap, setDaDangNhap] = useState<boolean | null>(coFirebase ? null : true);

  useEffect(() => {
    if (!coFirebase) return;
    (async () => { await hoanTatDangNhapEmail().catch(() => false); setDaDangNhap(await laGiaoVienDaDangNhap()); })();
  }, []);

  if (hoSo.vaiTro !== 'GV') {
    return (<><Header /><main className="page page--narrow"><TieuDeMan nhan="THI ĐẤU TRỰC TUYẾN" tieuDe="Chỉ giáo viên tạo phòng" moTa="Học sinh vào phòng bằng mã 6 số giáo viên đưa." /><NutLink to="/vao-phong" rong>Nhập mã phòng</NutLink></main></>);
  }
  if (daDangNhap === false) {
    return (<><Header /><main className="page page--narrow"><TieuDeMan nhan="THI ĐẤU TRỰC TUYẾN" tieuDe="Cần đăng nhập giáo viên" /><ThongBao>Vui lòng đăng nhập bằng Google hoặc email ở màn Thông tin cá nhân để tạo phòng.</ThongBao><NutLink to="/thong-tin?tiep=%2Ftao-phong" rong>Đăng nhập</NutLink></main></>);
  }

  const tao = async () => {
    setDangTao(true); setLoi('');
    try {
      const ma = await dichVuPhong.taoPhong({ ten: ten.trim() || `Phòng của ${hoSo.hoTen}`, tenChuPhong: hoSo.hoTen, boDe, dsCau: chonCauHoi(boDe) });
      nav(`/phong/${ma}`);
    } catch (e) { setLoi(e instanceof Error ? e.message : 'Không tạo được phòng.'); setDangTao(false); }
  };

  return (
    <>
      <Header />
      <main className="page page--narrow" style={{ gap: 16 }}>
        <TheMoDau kicker="THI ĐẤU TRỰC TUYẾN" tieuDe="Tạo phòng thi"
          moTa="Học sinh vào bằng mã 6 số hoặc quét QR. Xếp hạng theo điểm, bằng điểm thì ai nhanh hơn xếp trên."
          thongSo={[[String(CAU_HINH.SO_CAU_MOI_LUOT), 'câu'], [`${CAU_HINH.GIAY_MOI_CAU} giây`, 'mỗi câu'], [String(CAU_HINH.DIEM_DUNG + CAU_HINH.DIEM_TOC_DO), 'điểm/câu']]} />
        <ONhap nhan="Tên phòng" placeholder="Ví dụ: Lớp 8A1 – Tuần lễ ATGT" value={ten} onChange={(e) => setTen(e.target.value)} maxLength={60} />
        <div className="stack" role="radiogroup" aria-label="Bộ câu hỏi" style={{ gap: 10 }}>
          <h2 style={{ fontSize: 14, fontWeight: 700 }}>Chọn bộ câu hỏi</h2>
          {(Object.keys(BO_DE) as BoDe[]).map((b) => <TheBoDe key={b} bieuTuong={BIEU_TUONG_BO_DE[b]} ten={BO_DE[b].ten} moTa={BO_DE[b].moTa} chon={boDe === b} onClick={() => setBoDe(b)} />)}
        </div>
        {!coFirebase && <ThongBao xam>Chế độ thử: phòng chỉ hoạt động giữa các tab trên cùng trình duyệt này. Mở thêm tab, nhập mã phòng để thử vai học sinh.</ThongBao>}
        {loi && <ThongBao>{loi}</ThongBao>}
        <Nut rong onClick={tao} disabled={dangTao}>{dangTao ? 'Đang tạo phòng…' : 'Tạo phòng'}<ArrowRight size={18} /></Nut>
      </main>
    </>
  );
}
