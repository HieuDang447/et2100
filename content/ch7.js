{
const R = String.raw;
const G1 = '1-2:9, 1-6:14, 1-7:15, 2-3:24, 3-6:18, 5-6:30, 5-7:20, 7-8:44, 3-5:2, 3-8:19, 4-5:11, 5-8:16, 4-8:6';
CH.push({
  id: 7, t: 'Cấu trúc đồ thị', src: 'slide',
  d: 'Biểu diễn đồ thị, duyệt DFS và BFS, Dijkstra, chu trình, cây khung cực tiểu.',
  s: [
    { t: 'Khái niệm', b: [
      'Đồ thị G = (V, E): V là tập <b>đỉnh</b>, E là tập <b>cạnh</b> (cung) nối các cặp đỉnh. Cây là một trường hợp riêng của đồ thị.',
      { ul: ['<b>Vô hướng</b>: (u, v) và (v, u) là một. <b>Có hướng</b>: khác nhau.', '<b>Có trọng số</b>: mỗi cạnh mang một giá trị.', '<b>Liên thông</b>: giữa hai đỉnh bất kỳ luôn có đường đi. <b>Đều</b>: mọi đỉnh có số đỉnh kề bằng nhau.', '<b>Bậc</b>: số cạnh kề với đỉnh. Đồ thị có hướng tách thành bậc vào (trong) và bậc ra (ngoài).', '<b>Đường đi đơn</b>: không lặp đỉnh. <b>Chu trình</b>: đường đi khép kín.'] },
      'Với n đỉnh, m cạnh:',
      { ul: ['Vô hướng: <b>tổng bậc = 2m</b>, và m ≤ n(n−1)/2.', 'Có hướng: tổng bậc vào = tổng bậc ra = m, và m ≤ n(n−1).'] },
      { trap: 'Hệ quả hay hỏi: số đỉnh bậc lẻ của đồ thị vô hướng luôn là số <b>chẵn</b>.' } ] },
    { t: 'Biểu diễn đồ thị', b: [
      '<b>Ma trận kề</b> A[n][n]: A[i][j] = 1 (hoặc trọng số) nếu có cạnh i → j. Đồ thị vô hướng thì ma trận đối xứng qua đường chéo chính.',
      '<b>Danh sách kề</b>: mỗi đỉnh giữ một danh sách móc nối các đỉnh kề. <b>Ma trận cạnh kề</b> (n × m): đánh dấu cạnh j có chạm đỉnh i không.',
      { tb: [['', 'Ma trận kề', 'Danh sách kề'], ['Bộ nhớ', 'O(n²)', 'O(n + m)'], ['Kiểm tra cạnh (u, v)', 'O(1)', 'O(bậc của u)'], ['Duyệt các đỉnh kề của u', 'O(n)', 'O(bậc của u)'], ['DFS, BFS', 'O(n²)', 'O(n + m)'], ['Hợp với', 'Đồ thị nhỏ, dày', 'Đồ thị lớn, thưa']] },
      'Đọc từ ma trận kề có hướng: tổng <b>hàng</b> i là bậc ra, tổng <b>cột</b> i là bậc vào.' ] },
    { t: 'Duyệt theo chiều sâu (DFS)', b: [
      'Thăm v, rồi với từng đỉnh kề <b>chưa thăm</b> thì đi sâu vào ngay. Hết đường thì quay lui. Dùng đệ quy, tức là ngăn xếp.',
      { c: R`void DFS(int u) {
    visited[u] = true;
    visit(u);
    for (int v = 1; v <= n; v++)        // dinh nho truoc
        if (a[u][v] && !visited[v]) DFS(v);
}` },
      { lab: ['dfs', '1-2, 1-3, 2-4, 2-5, 3-6, 5-6, 6-7 | 1'] },
      { trap: 'Sau mỗi bước phải <b>quay về đỉnh gần nhất còn đỉnh kề chưa thăm</b>, và xét lại đỉnh kề theo thứ tự nhỏ trước. Đồ thị có đỉnh cô lập hoặc không liên thông thì phải gọi DFS lại từ các đỉnh chưa thăm.' } ] },
    { t: 'Duyệt theo chiều rộng (BFS)', b: [
      'Thăm hết các đỉnh kề của đỉnh hiện tại rồi mới sang lớp xa hơn. Dùng <b>hàng đợi</b>.',
      { c: R`void BFS(int s) {
    queue<int> Q;
    Q.push(s); seen[s] = true;
    while (!Q.empty()) {
        int u = Q.front(); Q.pop();
        visit(u);
        for (int v = 1; v <= n; v++)
            if (a[u][v] && !seen[v]) { seen[v] = true; Q.push(v); }
    }
}` },
      { lab: ['bfs', '1-2, 1-3, 2-4, 2-5, 3-6, 5-6, 6-7 | 1'] },
      { trap: 'Đánh dấu ngay khi <b>đưa vào</b> hàng đợi, không đợi tới lúc lấy ra. Nếu không, một đỉnh có thể vào hàng đợi nhiều lần.' },
      'Trên đồ thị <b>không trọng số</b>, BFS cho đường đi ít cạnh nhất từ s.' ] },
    { t: 'Đường đi ngắn nhất: Dijkstra', b: [
      'Tìm đường ngắn nhất từ một đỉnh nguồn đến mọi đỉnh, khi trọng số <b>không âm</b>.',
      { ol: ['dist[nguồn] = 0, các đỉnh khác = ∞. Tập F rỗng.', 'Chọn đỉnh u ngoài F có dist nhỏ nhất, đưa vào F. dist[u] từ nay là kết quả cuối.', 'Với mỗi đỉnh kề v của u ngoài F: nếu dist[u] + w(u, v) &lt; dist[v] thì cập nhật dist[v] và prev[v] = u.', 'Lặp bước 2 tới khi F chứa mọi đỉnh.'] },
      { c: R`for (int step = 0; step < n; step++) {
    int u = -1;
    for (int v = 0; v < n; v++)
        if (!inF[v] && (u < 0 || dist[v] < dist[u])) u = v;
    if (dist[u] == INF) break;
    inF[u] = true;
    for (int v = 0; v < n; v++)
        if (a[u][v] && !inF[v] && dist[u] + a[u][v] < dist[v]) {
            dist[v] = dist[u] + a[u][v];
            prev[v] = u;
        }
}` },
      { lab: ['dijkstra', G1 + ' | 1'] },
      { note: 'Đồ thị trong mô phỏng dựng lại từ các con số của ví dụ trong slide (dist = 9, 14, 15, 32, 34, 45, 50). Riêng trọng số cạnh 4–8 không đọc được từ file chữ nên mình lấy 6; nó không ảnh hưởng kết quả.' },
      'Truy vết: đi ngược prev từ đích về nguồn. Cài bằng ma trận như trên tốn O(n²).',
      { trap: 'Có trọng số âm thì Dijkstra có thể sai, vì đỉnh đã vào F không được xét lại.' } ] },
    { t: 'Trọng số âm: Bellman–Ford', src: 'web', b: [
      'Slide chỉ ghi "tự tìm hiểu", phần này mình lấy từ nguồn ngoài.',
      'Ý tưởng: <b>nới lỏng mọi cung, lặp n − 1 vòng</b>. Nới lỏng cung (u, v) là: nếu dist[u] + w &lt; dist[v] thì cập nhật. Đường ngắn nhất có tối đa n − 1 cạnh nên n − 1 vòng là đủ.',
      'Sau đó xét thêm một vòng: nếu vẫn còn cập nhật được thì có <b>chu trình âm</b>, và bài toán không có lời giải.',
      { c: R`for (int i = 1; i < n; i++)
    for (Edge e : E)
        if (dist[e.u] != INF && dist[e.u] + e.w < dist[e.v])
            dist[e.v] = dist[e.u] + e.w;` },
      'Độ phức tạp <b>O(n·m)</b>, chậm hơn Dijkstra nhưng chịu được trọng số âm.' ] },
    { t: 'Kiểm tra chu trình', b: [
      'Dùng DFS. Đồ thị <b>vô hướng</b>: đang ở u mà gặp đỉnh kề <b>đã thăm và không phải cha</b> của u thì có chu trình. Đồ thị <b>có hướng</b>: gặp đỉnh <b>đang nằm trong ngăn xếp gọi</b> thì có chu trình.',
      'Cách nhanh cho đồ thị vô hướng liên thông: có chu trình khi và chỉ khi m ≥ n.',
      { fix: 'Hàm [[CycleDetection]] trong slide không đánh dấu đỉnh đã thăm nên có thể lặp vô hạn nếu rơi vào chu trình không chứa s. Với đồ thị vô hướng, nó còn coi việc đi s → v → s trên cùng một cạnh là chu trình. Khi cài thật cần thêm mảng đánh dấu và nhớ đỉnh cha.' } ] },
    { t: 'Cây khung cực tiểu', b: [
      '<b>Cây khung</b> của đồ thị liên thông n đỉnh: đồ thị con nối đủ n đỉnh, không chu trình, có đúng <b>n − 1 cạnh</b>. Cây khung <b>cực tiểu</b> có tổng trọng số nhỏ nhất.',
      '<b>Kruskal</b>: sắp cạnh tăng dần, lần lượt lấy cạnh nhỏ nhất không tạo chu trình, đủ n − 1 cạnh thì dừng.',
      { lab: ['kruskal', '1-2:4, 1-3:8, 2-3:9, 2-4:8, 2-5:10, 3-4:2, 3-6:1, 4-5:7, 4-6:9, 5-6:5, 5-7:6, 6-7:2'] },
      '<b>Giải thuật Dijkstra cho cây khung</b> (tên gọi trong slide): thêm lần lượt từng cạnh theo thứ tự bất kỳ; mỗi khi xuất hiện chu trình thì bỏ cạnh <b>lớn nhất</b> trong chu trình đó. Không cần sắp xếp.',
      '<b>Prim</b>: bắt đầu từ một đỉnh, mỗi bước chọn cạnh nhỏ nhất nối từ trong cây ra ngoài.',
      { lab: ['prim', '1-2:4, 1-3:8, 2-3:9, 2-4:8, 2-5:10, 3-4:2, 3-6:1, 4-5:7, 4-6:9, 5-6:5, 5-7:6, 6-7:2 | 1'] },
      { note: 'Prim không có trong slide; mình thêm vì nằm trong danh sách ôn thi trước đây của bạn. Nguồn ghi ở mục Nguồn tài liệu.' },
      { trap: 'Đừng lẫn Prim với Dijkstra tìm đường. Prim so <b>trọng số cạnh</b>, Dijkstra so <b>tổng quãng đường từ nguồn</b>. Các cách tìm cây khung cực tiểu có thể cho cây khác nhau khi có cạnh bằng nhau, nhưng <b>tổng trọng số luôn bằng nhau</b>.' } ] }
  ],
  ex: [
    { t: 'Duyệt DFS và BFS', lv: 1, q: 'Đồ thị vô hướng có các cạnh 1–2, 1–4, 2–3, 2–5, 3–6, 4–5, 5–6. Viết thứ tự DFS và BFS từ đỉnh 1, ưu tiên đỉnh nhỏ.', s: ['Lập danh sách kề: 1: 2, 4. 2: 1, 3, 5. 3: 2, 6. 4: 1, 5. 5: 2, 4, 6. 6: 3, 5.', '<b>DFS:</b> 1 → 2 → 3 → 6 → 5 → 4. Từ 6, đỉnh kề 3 đã thăm nên sang 5; từ 5, đỉnh 2 đã thăm nên sang 4.', '<b>BFS:</b> 1; rồi 2, 4; từ 2 thêm 3, 5; từ 3 thêm 6. Kết quả <b>1, 2, 4, 3, 5, 6</b>.'], lab: ['dfs', '1-2, 1-4, 2-3, 2-5, 3-6, 4-5, 5-6 | 1'], ck: ['dfs:1-2, 1-4, 2-3, 2-5, 3-6, 4-5, 5-6:1:1,2,3,6,5,4', 'bfs:1-2, 1-4, 2-3, 2-5, 3-6, 4-5, 5-6:1:1,2,4,3,5,6'] },
    { t: 'Dijkstra theo bảng', lv: 2, q: 'Đồ thị vô hướng: A–B 4, A–C 2, B–C 1, B–D 5, C–D 8, C–E 10, D–E 2, D–F 6, E–F 3. Tìm đường ngắn nhất từ A đến F.', s: ['Đưa A (0): B = 4, C = 2.', 'Đưa C (2): B = min(4, 2+1) = 3, D = 10, E = 12.', 'Đưa B (3): D = min(10, 3+5) = 8.', 'Đưa D (8): E = min(12, 10) = 10, F = 14.', 'Đưa E (10): F = min(14, 13) = 13.', 'Đưa F (13). Đường đi: <b>A → C → B → D → E → F</b>, độ dài <b>13</b>.'], lab: ['dijkstra', 'A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3 | A'], ck: ['dij:A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3|A|F|13|A,C,B,D,E,F'] },
    { t: 'Kruskal và Prim trên cùng đồ thị', lv: 2, q: 'Cùng đồ thị ở bài trên. Tìm cây khung cực tiểu bằng Kruskal, và cho biết thứ tự kết nạp đỉnh của Prim từ A.', s: ['Sắp cạnh: B–C 1, A–C 2, D–E 2, E–F 3, A–B 4, B–D 5, D–F 6, C–D 8, C–E 10.', '<b>Kruskal:</b> lấy B–C, A–C, D–E, E–F. Bỏ A–B (chu trình A–B–C). Lấy B–D. Đủ 5 cạnh, tổng 1 + 2 + 2 + 3 + 5 = <b>13</b>.', '<b>Prim:</b> A → C (2) → B (1) → D (5) → E (2) → F (3). Tổng cũng bằng 13.'], lab: ['kruskal', 'A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3'], ck: ['mst:A-B:4, A-C:2, B-C:1, B-D:5, C-D:8, C-E:10, D-E:2, D-F:6, E-F:3|A|13|A,C,B,D,E,F'] },
    { t: 'Cài DFS, BFS bằng danh sách kề', lv: 2, q: 'Viết chương trình duyệt đồ thị ở bài 1 bằng danh sách kề.', s: ['Thêm cạnh vô hướng phải thêm vào danh sách của <b>cả hai</b> đỉnh.', 'Sắp danh sách kề để ưu tiên đỉnh nhỏ.'], sol: R`#include <iostream>
#include <vector>
#include <queue>
#include <algorithm>
using namespace std;

int n = 6;
vector<int> g[10];
bool vis[10];

void dfs(int u) {
    vis[u] = true;
    cout << u << " ";
    for (int v : g[u]) if (!vis[v]) dfs(v);
}
void bfs(int s) {
    vector<bool> seen(n + 1, false);
    queue<int> q;
    q.push(s); seen[s] = true;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        cout << u << " ";
        for (int v : g[u]) if (!seen[v]) { seen[v] = true; q.push(v); }
    }
}
int main() {
    int e[][2] = {{1,2},{1,4},{2,3},{2,5},{3,6},{4,5},{5,6}};
    for (auto &x : e) { g[x[0]].push_back(x[1]); g[x[1]].push_back(x[0]); }
    for (int i = 1; i <= n; i++) sort(g[i].begin(), g[i].end());
    dfs(1); cout << endl; bfs(1);
}`, out: '1 2 3 6 5 4\n1 2 4 3 5 6' },
    { t: 'Cài Dijkstra có truy vết', lv: 3, q: 'Viết Dijkstra bằng ma trận kề, in độ dài và đường đi từ A đến F ở bài 2.', s: ['Dùng INF đủ lớn nhưng cộng thêm không tràn số.', 'Truy vết bằng đệ quy theo prev để in đúng chiều.'], sol: R`#include <iostream>
using namespace std;

const int N = 6, INF = 1000000000;
int a[N][N], dist_[N], prev_[N];
bool inF[N];

void add(char x, char y, int w) { a[x-'A'][y-'A'] = a[y-'A'][x-'A'] = w; }
void path(int v) { if (prev_[v] >= 0) path(prev_[v]); cout << char('A' + v); }

int main() {
    add('A','B',4); add('A','C',2); add('B','C',1); add('B','D',5); add('C','D',8);
    add('C','E',10); add('D','E',2); add('D','F',6); add('E','F',3);
    for (int i = 0; i < N; i++) { dist_[i] = INF; prev_[i] = -1; }
    dist_[0] = 0;
    for (int s = 0; s < N; s++) {
        int u = -1;
        for (int v = 0; v < N; v++)
            if (!inF[v] && (u < 0 || dist_[v] < dist_[u])) u = v;
        if (dist_[u] == INF) break;
        inF[u] = true;
        for (int v = 0; v < N; v++)
            if (a[u][v] && !inF[v] && dist_[u] + a[u][v] < dist_[v]) {
                dist_[v] = dist_[u] + a[u][v];
                prev_[v] = u;
            }
    }
    cout << dist_[5] << " "; path(5);
}`, out: '13 ACBDEF' },
    { t: 'Cài Kruskal', lv: 3, q: 'Viết Kruskal, kiểm tra chu trình bằng cách gán nhãn thành phần liên thông.', s: ['Ban đầu mỗi đỉnh một nhãn riêng.', 'Cạnh (u, v) tạo chu trình khi và chỉ khi u, v <b>cùng nhãn</b>.', 'Chọn cạnh thì gộp: đổi mọi đỉnh mang nhãn của v thành nhãn của u.'], sol: R`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

struct Edge { char u, v; int w; };

int main() {
    vector<Edge> E = {{'A','B',4},{'A','C',2},{'B','C',1},{'B','D',5},{'C','D',8},
                      {'C','E',10},{'D','E',2},{'D','F',6},{'E','F',3}};
    stable_sort(E.begin(), E.end(), [](const Edge &x, const Edge &y) { return x.w < y.w; });
    int lab[6], total = 0, cnt = 0;
    for (int i = 0; i < 6; i++) lab[i] = i;
    for (auto &e : E) {
        int x = lab[e.u - 'A'], y = lab[e.v - 'A'];
        if (x == y) continue;
        for (int i = 0; i < 6; i++) if (lab[i] == y) lab[i] = x;
        total += e.w; cnt++;
        cout << e.u << e.v << " ";
        if (cnt == 5) break;
    }
    cout << total;
}`, out: 'BC AC DE EF BD 13' }
  ],
  q: [
    { q: 'Đồ thị vô hướng có 9 cạnh. Tổng bậc của các đỉnh là', o: ['18', '9', '10', '81'], e: 'Mỗi cạnh đóng góp 2 vào tổng bậc.' },
    { q: 'Đồ thị vô hướng đơn 6 đỉnh có nhiều nhất bao nhiêu cạnh?', o: ['15', '30', '36', '5'], e: 'n(n−1)/2 = 6·5/2 = 15.' },
    { q: 'Ma trận kề của đồ thị vô hướng luôn', o: ['đối xứng qua đường chéo chính', 'có mọi phần tử bằng 1', 'là ma trận tam giác', 'có tổng bằng số cạnh'], e: 'A[i][j] = A[j][i]. Tổng các phần tử bằng 2m.' },
    { q: 'Trong ma trận kề của đồ thị có hướng, tổng cột j bằng', o: ['bậc vào của đỉnh j', 'bậc ra của đỉnh j', 'số cạnh', 'số đỉnh'], e: 'A[i][j] = 1 là cung i → j, nên cột j đếm các cung đi vào j.' },
    { q: 'DFS và BFS lần lượt dùng cấu trúc', o: ['ngăn xếp, hàng đợi', 'hàng đợi, ngăn xếp', 'đống, hàng đợi', 'ngăn xếp, bảng băm'], e: 'DFS đi sâu và quay lui (ngăn xếp gọi), BFS xử lý theo thứ tự vào trước.' },
    { q: 'Dijkstra không đảm bảo đúng khi đồ thị', o: ['có cạnh trọng số âm', 'có chu trình', 'có hướng', 'có nhiều cạnh cùng trọng số'], e: 'Đỉnh đã vào F không được cập nhật lại, trong khi cạnh âm có thể rút ngắn đường.' },
    { q: 'Cây khung của đồ thị liên thông 12 đỉnh, 20 cạnh có số cạnh là', o: ['11', '12', '19', '20'], e: 'n − 1 = 11, không phụ thuộc số cạnh của đồ thị.' },
    { q: 'Với đồ thị trên (12 đỉnh, 20 cạnh), giải thuật loại bỏ cạnh trong slide phải bỏ đúng bao nhiêu cạnh?', o: ['9', '8', '11', '1'], e: 'm − n + 1 = 20 − 12 + 1 = 9.' },
    { q: 'Tìm đường ít cạnh nhất từ s đến t trên đồ thị không trọng số, cách đơn giản nhất là', o: ['BFS từ s', 'DFS từ s', 'Kruskal', 'sắp xếp các đỉnh'], e: 'BFS thăm các đỉnh theo khoảng cách tăng dần từ s.' },
    { q: 'Kruskal bỏ một cạnh khi', o: ['hai đầu cạnh đã thuộc cùng một thành phần liên thông', 'cạnh có trọng số lớn hơn trung bình', 'hai đầu cạnh có bậc lẻ', 'cạnh kề với đỉnh đầu tiên'], e: 'Thêm cạnh đó sẽ tạo chu trình.' },
    { q: 'Đồ thị thưa có 10 000 đỉnh và 20 000 cạnh nên lưu bằng', o: ['danh sách kề', 'ma trận kề', 'cây nhị phân', 'ngăn xếp'], e: 'Ma trận cần 10⁸ ô, trong khi danh sách kề chỉ cần cỡ n + 2m phần tử.' },
    { q: 'Bellman–Ford phát hiện chu trình âm bằng cách', o: ['nới lỏng thêm một vòng sau n − 1 vòng, còn cập nhật được là có', 'đếm số cạnh âm', 'chạy DFS trước', 'sắp xếp cạnh'], e: 'Không có chu trình âm thì n − 1 vòng đã đủ, vòng thứ n không đổi gì nữa.' }
  ]
});
}
