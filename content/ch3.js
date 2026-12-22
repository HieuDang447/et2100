{
const R = String.raw;
CH.push({
  id: 3, t: 'Giải thuật đệ quy', src: 'slide',
  d: 'Trường hợp cơ sở, ngăn xếp lời gọi, khử đệ quy, Tháp Hà Nội và quay lui.',
  s: [
    { t: 'Đệ quy là gì', b: [
      'Một đối tượng là <b>đệ quy</b> nếu nó được định nghĩa qua chính nó ở quy mô nhỏ hơn. Ví dụ n! = n·(n−1)! và 0! = 1.',
      'Giải thuật đệ quy luôn có hai phần:',
      { ul: ['<b>Trường hợp cơ sở</b>: bài toán đủ nhỏ để trả lời ngay. Đây là điểm dừng.', '<b>Trường hợp đệ quy</b>: đưa về bài toán cùng dạng nhưng <b>nhỏ hơn</b>.'] },
      { trap: 'Thiếu trường hợp cơ sở, hoặc tham số không tiến về cơ sở, thì hàm gọi mãi tới khi tràn ngăn xếp. Ví dụ [[f(n)]] có cơ sở n == 0 nhưng gọi [[f(n-2)]]: với n lẻ sẽ nhảy qua 0.' } ] },
    { t: 'Cách viết một hàm đệ quy', b: [
      { ol: ['Tổng quát hóa bài toán.', 'Tìm tham số quyết định độ lớn của bài toán.', 'Xác định trường hợp cơ sở (giá trị biên hoặc suy biến của tham số).', 'Viết phần đệ quy theo tham số đó.'] },
      { c: R`int Fact(int n) {
    if (n <= 1) return 1;          // co so
    return n * Fact(n - 1);        // de quy
}
int Fibo(int n) {
    if (n <= 2) return 1;
    return Fibo(n - 1) + Fibo(n - 2);
}
int USCLN(int m, int n) {
    if (n == 0) return m;
    return USCLN(n, m % n);        // de quy duoi
}` },
      '<b>Phân loại.</b> Trực tiếp (tự gọi mình) và gián tiếp (A gọi B, B gọi A). <b>Đệ quy đuôi</b>: lời gọi đệ quy là việc cuối cùng, như USCLN. Fact không phải đệ quy đuôi vì còn phải nhân n. Fact là đệ quy <b>tuyến tính</b> (một lời gọi), Fibo là đệ quy <b>nhị phân</b> (hai lời gọi).' ] },
    { t: 'Máy chạy đệ quy thế nào', b: [
      'Mỗi lời gọi được cất vào <b>ngăn xếp</b>. Giai đoạn 1, <b>suy diễn</b>: gọi sâu dần đến cơ sở. Giai đoạn 2, <b>quay lui</b>: lời gọi sau cùng trả kết quả trước, lần lượt lấy ra khỏi ngăn xếp.',
      { lab: ['fact', '5'] },
      'Số lời gọi cùng nằm trong ngăn xếp gọi là <b>độ sâu đệ quy</b>. Quá sâu thì tràn ngăn xếp.',
      '<b>Mẹo chạy tay</b> hàm có nhiều lời gọi: viết thành cây. Với hàm [[p(n)]] trong slide (gọi p(n−2), in n, gọi p(n−1)), ta khai triển p(4) = p(2) 4 p(3) và thay dần.' ] },
    { t: 'Khử đệ quy', b: [
      'Thay đệ quy bằng vòng lặp hoặc ngăn xếp tự quản. Ba cách theo slide:',
      { ul: ['<b>Đệ quy đuôi</b>: chuyển thẳng thành [[while]].', '<b>Không đuôi nhưng biết số bước</b>: chạy ngược từ cơ sở lên bằng [[for]] (giai thừa, Fibonacci).', '<b>Tổng quát</b>: dùng [[stack]] lưu tham số lúc đi xuống, lấy ra lúc quay lui.'] },
      { c: R`int USCLN(int m, int n) {          // de quy duoi -> while
    while (n != 0) { int t = m % n; m = n; n = t; }
    return m;
}
int Fibo(int n) {                  // chay tu co so len: O(n)
    int f1 = 1, f2 = 1;
    for (int i = 3; i <= n; i++) { int f = f1 + f2; f1 = f2; f2 = f; }
    return f2;
}
int Fact(int n) {                  // dung ngan xep
    std::stack<int> S;
    while (n > 1) S.push(n--);
    int r = 1;
    while (!S.empty()) { r *= S.top(); S.pop(); }
    return r;
}` },
      'Đo trong slide (30 000 lần gọi): Fibo(17) đệ quy mất 0,265 s, vòng lặp mất 0,0014 s. Lý do: bản đệ quy tính đi tính lại cùng một giá trị, số lời gọi là 2·F(n) − 1, tăng theo hàm mũ.',
      { note: 'Đệ quy được cái ngắn, dễ hiểu; mất là tốn bộ nhớ ngăn xếp, có thể chậm, khó gỡ lỗi.' } ] },
    { t: 'Tháp Hà Nội', b: [
      'Chuyển n đĩa từ A sang C, mỗi lần một đĩa, đĩa to không được nằm trên đĩa nhỏ.',
      { ol: ['Chuyển n−1 đĩa từ A sang B (C làm trung gian).', 'Chuyển đĩa lớn nhất từ A sang C.', 'Chuyển n−1 đĩa từ B sang C (A làm trung gian).'] },
      { c: R`void hanoi(int n, char a, char b, char c) {   // a -> c, b trung gian
    if (n == 0) return;
    hanoi(n - 1, a, c, b);
    cout << a << "->" << c << " ";
    hanoi(n - 1, b, a, c);
}` },
      'Số lần chuyển: T(n) = 2T(n−1) + 1 = <b>2<sup>n</sup> − 1</b>.',
      { lab: ['hanoi', '3'] },
      { note: 'Mẹo: đĩa nhỏ nhất đi ở mọi bước lẻ. Bước đầu tiên sang C nếu n lẻ, sang B nếu n chẵn.' } ] },
    { t: 'Quay lui', b: [
      'Xây lời giải từng thành phần. Thành phần thứ i thử mọi giá trị có thể: hợp lệ thì đi tiếp, bế tắc thì <b>bỏ giá trị vừa chọn</b> và thử giá trị khác.',
      { c: R`void Try(int i) {
    for (moi gia tri v cua x[i])
        if (hop_le(i, v)) {
            x[i] = v;           // chon
            danh_dau(v);
            if (i == N) in_ket_qua();
            else Try(i + 1);
            bo_danh_dau(v);     // tra lai truoc khi thu gia tri khac
        }
}` },
      'Ví dụ kinh điển: xếp n quân hậu, người bán hàng, sinh hoán vị. Bài n hậu có 2 nghiệm với n = 4 và 92 nghiệm với n = 8.',
      { trap: 'Lỗi hay gặp nhất là quên bước "trả lại" sau lời gọi đệ quy, làm các nhánh sau bị thiếu lựa chọn.' } ] }
  ],
  ex: [
    { t: 'Chạy tay hàm gọi hai lần', lv: 2, q: 'Hàm dưới đây in ra gì khi gọi [[p(4)]]? (Ví dụ cuối slide)', code: R`void p(int n) {
    if (n > 0) {
        p(n - 2);
        printf("%d ", n);
        p(n - 1);
    }
}`, s: ['p(0) và p(−1) không in gì.', 'p(1) = p(−1), 1, p(0) → <b>1</b>.', 'p(2) = p(0), 2, p(1) → <b>2 1</b>.', 'p(3) = p(1), 3, p(2) → <b>1 3 2 1</b>.', 'p(4) = p(2), 4, p(3) → <b>2 1 4 1 3 2 1</b>.', 'Tính từ nhỏ lên và ghi lại kết quả, nhanh hơn khai triển từ p(4) xuống.'], sol: R`#include <cstdio>
void p(int n) {
    if (n > 0) { p(n - 2); printf("%d ", n); p(n - 1); }
}
int main() { p(4); }`, out: '2 1 4 1 3 2 1' },
    { t: 'Năm hàm đệ quy cơ bản', lv: 1, q: 'Viết bằng đệ quy: tổng mảng, tổng chữ số, số nhỏ nhất, ước chung lớn nhất, xʸ (bài 1 đến 5 trong slide).', s: ['Tổng mảng: sum(a, n) = sum(a, n−1) + a[n−1], cơ sở n = 0 cho 0.', 'Tổng chữ số: chữ số cuối n % 10 cộng với tổng của n / 10.', 'Số nhỏ nhất: chia đôi như slide, so min hai nửa, cơ sở là đoạn một phần tử.', 'Lũy thừa: dùng x<sup>y</sup> = (x<sup>y/2</sup>)², nhân thêm x nếu y lẻ, chỉ tốn O(log y).'], sol: R`#include <iostream>
using namespace std;

int sum(int a[], int n) { return n == 0 ? 0 : sum(a, n - 1) + a[n - 1]; }
int digits(int n)       { return n < 10 ? n : digits(n / 10) + n % 10; }
int minOf(int a[], int l, int r) {
    if (l == r) return a[l];
    int m = (l + r) / 2;
    int x = minOf(a, l, m), y = minOf(a, m + 1, r);
    return x < y ? x : y;
}
int gcd(int m, int n)   { return n == 0 ? m : gcd(n, m % n); }
long long power(long long x, int y) {
    if (y == 0) return 1;
    long long h = power(x, y / 2);
    return y % 2 ? h * h * x : h * h;
}
int main() {
    int a[] = {7, 3, 9, 2, 8};
    cout << sum(a, 5) << " " << digits(2027) << " " << minOf(a, 0, 4)
         << " " << gcd(48, 36) << " " << power(2, 10);
}`, out: '29 11 2 12 1024' },
    { t: 'Đếm lời gọi của Fibonacci', lv: 2, q: 'Gọi Fibo(6) theo bản đệ quy (cơ sở n ≤ 2) thì có bao nhiêu lời gọi hàm, kể cả lời gọi đầu? Fibo(3) được tính mấy lần?', s: ['Gọi C(n) là số lời gọi: C(1) = C(2) = 1, C(n) = C(n−1) + C(n−2) + 1.', 'C(3) = 3, C(4) = 5, C(5) = 9, C(6) = <b>15</b>. Khớp công thức 2F(n) − 1 = 2·8 − 1.', 'Fibo(3) xuất hiện: Fibo(6) gọi Fibo(5), Fibo(4). Fibo(5) gọi Fibo(4), Fibo(3). Mỗi Fibo(4) gọi một Fibo(3). Tổng <b>3</b> lần.'] },
    { t: 'In Tháp Hà Nội', lv: 1, q: 'Viết chương trình in các bước với n = 3. Kiểm tra số bước là 7.', s: ['Đệ quy ba bước như lý thuyết.', 'Để ý vai trò ba cột đổi chỗ ở mỗi lời gọi.'], sol: R`#include <iostream>
using namespace std;

int cnt = 0;
void hanoi(int n, char a, char b, char c) {
    if (n == 0) return;
    hanoi(n - 1, a, c, b);
    cout << a << c << " "; cnt++;
    hanoi(n - 1, b, a, c);
}
int main() { hanoi(3, 'A', 'B', 'C'); cout << cnt; }`, out: 'AC AB CB AC BA BC AC 7' },
    { t: 'Bài toán n quân hậu', lv: 3, q: 'Đếm số cách xếp n hậu lên bàn n × n sao cho không quân nào ăn nhau, dùng quay lui.', s: ['Mỗi hàng đúng một hậu, nên chỉ cần chọn cột x[i] cho hàng i.', 'Hai hậu ăn nhau khi cùng cột, hoặc cùng đường chéo: i + j bằng nhau, hoặc i − j bằng nhau.', 'Đánh dấu cột và hai loại chéo để kiểm tra O(1). Sau khi thử xong phải bỏ đánh dấu.'], sol: R`#include <iostream>
using namespace std;

int n, total;
bool col[20], d1[40], d2[40];

void Try(int i) {
    if (i == n) { total++; return; }
    for (int j = 0; j < n; j++)
        if (!col[j] && !d1[i + j] && !d2[i - j + n]) {
            col[j] = d1[i + j] = d2[i - j + n] = true;
            Try(i + 1);
            col[j] = d1[i + j] = d2[i - j + n] = false;
        }
}
int main() {
    for (int k : {4, 6, 8}) { n = k; total = 0; Try(0); cout << total << " "; }
}`, out: '2 4 92' },
    { t: 'Khử đệ quy phép duyệt trước', lv: 3, q: 'Viết hàm duyệt cây theo thứ tự trước không dùng đệ quy.', s: ['Đẩy gốc vào ngăn xếp.', 'Lặp: lấy một nút ra, thăm nó, rồi đẩy <b>con phải trước, con trái sau</b> để con trái được lấy ra trước.'], sol: R`#include <iostream>
#include <stack>
using namespace std;

struct Node { int k; Node *l, *r; };

void preorder(Node *t) {
    stack<Node*> s;
    if (t) s.push(t);
    while (!s.empty()) {
        Node *p = s.top(); s.pop();
        cout << p->k << " ";
        if (p->r) s.push(p->r);
        if (p->l) s.push(p->l);
    }
}
int main() {
    Node n4{4, NULL, NULL}, n5{5, NULL, NULL}, n6{6, NULL, NULL};
    Node n2{2, &n4, &n5}, n3{3, &n6, NULL}, n1{1, &n2, &n3};
    preorder(&n1);
}`, out: '1 2 4 5 3 6' }
  ],
  q: [
    { q: 'Thành phần nào đảm bảo một hàm đệ quy dừng lại?', o: ['Trường hợp cơ sở, và tham số luôn tiến về nó', 'Có ít nhất hai lời gọi đệ quy', 'Hàm phải trả về kiểu int', 'Dùng biến toàn cục'], e: 'Có cơ sở thôi chưa đủ, mỗi lời gọi còn phải tiến gần cơ sở.' },
    { q: 'Hệ thống dùng cấu trúc nào để lưu các lời gọi đệ quy?', o: ['Ngăn xếp', 'Hàng đợi', 'Cây tìm kiếm', 'Bảng băm'], e: 'Lời gọi sau cùng phải hoàn thành trước: vào sau ra trước.' },
    { q: 'Hàm nào là đệ quy đuôi?', o: ['USCLN(m,n) { if(n==0) return m; return USCLN(n, m%n); }', 'Fact(n) { if(n<=1) return 1; return n*Fact(n-1); }', 'F(n) { if(n<=2) return 1; return F(n-1)+F(n-2); }', 'S(n) { if(n==0) return 0; return S(n-1)+n; }'], e: 'Đệ quy đuôi: lời gọi là việc cuối cùng, không còn phép tính nào sau nó.' },
    { q: 'Hàm sau in gì khi gọi f(3)?', c: R`void f(int n) {
    if (n == 0) return;
    f(n - 1);
    printf("%d ", n);
}`, o: ['1 2 3', '3 2 1', '0 1 2 3', '3 3 3'], e: 'In sau lời gọi nên các số được in lúc quay lui, từ nhỏ đến lớn.' },
    { q: 'Hàm sau trả về gì khi gọi g(5)?', c: R`int g(int n) {
    if (n <= 1) return 1;
    return g(n - 2) + n;
}`, o: ['9', '15', '8', '6'], e: 'g(1) = 1, g(3) = 1 + 3 = 4, g(5) = 4 + 5 = 9.' },
    { q: 'Hàm sau trả về gì khi gọi h(13)?', c: R`int h(int n) {
    if (n == 0) return 0;
    return h(n / 2) + n % 2;
}`, o: ['3', '4', '1', '13'], e: 'Hàm đếm số bit 1. 13 = 1101₂ có ba bit 1.' },
    { q: 'Nhận xét nào đúng về Fibonacci đệ quy và lặp?', o: ['Bản đệ quy chậm hơn nhiều vì tính lại các giá trị trùng', 'Hai bản cùng O(n)', 'Bản đệ quy nhanh hơn vì ít dòng hơn', 'Bản lặp tốn nhiều bộ nhớ ngăn xếp hơn'], e: 'Bản đệ quy tăng theo hàm mũ, bản lặp là O(n).' },
    { q: 'Trong giải thuật quay lui, bước V = V \\ {vi} sau lời gọi đệ quy để', o: ['trả lại trạng thái trước khi thử giá trị khác', 'kết thúc chương trình', 'in ra nghiệm', 'kiểm tra điều kiện K'], e: 'Bỏ giá trị vừa chọn để nhánh sau bắt đầu từ trạng thái sạch.' },
    { q: 'Khử đệ quy đuôi thường dùng', o: ['một vòng lặp while', 'một hàng đợi', 'hai ngăn xếp', 'một cây nhị phân'], e: 'Không cần nhớ gì của lời gọi trước nên chỉ cập nhật tham số rồi lặp.' },
    { q: 'Với Tháp Hà Nội 4 đĩa (A sang C), đĩa lớn nhất được chuyển ở bước thứ', o: ['8', '15', '7', '4'], e: 'Trước đó phải chuyển 3 đĩa trên sang B, tốn 2³ − 1 = 7 bước, nên đĩa lớn nhất đi ở bước 8.' },
    { q: 'Hàm có cơ sở if (n == 0) return và gọi f(n − 2). Gọi f(5) sẽ', o: ['không dừng cho tới khi tràn ngăn xếp', 'dừng sau 3 lời gọi', 'trả về 0', 'báo lỗi biên dịch'], e: '5, 3, 1, −1, … nhảy qua 0. Nên viết cơ sở là n <= 0.' },
    { q: 'Bài 4 quân hậu trên bàn 4 × 4 có số nghiệm là', o: ['2', '1', '4', '0'], e: 'Hai nghiệm đối xứng gương: cột (2, 4, 1, 3) và (3, 1, 4, 2).' }
  ]
});
}
