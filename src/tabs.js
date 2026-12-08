const { filterByStatus } = require('./filters');

/**
 * Phần D. Dòng ba thẻ lọc của màn hình; thẻ đang chọn đặt trong ngoặc vuông.
 * @param {Array} tasks danh sách việc
 * @param {string} current thẻ đang chọn: 'all', 'active' hoặc 'done'
 * @returns {string} ví dụ '[Tất cả (6)] · Đang làm (5) · Đã xong (1)'
 */
function renderTabs(tasks, current) {
  const normalized = typeof current === 'string' ? current.trim().toLowerCase() : '';
  const selected = normalized === 'active' || normalized === 'done' ? normalized : 'all';

  const tabs = [
    { key: 'all', label: 'Tất cả', count: tasks.length },
    { key: 'active', label: 'Đang làm', count: filterByStatus(tasks, 'active').length },
    { key: 'done', label: 'Đã xong', count: filterByStatus(tasks, 'done').length },
  ];

  return tabs
    .map(({ key, label, count }) => {
      const text = `${label} (${count})`;
      return key === selected ? `[${text}]` : text;
    })
    .join(' · ');
}
module.exports = { renderTabs };
