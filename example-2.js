/**
 * Tinh tong 2 ky so
 * Gia su n = 72; 7 + 2 = 9
 *
 * ** Đầu vào
 * - tạo biến n gán giá trị
 * - tạo total gán trị 0
 *
 * ** xử lý
 * - Tạo biến hangChuc = n / 10
 * - Làm tròn Math.floor(hangChuc) => cập nhật giá trị cho chính nó
 * - Tạo biến hangDonVi - n % 10
 * - Total = hangChuc cộng hangDonVi
 * - Tạo result gán thông báo
 *
 * ** Đầu ra
 * In result
 */

const n = 72;
let total = 0;

let hangChuc = n / 10;
hangChuc = Math.floor(hangChuc);

let hangDonVi = n % 10;
total = hangChuc + hangDonVi;

const result = "Tong 2 ky so la: " + total;
console.log(result);
