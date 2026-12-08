# Nhật ký giao việc: màn hình việc theo trạng thái

Mỗi lượt gửi yêu cầu cho agent (phần A, B, C) ghi một dòng; cột Lượt đánh số 1, 2, 3... theo thứ tự gửi. Phần D tự làm: ghi một dòng, cột Lượt ghi `-`, cột Chế độ ghi `Không dùng agent`.

| Lượt | Phần | Commit trước khi giao | Chế độ | Tệp agent đổi | Kết quả npm test | Quyết định | Lý do và bằng chứng |
|---|---|---|---|---|---|---|---|
| 1 | A | cbafa86 | Auto | src/filters.js | tests 14, pass 7, fail 7 | Giữ | Diff chỉ thêm thân hàm filterByStatus ở src/filters.js; 3 test phần A và 4 test cũ qua; thử ' Done ' ra T3, null/số/undefined trả mảng mới đủ 6 việc, done='false'/1 tính là chưa xong. |
| 2 | B | 082cd9a | Auto | src/report.js | tests 14, pass 9, fail 5 | Giữ | Diff chỉ sửa src/report.js (dùng todayLocal của src/filters.js); 2 test phần B, 3 test phần A và 4 test cũ qua; thử now không hợp lệ ném đúng lỗi 'Thời điểm không hợp lệ', 00:30 ngày 08/12 ra { Nam: 2, Linh: 1, 'Chưa giao': 1 }, không có việc quá hạn ra {}. |
| 3 | C | 37823ee | Auto | src/tasks.js | tests 14, pass 12, fail 2 | Giữ | Diff chỉ thêm thân hàm renameTask ở src/tasks.js; 3 test phần C, phần A, B và test cũ qua (12/14); thử chuỗi toàn dấu cách, số 123, >60 ký tự, đúng 60 ký tự có khoảng trắng hai đầu, và id không tồn tại đều đúng quy tắc, không đổi danh sách gốc. |
| - | D | 032b916 | Không dùng agent | src/tabs.js | tests 14, pass 14, fail 0 | Giữ | Hoàn thiện renderTabs trong src/tabs.js (dùng filterByStatus của src/filters.js); 14/14 test qua; kiểm tra thêm ' ACTIVE ', null và 'other' đều chọn đúng thẻ. |

## Yêu cầu đã gửi

Chép nguyên văn từng yêu cầu đã gửi cho agent, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Hoàn thiện hàm filterByStatus(tasks, status) trong src/filters.js: trả mảng mới gồm mọi việc ('all' hoặc giá trị khác/null/số/không truyền), việc chưa xong ('active', done !== true), việc đã xong ('done', done === true); bỏ khoảng trắng hai đầu và không phân biệt hoa thường cho status; giữ nguyên thứ tự và không sửa danh sách gốc.

### Lượt 2
Hoàn thiện hàm countOverdueByAssignee(tasks, now) trong src/report.js: đếm số việc chưa xong (done !== true) có hạn YYYY-MM-DD trước ngày của now theo giờ máy; bỏ khoảng trắng hai đầu tên người, trống/null/không có ghi 'Chưa giao'; chỉ giữ người có ít nhất 1 việc quá hạn; now không hợp lệ ném Error('Thời điểm không hợp lệ').

### Lượt 3
Hoàn thiện hàm renameTask(list, id, newTitle) trong src/tasks.js: trả mảng mới với việc có mã id được đổi tiêu đề đã trim, giữ nguyên các trường/việc khác và danh sách gốc; ném Error('Tiêu đề phải là chuỗi khác rỗng') nếu không phải chuỗi hoặc rỗng sau trim, Error('Tiêu đề tối đa 60 ký tự') nếu > 60 ký tự sau trim, Error('Không có việc ' + id) nếu không tìm thấy id.
