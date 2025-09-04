/**
 * Quy đổi tiền tệ
 * Đầu vào:
 * Tạo biến usdRate = để lưu tỷ giá ở thời điểm hiện tại
 * Tạo biến totalUSD = để lưu tổng số tiền USD đang có
 * Tạo biến totalVND = 0 để lưu tổng số tiền VND đang có
 *
 * Xử lý:
 * totalVND = totalUSD * usdRate
 * cập nhập lại biến totalVND
 *
 * Đầu ra:
 * In totalVND
 */

let usdRate = 27000;
let totalUSD = 10000;
let totalVND = 0;

totalVND = totalUSD * usdRate;

console.log("Tổng số tiền VND sau khi quy đổi: " + totalVND);
