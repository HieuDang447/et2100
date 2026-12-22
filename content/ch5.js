{
const R = String.raw;
CH.push({
  id: 5, t: 'Các giải thuật sắp xếp', src: 'slide',
  d: 'Chọn, nổi bọt, chèn, nhanh (Hoare và Lomuto), trộn, vun đống: chạy tay và so sánh.',
  s: [
    { t: 'Bức tranh chung', b: [
      'Bài toán: đưa dãy N phần tử về thứ tự tăng dần. Chia hai nhóm: <b>cơ bản</b> (chọn, nổi bọt, chèn) và <b>nâng cao</b> (nhanh, trộn, vun đống).',
      { tb: [['Thuật toán', 'Tốt nhất', 'Trung bình', 'Xấu nhất', 'Bộ nhớ thêm', 'Ổn định'], ['Chọn', 'O(n²)', 'O(n²)', 'O(n²)', 'O(1)', 'Không'], ['Nổi bọt (có cờ)', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Có'], ['Chèn', 'O(n)', 'O(n²)', 'O(n²)', 'O(1)', 'Có'], ['Nhanh', 'O(n log n)', 'O(n log n)', 'O(n²)', 'O(log n)', 'Không'], ['Trộn', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Có'], ['Vun đống', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'Không']] },
      { note: '<b>Ổn định</b>: hai phần tử bằng nhau giữ nguyên thứ tự ban đầu. Slide không có cột này, mình bổ sung vì cần khi sắp xếp nhiều khóa (sắp theo khóa phụ trước, khóa chính sau).' },
      'Sắp xếp <b>trong</b>: dữ liệu nằm hết trong bộ nhớ. Sắp xếp <b>ngoài</b>: dữ liệu quá lớn, nằm trong file.' ] },
    { t: 'Sắp xếp chọn', b: [
      'Bước i: tìm số nhỏ nhất trong phần chưa sắp, đổi chỗ nó về vị trí i. Làm N − 1 bước.',
      { c: R`void selectionSort(int A[], int N) {
    for (int i = 0; i < N - 1; i++) {
        int m = i;
        for (int k = i + 1; k < N; k++)
            if (A[k] < A[m]) m = k;
        if (m != i) swap(A[i], A[m]);
    }
}` },
      'Luôn đúng <b>n(n−1)/2 phép so sánh</b> dù dãy đã sắp. Số lần đổi chỗ ít: tối đa n − 1.',
      { lab: ['selection', '3, 2, 4, 5, 1, 7, 6'] } ] },
    { t: 'Sắp xếp nổi bọt', b: [
      'Mỗi lượt so các cặp kề nhau <b>từ cuối về đầu</b>, cặp nào ngược thì đổi. Sau lượt i, số nhỏ thứ i nằm đúng chỗ. Lượt nào không đổi lần nào thì dừng.',
      { c: R`void bubbleSort(int A[], int N) {
    int i = 0; bool sorted = false;
    while (!sorted && i < N - 1) {
        sorted = true;
        for (int k = N - 2; k >= i; k--)
            if (A[k] > A[k + 1]) { swap(A[k], A[k + 1]); sorted = false; }
        i++;
    }
}` },
      { trap: 'Slide đẩy số <b>nhỏ lên đầu</b>. Nhiều tài liệu đẩy số lớn xuống cuối, kết quả sau từng lượt sẽ khác. Đọc code của đề trước khi chạy tay.' },
      'Số lần đổi chỗ của nổi bọt bằng đúng <b>số cặp nghịch thế</b> (cặp đứng trước mà lớn hơn).',
      { lab: ['bubble', '3, 2, 4, 5, 1, 7, 6'] } ] },
    { t: 'Sắp xếp chèn', b: [
      'Giữ phần đầu đã sắp. Mỗi bước lấy phần tử kế tiếp b, dịch các số lớn hơn b sang phải, đặt b vào chỗ trống. Giống xếp bài trên tay.',
      { c: R`void insertionSort(int A[], int N) {
    for (int i = 0; i < N - 1; i++) {
        int k = i, b = A[i + 1];
        while (k >= 0 && b < A[k]) { A[k + 1] = A[k]; k--; }
        A[k + 1] = b;
    }
}` },
      'Rất hợp với dãy <b>gần như đã sắp</b> hoặc nhỏ, và nhận thêm phần tử mới trong lúc đang sắp.',
      { lab: ['insertion', '3, 2, 5, 4, 1, 7, 6'] } ] },
    { t: 'Sắp xếp nhanh', b: [
      'Chọn một <b>chốt</b>, chia dãy: nhỏ hơn chốt về trái, lớn hơn hoặc bằng về phải. Chốt lúc này đã đứng <b>đúng vị trí cuối cùng</b>. Làm tiếp với hai bên.',
      '<b>Phân đoạn Hoare trong slide</b> (chốt là phần tử cuối):',
      { c: R`int partitionHoare(int a[], int l, int r) {
    int pivot = a[r], i = l, j = r - 1;
    while (i < j) {
        while (a[i] < pivot && i < j) i++;    // tim a[i] >= chot
        while (a[j] >= pivot && i < j) j--;   // tim a[j] <  chot
        swap(a[i], a[j]);
    }
    if (a[r] > a[i]) return r;                // chot lon nhat doan
    swap(a[i], a[r]);
    return i;
}` },
      { lab: ['quickHoare', '7, 2, 9, 4, 3, 8, 5'] },
      '<b>Phân đoạn Lomuto</b>: i giữ ranh giới phần nhỏ hơn chốt; j quét từ trái, gặp số nhỏ hơn chốt thì đổi với a[i] và tăng i.',
      { c: R`int partitionLomuto(int a[], int l, int r) {
    int pivot = a[r], i = l;
    for (int j = l; j < r; j++)
        if (a[j] < pivot) swap(a[i++], a[j]);
    swap(a[i], a[r]);
    return i;
}` },
      { lab: ['quickLomuto', '7, 2, 9, 4, 3, 8, 5'] },
      { trap: 'Dãy đã sắp + chốt ở đầu hoặc cuối là trường hợp <b>xấu nhất O(n²)</b>: mỗi lần chia chỉ tách được một phần tử. Khắc phục: chốt ngẫu nhiên hoặc trung vị của ba phần tử.' },
      { note: 'Bản Hoare kinh điển trong nhiều sách hơi khác (chốt không nhất thiết về đúng chỗ sau một lần chia). Web này dùng đúng bản trong slide.' } ] },
    { t: 'Sắp xếp trộn', b: [
      'Chia đôi dãy (hai nửa lệch nhau tối đa 1), sắp từng nửa bằng đệ quy, rồi <b>trộn</b> hai nửa đã sắp.',
      { c: R`void mergeSort(int a[], int L, int R) {
    if (L >= R) return;
    int m = (L + R) / 2;
    mergeSort(a, L, m);
    mergeSort(a, m + 1, R);
    vector<int> p(a + L, a + m + 1), q(a + m + 1, a + R + 1);
    size_t i = 0, j = 0;
    for (int k = L; k <= R; k++)
        a[k] = (j == q.size() || (i < p.size() && p[i] <= q[j])) ? p[i++] : q[j++];
}` },
      { lab: ['merge', '8, 3, 5, 1, 9, 2, 7'] },
      'Luôn O(n log n) dù dãy thế nào, đổi lại cần O(n) bộ nhớ tạm. Trộn tại chỗ thì đỡ bộ nhớ nhưng chậm hơn.',
      { fix: 'Slide ghi trộn tại chỗ là O(n² log n). Tính theo truy hồi T(n) = 2T(n/2) + O(n²) thì ra cận chặt hơn là <b>O(n²)</b>. Cận của slide vẫn đúng nhưng không chặt; làm bài theo slide thì ghi như slide.' } ] },
    { t: 'Sắp xếp vun đống', b: [
      '<b>Đống max</b>: cây nhị phân hoàn chỉnh, mọi nút cha ≥ các con. Lưu trong mảng đánh số từ 0: con của i là 2i + 1 và 2i + 2.',
      { ol: ['<b>Vun đống cả mảng</b>: xét các nút nhánh từ i = ⌊N/2⌋ − 1 về 0, vun từng cây con.', 'Đổi gốc a[0] (lớn nhất) với phần tử cuối của đống, đống ngắn đi 1.', 'Vun lại từ gốc. Lặp bước 2 và 3 đủ N − 1 lần.'] },
      { c: R`void makeSubHeap(int A[], int i, int N) {
    int l = 2 * i + 1, r = l + 1, c = l;
    if (l >= N) return;                   // la
    if (r < N && A[r] > A[l]) c = r;      // con lon hon
    if (A[i] < A[c]) {
        swap(A[i], A[c]);
        makeSubHeap(A, c, N);             // vun tiep xuong duoi
    }
}
void heapSort(int A[], int N) {
    for (int i = N / 2 - 1; i >= 0; i--) makeSubHeap(A, i, N);
    for (int i = 1; i < N; i++) {
        swap(A[0], A[N - i]);
        makeSubHeap(A, 0, N - i);
    }
}` },
      { lab: ['heap', '4, 10, 3, 5, 1, 8, 7'] },
      { trap: 'Ba lỗi hay mất điểm: (1) đổi với con trái theo thói quen thay vì con <b>lớn hơn</b>; (2) đổi xong quên vun tiếp xuống; (3) đề hỏi "mảng sau khi vun đống" mà lại viết mảng đã sắp xếp.' },
      { note: 'Vì sao bắt đầu từ ⌊N/2⌋ − 1? Đó là cha của phần tử cuối, tức nút nhánh cuối cùng. Các nút sau nó đều là lá, tự nó đã là đống. Slide ghi vun cả mảng là O(n log n); cận chặt là O(n).' } ] }
  ],
  ex: [
    { t: 'Ba thuật toán cơ bản trên cùng một dãy', lv: 1, q: 'Với dãy 5, 1, 4, 2, 3, viết trạng thái sau từng bước của sắp xếp chọn, nổi bọt (theo slide) và chèn.', s: ['<b>Chọn:</b> 1 5 4 2 3 → 1 2 4 5 3 → 1 2 3 5 4 → 1 2 3 4 5.', '<b>Nổi bọt</b> (từ cuối về đầu): 1 5 2 4 3 → 1 2 5 3 4 → 1 2 3 5 4 → 1 2 3 4 5.', '<b>Chèn:</b> 1 5 4 2 3 → 1 4 5 2 3 → 1 2 4 5 3 → 1 2 3 4 5.', 'Số nghịch thế: (5,1), (5,4), (5,2), (5,3), (4,2), (4,3) = 6, bằng số lần đổi của nổi bọt và số phép dịch của chèn.'], lab: ['bubble', '5, 1, 4, 2, 3'], ck: ['selection:5,1,4,2,3', 'bubble:5,1,4,2,3', 'insertion:5,1,4,2,3'] },
    { t: 'Một lần phân đoạn Hoare và Lomuto', lv: 2, q: 'Dãy 7, 2, 9, 4, 3, 8, 5 với chốt là phần tử cuối (5). Viết dãy sau <b>lần phân đoạn đầu tiên</b> theo Hoare (slide) và theo Lomuto.', s: ['<b>Hoare:</b> i dừng ở 7, j dừng ở 3: đổi → 3 2 9 4 7 8 5. i dừng ở 9, j dừng ở 4: đổi → 3 2 4 9 7 8 5. i gặp j tại vị trí 3 (số 9). Đổi 9 với chốt → <b>3 2 4 5 7 8 9</b>.', '<b>Lomuto:</b> gặp 2: đổi với 7 → 2 7 9 4 3 8 5. Gặp 4: đổi với 7 → 2 4 9 7 3 8 5. Gặp 3: đổi với 9 → 2 4 3 7 9 8 5. Cuối cùng đổi chốt với 7 → <b>2 4 3 5 9 8 7</b>.', 'Chốt 5 đều về vị trí 3, nhưng thứ tự hai bên khác nhau.'], lab: ['quickHoare', '7, 2, 9, 4, 3, 8, 5'] },
    { t: 'Vun đống từng bước', lv: 2, q: 'Vun đống max cho mảng 4, 10, 3, 5, 1, 8, 7. Viết mảng kết quả và số lần đổi chỗ.', s: ['n = 7, bắt đầu từ i = ⌊7/2⌋ − 1 = 2: giá trị 3, con 8 và 7. Đổi với 8 → 4 10 8 5 1 3 7.', 'i = 1: 10 lớn hơn 5 và 1, không đổi.', 'i = 0: 4, con 10 và 8. Đổi với 10 → 10 4 8 5 1 3 7. Vun tiếp: 4 đổi với 5 → <b>10 5 8 4 1 3 7</b>.', 'Tổng <b>3</b> lần đổi. Mảng này là đống, chưa phải dãy đã sắp.'], lab: ['heap', '4, 10, 3, 5, 1, 8, 7'] },
    { t: 'Sắp xếp sinh viên nhiều khóa', lv: 2, q: 'Cho danh sách sinh viên (tên, điểm). Sắp giảm dần theo điểm, cùng điểm thì theo tên tăng dần. Dùng sắp xếp chèn.', s: ['Tách phép so sánh thành hàm [[truoc(a, b)]]: a đứng trước b khi điểm cao hơn, hoặc bằng điểm mà tên nhỏ hơn.', 'Trong sắp xếp chèn chỉ thay [[b < A[k]]] bằng [[truoc(b, A[k])]].'], sol: R`#include <iostream>
#include <string>
using namespace std;

struct SV { string ten; double diem; };

bool truoc(const SV &a, const SV &b) {
    if (a.diem != b.diem) return a.diem > b.diem;
    return a.ten < b.ten;
}
void sapXep(SV a[], int n) {
    for (int i = 1; i < n; i++) {
        SV b = a[i];
        int k = i - 1;
        while (k >= 0 && truoc(b, a[k])) { a[k + 1] = a[k]; k--; }
        a[k + 1] = b;
    }
}
int main() {
    SV a[] = {{"Lan", 8}, {"Binh", 9.5}, {"An", 8}, {"Hoa", 7}};
    sapXep(a, 4);
    for (auto &s : a) cout << s.ten << " " << s.diem << "; ";
}`, out: 'Binh 9.5; An 8; Lan 8; Hoa 7;' },
    { t: 'Sắp xếp chèn trên danh sách móc nối', lv: 3, q: 'Cài sắp xếp chèn cho danh sách nối đơn (một phần bài 1 trong slide).', s: ['Tháo từng nút khỏi danh sách cũ, chèn vào danh sách kết quả đang tăng dần.', 'Dùng con trỏ kép [[Node **p]] chạy tới vị trí cần chèn, khỏi phải xử lý riêng trường hợp chèn đầu.', 'Dùng [[<=]] khi đi tiếp để giữ tính ổn định.'], sol: R`#include <iostream>
using namespace std;

struct Node { int info; Node *next; };

Node* insertionSort(Node *H) {
    Node *res = NULL;
    while (H) {
        Node *cur = H;
        H = H->next;
        Node **p = &res;
        while (*p && (*p)->info <= cur->info) p = &(*p)->next;
        cur->next = *p;
        *p = cur;
    }
    return res;
}
int main() {
    Node *H = NULL;
    for (int x : {6, 7, 1, 4, 5, 2, 3}) H = new Node{x, H};
    for (Node *p = insertionSort(H); p; p = p->next) cout << p->info << " ";
}`, out: '1 2 3 4 5 6 7' },
    { t: 'Cài ba thuật toán nâng cao', lv: 3, q: 'Viết QuickSort (Hoare của slide), MergeSort và HeapSort, chạy trên cùng một dãy.', s: ['Cả ba đều dựng từ các hàm ở phần lý thuyết.', 'Hãy tự thêm bộ đếm so sánh và đổi chỗ để thấy khác biệt khi dãy đã sắp sẵn.'], sol: R`#include <iostream>
#include <vector>
#include <utility>
using namespace std;

int part(vector<int> &a, int l, int r) {
    int pivot = a[r], i = l, j = r - 1;
    while (i < j) {
        while (a[i] < pivot && i < j) i++;
        while (a[j] >= pivot && i < j) j--;
        swap(a[i], a[j]);
    }
    if (a[r] > a[i]) return r;
    swap(a[i], a[r]);
    return i;
}
void quick(vector<int> &a, int l, int r) {
    if (l >= r) return;
    int i = part(a, l, r);
    quick(a, l, i - 1); quick(a, i + 1, r);
}
void mergeS(vector<int> &a, int L, int R) {
    if (L >= R) return;
    int m = (L + R) / 2;
    mergeS(a, L, m); mergeS(a, m + 1, R);
    vector<int> p(a.begin() + L, a.begin() + m + 1), q(a.begin() + m + 1, a.begin() + R + 1);
    size_t i = 0, j = 0;
    for (int k = L; k <= R; k++)
        a[k] = (j == q.size() || (i < p.size() && p[i] <= q[j])) ? p[i++] : q[j++];
}
void sub(vector<int> &a, int i, int n) {
    int l = 2 * i + 1, r = l + 1, c = l;
    if (l >= n) return;
    if (r < n && a[r] > a[l]) c = r;
    if (a[i] < a[c]) { swap(a[i], a[c]); sub(a, c, n); }
}
void heapS(vector<int> &a) {
    int n = a.size();
    for (int i = n / 2 - 1; i >= 0; i--) sub(a, i, n);
    for (int i = 1; i < n; i++) { swap(a[0], a[n - i]); sub(a, 0, n - i); }
}
int main() {
    vector<int> d = {7, 2, 9, 4, 3, 8, 5}, x = d, y = d, z = d;
    quick(x, 0, 6); mergeS(y, 0, 6); heapS(z);
    for (auto &v : {x, y, z}) { for (int t : v) cout << t << " "; cout << endl; }
}`, out: '2 3 4 5 7 8 9\n2 3 4 5 7 8 9\n2 3 4 5 7 8 9' }
  ],
  q: [
    { q: 'Sắp xếp chọn trên dãy n phần tử luôn thực hiện số phép so sánh là', o: ['n(n−1)/2', 'n − 1', 'n log₂n', 'n²'], e: '(n−1) + (n−2) + … + 1, không phụ thuộc dữ liệu.' },
    { q: 'Dãy đã sắp tăng dần. Thuật toán nào (theo cài đặt trong slide) chỉ tốn O(n)?', o: ['Chèn và nổi bọt có cờ dừng', 'Chọn và chèn', 'Nhanh với chốt cuối', 'Chọn và vun đống'], e: 'Chèn: mỗi bước một phép so sánh. Nổi bọt: một lượt không đổi thì dừng.' },
    { q: 'QuickSort chốt cuối gặp trường hợp xấu nhất khi', o: ['dãy đã được sắp xếp', 'dãy xếp ngẫu nhiên', 'chốt luôn là trung vị', 'n là lũy thừa của 2'], e: 'Mỗi lần chia chỉ tách được chốt: T(n) = T(n−1) + n = O(n²).' },
    { q: 'Thuật toán nào O(n log n) trong MỌI trường hợp và chỉ cần O(1) bộ nhớ thêm (theo bảng tổng kết của slide)?', o: ['Vun đống', 'Trộn (dùng bộ nhớ tạm)', 'Nhanh', 'Chèn'], e: 'Trộn cần O(n) bộ nhớ; nhanh xấu nhất là O(n²).' },
    { q: 'Mảng nào là đống max?', o: ['20, 15, 18, 8, 10, 5, 17', '20, 15, 18, 16, 10, 5, 17', '20, 18, 15, 8, 10, 16, 5', '18, 20, 15, 8, 10, 5, 7'], e: 'Kiểm tra cha ≥ con với con 2i+1, 2i+2. Dãy thứ hai sai vì 15 < 16, dãy thứ ba sai vì 15 < 16 ở vị trí 5.' },
    { q: 'Vun đống cho mảng 11 phần tử (chỉ số từ 0) bắt đầu từ i bằng', o: ['4', '5', '10', '0'], e: '⌊11/2⌋ − 1 = 4, là cha của phần tử cuối (vị trí 10).' },
    { q: 'Sau một lần phân đoạn, khẳng định nào chắc chắn đúng (cách của slide)?', o: ['Chốt đã ở đúng vị trí cuối cùng', 'Nửa trái đã được sắp', 'Nửa phải đã được sắp', 'Hai nửa có số phần tử bằng nhau'], e: 'Mọi số bên trái nhỏ hơn chốt, bên phải lớn hơn hoặc bằng chốt.' },
    { q: 'Số lần đổi chỗ của nổi bọt trên dãy 4, 3, 2, 1 là', o: ['6', '3', '4', '12'], e: 'Bằng số cặp nghịch thế: 4·3/2 = 6.' },
    { q: 'Thuật toán sắp xếp ổn định là thuật toán', o: ['giữ nguyên thứ tự của các phần tử có khóa bằng nhau', 'có thời gian chạy không đổi', 'không dùng đệ quy', 'không dùng thêm bộ nhớ'], e: 'Cần khi sắp lần lượt theo nhiều khóa.' },
    { q: 'Trong giai đoạn sắp của HeapSort, sau khi đổi gốc với phần tử cuối cần', o: ['vun lại từ gốc với kích thước giảm 1', 'vun lại toàn bộ từ ⌊n/2⌋ − 1', 'vun lại từ gốc với kích thước giữ nguyên', 'đổi tiếp gốc với phần tử kế cuối'], e: 'Chỉ gốc bị phá tính chất đống, và phần tử vừa đưa về cuối không còn thuộc đống.' },
    { q: 'Trộn hai dãy đã sắp có m và n phần tử cần nhiều nhất bao nhiêu phép so sánh khóa?', o: ['m + n − 1', 'm · n', 'max(m, n)', 'm + n + 1'], e: 'Mỗi phép so sánh đưa ra một phần tử; phần tử cuối cùng không cần so.' },
    { q: 'Dãy 1000 phần tử đã gần như sắp đúng, chỉ vài phần tử lệch một hai vị trí. Nên chọn', o: ['sắp xếp chèn', 'sắp xếp chọn', 'sắp xếp nhanh với chốt cuối', 'sắp xếp vun đống'], e: 'Chèn tốn O(n + số nghịch thế), ở đây gần O(n).' }
  ]
});
}
