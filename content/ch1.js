{
const R = String.raw;
CH.push({
  id: 1, t: 'Tổng quan và độ phức tạp', src: 'web',
  d: 'Giải thuật là gì, đo nhanh chậm bằng O lớn, đếm số lệnh của vòng lặp và hàm đệ quy.',
  s: [
    { t: 'Dữ liệu, cấu trúc dữ liệu, giải thuật', b: [
      'Muốn máy tính giải một bài toán, bạn phải trả lời hai câu: cất dữ liệu thế nào, và xử lý theo các bước nào. Câu đầu là <b>cấu trúc dữ liệu</b>, câu sau là <b>giải thuật</b>. Chọn cấu trúc khác đi thì giải thuật cũng đổi theo.',
      { ul: ['<b>Cấu trúc dữ liệu (CTDL)</b>: các thành phần dữ liệu, quan hệ giữa chúng, và các thao tác cơ bản đi kèm.', '<b>Cấu trúc lưu trữ (CTLT)</b>: cách đặt CTDL đó vào bộ nhớ thật. Có hai kiểu: <b>tuần tự</b> (mảng, các ô liền nhau) và <b>móc nối</b> (các nút rời nhau, nối bằng con trỏ).', '<b>Giải thuật</b>: dãy hữu hạn các bước rõ ràng, biến đầu vào thành đầu ra mong muốn.'] },
      'Một giải thuật cần có: đầu vào và đầu ra xác định, <b>tính dừng</b> (kết thúc sau hữu hạn bước), <b>tính xác định</b> (mỗi bước chỉ hiểu một nghĩa), <b>tính đúng đắn</b>, và <b>tính hiệu quả</b> về thời gian lẫn bộ nhớ.',
      { trap: 'Đừng lẫn CTDL với CTLT. Danh sách là CTDL; mảng và danh sách móc nối là hai CTLT khác nhau để cài cùng một danh sách.' } ] },
    { t: 'Các bước xây dựng một CTDL', src: 'slide', b: [
      'Phần này có trong slide đầu Chương 2.',
      { ol: ['Xác định các đặc trưng: gồm những thành phần nào, liên kết với nhau ra sao.', 'Xác định các thao tác cơ bản cần thiết nhất.', 'Chọn giải thuật cho từng thao tác; có nhiều thì lấy cái có độ phức tạp nhỏ nhất.', 'Chọn cấu trúc lưu trữ: tốn ít bộ nhớ và cho thao tác nhanh.', 'Cài đặt: viết thành chương trình con để dùng lại, tham số hợp lý, các thao tác độc lập với nhau.'] } ] },
    { t: 'Ký hiệu O, Ω, Θ', b: [
      'Đo bằng giây thì phụ thuộc máy, nên ta đếm số thao tác cơ bản theo kích thước đầu vào n, gọi là T(n). Rồi chỉ giữ lại <b>tốc độ tăng</b> khi n lớn.',
      { ul: ['<b>T(n) = O(f(n))</b>: có hằng số c > 0 và n<sub>0</sub> sao cho T(n) ≤ c·f(n) với mọi n ≥ n<sub>0</sub>. Đây là <b>cận trên</b>.', '<b>T(n) = Ω(f(n))</b>: T(n) ≥ c·f(n) với mọi n ≥ n<sub>0</sub>. Đây là <b>cận dưới</b>.', '<b>T(n) = Θ(f(n))</b>: vừa O vừa Ω, tức là tăng đúng cỡ f(n).'] },
      '<b>Ví dụ.</b> T(n) = 3n² + 4n − 2 là O(n²), vì với c = 6, n<sub>0</sub> = 1 thì 3n² + 4n − 2 ≤ 6n². Với n ≥ 1: 4n ≤ 4n², nên vế trái ≤ 7n²; tính kỹ hơn, 6n² − (3n² + 4n − 2) = 3n² − 4n + 2 > 0 với mọi n.',
      'Thứ tự tăng dần cần thuộc: O(1) &lt; O(log n) &lt; O(n) &lt; O(n log n) &lt; O(n²) &lt; O(n³) &lt; O(2<sup>n</sup>) &lt; O(n!).',
      { tb: [['n', 'log₂n', 'n·log₂n', 'n²', '2ⁿ'], ['8', '3', '24', '64', '256'], ['16', '4', '64', '256', '65 536'], ['64', '6', '384', '4 096', '≈ 1,8·10¹⁹'], ['1024', '10', '10 240', '≈ 1,05·10⁶', '≈ 1,8·10³⁰⁸']] },
      { trap: 'O là cận trên nên "n là O(n²)" vẫn <b>đúng</b>, chỉ là không chặt. Đề hỏi "độ phức tạp" thì trả lời cận chặt nhất.' },
      { trap: 'O lớn không đồng nghĩa với "trường hợp xấu nhất". Tốt nhất, xấu nhất, trung bình là chọn <b>đầu vào nào</b>; O, Ω, Θ là cách <b>chặn hàm số</b>.' } ] },
    { t: 'Quy tắc đếm cho đoạn lệnh', b: [
      { ul: ['Gán, đọc, ghi, so sánh, phép tính: O(1).', '<b>Quy tắc cộng</b>: hai đoạn nối tiếp lấy max, O(f) rồi O(g) thành O(max(f, g)).', '<b>Quy tắc nhân</b>: hai vòng lồng nhau thì nhân, O(f·g).', '[[if ... else]]: thời gian xét điều kiện cộng nhánh lâu hơn.', 'Bỏ hằng số nhân và bỏ số hạng bậc thấp: 5n² + 100n + 7 thành O(n²).'] },
      { c: R`for (i = 0; i < n; i++)          // n lần
    x++;                          // O(n)

for (i = 0; i < n; i++)          // n lần
    for (j = i + 1; j < n; j++)  // n-1, n-2, ..., 0 lần
        x++;                      // tổng n(n-1)/2 -> O(n^2)

for (i = 1; i <= n; i *= 2)      // i = 1, 2, 4, ... 
    x++;                          // floor(log2 n) + 1 lần -> O(log n)

for (i = 0; i < n; i++)          // n lần
    for (j = 1; j <= n; j *= 2)  // log n lần
        x++;                      // O(n log n)` },
      { trap: 'Thấy hai vòng [[for]] lồng nhau đừng vội kết luận O(n²). Xem biến chạy tăng kiểu gì: [[j++]] là n lần, [[j *= 2]] chỉ là log n lần.' } ] },
    { t: 'Độ phức tạp của hàm đệ quy', b: [
      'Lập phương trình truy hồi: T(n) = thời gian các lời gọi con + phần việc còn lại. Sau đó khai triển dần đến trường hợp cơ sở.',
      { tb: [['Hàm', 'Truy hồi', 'Kết quả'], ['Giai thừa', 'T(n) = T(n−1) + 1', 'O(n)'], ['Tìm nhị phân', 'T(n) = T(n/2) + 1', 'O(log n)'], ['Sắp xếp trộn', 'T(n) = 2T(n/2) + n', 'O(n log n)'], ['Tháp Hà Nội', 'T(n) = 2T(n−1) + 1', 'O(2ⁿ)'], ['Chọn, chèn (viết đệ quy)', 'T(n) = T(n−1) + n', 'O(n²)']] },
      '<b>Khai triển mẫu</b> cho T(n) = 2T(n/2) + n: T(n) = 4T(n/4) + 2n = 8T(n/8) + 3n = … = 2<sup>k</sup>T(n/2<sup>k</sup>) + kn. Dừng khi n/2<sup>k</sup> = 1, tức k = log₂n, được n·T(1) + n·log₂n = O(n log n).',
      { note: 'Với T(n) = a·T(n/b) + n<sup>k</sup>: nếu a > b<sup>k</sup> thì O(n<sup>log<sub>b</sub>a</sup>); nếu a = b<sup>k</sup> thì O(n<sup>k</sup> log n); nếu a &lt; b<sup>k</sup> thì O(n<sup>k</sup>).' } ] }
  ],
  ex: [
    { t: 'Chứng minh O bằng định nghĩa', lv: 1, q: 'Chứng minh T(n) = 5n² + 3n + 8 là O(n²). Chỉ ra c và n<sub>0</sub>.', s: ['Với n ≥ 1 ta có n ≤ n² và 1 ≤ n².', 'Suy ra 5n² + 3n + 8 ≤ 5n² + 3n² + 8n² = 16n².', 'Chọn c = 16, n<sub>0</sub> = 1 là xong. Cặp (c, n<sub>0</sub>) không duy nhất: chọn c nhỏ hơn thì n<sub>0</sub> lớn hơn.'] },
    { t: 'Đếm chính xác số lần lặp', lv: 2, q: 'Lệnh [[x++]] chạy bao nhiêu lần, theo n? Kết luận độ phức tạp.', code: R`for (i = 0; i < n; i++)
    for (j = 0; j <= i; j++)
        x++;`, s: ['Cố định i: vòng trong chạy từ 0 đến i, tức i + 1 lần.', 'Cộng theo i = 0..n−1: 1 + 2 + … + n = n(n+1)/2.', 'Bậc cao nhất là n² nên O(n²). Thử n = 3: 1 + 2 + 3 = 6 = 3·4/2, khớp.'] },
    { t: 'Vòng lặp nhân đôi lồng nhau', lv: 2, q: 'Đoạn sau có độ phức tạp gì?', code: R`for (i = 1; i <= n; i *= 2)
    for (j = 0; j < i; j++)
        x++;`, s: ['Vòng ngoài: i = 1, 2, 4, …, tới giá trị lớn nhất 2<sup>k</sup> ≤ n.', 'Vòng trong chạy đúng i lần, nên tổng là 1 + 2 + 4 + … + 2<sup>k</sup> = 2<sup>k+1</sup> − 1.', 'Vì 2<sup>k</sup> ≤ n nên tổng &lt; 2n. Kết quả là <b>O(n)</b>, không phải O(n log n): số lần lặp bên trong thay đổi theo i nên phải cộng chứ không được nhân.'] },
    { t: 'Giải truy hồi bằng khai triển', lv: 3, q: 'Giải T(n) = 2T(n−1) + 1, T(1) = 1.', s: ['T(n) = 2T(n−1) + 1 = 4T(n−2) + 2 + 1 = 8T(n−3) + 4 + 2 + 1.', 'Sau k bước: 2<sup>k</sup>T(n−k) + (2<sup>k</sup> − 1).', 'Cho k = n − 1: 2<sup>n−1</sup> + 2<sup>n−1</sup> − 1 = 2<sup>n</sup> − 1.', 'Đây chính là số lần chuyển đĩa của Tháp Hà Nội.'] },
    { t: 'Kiểm chứng bằng chương trình', lv: 1, q: 'Viết chương trình đếm số lần lặp của ba kiểu vòng lặp với n = 1000 và đối chiếu với công thức.', s: ['Dùng một biến đếm riêng cho mỗi kiểu.', 'Công thức: n = 1000; n(n−1)/2 = 499500; ⌊log₂1000⌋ + 1 = 10.'], sol: R`#include <iostream>
using namespace std;

int main() {
    int n = 1000;
    long long a = 0, b = 0, c = 0;
    for (int i = 0; i < n; i++) a++;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++) b++;
    for (int i = 1; i <= n; i *= 2) c++;
    cout << a << " " << b << " " << c << endl;
}`, out: '1000 499500 10' }
  ],
  q: [
    { q: 'T(n) = 7n log n + 2n² + 100 có độ phức tạp chặt nhất là', o: ['O(n²)', 'O(n log n)', 'O(n³)', 'O(n² log n)'], e: 'Lấy số hạng tăng nhanh nhất: 2n². Bỏ hằng số 2. O(n³) và O(n² log n) cũng là cận trên nhưng không chặt.' },
    { q: 'Định nghĩa đúng của T(n) = O(f(n)) là', o: ['Có c > 0, n₀ sao cho T(n) ≤ c·f(n) với mọi n ≥ n₀', 'T(n) = c·f(n) với mọi n', 'T(n) ≥ c·f(n) với mọi n ≥ n₀', 'T(n) ≤ f(n) với mọi n ≥ 0'], e: 'O là cận trên, cho phép một hằng số nhân c và bỏ qua các n nhỏ hơn n₀.' },
    { q: 'Độ phức tạp của đoạn lệnh sau là', c: R`for (i = 0; i < n; i++)
    for (j = 1; j < n; j *= 3)
        x++;`, o: ['O(n log n)', 'O(n²)', 'O(n)', 'O(log n)'], e: 'Vòng ngoài n lần; j nhân 3 mỗi lần nên vòng trong cỡ log₃n. Đổi cơ số log chỉ khác hằng số.' },
    { q: 'Độ phức tạp của đoạn lệnh sau là', c: R`for (i = 0; i < n; i++) x++;
for (i = 0; i < n; i++)
    for (j = 0; j < n; j++) y++;`, o: ['O(n²)', 'O(n³)', 'O(n)', 'O(2n)'], e: 'Hai đoạn nối tiếp dùng quy tắc cộng: max(n, n²) = n².' },
    { q: 'Sắp theo tốc độ tăng dần, thứ tự nào đúng?', o: ['log n, n, n log n, n², 2ⁿ', 'n, log n, n log n, n², 2ⁿ', 'log n, n log n, n, n², 2ⁿ', 'log n, n, n², n log n, 2ⁿ'], e: 'n log n nằm giữa n và n².' },
    { q: 'T(n) = T(n/2) + 1 có nghiệm', o: ['O(log n)', 'O(n)', 'O(n log n)', 'O(1)'], e: 'Mỗi bước chia đôi, sau log₂n bước là hết. Đây là tìm kiếm nhị phân.' },
    { q: 'T(n) = 2T(n/2) + n có nghiệm', o: ['O(n log n)', 'O(n)', 'O(n²)', 'O(log n)'], e: 'Có log₂n tầng, mỗi tầng tốn n. Đây là sắp xếp trộn.' },
    { q: 'Phát biểu nào SAI?', o: ['n² = O(n)', 'n = O(n²)', '5n + 3 = Θ(n)', 'n³ = Ω(n²)'], e: 'n² tăng nhanh hơn n nên không thể bị chặn trên bởi c·n.' },
    { q: 'Tính chất nào KHÔNG bắt buộc với một giải thuật?', o: ['Phải viết bằng một ngôn ngữ lập trình', 'Kết thúc sau hữu hạn bước', 'Mỗi bước được hiểu theo đúng một nghĩa', 'Cho kết quả đúng với mọi đầu vào hợp lệ'], e: 'Giải thuật có thể mô tả bằng lời, mã giả hay lưu đồ.' },
    { q: 'Cặp nào gồm một CTDL và một CTLT dùng để cài nó?', o: ['Ngăn xếp – mảng một chiều', 'Ngăn xếp – hàng đợi', 'Mảng – vòng lặp for', 'Cây – đồ thị'], e: 'Ngăn xếp là CTDL (định nghĩa bởi quy tắc vào sau ra trước), mảng là cấu trúc lưu trữ tuần tự.' },
    { q: 'Theo slide, khi có nhiều giải thuật cho cùng một thao tác của CTDL thì chọn', o: ['giải thuật có độ phức tạp nhỏ nhất', 'giải thuật ngắn dòng nhất', 'giải thuật đệ quy', 'giải thuật dùng nhiều bộ nhớ nhất'], e: 'Đây là Bước 3 trong 5 bước xây dựng một CTDL.' },
    { q: 'Thuật toán A tốn 100n phép, B tốn n² phép. Với n nào thì A nhanh hơn B?', o: ['n > 100', 'n > 10', 'mọi n ≥ 1', 'không có n nào'], e: '100n < n² khi n > 100. O nhỏ hơn chỉ chắc chắn thắng khi n đủ lớn.' }
  ]
});
}
