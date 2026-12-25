# Tính điểm, chọn câu hỏi, luồng phòng thi

Code: `src/logic/tinhDiem.ts`, `src/logic/chonCauHoi.ts`, `src/screens/Phong.tsx`. Đổi các con số trong `CAU_HINH`.

## Mỗi lượt 20 câu

| Người chơi | 20 câu lấy từ |
| --- | --- |
| Học sinh THCS | Đúng câu 1–20, theo thứ tự |
| Học sinh THPT | Ngẫu nhiên 20 trong câu 21–50 |
| Giáo viên (tự luyện) | Chọn bộ THCS, THPT hoặc cả 50 câu |
| Phòng thi | Bộ giáo viên chọn khi tạo phòng. Cả phòng cùng 20 câu, cùng thứ tự |

## Điểm (mỗi câu tối đa 100, tối đa 2.000 điểm)

- **Thi trong phòng:** đúng = 70 điểm + tối đa 30 điểm tốc độ. Sai hoặc hết giờ = 0 điểm, không trừ điểm.
  `Điểm câu = 70 + 30 × (thời gian còn lại ÷ 20 giây)`, làm tròn số nguyên.
- **Tự học:** đúng = 100 điểm, không tính giờ.
- **Thang 10:** số câu đúng ÷ số câu × 10.
- **Xếp loại (theo số câu đúng trên 20):** 18–20 "Người tham gia giao thông gương mẫu"; 14–17 "Vững kiến thức"; 10–13 "Cần ôn thêm"; dưới 10 "Hãy xem lại cẩm nang".
- **Bảng xếp hạng:** điểm cao trước. Bằng điểm thì ai có tổng thời gian trả lời ngắn hơn đứng trên.
- **Chuỗi đúng liên tiếp:** từ 3 câu trở lên hiện huy hiệu ngọn lửa, không cộng điểm.

## Luồng phòng thi

1. Giáo viên tạo phòng → nhận mã 6 số và mã QR.
2. Học sinh nhập mã ở Trang chủ hoặc quét QR, nhập tên hiển thị → vào Phòng chờ.
3. Giáo viên bấm **Bắt đầu** (cần ít nhất 1 học sinh).
4. Mỗi câu 20 giây. Hết giờ, hoặc cả phòng đã trả lời, thì hiện đáp án 3 giây rồi tự sang câu tiếp. Giáo viên có nút "Hiện đáp án ngay".
5. Hết 20 câu → Kết quả: người chiến thắng, Top 3 (học sinh), bảng đầy đủ (giáo viên).

Máy giáo viên điều khiển việc chuyển câu, nên giáo viên cần **giữ trang phòng thi mở** suốt buổi thi.

**Giới hạn đã biết:** điểm được tính trên máy học sinh rồi gửi lên. Quy tắc Firestore chặn sửa điểm của người khác và giới hạn tối đa 2.000 điểm, nhưng một học sinh rành kỹ thuật vẫn có thể gửi sai điểm của chính mình. Với thi đua trong lớp thì chấp nhận được. Nếu cần chấm chống gian lận, phải chuyển phần chấm điểm sang Cloud Functions (gói trả phí Blaze).
