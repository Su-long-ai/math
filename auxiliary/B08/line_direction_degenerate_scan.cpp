// Exact scan of the paired-coordinate degeneracy V=(a,a,b,b)
// (and its coordinate/sign symmetries) on the fixed A08 level T0.
// The nonzero tangent-cone generator has cube class 2*(b^6-a^6).
// Run: g++ -O3 -std=c++17 line_direction_degenerate_scan.cpp -o degscan
//      ./degscan 10000

#include <bits/stdc++.h>
using namespace std;
using i128 = __int128_t;
using u128 = __uint128_t;

i128 abs128(i128 x) { return x < 0 ? -x : x; }
i128 gcd128(i128 a, i128 b) {
    a = abs128(a); b = abs128(b);
    while (b) { i128 r = a % b; a = b; b = r; }
    return a;
}
u128 icbrt(u128 n) {
    u128 lo = 0, hi = 1;
    while (hi * hi * hi < n) hi *= 2;
    while (lo + 1 < hi) {
        u128 m = (lo + hi) / 2;
        if (m * m * m < n) lo = m; else hi = m;
    }
    return hi * hi * hi == n ? hi : lo;
}
bool is_cube(u128 n) {
    u128 r = icbrt(n);
    return r * r * r == n;
}

int main(int argc, char** argv) {
    int B = argc > 1 ? atoi(argv[1]) : 10000;
    const i128 T = -((i128)1111111014653925143LL * 1000 + 40);
    long long hits = 0;

    for (int a = 1; a <= B; ++a) {
        i128 a6 = (i128)a*a*a*a*a*a;
        for (int b = 1; b <= B; ++b) {
            if (a == b) continue;
            i128 den = 2 * ((i128)b*b*b*b*b*b - a6);
            if (!den) continue;
            i128 g = gcd128(T, den);
            i128 num = T / g, d = den / g;
            if (d < 0) { d = -d; num = -num; }
            if (is_cube((u128)abs128(num)) && is_cube((u128)d)) {
                cout << "a=" << a << " b=" << b << "\n";
                ++hits;
            }
        }
    }
    cerr << "B=" << B << " cube_class_matches=" << hits << "\n";
}
