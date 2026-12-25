# Hành trình 360° – Cổng giáo dục an toàn giao thông

Web học an toàn giao thông cho học sinh 12–18 tuổi và giáo viên, gồm:

- **Quiz tình huống**: tự học 20 câu, có lời giải sau mỗi câu.
- **Phòng thi trực tuyến**: giáo viên tạo phòng, học sinh vào bằng mã 6 số hoặc mã QR, có xếp hạng.
- **Cẩm nang**: 2 mục – biển báo (105 biển, bản nháp chờ duyệt) và tra cứu hành vi vi phạm, mức phạt (134 hành vi theo Nghị định 168/2024/NĐ-CP đã sửa đổi).
- **Trợ lý tra cứu**: tìm câu trả lời trong cẩm nang và bộ câu hỏi, kèm nguồn. Không dùng AI.

Giao diện dựng theo file Figma "Untitled" (trang **Page 1** và **Components**).

## Chạy trên máy

Cần cài [Node.js](https://nodejs.org) bản 20 trở lên.

```bash
npm install          # cài thư viện (một lần)
npm run dev          # chạy thử, mở http://localhost:5173
npm test             # kiểm tra cách tính điểm, chọn câu hỏi, trợ lý tra cứu
npm run build        # tạo bản web hoàn chỉnh trong thư mục dist/
```

Chưa cấu hình Firebase thì mọi chức năng vẫn chạy. Riêng phòng thi dùng **chế độ thử**: chỉ hoạt động giữa các tab trên cùng một trình duyệt.

## Đưa lên mạng

Làm theo [docs/FIREBASE.md](docs/FIREBASE.md): tạo dự án Firebase, điền cấu hình vào `.env.local`, rồi chạy `npm run deploy`.

## Tài liệu bàn giao

| Tài liệu | Nội dung |
| --- | --- |
| [docs/BAN-GIAO.md](docs/BAN-GIAO.md) | Danh sách bàn giao, tài khoản, việc còn chờ |
| [docs/CAU-TRUC.md](docs/CAU-TRUC.md) | Cấu trúc thư mục, component code ↔ component Figma, các màn |
| [docs/NOI-DUNG.md](docs/NOI-DUNG.md) | Cách sửa câu hỏi, cẩm nang, biển báo, thông tin chân trang |
| [docs/CHAM-DIEM.md](docs/CHAM-DIEM.md) | Cách tính điểm, chọn câu hỏi, xếp loại, luồng phòng thi |
| [docs/FIREBASE.md](docs/FIREBASE.md) | Cài Firebase để thi nhiều máy và đưa web lên mạng |
| [docs/KIEM-TRA-THIET-KE.md](docs/KIEM-TRA-THIET-KE.md) | So sánh web với thiết kế Figma, các điểm khác có chủ đích |

## Công nghệ

React 18 + TypeScript + Vite, CSS Modules, Firebase (Firestore, Authentication, Hosting), lucide-react (biểu tượng), qrcode (mã QR), Inter (phông chữ, gói kèm, không cần mạng).
