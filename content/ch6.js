{
const R = String.raw;
CH.push({
  id: 6, t: 'Tìm kiếm và bảng băm', src: 'slide',
  d: 'Tìm tuần tự, tìm nhị phân, tìm chuỗi con KMP, hàm băm và xử lý đụng độ.',
  s: [
    { t: 'Tìm tuần tự và tìm nhị phân', b: [
      '<b>Tuần tự</b>: so K với từng phần tử. Dùng được cho mọi dãy. Tốt nhất O(1), trung bình và xấu nhất O(n).',
      '<b>Nhị phân</b>: dãy <b>phải đã sắp</b> và truy nhập được theo chỉ số. So K với phần tử giữa rồi bỏ đi một nửa. Tốt nhất O(1), trung bình và xấu nhất O(log₂n).',
      { c: R`int binarySearch(int a[], int n, int K) {
    int b = 0, e = n - 1;
    while (b <= e) {
        int m = (b + e) / 2;
        if (a[m] == K) return m;
        if (K < a[m]) e = m - 1;
        else          b = m + 1;
    }
    return -1;
}` },
      { lab: ['binary', '2, 5, 8, 12, 16, 23, 38, 56, 72, 91 | 23'] },
      'Số phần tử phải xét nhiều nhất là <b>⌊log₂n⌋ + 1</b>. Ví dụ n = 1000 thì tối đa 10 lần.',
      { trap: 'Danh sách móc nối dù đã sắp cũng không tìm nhị phân hiệu quả được, vì không nhảy tới phần tử giữa trong O(1).' } ] },
    { t: 'Tìm chuỗi con: cách thô', b: [
      'Cho văn bản V dài N và mẫu P dài M. Đặt P tại từng vị trí j, so từ trái sang phải; lệch thì đẩy P sang phải <b>1</b> ô và so lại từ đầu. Xấu nhất O(M·N).',
      { c: R`int BFSearch(const char V[], int N, const char P[], int M) {
    for (int j = 0; j + M <= N; j++) {
        int i = 0;
        while (i < M && P[i] == V[j + i]) i++;
        if (i == M) return j;
    }
    return -1;
}` },
      'Phí ở chỗ: khi lệch, ta đã biết các ký tự vừa khớp nhưng lại vứt đi và so lại.' ] },
    { t: 'KMP và bảng next', b: [
      'KMP <b>không bao giờ lùi</b> con trỏ i trong văn bản. Khi lệch tại P[j], nó giữ i và đặt j = next[j] để so tiếp.',
      '<b>Quy tắc của slide</b>: next[j] là số k <b>lớn nhất</b>, 0 &lt; k &lt; j, thỏa cả hai điều kiện sau; không có thì next[j] = 0.',
      { ol: ['k ký tự đầu của P trùng với k ký tự ngay trước P[j]: P[0..k−1] = P[j−k..j−1].', 'P[k] ≠ P[j] (nếu bằng thì chắc chắn lại lệch, thử vô ích).'] },
      '<b>Ví dụ</b> P = 10110111:',
      { tb: [['j', '0', '1', '2', '3', '4', '5', '6', '7'], ['P[j]', '1', '0', '1', '1', '0', '1', '1', '1'], ['next[j]', '0', '0', '0', '1', '0', '0', '1', '4']] },
      'Xét j = 7: bốn ký tự đầu 1011 trùng bốn ký tự ngay trước vị trí 7 (P[3..6] = 1011), và P[4] = 0 ≠ P[7] = 1, nên next[7] = 4.',
      { lab: ['kmp', 'abdcababdcabdcb | bdcabdcb'] },
      { trap: 'Nhiều tài liệu dùng <b>bảng tiền tố</b> (LPS): với mỗi j, độ dài tiền tố dài nhất cũng là hậu tố của P[0..j], <b>không</b> có điều kiện P[k] ≠ P[j]. Với mẫu trên LPS là 0 0 1 1 2 3 4 1, khác bảng next của slide. Đọc định nghĩa trong đề trước khi điền.' },
      { fix: 'Hàm [[KMPSearch]] trong slide lặp khi [[i <= N - M]]. Ở đây i là vị trí trong văn bản chứ không phải vị trí đặt mẫu, nên có thể dừng quá sớm: V = aaab, P = aab trả về −1 dù P nằm ở vị trí 1. Điều kiện đúng là [[i - j <= N - M]].' },
      'Độ phức tạp O(M + N).' ] },
    { t: 'Hàm băm', b: [
      'Thay vì so sánh, tính thẳng địa chỉ từ khóa: <b>y = h(k)</b>. Không đụng độ thì tìm tốn O(1).',
      'Hàm băm tốt: tính nhanh và rải khóa đều. <b>Đụng độ</b> là khi hai khóa khác nhau cho cùng địa chỉ.',
      { tb: [['Phương pháp', 'Cách làm', 'Ví dụ'], ['Chia', 'h(k) = k mod m, m nên là số nguyên tố', '25 mod 7 = 4'], ['Nhân', 'h(k) = ⌊m·((k·A) mod 1)⌋, 0 < A < 1', 'A ≈ 0,618 (Knuth)'], ['Giữa bình phương', 'Lấy r chữ số ở giữa k²', 'm = 1000 thì r = 3'], ['Tách', 'Cắt từ phải qua trái thành các đoạn rồi cộng', '34289421 → 421 + 289 + 034 = 744'], ['Gấp', 'Như tách nhưng đảo các đoạn ở biên', '124 + 289 + 430 = 843']] },
      { note: 'Nếu tổng khi tách hoặc gấp vượt quá m thì lấy mod m (bỏ chữ số tràn).' } ] },
    { t: 'Xử lý đụng độ', b: [
      '<b>1. Móc nối</b>: mỗi ô giữ một danh sách các khóa cùng địa chỉ. Bảng không bao giờ đầy, đổi lại tốn con trỏ.',
      { lab: ['chain', '50, 700, 76, 85, 92, 73, 101 | 7'] },
      '<b>2. Địa chỉ mở</b>: mọi khóa nằm trong bảng, đụng thì thử ô khác theo i = 0, 1, 2, …',
      { tb: [['Cách dò', 'Công thức'], ['Tuyến tính', '(h(k) + i) mod m'], ['Bậc hai', '(h(k) + c₁i + c₂i²) mod m'], ['Băm kép', '(h₁(k) + i·h₂(k)) mod m']] },
      { lab: ['linear', '72, 27, 36, 24, 63, 81, 92 | 10'] },
      'Dò tuyến tính hay bị <b>tụ cụm</b> (clustering): các ô đầy dính liền nhau thành cụm dài, càng về sau dò càng lâu. Bậc hai và băm kép giảm hiện tượng này. <b>Băm lại</b>: tạo bảng lớn hơn rồi chuyển mọi khóa sang.',
      { trap: 'Xóa khóa trong bảng địa chỉ mở không được để ô thành "trống", vì việc tìm các khóa phía sau sẽ dừng sớm. Phải đánh dấu "đã xóa".' },
      { fix: 'Slide cho h₂(k) = k mod m′. Khi k chia hết cho m′ thì h₂ = 0 và dò mãi một ô. Cách thường dùng là <b>h₂(k) = 1 + (k mod m′)</b>. Mô phỏng băm kép trong web dùng công thức này với m′ = m − 1.' } ] },
    { t: 'Hệ số tải và số lần thử', b: [
      'Hệ số tải α cho biết bảng đầy tới đâu. Slide dùng α = n/(m + 1); phần lớn sách dùng α = n/m.',
      { tb: [['Cách xử lý', 'Số lần thử trung bình E'], ['Móc nối ngoài', '1 + α/2'], ['Thử ngẫu nhiên', '−(1/α)·ln(1 − α)'], ['Thử tuyến tính', '(1 − α/2)/(1 − α)']] },
      'Với α = 0,5: 1,25 – 1,39 – 1,5. Với α = 0,9: 1,45 – 2,56 – <b>5,5</b>. Bảng càng đầy, dò tuyến tính càng tệ.',
      { tb: [['', 'Móc nối', 'Địa chỉ mở'], ['Bảng đầy', 'Không bao giờ', 'Có thể tràn'], ['Bộ nhớ', 'Thêm con trỏ', 'Không cần con trỏ'], ['Bộ đệm CPU', 'Kém', 'Tốt'], ['Nên dùng khi', 'Không biết trước số khóa', 'Biết trước số khóa']] } ] }
  ],
  ex: [
    { t: 'Chạy tay tìm nhị phân', lv: 1, q: 'Dãy 3, 7, 11, 15, 22, 30, 41, 58, 63 (chỉ số 0..8). Tìm 41 và tìm 10: các phần tử giữa lần lượt được xét là gì?', s: ['<b>Tìm 41:</b> m = 4 (22) → m = ⌊(5+8)/2⌋ = 6 (41). Tìm thấy sau 2 lần.', '<b>Tìm 10:</b> m = 4 (22) → m = ⌊(0+3)/2⌋ = 1 (7) → m = ⌊(2+3)/2⌋ = 2 (11) → b = 2, e = 1: không có. Đã xét 3 phần tử.'], lab: ['binary', '3, 7, 11, 15, 22, 30, 41, 58, 63 | 10'] },
    { t: 'Dò tuyến tính và dò bậc hai', lv: 2, q: 'Bảng m = 11, h(k) = k mod 11. Chèn 22, 1, 13, 11, 24, 33 bằng dò tuyến tính, rồi làm lại với dò bậc hai (h + i²) mod 11.', s: ['<b>Tuyến tính:</b> 22→0; 1→1; 13→2; 11: 0,1,2,<b>3</b>; 24: 2,3,<b>4</b>; 33: 0,1,2,3,4,<b>5</b>.', '<b>Bậc hai:</b> 22→0; 1→1; 13→2; 11: 0,1,<b>4</b>; 24: 2,<b>3</b>; 33: 0,1,4,<b>9</b>.', 'Tổng số lần đụng: tuyến tính 3 + 2 + 5 = 10; bậc hai 2 + 1 + 3 = 6.'], lab: ['linear', '22, 1, 13, 11, 24, 33 | 11'] },
    { t: 'Lập bảng next', lv: 2, q: 'Lập bảng next (theo slide) và bảng LPS cho P = bdcabdcb, rồi tìm P trong V = abdcababdcabdcb (bài 3 trong slide).', s: ['j = 0..4: không có tiền tố nào khớp thỏa điều kiện, next = 0.', 'j = 5: phần trước là bdcab, k = 1 (b = b), nhưng P[1] = d = P[5], vi phạm điều kiện 2, next = 0.', 'j = 6: k = 2 (bd = bd) nhưng P[2] = c = P[6], next = 0.', 'j = 7: k = 3 (bdc = bdc), P[3] = a ≠ P[7] = b, next = <b>3</b>.', 'next = <b>0 0 0 0 0 0 0 3</b>. LPS = 0 0 0 0 1 2 3 1.', 'Tìm: P xuất hiện tại vị trí <b>7</b> (đếm từ 0).'], lab: ['kmp', 'abdcababdcabdcb | bdcabdcb'], ck: ['next:bdcabdcb:0 0 0 0 0 0 0 3', 'lps:bdcabdcb:0 0 0 0 1 2 3 1'] },
    { t: 'Cài KMP', lv: 3, q: 'Viết KMP với bảng next theo định nghĩa của slide, đã sửa điều kiện lặp.', s: ['initNext thử k từ j − 1 xuống 1 và lấy k đầu tiên thỏa cả hai điều kiện.', 'Vòng tìm: khớp thì tăng cả i, j. Lệch mà j = 0 thì tăng i, còn lại thì j = next[j].', 'Dừng khi j = M (tìm thấy) hoặc vị trí đặt mẫu i − j vượt quá N − M.'], sol: R`#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<int> initNext(const string &p) {
    int M = p.size();
    vector<int> next(M, 0);
    for (int j = 2; j < M; j++)
        for (int k = j - 1; k > 0; k--)
            if (p[k] != p[j] && p.compare(0, k, p, j - k, k) == 0) { next[j] = k; break; }
    return next;
}
int KMPSearch(const string &V, const string &P) {
    int N = V.size(), M = P.size(), i = 0, j = 0;
    vector<int> next = initNext(P);
    while (j < M && i - j <= N - M) {
        if (V[i] == P[j]) { i++; j++; }
        else if (j == 0) i++;
        else j = next[j];
    }
    return j == M ? i - M : -1;
}
int main() {
    for (int x : initNext("10110111")) cout << x << " ";
    cout << endl << KMPSearch("abdcababdcabdcb", "bdcabdcb") << " "
         << KMPSearch("aaab", "aab") << " " << KMPSearch("abc", "d");
}`, out: '0 0 0 1 0 0 1 4\n7 1 -1' },
    { t: 'Bảng băm móc nối', lv: 2, q: 'Viết các hàm khởi tạo, thêm, xóa, tìm khóa trong bảng băm móc nối (bài 2 trong slide).', s: ['Bảng là mảng m con trỏ, ban đầu đều NULL.', 'Slide thêm vào <b>cuối</b> danh sách; thêm vào đầu thì nhanh hơn (O(1)) nhưng hình vẽ sẽ khác. Code dưới theo slide.', 'Xóa: dùng con trỏ kép để không phải xử lý riêng nút đầu.'], sol: R`#include <iostream>
using namespace std;

const int m = 7;
struct Node { int key; Node *next; };
Node *T[m];

void init() { for (int i = 0; i < m; i++) T[i] = NULL; }
Node* search(int k) {
    Node *p = T[k % m];
    while (p && p->key != k) p = p->next;
    return p;
}
void add(int k) {
    Node **p = &T[k % m];
    while (*p) { if ((*p)->key == k) return; p = &(*p)->next; }
    *p = new Node{k, NULL};
}
bool removeKey(int k) {
    Node **p = &T[k % m];
    while (*p && (*p)->key != k) p = &(*p)->next;
    if (!*p) return false;
    Node *q = *p; *p = q->next; delete q;
    return true;
}
int main() {
    init();
    for (int k : {50, 700, 76, 85, 92, 73, 101}) add(k);
    removeKey(85);
    for (int i = 0; i < m; i++) {
        cout << i << ":";
        for (Node *p = T[i]; p; p = p->next) cout << " " << p->key;
        cout << endl;
    }
    cout << (search(92) != NULL) << (search(85) != NULL);
}`, out: '0: 700\n1: 50 92\n2:\n3: 73 101\n4:\n5:\n6: 76\n10' },
    { t: 'Các phương pháp băm', lv: 1, q: 'Bảng 1000 ô. Với k = 52718046, tính địa chỉ theo phương pháp tách và phương pháp gấp.', s: ['Độ dài địa chỉ là 3 chữ số. Cắt từ phải: 046, 718, 052.', '<b>Tách:</b> 046 + 718 + 052 = <b>816</b>.', '<b>Gấp:</b> đảo hai đoạn biên: 046 → 640, 052 → 250. Tổng 640 + 718 + 250 = 1608, vượt 3 chữ số nên lấy mod 1000 = <b>608</b>.'] }
  ],
  q: [
    { q: 'Điều kiện bắt buộc để tìm kiếm nhị phân là', o: ['dãy đã được sắp xếp', 'dãy không có số âm', 'số phần tử là lũy thừa của 2', 'các phần tử khác nhau'], e: 'Phải biết K nằm nửa nào chỉ sau một phép so sánh.' },
    { q: 'Dãy đã sắp có 500 phần tử. Tìm nhị phân cần xét nhiều nhất bao nhiêu phần tử giữa?', o: ['9', '8', '250', '500'], e: '⌊log₂500⌋ + 1 = 8 + 1 = 9.' },
    { q: 'Tìm chuỗi con kiểu thô, văn bản N, mẫu M, xấu nhất tốn', o: ['O(M·N)', 'O(M + N)', 'O(log N)', 'O(N)'], e: 'Mỗi vị trí đặt mẫu có thể so gần hết M ký tự.' },
    { q: 'Điểm mấu chốt giúp KMP nhanh hơn cách thô là', o: ['con trỏ trong văn bản không bao giờ lùi', 'so mẫu từ phải sang trái', 'sắp xếp văn bản trước', 'dùng hàm băm'], e: 'Nhờ bảng next, thông tin các ký tự đã khớp được dùng lại.' },
    { q: 'Bảng next trong KMP phụ thuộc vào', o: ['chỉ mẫu P', 'chỉ văn bản V', 'cả P và V', 'độ dài của V'], e: 'Có thể tính trước cả khi có văn bản.' },
    { q: 'Đụng độ trong bảng băm là khi', o: ['hai khóa khác nhau có cùng giá trị băm', 'hai khóa bằng nhau', 'bảng đã đầy', 'giá trị băm bằng 0'], e: 'K₁ ≠ K₂ nhưng h(K₁) = h(K₂).' },
    { q: 'Với phương pháp chia h(k) = k mod m, nên chọn m là', o: ['số nguyên tố', 'lũy thừa của 10', 'số chẵn', 'lũy thừa của 2'], e: 'Số nguyên tố giúp khóa rải đều, ít phụ thuộc quy luật của dữ liệu.' },
    { q: 'Hiện tượng tụ cụm đặc trưng cho cách nào?', o: ['Dò tuyến tính', 'Móc nối ngoài', 'Băm kép', 'Phương pháp nhân'], e: 'Khóa đụng độ luôn được đặt ngay sau cụm đang có, làm cụm dài thêm.' },
    { q: 'Khi xóa một khóa trong bảng băm địa chỉ mở cần', o: ['đánh dấu ô là "đã xóa"', 'đặt ô về trống như ban đầu', 'dịch mọi khóa phía sau lên một ô', 'tạo lại hàm băm'], e: 'Để trống thật sẽ làm việc tìm các khóa đã dò qua ô đó dừng sớm.' },
    { q: 'Ưu điểm của móc nối so với địa chỉ mở là', o: ['bảng không bao giờ đầy', 'không tốn con trỏ', 'tận dụng bộ đệm CPU tốt hơn', 'không bao giờ đụng độ'], e: 'Luôn nối thêm được nút mới. Đụng độ vẫn xảy ra bình thường.' },
    { q: 'Bảng băm dò tuyến tính, α = 0,8. Theo công thức E = (1 − α/2)/(1 − α), số lần thử trung bình là', o: ['3', '1,4', '5', '2'], e: '(1 − 0,4)/(1 − 0,8) = 0,6/0,2 = 3.' },
    { q: 'Mẫu P = aaaa. Bảng next theo quy tắc slide là', o: ['0 0 0 0', '0 0 1 2', '0 1 2 3', '0 1 1 1'], e: 'Mọi k đều có P[k] = P[j] = a, vi phạm điều kiện 2, nên đều bằng 0. (0 1 2 3 là bảng LPS.)', }
  ]
});
}
