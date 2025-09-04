/**
 * Tính điểm trung bình
 * Đầu vào:
 * Tạo 5 biến nhập số thực: a1, a2, a3, a4, a5
 * Tạo biến giá dị trung bình: avg = 0
 *
 * Xử lý:
 * Tính tổng các phần tử sau đó chia cho 5
 * Gán ngược lại biến avg
 *
 * Đầu ra:
 * In result ra màn hình
 */

const a1 = 1;
const a2 = 3;
const a3 = 15;
const a4 = 16;
const a5 = 19;

let avg = 0;
let total = a1 + a2 + a3 + a4 + a5;

avg = total / 5;

console.log(avg);
