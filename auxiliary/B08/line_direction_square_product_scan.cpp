// Exact positive-direction scan for F(V)=0 and square V1*V2*V3*V4.
// Run: g++ -O3 -std=c++17 line_direction_square_product_scan.cpp -o scan
//      ./scan 10000
//
// It enumerates a^3+d^3=b^3+c^3 with 1<=a<=d, 1<=b<=c,
// matches squarefree kernels of ad and bc, and reports primitive
// nondegenerate direction classes (four distinct absolute coordinates).

#include <bits/stdc++.h>
using namespace std;

struct __attribute__((packed)) Rec {
    uint64_t sum;
    uint32_t code;
};

int main(int argc, char** argv) {
    int B = argc > 1 ? atoi(argv[1]) : 7000;
    int N = B * B;

    // Squarefree kernel sf[m] = product of primes occurring to odd order.
    vector<uint32_t> sf(N + 1);
    for (int i = 1; i <= N; ++i) sf[i] = i;
    vector<int> primes;
    vector<bool> is_prime(B + 1, true);
    is_prime[0] = is_prime[1] = false;
    for (int p = 2; p <= B; ++p) {
        if (!is_prime[p]) continue;
        primes.push_back(p);
        if (1LL * p * p <= B)
            for (int q = p * p; q <= B; q += p) is_prime[q] = false;
    }
    for (int p : primes) {
        int64_t pp = 1LL * p * p;
        if (pp > N) break;
        for (int64_t x = pp; x <= N; x += pp)
            while (sf[x] % (uint32_t)pp == 0) sf[x] /= (uint32_t)pp;
    }

    vector<uint64_t> cube(B + 1);
    for (int i = 1; i <= B; ++i) cube[i] = 1ULL * i * i * i;

    vector<Rec> records;
    records.reserve((long long)B * (B + 1) / 2);
    for (int a = 1; a <= B; ++a)
        for (int d = a; d <= B; ++d)
            records.push_back({cube[a] + cube[d],
                               (uint32_t)(a * (B + 1) + d)});

    sort(records.begin(), records.end(),
         [](const Rec& x, const Rec& y) { return x.sum < y.sum; });

    set<array<int, 4>> directions;
    for (size_t i = 0; i < records.size();) {
        size_t j = i + 1;
        while (j < records.size() && records[j].sum == records[i].sum) ++j;

        map<uint32_t, vector<pair<int, int>>> by_kernel;
        for (size_t z = i; z < j; ++z) {
            int a = records[z].code / (B + 1);
            int d = records[z].code % (B + 1);
            by_kernel[sf[a * d]].push_back({a, d});
        }

        for (auto& entry : by_kernel) {
            auto& pairs = entry.second;
            for (size_t x = 0; x < pairs.size(); ++x) {
                for (size_t y = x + 1; y < pairs.size(); ++y) {
                    int a = pairs[x].first, d = pairs[x].second;
                    int b = pairs[y].first, c = pairs[y].second;
                    if (set<int>{a, b, c, d}.size() < 4) continue;

                    int g = gcd(gcd(a, b), gcd(c, d));
                    a /= g; b /= g; c /= g; d /= g;
                    array<int, 4> v = {a, b, c, d};
                    array<int, 4> w = {b, a, d, c};
                    if (w < v) v = w;
                    directions.insert(v);
                }
            }
        }
        i = j;
    }

    cerr << "B=" << B << " pair_records=" << records.size()
         << " primitive_nondegenerate_classes=" << directions.size() << "\n";
    for (const auto& v : directions)
        cout << v[0] << "," << v[1] << "," << v[2] << "," << v[3] << "\n";
}
