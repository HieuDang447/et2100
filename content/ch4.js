{
const R = String.raw;
CH.push({
  id: 4, t: 'Cấu trúc cây', src: 'slide',
  d: 'Thuật ngữ, duyệt cây, cây tìm kiếm, cây cân bằng AVL, DSW và cây biểu thức.',
  s: [
    { t: 'Thuật ngữ phải thuộc', b: [
      '<b>Cây</b> là cấu trúc phi tuyến, có một nút <b>gốc</b>; mỗi nút khác gốc có đúng <b>một cha</b> và từ 0 đến n con.',
      { tb: [['Thuật ngữ', 'Nghĩa'], ['Kích thước', 'Số nút của cây'], ['Cấp của nút', 'Số con của nút'], ['Cấp của cây', 'Cấp lớn nhất trong các nút'], ['Lá / nút nhánh', 'Không có con / có ít nhất một con'], ['Mức', 'Gốc mức 1 (có sách lấy 0), con hơn cha 1'], ['Độ sâu của nút', 'Số cạnh từ gốc tới nút, gốc = 0'], ['Chiều cao của nút', 'Số cạnh từ nút tới lá sâu nhất, lá = 0'], ['Chiều cao cây', 'Chiều cao của gốc'], ['Rừng', 'Tập gồm nhiều cây, có thể rỗng']] },
      'Tính chất: <b>số nút = số nhánh + 1</b>, và từ gốc đến mỗi nút có duy nhất một đường đi.',
      { trap: 'Đọc kỹ quy ước của đề: "mức của gốc" theo slide là 1, còn "độ sâu" và "chiều cao" đếm cạnh nên cây một nút có chiều cao 0. Cây rỗng quy ước chiều cao −1.' } ] },
    { t: 'Cây nhị phân', b: [
      'Mỗi nút tối đa hai con, phân biệt rõ <b>con trái</b> và <b>con phải</b> kể cả khi chỉ có một con. Nút kép có 2 con, nút đơn có 1, nút lá có 0.',
      { ul: ['<b>Suy biến</b>: mỗi nút tối đa một con, thực chất là danh sách. Chiều cao n − 1.', '<b>Đầy đủ</b> (theo slide: mọi mức đều kín): chiều cao h thì có 2<sup>h+1</sup> − 1 nút, mức i có 2<sup>i−1</sup> nút.', '<b>Hoàn chỉnh</b>: kín đến độ sâu h − 1, mức cuối dồn hết về bên trái.'] },
      'Với cây n nút chiều cao h: <b>log₂(n+1) ≤ h + 1 ≤ n</b>.',
      '<b>Đánh số từ 1</b> theo từng mức (cây hoàn chỉnh N nút): con của i là 2i và 2i + 1, cha của j là ⌊j/2⌋. Nút i là lá nếu 2i > N, là nút đơn nếu 2i = N, là nút kép nếu 2i &lt; N. Nhờ vậy lưu được bằng mảng.',
      { trap: 'Đánh số từ 1 thì con là 2i, 2i+1. Đánh số từ 0 (như HeapSort) thì con là 2i+1, 2i+2 và cha là ⌊(i−1)/2⌋. Lẫn hai công thức là lỗi mất điểm thường gặp.' },
      'Cài bằng móc nối: mỗi nút có [[Info]], [[LP]], [[RP]]. Cây N nút có 2N con trỏ, dùng N − 1, nên có <b>N + 1 con trỏ rỗng</b>.' ] },
    { t: 'Duyệt cây', b: [
      { ul: ['<b>Trước</b> (NLR): gốc, trái, phải.', '<b>Giữa</b> (LNR): trái, gốc, phải.', '<b>Sau</b> (LRN): trái, phải, gốc.', '<b>Theo mức</b>: từng tầng từ trên xuống, trái sang phải, dùng <b>hàng đợi</b>.'] },
      { c: R`void preOrder(Node *T) {
    if (T == NULL) return;
    visit(T);
    preOrder(T->LP);
    preOrder(T->RP);
}
void levelOrder(Node *T) {
    queue<Node*> Q;
    if (T) Q.push(T);
    while (!Q.empty()) {
        Node *P = Q.front(); Q.pop();
        visit(P);
        if (P->LP) Q.push(P->LP);
        if (P->RP) Q.push(P->RP);
    }
}` },
      { tree: '1(2(4,5),3(6,))', cap: 'Ví dụ trong slide. Trước: 1 2 4 5 3 6. Giữa: 4 2 5 1 6 3. Sau: 4 5 2 6 3 1.' },
      '<b>Dựng lại cây</b> từ hai dãy: có <b>giữa + trước</b> hoặc <b>giữa + sau</b> là xác định duy nhất. Lấy gốc từ dãy trước (phần tử đầu) hoặc dãy sau (phần tử cuối), rồi dùng dãy giữa để tách trái, phải.',
      { trap: 'Chỉ có trước + sau thì nói chung <b>không</b> dựng được duy nhất, vì nút có một con không biết là trái hay phải.' } ] },
    { t: 'Cây nhị phân tìm kiếm (BST)', b: [
      'Tại <b>mọi</b> nút: khóa trong cây con trái nhỏ hơn nút, khóa trong cây con phải lớn hơn nút. Hệ quả: <b>duyệt giữa cho dãy tăng dần</b>.',
      'Tìm và chèn: so với nút, nhỏ hơn đi trái, lớn hơn đi phải. Chèn thì đặt vào chỗ trống đầu tiên, nên nút mới luôn là lá. Tốn O(h): cây cân bằng là O(log n), suy biến là O(n).',
      { c: R`void insertT(Node *&root, int x) {
    if (root == NULL) root = new Node{x, NULL, NULL};
    else if (x < root->Key) insertT(root->LP, x);
    else if (x > root->Key) insertT(root->RP, x);   // trung khoa: bo qua
}` },
      '<b>Xóa</b> nút có ba trường hợp:',
      { ul: ['Nút lá: gỡ thẳng.', 'Nút có một con: nối con đó vào cha của nút bị xóa.', 'Nút có hai con: thay khóa bằng <b>lớn nhất của cây con trái</b> hoặc <b>nhỏ nhất của cây con phải</b>, rồi xóa nút vừa lấy khóa.'] },
      { lab: ['bst', '10, 4, 11, 2, 9, 8, 6, 5, 7, -9'] },
      { trap: 'Hai cách thay cho hai cây khác nhau, cả hai đều đúng tính chất BST. Code trong slide dùng <b>Max(cây con trái)</b>. Đề nói cách nào thì làm đúng cách đó.' },
      { fix: 'Trong hàm [[DelNode]] của slide có dòng [[if (P->RP = NULL)]]. Đó là phép gán, phải là [[==]]. Nếu đề đưa code này và hỏi lỗi sai thì đây là chỗ cần chỉ ra.' } ] },
    { t: 'Cây cân bằng AVL', b: [
      '<b>Yếu tố cân bằng</b>: BF = chiều cao cây con phải − chiều cao cây con trái. Cây AVL là BST mà mọi nút có BF thuộc {−1, 0, 1}. Cây con rỗng có chiều cao −1.',
      'Sau khi chèn, đi từ chỗ chèn lên gốc, tìm nút <b>đầu tiên</b> có |BF| = 2 (nút lệch thấp nhất). Nhìn hướng lệch của nút đó và của con bên nặng:',
      { tb: [['Dạng', 'BF nút lệch', 'BF con', 'Cách sửa'], ['LL', '−2', '−1', 'Quay phải tại nút lệch'], ['RR', '+2', '+1', 'Quay trái tại nút lệch'], ['LR', '−2', '+1', 'Quay trái tại con, rồi quay phải tại nút lệch'], ['RL', '+2', '−1', 'Quay phải tại con, rồi quay trái tại nút lệch']] },
      '<b>Quay trái tại A</b> (con phải B): B lên thay A, A thành con trái của B, và <b>con trái cũ của B chuyển thành con phải của A</b>. Quay phải thì đối xứng.',
      { lab: ['avl', '15, 20, 24, 10, 13, 7, 30, 36, 25'] },
      '<b>Xóa trong AVL</b>: xóa như BST, rồi đi từ chỗ xóa lên gốc sửa từng nút lệch. Khác với chèn, có thể phải quay ở <b>nhiều</b> nút. Nếu con bên nặng có BF = 0 thì dùng quay đơn.',
      { trap: 'Cùng hướng là quay đơn, ngược hướng là quay kép. Với quay kép, nút "ở giữa về giá trị" trong ba nút sẽ lên làm gốc: dùng để kiểm tra nhanh.' },
      { trap: 'Phải cân bằng lại <b>ngay sau mỗi lần chèn</b>, không chèn hết rồi mới sửa.' } ] },
    { t: 'Thuật toán DSW', b: [
      'Biến cả cây BST thành <b>cân bằng hoàn chỉnh</b> trong hai bước.',
      { ol: ['<b>Duỗi thẳng</b>: đi từ gốc, nút nào còn con trái thì quay phải tại đó, tới khi cây chỉ còn con phải (chuỗi tăng dần).', '<b>Gập lại</b>: thực hiện các đợt quay trái dọc theo chuỗi, cách một nút quay một lần, số lần quay giảm một nửa sau mỗi đợt.'] },
      '<b>Bản chuẩn</b>: m = 2<sup>⌊log₂(n+1)⌋</sup> − 1, tức số lớn nhất dạng 1, 3, 7, 15… không vượt quá n. Quay trái n − m lần, rồi lặp m = ⌊m/2⌋ và quay m lần tới khi m &lt; 1.',
      '<b>Bản trong slide</b>: M = ⌊(n−1)/2⌋ − 1, quay trái M lần, rồi chừng nào M ≥ 1 thì quay trái M lần và M = M/2.',
      { lab: ['dsw', '1, 2, 3, 4, 5, 6'] },
      { fix: 'Hai bản cho cây khác nhau. Với n = 6, bản slide cho cây cao 3, chưa cân bằng hoàn chỉnh; bản chuẩn cho cây cao 2. Slide có ghi "nhiều biến thể", nên nếu đề không cho công thức thì hãy hỏi lại giảng viên bản nào được dùng khi thi.' } ] },
    { t: 'Cây tổng quát và cây biểu thức', b: [
      'Lưu cây tổng quát: mảng cha (A[i] = cha của i, gốc = 0), danh sách các con, hoặc mỗi nút d con trỏ. Cách cuối lãng phí: cây N nút cấp d có <b>N(d−1) + 1</b> con trỏ NULL.',
      '<b>Chuyển thành cây nhị phân tương đương</b>: con cả thành <b>con trái</b>, em kế cận thành <b>con phải</b>.',
      '<b>Cây biểu thức</b>: lá là toán hạng, nút trong là phép toán. Duyệt trước cho <b>tiền tố</b>, duyệt sau cho <b>hậu tố</b>, duyệt giữa cho trung tố (phải tự thêm ngoặc).',
      { lab: ['expr', '((a+b)-c*d)%(f^g/(h-i))'] },
      { trap: 'Cùng độ ưu tiên thì ghép từ trái: a − b − c là (a − b) − c. Riêng lũy thừa thường ghép từ phải.' } ] }
  ],
  ex: [
    { t: 'Dựng BST rồi xóa', lv: 1, q: 'Chèn 50, 30, 70, 20, 40, 60, 80, 35 vào BST rỗng, rồi xóa 30, thay bằng nút nhỏ nhất của cây con phải. Viết dãy duyệt trước và chiều cao sau khi xóa.', s: ['Sau khi chèn: 50 có trái 30, phải 70; 30 có 20 và 40; 40 có con trái 35; 70 có 60 và 80.', 'Cây con phải của 30 có gốc 40, nhỏ nhất là 35. Thay 30 bằng 35, gỡ lá 35 cũ.', 'Duyệt trước: <b>50, 35, 20, 40, 70, 60, 80</b>. Chiều cao: <b>2</b>.', 'Trước khi xóa chiều cao là 3 (50 → 30 → 40 → 35). Luôn vẽ lại cây sau khi xóa.'], lab: ['bst', '50, 30, 70, 20, 40, 60, 80, 35, -30'] },
    { t: 'AVL có đủ bốn dạng quay', lv: 3, q: 'Chèn 15, 20, 24, 10, 13, 7, 30, 36, 25 vào AVL rỗng. Ghi các phép quay, dãy duyệt trước và chiều cao.', s: ['Chèn 24: 15 lệch +2, con 20 lệch phải → <b>RR</b> tại 15.', 'Chèn 13: 15 lệch −2, con 10 lệch phải → <b>LR</b> tại 15.', 'Chèn 7: 20 lệch −2, con 13 lệch trái → <b>LL</b> tại 20.', 'Chèn 36: 24 lệch +2, con 30 lệch phải → <b>RR</b> tại 24.', 'Chèn 25: 20 lệch +2, con 30 lệch trái → <b>RL</b> tại 20.', 'Duyệt trước: <b>13, 10, 7, 24, 20, 15, 30, 25, 36</b>, chiều cao <b>3</b>.'], lab: ['avl', '15, 20, 24, 10, 13, 7, 30, 36, 25'] },
    { t: 'Dựng cây từ hai dãy duyệt', lv: 2, q: 'Duyệt trước: A B D E C F. Duyệt giữa: D B E A F C. Tìm dãy duyệt sau.', s: ['Gốc là A (đầu dãy trước). Trong dãy giữa: bên trái A là D B E, bên phải là F C.', 'Cây con trái có dãy trước B D E, nên gốc B, con trái D, con phải E.', 'Cây con phải có dãy trước C F, gốc C; trong dãy giữa F đứng trước C nên F là <b>con trái</b> của C.', 'Duyệt sau: <b>D E B F C A</b>.'] },
    { t: 'Cài BST đầy đủ', lv: 2, q: 'Viết BST với các thao tác: chèn, xóa, duyệt giữa, đếm nút, chiều cao, nhỏ nhất (bài 1 trong slide).', s: ['Hầu hết là đệ quy theo khuôn: xử lý cây rỗng, rồi kết hợp kết quả hai cây con.', 'Chiều cao: cây rỗng trả −1 để lá có chiều cao 0.', 'Xóa: hàm nhận [[Node *&t]] nên gán lại t là tự nối lại với cha.'], sol: R`#include <iostream>
using namespace std;

struct Node { int data; Node *left, *right; };

void insert(Node *&t, int x) {
    if (!t) t = new Node{x, NULL, NULL};
    else if (x < t->data) insert(t->left, x);
    else if (x > t->data) insert(t->right, x);
}
Node* smallest(Node *t) { while (t && t->left) t = t->left; return t; }
void erase(Node *&t, int x) {
    if (!t) return;
    if (x < t->data) erase(t->left, x);
    else if (x > t->data) erase(t->right, x);
    else if (t->left && t->right) {            // hai con
        t->data = smallest(t->right)->data;
        erase(t->right, t->data);
    } else {                                    // 0 hoac 1 con
        Node *q = t;
        t = t->left ? t->left : t->right;
        delete q;
    }
}
int total(Node *t)  { return t ? 1 + total(t->left) + total(t->right) : 0; }
int height(Node *t) { return t ? 1 + max(height(t->left), height(t->right)) : -1; }
void inorder(Node *t) { if (t) { inorder(t->left); cout << t->data << " "; inorder(t->right); } }
void preorder(Node *t) { if (t) { cout << t->data << " "; preorder(t->left); preorder(t->right); } }

int main() {
    Node *t = NULL;
    for (int x : {50, 30, 70, 20, 40, 60, 80, 35}) insert(t, x);
    erase(t, 30);
    preorder(t); cout << endl;
    inorder(t);  cout << endl;
    cout << total(t) << " " << height(t) << " " << smallest(t)->data;
}`, out: '50 35 20 40 70 60 80\n20 35 40 50 60 70 80\n7 2 20' },
    { t: 'Cài phép chèn AVL', lv: 3, q: 'Viết hàm chèn trong cây AVL (bài 4 trong slide).', s: ['Mỗi nút lưu chiều cao h để tính BF trong O(1).', 'Chèn đệ quy như BST. Lúc quay lui, cập nhật h rồi kiểm tra BF; nhờ quay lui đi từ dưới lên nên nút lệch thấp nhất được xử lý trước.', 'Phép quay trả về gốc mới, nhớ cập nhật h nút dưới trước, nút trên sau.'], sol: R`#include <iostream>
using namespace std;

struct Node { int k, h; Node *l, *r; };
int H(Node *t)  { return t ? t->h : -1; }
int BF(Node *t) { return H(t->r) - H(t->l); }
void upd(Node *t) { t->h = 1 + max(H(t->l), H(t->r)); }

Node* rotL(Node *a) { Node *b = a->r; a->r = b->l; b->l = a; upd(a); upd(b); return b; }
Node* rotR(Node *a) { Node *b = a->l; a->l = b->r; b->r = a; upd(a); upd(b); return b; }

Node* insert(Node *t, int k) {
    if (!t) return new Node{k, 0, NULL, NULL};
    if (k < t->k) t->l = insert(t->l, k);
    else if (k > t->k) t->r = insert(t->r, k);
    upd(t);
    if (BF(t) == 2) {
        if (BF(t->r) < 0) t->r = rotR(t->r);    // RL
        return rotL(t);
    }
    if (BF(t) == -2) {
        if (BF(t->l) > 0) t->l = rotL(t->l);    // LR
        return rotR(t);
    }
    return t;
}
void pre(Node *t) { if (t) { cout << t->k << " "; pre(t->l); pre(t->r); } }

int main() {
    Node *t = NULL;
    for (int x : {15, 20, 24, 10, 13, 7, 30, 36, 25}) t = insert(t, x);
    pre(t);
    cout << "h=" << H(t);
}`, out: '13 10 7 24 20 15 30 25 36 h=3' },
    { t: 'DSW chạy tay', lv: 3, q: 'Cho BST là chuỗi lệch phải 1, 2, …, 10. Dùng DSW bản chuẩn, cho biết m, số phép quay trái mỗi đợt và dãy duyệt trước.', s: ['m là số lớn nhất dạng 2<sup>k</sup> − 1 không quá 10: m = 7. n − m = 3.', 'Đợt đầu quay 3 lần tại 1, 3, 5: chuỗi bên phải còn 2, 4, 6, 7, 8, 9, 10.', 'm = 3: quay 3 lần tại 2, 6, 8. m = 1: quay 1 lần tại 4.', 'Duyệt trước: <b>7, 4, 2, 1, 3, 6, 5, 9, 8, 10</b>. Tổng 7 phép quay trái, chiều cao 3.'], lab: ['dsw', '1, 2, 3, 4, 5, 6, 7, 8, 9, 10'] },
    { t: 'Biểu thức sang cây và hậu tố', lv: 3, q: 'Viết chương trình đổi chuỗi biểu thức trung tố (toán hạng một ký tự) thành cây, rồi in tiền tố và hậu tố (bài 3 trong slide).', s: ['Dùng hai ngăn xếp: một chứa cây con, một chứa toán tử.', 'Gặp toán tử: chừng nào đỉnh ngăn xếp toán tử có ưu tiên cao hơn hoặc bằng thì ghép hai cây con trên cùng lại.', 'Khi ghép, cây lấy ra trước là <b>con phải</b>. Đảo thứ tự sẽ sai với phép trừ và chia.'], sol: R`#include <iostream>
#include <stack>
#include <string>
using namespace std;

struct Node { char c; Node *l, *r; };
int prio(char c) { return (c == '+' || c == '-') ? 1 : (c == '*' || c == '/') ? 2 : 0; }

Node* build(const string &s) {
    stack<Node*> v; stack<char> op;
    auto combine = [&]() {
        Node *r = v.top(); v.pop();
        Node *l = v.top(); v.pop();
        v.push(new Node{op.top(), l, r}); op.pop();
    };
    for (char c : s) {
        if (c == '(') op.push(c);
        else if (c == ')') { while (op.top() != '(') combine(); op.pop(); }
        else if (prio(c)) {
            while (!op.empty() && prio(op.top()) >= prio(c)) combine();
            op.push(c);
        } else v.push(new Node{c, NULL, NULL});
    }
    while (!op.empty()) combine();
    return v.top();
}
void pre(Node *t)  { if (t) { cout << t->c; pre(t->l); pre(t->r); } }
void post(Node *t) { if (t) { post(t->l); post(t->r); cout << t->c; } }

int main() {
    Node *t = build("(a+b)*c-d/e");
    pre(t); cout << " "; post(t);
}`, out: '-*+abc/de ab+c*de/-' }
  ],
  q: [
    { q: 'Cây có 20 nút thì có bao nhiêu nhánh (cạnh)?', o: ['19', '20', '21', '10'], e: 'Số nút = số nhánh + 1.' },
    { q: 'Cây nhị phân đầy đủ (mọi mức kín) có chiều cao h = 4 (gốc có chiều cao tính theo cạnh) có số nút là', o: ['31', '15', '16', '32'], e: '2^(h+1) − 1 = 2⁵ − 1 = 31.' },
    { q: 'Cây nhị phân có 50 nút, cài móc nối với hai con trỏ mỗi nút. Số con trỏ NULL là', o: ['51', '49', '50', '100'], e: 'N + 1 con trỏ rỗng: tổng 2N, đã dùng N − 1.' },
    { q: 'Duyệt BST theo thứ tự nào thì được dãy khóa tăng dần?', o: ['Giữa', 'Trước', 'Sau', 'Theo mức'], e: 'Trái (nhỏ hơn), gốc, phải (lớn hơn).' },
    { q: 'Duyệt cây theo mức cần cấu trúc hỗ trợ nào?', o: ['Hàng đợi', 'Ngăn xếp', 'Bảng băm', 'Đống'], e: 'Nút vào trước được thăm trước.' },
    { q: 'Cặp dãy nào KHÔNG đủ để dựng lại duy nhất một cây nhị phân bất kỳ (các khóa khác nhau)?', o: ['Trước và sau', 'Trước và giữa', 'Giữa và sau', 'Giữa và theo mức'], e: 'Trước = AB, sau = BA: B có thể là con trái hoặc con phải của A.' },
    { q: 'Cây hoàn chỉnh 12 nút đánh số từ 1. Nút 6 là', o: ['nút đơn, chỉ có con trái là nút 12', 'nút lá', 'nút kép', 'nút đơn, chỉ có con phải'], e: '2i = 12 = N nên nút 6 có đúng một con, là con trái.' },
    { q: 'Tìm kiếm trên BST trong trường hợp xấu nhất tốn', o: ['O(n)', 'O(log n)', 'O(1)', 'O(n log n)'], e: 'Khi cây suy biến thành danh sách. Cây AVL mới đảm bảo O(log n).' },
    { q: 'Trong AVL, nút lệch có BF = −2 và con trái của nó có BF = +1. Cần', o: ['quay trái tại con trái rồi quay phải tại nút lệch', 'quay phải tại nút lệch', 'quay trái tại nút lệch', 'quay phải tại con trái rồi quay trái tại nút lệch'], e: 'Ngược hướng: dạng LR, quay kép. (BF = phải − trái.)' },
    { q: 'Khi quay trái tại A với con phải B, cây con trái cũ của B sẽ', o: ['thành cây con phải của A', 'thành cây con trái của A', 'vẫn là con trái của B', 'bị xóa'], e: 'Các khóa đó nằm giữa A và B nên phải ở bên phải A.' },
    { q: 'Cây AVL chiều cao 3 (tính theo cạnh) có ít nhất bao nhiêu nút?', o: ['7', '8', '15', '4'], e: 'N(h) = N(h−1) + N(h−2) + 1 với N(0) = 1, N(1) = 2: N(2) = 4, N(3) = 7.' },
    { q: 'Chuyển cây tổng quát thành cây nhị phân tương đương, nút em kế cận trở thành', o: ['con phải', 'con trái', 'cha', 'gốc'], e: 'Con cả thành con trái, em kế cận thành con phải.' },
    { q: 'Biểu thức hậu tố A B + C D − * ứng với', o: ['(A + B) * (C − D)', 'A + B * C − D', '(A + B) * C − D', 'A + (B * (C − D))'], e: 'Đọc trái sang phải: A B + thành (A+B), C D − thành (C−D), rồi nhân.' },
    { q: 'Cây tổng quát 10 nút, cấp 4, mỗi nút dành 4 con trỏ. Số con trỏ NULL là', o: ['31', '30', '40', '11'], e: 'N(d−1) + 1 = 10·3 + 1 = 31.' },
    { q: 'Bước 1 của DSW biến cây tìm kiếm thành', o: ['chuỗi chỉ có con phải, khóa tăng dần', 'cây đầy đủ', 'đống max', 'chuỗi chỉ có con trái'], e: 'Quay phải mỗi khi nút còn con trái.' }
  ]
});
}
