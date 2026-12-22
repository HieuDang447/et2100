{
const R = String.raw;
CH.push({
  id: 2, t: 'Mảng và danh sách tuyến tính', src: 'slide',
  d: 'Hàm địa chỉ của mảng, ngăn xếp, hàng đợi, danh sách móc nối đơn và kép.',
  s: [
    { t: 'Mảng và hàm địa chỉ', b: [
      '<b>Mảng</b> là tập cố định các phần tử cùng kiểu, nằm trong các ô nhớ liền nhau. Vì liền nhau và bằng cỡ nên địa chỉ tính được ngay, truy nhập phần tử bất kỳ chỉ tốn O(1).',
      'Slide đánh số từ 1. Gọi A<sub>0</sub> là địa chỉ đầu, c là số byte mỗi ô, mảng hai chiều có M hàng, N cột:',
      { tb: [['Loại', 'Địa chỉ (chỉ số từ 1)'], ['Một chiều', 'A₀ + c·(i − 1)'], ['Hai chiều, ưu tiên hàng', 'A₀ + c·[N·(i − 1) + (j − 1)]'], ['Hai chiều, ưu tiên cột', 'A₀ + c·[M·(j − 1) + (i − 1)]']] },
      '<b>Đi ngược</b> từ ô thứ z (tính từ 1), ưu tiên hàng: i = (z − 1) div N + 1, j = (z − 1) mod N + 1. Ưu tiên cột thì thay N bằng M và đổi vai i, j.',
      'Mảng n chiều L<sub>1</sub> × … × L<sub>n</sub>, ưu tiên hàng: f = c·[(i<sub>1</sub>−1)·L<sub>2</sub>L<sub>3</sub>…L<sub>n</sub> + (i<sub>2</sub>−1)·L<sub>3</sub>…L<sub>n</sub> + … + (i<sub>n</sub>−1)].',
      { trap: 'Ưu tiên <b>hàng</b> thì nhân với số <b>cột</b> N, ưu tiên <b>cột</b> thì nhân với số <b>hàng</b> M. Trong C/C++ chỉ số bắt đầu từ 0 nên bỏ các dấu "− 1".' },
      { ul: ['<b>Được:</b> cài đơn giản, truy nhập nhanh và đều.', '<b>Mất:</b> kích thước cố định, cần vùng nhớ liên tục, chèn hoặc xóa ở giữa phải dịch nhiều phần tử.'] } ] },
    { t: 'Danh sách tuyến tính', b: [
      'Danh sách L = ⟨x<sub>1</sub>, …, x<sub>n</sub>⟩ gồm các phần tử cùng kiểu và có <b>thứ tự trước sau</b> duy nhất. Khác mảng ở chỗ: <b>độ dài thay đổi</b> khi chạy.',
      { ul: ['Thao tác: khởi tạo, bổ sung (cần chưa đầy), loại bỏ (cần không rỗng), tìm kiếm, sắp xếp, nối, tách.', '<b>Ngăn xếp</b> (stack): vào sau ra trước, LIFO.', '<b>Hàng đợi</b> (queue): vào trước ra trước, FIFO.', '<b>Hàng đợi ưu tiên</b>: độ ưu tiên cao ra trước; cùng độ ưu tiên thì theo thứ tự vào.'] } ] },
    { t: 'Ngăn xếp bằng mảng', b: [
      'Lưu mảng [[info]] và số phần tử [[n]]. Đỉnh nằm ở vị trí [[n - 1]]. Rỗng khi n = 0, đầy khi n = MAX.',
      { c: R`typedef struct {
    int info[MAX];
    int n;                 // so phan tu, dinh o info[n-1]
} Stack;

void Initialize(Stack *S) { S->n = 0; }
bool IsEmpty(Stack *S)    { return S->n == 0; }
bool IsFull(Stack *S)     { return S->n == MAX; }

void Push(int K, Stack *S) {
    if (IsFull(S)) return;
    S->info[S->n++] = K;   // ghi roi moi tang n
}
int Pop(Stack *S) {
    if (IsEmpty(S)) return -1;
    return S->info[--S->n]; // giam n roi moi doc
}` },
      { fix: 'Slide viết [[S→n++; S→info[S→n] = K;]] và [[Pop]] trả về [[info[n--]]]. Cách này đặt đỉnh ở [[info[n]]], lệch với câu "đỉnh ở vị trí n−1" ngay trong slide: ô [[info[0]]] bị bỏ phí và khi n lên tới MAX sẽ ghi ra ngoài mảng. Code ở trên đã sửa.' },
      { lab: ['stack', '1, 2, 3, -, 4, -, -'] },
      'Ứng dụng: gọi hàm và đệ quy, hoàn tác (undo), lịch sử trình duyệt, kiểm tra ngoặc, đổi cơ số.' ] },
    { t: 'Hàng đợi', b: [
      'Thêm ở <b>cuối</b> (rear), lấy ở <b>đầu</b> (front). Nếu cài bằng mảng thường, sau vài lần lấy ra phần đầu mảng bị bỏ trống. Cách sửa là <b>mảng vòng</b>: chỉ số quay lại 0 khi chạm cuối.',
      { c: R`struct Queue { int a[MAX]; int f, n; };   // f: vi tri dau, n: so phan tu

void init(Queue &q)  { q.f = q.n = 0; }
bool push(Queue &q, int x) {
    if (q.n == MAX) return false;
    q.a[(q.f + q.n) % MAX] = x;  q.n++;
    return true;
}
bool pop(Queue &q, int &x) {
    if (q.n == 0) return false;
    x = q.a[q.f];  q.f = (q.f + 1) % MAX;  q.n--;
    return true;
}` },
      { note: 'Slide chỉ mô tả nguyên tắc FIFO rồi giao cài bằng mảng làm bài tập. Mảng vòng là cách làm phổ biến, mình bổ sung.' },
      { lab: ['queue', '1, 2, 3, -, 4, -, -'] } ] },
    { t: 'Danh sách móc nối đơn', b: [
      'Mỗi <b>nút</b> gồm dữ liệu [[info]] và con trỏ [[next]] tới nút sau. Con trỏ [[H]] trỏ vào nút đầu. Nút cuối có [[next = NULL]], danh sách rỗng khi [[H = NULL]].',
      { c: R`struct Node { int info; Node *next; };
typedef Node* PNode;

void insertHead(PNode &H, int x) {        // O(1)
    H = new Node{x, H};
}
void insertAfter(PNode P, int x) {        // O(1), P khac NULL
    P->next = new Node{x, P->next};
}
void insertTail(PNode &H, int x) {        // O(n): phai di toi cuoi
    if (!H) { insertHead(H, x); return; }
    PNode p = H;
    while (p->next) p = p->next;
    insertAfter(p, x);
}
void deleteNode(PNode &H, PNode P) {
    if (!H || !P) return;
    if (H == P) H = P->next;
    else {
        PNode R = H;
        while (R && R->next != P) R = R->next;  // tim nut dung truoc P
        if (!R) return;
        R->next = P->next;
    }
    delete P;
}` },
      { trap: 'Khi chèn, luôn nối nút mới vào phần sau <b>trước</b>, rồi mới sửa nút trước: [[Q->next = P->next; P->next = Q;]]. Đảo hai lệnh là mất cả phần đuôi.' },
      { fix: 'Trong slide, các hàm nhận [[LinkedList H]] theo giá trị nên lệnh [[H = Q]] hay [[H = NULL]] bên trong không đổi được H ở ngoài. Hãy truyền tham chiếu [[PNode &H]]. Ngoài ra [[DeleteNode]] trong slide quên [[delete]] khi xóa nút đầu.' },
      '<b>Mẹo trong slide</b>, chèn <b>trước</b> P mà không cần tìm nút trước: tạo Q sau P, chép dữ liệu của P sang Q, rồi ghi giá trị mới vào P. Tốn O(1).' ] },
    { t: 'Nối kép, nối vòng, ngăn xếp và hàng đợi móc nối', b: [
      { ul: ['<b>Nối kép</b>: mỗi nút có [[nextL]] và [[nextR]], đi được hai chiều, tốn thêm một con trỏ mỗi nút.', '<b>Nối vòng</b>: nút cuối trỏ về nút đầu, không nút nào có con trỏ NULL.', '<b>Ngăn xếp móc nối</b>: một con trỏ S vừa là đỉnh vừa là điểm truy nhập. Push là chèn đầu, Pop là xóa đầu, đều O(1).', '<b>Hàng đợi móc nối</b>: hai con trỏ F và R. Thêm sau R, lấy ở F, đều O(1).'] },
      { c: R`struct Queue { PNode F, R; };

void insertQ(Queue &Q, int x) {
    PNode P = new Node{x, NULL};
    if (!Q.F) Q.F = Q.R = P;
    else { Q.R->next = P; Q.R = P; }
}
bool deleteQ(Queue &Q, int &x) {
    if (!Q.F) return false;
    PNode P = Q.F;
    x = P->info;
    Q.F = P->next;
    if (!Q.F) Q.R = NULL;      // lay ra phan tu cuoi cung
    delete P;
    return true;
}` },
      { fix: 'Slide bỏ qua lệnh [[Q.R = NULL]] khi hàng đợi vừa rỗng và không [[delete]] nút đã lấy, nên R còn trỏ vào nút cũ và bộ nhớ bị rò. Nên thêm hai lệnh này khi viết bài.' } ] },
    { t: 'So sánh mảng và danh sách móc nối', b: [
      { tb: [['Thao tác', 'Mảng', 'Móc nối đơn'], ['Chèn, xóa ở đầu', 'O(n)', 'O(1)'], ['Chèn, xóa ở cuối', 'O(n)', 'O(n)'], ['Chèn, xóa ở giữa', 'O(n)', 'O(1)'], ['Lấy phần tử thứ i', 'O(1)', 'O(n)'], ['Đếm số phần tử', 'O(1)', 'O(n)'], ['Duyệt hết', 'O(n)', 'O(n)']] },
      { note: 'Đây là bảng trong slide. Hai chỗ cần hiểu đúng: O(1) ở giữa là khi <b>đã có con trỏ</b> tới đúng chỗ, còn phải đi tìm thì vẫn O(n). Và nếu mảng còn chỗ trống thì chèn hoặc xóa ở cuối thực ra là O(1); O(n) ứng với việc phải cấp phát lại mảng.' } ] }
  ],
  ex: [
    { t: 'Tính địa chỉ phần tử', lv: 1, q: 'Mảng A[5][8] (5 hàng, 8 cột, chỉ số từ 1), A₀ = 1000, mỗi phần tử 4 byte. Tính địa chỉ A[3,6] theo ưu tiên hàng và ưu tiên cột.', s: ['Ưu tiên hàng: trước A[3,6] có 2 hàng đầy (2·8 = 16 phần tử) và 5 phần tử cùng hàng, tổng 21. Địa chỉ 1000 + 4·21 = <b>1084</b>.', 'Ưu tiên cột: trước nó có 5 cột đầy (5·5 = 25 phần tử) và 2 phần tử cùng cột, tổng 27. Địa chỉ 1000 + 4·27 = <b>1108</b>.'] },
    { t: 'Chèn và xóa trong mảng', lv: 1, q: 'Viết hàm chèn một số vào vị trí pos và hàm xóa số ở vị trí pos (bài 1, 2 trong slide).', s: ['Chèn: dịch các phần tử từ <b>cuối về</b> pos sang phải một ô, rồi ghi. Dịch từ đầu sẽ ghi đè mất dữ liệu.', 'Xóa: dịch các phần tử sau pos sang trái một ô, từ trái qua phải.', 'Cả hai đều O(n) vì xấu nhất dịch hết mảng.'], sol: R`#include <iostream>
using namespace std;

bool insertAt(int a[], int &n, int cap, int pos, int x) {
    if (n == cap || pos < 0 || pos > n) return false;
    for (int i = n; i > pos; i--) a[i] = a[i - 1];
    a[pos] = x;
    n++;
    return true;
}
bool removeAt(int a[], int &n, int pos) {
    if (pos < 0 || pos >= n) return false;
    for (int i = pos; i < n - 1; i++) a[i] = a[i + 1];
    n--;
    return true;
}
int main() {
    int a[10] = {1, 2, 4, 5}, n = 4;
    insertAt(a, n, 10, 2, 3);     // 1 2 3 4 5
    removeAt(a, n, 0);            // 2 3 4 5
    for (int i = 0; i < n; i++) cout << a[i] << " ";
}`, out: '2 3 4 5' },
    { t: 'Gộp hai mảng đã sắp', lv: 1, q: 'Gộp hai mảng tăng dần thành một mảng tăng dần (bài 3 trong slide). Đây cũng là lõi của sắp xếp trộn.', s: ['Hai biến chạy i, j ở đầu mỗi mảng. Mỗi lần chép số nhỏ hơn.', 'Một mảng hết thì chép nốt mảng kia.', 'Mỗi phần tử được chép đúng một lần nên O(m + n).'], sol: R`#include <iostream>
using namespace std;

void mergeArr(int p[], int m, int q[], int n, int a[]) {
    int i = 0, j = 0, k = 0;
    while (i < m && j < n) a[k++] = (p[i] <= q[j]) ? p[i++] : q[j++];
    while (i < m) a[k++] = p[i++];
    while (j < n) a[k++] = q[j++];
}
int main() {
    int p[] = {1, 4, 9}, q[] = {2, 3, 10, 12}, a[7];
    mergeArr(p, 3, q, 4, a);
    for (int x : a) cout << x << " ";
}`, out: '1 2 3 4 9 10 12' },
    { t: 'Đổi sang nhị phân và kiểm tra ngoặc', lv: 2, q: 'Dùng ngăn xếp: (a) in số nguyên không âm x dưới dạng nhị phân; (b) kiểm tra các cặp {}, [], () có hợp lệ không.', s: ['(a) Chia 2 liên tiếp, đẩy số dư vào. Số dư sinh ra từ phải sang trái nên lấy ra từ ngăn xếp là đúng thứ tự. Nhớ xử lý riêng x = 0.', '(b) Gặp ngoặc mở thì đẩy. Gặp ngoặc đóng thì đỉnh phải là ngoặc mở cùng loại, nếu không (hoặc ngăn xếp rỗng) là sai.', 'Hết chuỗi, ngăn xếp phải <b>rỗng</b>. Đây là điều kiện hay bị quên.'], sol: R`#include <iostream>
#include <stack>
#include <string>
using namespace std;

void toBinary(unsigned x) {
    stack<int> s;
    do { s.push(x % 2); x /= 2; } while (x > 0);
    while (!s.empty()) { cout << s.top(); s.pop(); }
    cout << endl;
}
bool valid(const string &e) {
    stack<char> s;
    for (char c : e) {
        if (c == '(' || c == '[' || c == '{') s.push(c);
        else if (c == ')' || c == ']' || c == '}') {
            char open = (c == ')') ? '(' : (c == ']') ? '[' : '{';
            if (s.empty() || s.top() != open) return false;
            s.pop();
        }
    }
    return s.empty();
}
int main() {
    toBinary(13);
    cout << valid("{a*[b+(c-d)]}") << valid("(a+b]") << valid("((a)") << endl;
}`, out: '1101\n100' },
    { t: 'Đảo ngược danh sách nối đơn', lv: 2, q: 'Viết hàm đảo ngược danh sách nối đơn tại chỗ, không tạo nút mới.', s: ['Đi qua từng nút với ba con trỏ: [[prev]], [[cur]], [[nxt]].', 'Mỗi bước: nhớ [[nxt = cur->next]], quay mũi tên [[cur->next = prev]], rồi tiến cả hai lên.', 'Hết danh sách thì [[prev]] là đầu mới. O(n) thời gian, O(1) bộ nhớ.'], sol: R`#include <iostream>
using namespace std;

struct Node { int info; Node *next; };

Node* reverseList(Node *H) {
    Node *prev = NULL, *cur = H;
    while (cur) {
        Node *nxt = cur->next;
        cur->next = prev;
        prev = cur;
        cur = nxt;
    }
    return prev;
}
int main() {
    Node *H = NULL;
    for (int x = 5; x >= 1; x--) H = new Node{x, H};   // 1 2 3 4 5
    H = reverseList(H);
    while (H) { cout << H->info << " "; Node *t = H; H = H->next; delete t; }
}`, out: '5 4 3 2 1' },
    { t: 'Danh sách nối kép', lv: 3, q: 'Cài danh sách nối kép thẳng: chèn đầu, chèn cuối, chèn sau nút có giá trị X, xóa nút có giá trị X (bài 2, tuần 4).', s: ['Giữ hai con trỏ H (đầu) và T (cuối) nên chèn cuối cũng là O(1).', 'Chèn sau P cần sửa <b>4</b> con trỏ: hai của nút mới, [[P->nextR]], và [[nextL]] của nút đứng sau (nếu có; nếu không thì cập nhật T).', 'Xóa P: nối hai bên của P với nhau; bên nào không có thì cập nhật H hoặc T.'], sol: R`#include <iostream>
using namespace std;

struct DNode { int info; DNode *nextL, *nextR; };
struct DList { DNode *H = NULL, *T = NULL; };

void insertAfter(DList &L, DNode *P, int x) {      // P = NULL: chen dau
    DNode *Q = new DNode{x, P, P ? P->nextR : L.H};
    if (Q->nextL) Q->nextL->nextR = Q; else L.H = Q;
    if (Q->nextR) Q->nextR->nextL = Q; else L.T = Q;
}
DNode* find(DList &L, int x) {
    DNode *p = L.H;
    while (p && p->info != x) p = p->nextR;
    return p;
}
void removeNode(DList &L, DNode *P) {
    if (!P) return;
    if (P->nextL) P->nextL->nextR = P->nextR; else L.H = P->nextR;
    if (P->nextR) P->nextR->nextL = P->nextL; else L.T = P->nextL;
    delete P;
}
int main() {
    DList L;
    insertAfter(L, NULL, 1);             // chen dau
    insertAfter(L, L.T, 3);              // chen cuoi
    insertAfter(L, find(L, 1), 2);       // chen sau nut 1
    insertAfter(L, L.T, 4);
    removeNode(L, find(L, 3));
    for (DNode *p = L.H; p; p = p->nextR) cout << p->info << " ";
    for (DNode *p = L.T; p; p = p->nextL) cout << p->info << " ";
}`, out: '1 2 4 4 2 1' },
    { t: 'Hàng đợi ưu tiên', lv: 2, q: 'Cài hàng đợi ưu tiên bằng mảng: ưu tiên cao ra trước, cùng ưu tiên thì ai vào trước ra trước (tình huống bệnh nhân đỏ, vàng, xanh).', s: ['Lấy ra: quét tìm phần tử có ưu tiên <b>lớn hơn hẳn</b> (dấu >). Dùng > chứ không ≥ để giữ phần tử vào trước khi bằng nhau.', 'Dịch các phần tử sau nó sang trái để lấp chỗ. Thêm O(1), lấy ra O(n).', 'Lưu ý: hàm [[peek]] trong slide khi bằng ưu tiên lại chọn phần tử có <b>value lớn hơn</b>, khác với nguyên tắc FIFO nêu ở phần lý thuyết. Đề cho code nào thì chạy tay theo đúng code đó.'], sol: R`#include <iostream>
using namespace std;

struct Item { char name; int priority; };
Item pr[100];
int n = 0;

void enqueue(char name, int p) { pr[n++] = {name, p}; }
Item dequeue() {                       // gia thiet n > 0
    int best = 0;
    for (int i = 1; i < n; i++)
        if (pr[i].priority > pr[best].priority) best = i;
    Item r = pr[best];
    for (int i = best; i < n - 1; i++) pr[i] = pr[i + 1];
    n--;
    return r;
}
int main() {
    enqueue('A', 1); enqueue('B', 3); enqueue('C', 2); enqueue('D', 3);
    while (n) cout << dequeue().name << " ";
}`, out: 'B D C A' }
  ],
  q: [
    { q: 'Mảng hai chiều M hàng, N cột, lưu ưu tiên cột, chỉ số từ 1, A₀ = 0. Địa chỉ của phần tử [i, j] là', o: ['c·[M(j−1) + i − 1]', 'c·[N(i−1) + j − 1]', 'c·[M(i−1) + j − 1]', 'c·[N(j−1) + i − 1]'], e: 'Ưu tiên cột: trước cột j có j−1 cột đầy, mỗi cột M phần tử.' },
    { q: 'Hai lệnh nào chèn đúng nút Q vào sau nút P?', o: ['Q->next = P->next; P->next = Q;', 'P->next = Q; Q->next = P->next;', 'P->next = Q->next; Q->next = P;', 'Q->next = P; P->next = Q;'], e: 'Làm ngược lại thì Q->next sẽ trỏ vào chính Q, mất phần đuôi.' },
    { q: 'Cần xóa nút mà con trỏ P trỏ tới trong danh sách nối đơn (chỉ biết H và P, P không phải nút đầu). Thao tác tốn thời gian nhất là', o: ['tìm nút đứng ngay trước P, O(n)', 'giải phóng P, O(n)', 'gán lại con trỏ, O(n)', 'kiểm tra danh sách rỗng, O(n)'], e: 'Danh sách đơn không đi lùi được nên phải duyệt từ H.' },
    { q: 'Hàng đợi móc nối có F, R. Khi lấy ra phần tử duy nhất còn lại cần', o: ['gán cả F và R bằng NULL', 'chỉ gán F bằng NULL', 'chỉ gán R bằng NULL', 'không cần gán gì'], e: 'Nếu quên R, lần thêm sau có thể dùng con trỏ treo.' },
    { q: 'Thao tác nào mảng làm nhanh hơn danh sách móc nối đơn?', o: ['Lấy phần tử thứ i', 'Chèn vào đầu', 'Xóa phần tử đầu', 'Chèn vào sau một nút đã biết'], e: 'Mảng tính địa chỉ trực tiếp, O(1). Danh sách phải đi từ đầu, O(n).' },
    { q: 'Ứng dụng nào dùng hàng đợi chứ không phải ngăn xếp?', o: ['Bộ đệm lệnh in', 'Hoàn tác (undo)', 'Lưu các lời gọi hàm đệ quy', 'Kiểm tra cặp ngoặc'], e: 'Lệnh in gửi trước được in trước: FIFO.' },
    { q: 'Với ngăn xếp có mảng info và số phần tử n (đỉnh ở n−1), lệnh Push đúng là', o: ['info[n] = K; n++;', 'n++; info[n] = K;', 'info[n-1] = K; n++;', 'n--; info[n] = K;'], e: 'Vị trí trống tiếp theo là n; ghi xong mới tăng. Cách thứ hai bỏ phí ô 0 và tràn mảng khi đầy.' },
    { q: 'Hàng đợi mảng vòng MAX = 5, đầu f = 3, đang có n = 3 phần tử. Phần tử thêm vào tiếp theo nằm ở chỉ số', o: ['1', '6', '0', '2'], e: '(f + n) mod MAX = 6 mod 5 = 1.' },
    { q: 'Danh sách nối kép so với nối đơn thì', o: ['đi được hai chiều nhưng tốn thêm bộ nhớ', 'tốn ít bộ nhớ hơn', 'truy nhập phần tử thứ i trong O(1)', 'không cần con trỏ đầu'], e: 'Mỗi nút thêm một con trỏ, đổi lại duyệt được cả hai hướng.' },
    { q: 'Trong danh sách nối vòng, khi duyệt từ H thì dừng khi', o: ['con trỏ quay lại H', 'con trỏ bằng NULL', 'gặp giá trị 0', 'next của nút bằng NULL'], e: 'Danh sách vòng (không rỗng) không có con trỏ NULL.' },
    { q: 'Chèn một phần tử vào ĐẦU mảng đang có n phần tử cần dịch', o: ['n phần tử', '1 phần tử', 'n/2 phần tử', '0 phần tử'], e: 'Mọi phần tử đều lùi một ô, nên O(n).' },
    { q: 'Hàm void f(PNode H) { H = NULL; } được gọi với danh sách L. Sau lời gọi', o: ['L không đổi', 'L rỗng', 'L mất nút đầu', 'chương trình luôn báo lỗi'], e: 'H truyền theo giá trị, chỉ bản sao bị đổi. Muốn đổi L phải dùng PNode &H hoặc con trỏ kép.' }
  ]
});
}
