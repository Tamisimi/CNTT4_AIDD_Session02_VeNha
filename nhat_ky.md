# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | cbafa86 | Auto | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js; 3 test phần A và 4 test cũ qua; thử ' Done ' ra T3, null/số/undefined trả mảng mới đủ 6 việc, done='false'/1 tính là chưa xong. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Hoàn thiện hàm filterByStatus(tasks, status) trong src/filters.js: trả mảng mới gồm mọi việc ('all' hoặc giá trị khác/null/số/không truyền), việc chưa xong ('active', done !== true), việc đã xong ('done', done === true); bỏ khoảng trắng hai đầu và không phân biệt hoa thường cho status; giữ nguyên thứ tự và không sửa danh sách gốc.
