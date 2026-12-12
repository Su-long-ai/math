#include <algorithm>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <limits>
#include <random>
#include <set>
#include <utility>
#include <vector>

using Int = std::int64_t;
using U64 = std::uint64_t;

struct Arc {
  Int width = std::numeric_limits<Int>::max(), a = 0, left = 0;
};

Int cube(Int x) { return x * x * x; }

Int inverse(Int a, Int mod) {
  Int r0 = mod, r1 = a, x0 = 0, x1 = 1;
  while (r1) {
    const Int q = r0 / r1;
    const Int r2 = r0 - q * r1, x2 = x0 - q * x1;
    r0 = r1; r1 = r2; x0 = x1; x1 = x2;
  }
  assert(r0 == 1);
  return (x0 % mod + mod) % mod;
}

using Data = std::vector<std::pair<Int,int>>;

void fill_points(int p, Int q, Int a, const std::vector<Int>& cubes, Data& pt) {
  for (int x = 1; x <= p * p; ++x) pt[x-1] = {a * cubes[x] % q, x};
  std::sort(pt.begin(), pt.end());
}

Arc find_arc(int p, Int q, Int a, const Data& pt, std::vector<int>& count) {
  std::fill(count.begin(),count.end(),0);
  const int sz = static_cast<int>(pt.size());
  Arc best;
  int end = 0, covered = 0;
  for (int start = 0; start < sz; ++start) {
    while (covered < p && end < start + sz) {
      const auto [s,x] = pt[end < sz ? end : end-sz];
      (void)s;
      if (count[x % p]++ == 0) ++covered;
      ++end;
    }
    assert(covered == p);
    const int i = end-1;
    const Int span = (i < sz ? pt[i].first : pt[i-sz].first + q) - pt[start].first + 1;
    if (span < best.width) best = {span, a, pt[start].first};
    if (--count[pt[start].second % p] == 0) --covered;
  }
  return best;
}

std::vector<Int> sample_arcs(int p, Int q, int draw) {
  std::set<Int> a;
  auto add = [&](Int k) {
    if (k > 0 && k < q && k % p) a.insert(k);
  };
  for (int k = 1; k <= 4*p; ++k) {
    add(k);
    for (int h = -2; h <= 2; ++h) {
      add(q/k+h); add(q-q/k+h);
    }
  }
  add(1);
  add(inverse(cube(p+1) % q,q));
  if (draw >= q || p <= 17) {
    for (Int k = 1; k < q; ++k) add(k);
  } else {
    std::mt19937_64 rng(0x533cc134ULL + q);
    std::uniform_int_distribution<Int> pick(1,q-1);
    while (static_cast<int>(a.size()) < draw) add(pick(rng));
  }
  return std::vector<Int>(a.begin(),a.end());
}

std::vector<int> choose_roots(int p, Int q, const Arc& arc, const std::vector<Int>& cubes) {
  std::vector<std::pair<Int,int>> eligible;
  for (int x=1; x<=p*p; ++x) {
    const Int from = (arc.a*cubes[x] % q - arc.left + q) % q;
    if (from < arc.width) eligible.emplace_back(from,x);
  }
  std::sort(eligible.begin(),eligible.end());
  std::vector<int> seen(p), roots;
  for (auto [d,x] : eligible) {
    (void)d;
    if (!seen[x%p]++) roots.push_back(x);
  }
  assert(static_cast<int>(roots.size())==p);
  std::sort(roots.begin(),roots.end());
  return roots;
}

U64 moment(const std::vector<int>& roots, Int mod) {
  std::vector<Int> two, four;
  for (int x : roots) for (int y : roots) {
    const Int sum = cube(x)+cube(y);
    two.push_back(mod ? sum % mod : sum);
  }
  four.reserve(two.size()*two.size());
  for (Int x : two) for (Int y : two) {
    const Int sum = x+y;
    four.push_back(mod && sum >= mod ? sum - mod : sum);
  }
  std::sort(four.begin(),four.end());
  U64 r=0;
  for (std::size_t left=0, right; left<four.size(); left=right) {
    right=left+1;
    while (right<four.size() && four[right]==four[left]) ++right;
    const U64 k = right-left;
    r += k*k;
  }
  return r;
}

struct Moments { U64 exact, mod4, mod3; };

Moments read(const std::vector<int>& x, int p) {
  const Moments m = {moment(x,0), moment(x,cube(p)*p), moment(x,cube(p))};
  assert(m.exact <= m.mod4 && m.mod4 <= m.mod3);
  return m;
}

int main() {
  std::cout << std::fixed << std::setprecision(7);
  for (int p : {11,17,23,29,41,53,59}) {
    assert(p%3==2);
    const Int q4 = cube(p)*p, q3 = cube(p);
    std::vector<Int> cubes4(p*p+1), cubes3(p*p+1);
    for (int x = 1; x <= p*p; ++x) {
      cubes4[x] = cube(x) % q4;
      cubes3[x] = cube(x) % q3;
    }
    Data pt(p*p);
    std::vector<int> tally(p);
    Arc best4, best3;
    const auto a4 = sample_arcs(p,q4, p<=29 ? 9000 : 6000);
    const auto a3 = sample_arcs(p,q3, p<=29 ? 2400 : 1600);
    for (Int a : a4) {
      fill_points(p,q4,a,cubes4,pt);
      const Arc cur = find_arc(p,q4,a,pt,tally);
      if (cur.width < best4.width) best4 = cur;
    }
    for (Int a : a3) {
      fill_points(p,q3,a,cubes3,pt);
      const Arc cur = find_arc(p,q3,a,pt,tally);
      if (cur.width < best3.width) best3 = cur;
    }
    assert(best4.width <= cube(p-1)+1); // slope p+1 plus one raw-zero filler
    assert(best3.width <= cube(p-1)+1);
    const auto x4 = choose_roots(p,q4,best4,cubes4);
    const auto x3 = choose_roots(p,q3,best3,cubes3);
    const Moments e4 = read(x4,p), e3 = read(x3,p);
    std::vector<int> base, pitch;
    for (int x=1; x<p; ++x) { base.push_back(x); pitch.push_back((p+1)*x); }
    const U64 baseMoment = moment(base,0);
    assert(moment(pitch,0)==baseMoment);
    assert(moment(pitch,q4)==baseMoment); // q4 exceeds every original four-sum difference after unit undo
    const double norm = std::pow(p,5);
    std::cout << "p=" << p << " angles4=" << a4.size() << " angles3=" << a3.size()
      << " W4=" << best4.width << " W4/p^3=" << static_cast<double>(best4.width)/q3
      << " W3=" << best3.width << " W3/p^3=" << static_cast<double>(best3.width)/q3 << '\n'
      << "  p4-winner a=" << best4.a << " exact/mod4/mod3=" << e4.exact << "/" << e4.mod4
      << "/" << e4.mod3 << " mod4/p^5=" << e4.mod4/norm << " max-roots=" << x4.back() << '\n'
      << "  p3-winner a=" << best3.a << " exact/mod4/mod3=" << e3.exact << "/" << e3.mod4
      << "/" << e3.mod3 << " mod3/p^5=" << e3.mod3/norm << " max-roots=" << x3.back() 
      << " pitch p+1 exact=mod4=" << baseMoment << '\n';
    if (p==59) {
      std::cout << "  last p4-selected original roots:";
      for (int x : x4) std::cout << " " << x;
      std::cout << '\n';
    }
  }
  std::cout << "Finite exact tests only; angles p>17 sampled, and arc optimization is not arbitrary moment optimization.\n";
}
