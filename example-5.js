/**
 * Tính chu vi và diện tích hình chữ nhật
 *
 * Đầu vào:
 * Tạo biến len để lưu chiều dài
 * Tạo biến width để lưu chiều rộng
 * Tạo biến perimeter = 0  để lưu chu vi
 * Tạo biến area = 0 để lưu diện tích
 *
 * Xử lý:
 * perimeter = (length + width) * 2
 * area = length * width
 * cập nhật lại 2 biến perimeter và area
 *
 * Đầu ra:
 * Log 2 biến perimeter và area
 *
 */

const length = 10;
const width = 5;
let perimeter = 0;
let area = 0;

perimeter = (length + width) * 2;
area = length * width;

console.log("Chu vi hình chữ nhật là: " + perimeter);
console.log("Diện tích hình chữ nhật là: " + area);
