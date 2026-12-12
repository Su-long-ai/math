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

struct Entry {
  Int score;
  U64 lo, hi;
  bool operator<(const Entry& x) const {return score<x.score;}
};

U64 proper_moment(const std::vector<int>& roots, Int mod) {
  const int n=static_cast<int>(roots.size());
  assert(n<=128);
  if(n<8) return 0;
  std::vector<Entry> book;
  book.reserve(static_cast<std::size_t>(n)*(n-1)*(n-2)*(n-3)/24);
  std::vector<Int> sc(n);
  for(int i=0;i<n;++i) sc[i]=mod ? cube(roots[i])%mod : cube(roots[i]);
  for(int i=0;i<n;++i) for(int j=i+1;j<n;++j)
    for(int k=j+1;k<n;++k) for(int l=k+1;l<n;++l) {
      U64 lo=0,hi=0;
      for(int ix:{i,j,k,l}) {
        if(ix<64) lo|=1ULL<<ix;
        else hi|=1ULL<<(ix-64);
      }
      const Int s=sc[i]+sc[j]+sc[k]+sc[l];
      book.push_back({mod ? s%mod : s, lo, hi});
    }
  std::sort(book.begin(),book.end());
  U64 total=0;
  for(std::size_t begin=0,end;begin<book.size();begin=end) {
    for(end=begin+1;end<book.size() && book[end].score==book[begin].score;++end){}
    for(std::size_t i=begin;i<end;++i) for(std::size_t j=i+1;j<end;++j)
      if(!(book[i].lo&book[j].lo) && !(book[i].hi&book[j].hi)) ++total;
  }
  return 1152 * total;
}

struct Coverage { int count=0; Arc arc; };

Coverage upper_half_arc(int p, Int q, Int a, Int width, Data& pt,
                        std::vector<int>& tally, const std::vector<Int>& cubes) {
  const int begin=p*p/2+1, n=static_cast<int>(pt.size());
  for(int x=begin;x<=p*p;++x) pt[x-begin]={a*cubes[x]%q,x};
  std::sort(pt.begin(),pt.end());
  std::fill(tally.begin(),tally.end(),0);
  int stop=0, covered=0;
  Coverage best;
  for(int start=0;start<n;++start) {
    while(stop<start+n) {
      const int i=stop<n ? stop : stop-n;
      const Int s=pt[i].first + (stop<n ? 0 : q);
      if(s-pt[start].first>=width) break;
      if(tally[pt[i].second%p]++==0) ++covered;
      ++stop;
    }
    if(covered>best.count) best={covered,{width,a,pt[start].first}};
    if(--tally[pt[start].second%p]==0) --covered;
  }
  return best;
}

void generic_upper_half(int p) {
  assert(p%3==2 && p<=197);
  const int begin=p*p/2+1;
  const Int q=cube(p)*p, width=cube(p);
  std::vector<Int> cubes(p*p+1);
  for(int x=begin;x<=p*p;++x) cubes[x]=cube(x)%q;
  Data pt(p*p-begin+1);
  std::vector<int> tally(p);
  std::mt19937_64 rng(0x93f7e3dULL+p);
  std::uniform_int_distribution<Int> pick(q/8,7*q/8);
  Coverage best;
  for(int i=0;i<32;++i) {
    Int a;
    do {a=pick(rng);} while(a%p==0);
    const auto c=upper_half_arc(p,q,a,width,pt,tally,cubes);
    if(c.count>best.count) best=c;
  }
  std::vector<std::pair<Int,int>> eligible;
  for(int x=begin;x<=p*p;++x) {
    const Int delta=(best.arc.a*cubes[x]%q-best.arc.left+q)%q;
    if(delta<width) eligible.emplace_back(delta,x);
  }
  std::sort(eligible.begin(),eligible.end());
  std::fill(tally.begin(),tally.end(),0);
  std::vector<int> x;
  for(auto [d,y]:eligible) {
    (void)d;
    if(!tally[y%p]++) x.push_back(y);
  }
  assert(static_cast<int>(x.size())==best.count);
  if(x.size()>108) x.resize(108);
  const U64 i=proper_moment(x,0), m4=proper_moment(x,q), m3=proper_moment(x,q/p);
  assert(i<=m4 && m4<=m3);
  std::cout << "upper-half p=" << p << " n=" << x.size() << " covered=" << best.count
    << " a=" << best.arc.a << " left=" << best.arc.left << " arc=" << width 
    << " proper exact/mod4/mod3=" << i << "/" << m4 << "/" << m3
    << " proper_mod4/p^5=" << m4/std::pow(p,5) << '\n';
}

void critical_composite(int p, int l) {
  assert(p%3==2 && l%3==2 && l<p);
  const Int q=cube(p)*l;
  const Int width=static_cast<Int>(std::floor(q*std::pow(p,-0.65)));
  const int begin=p*p/2+1;
  std::vector<Int> cubes(p*p+1);
  for(int x=begin;x<=p*p;++x) cubes[x]=cube(x)%q;
  std::mt19937_64 rng(0x9e7a26dULL + q);
  std::uniform_int_distribution<Int> unit(1,q-1), offset(0,q-1);
  std::vector<std::vector<int>> best(p);
  int largest=0;
  Int best_a=0,best_b=0;
  for(int rep=0;rep<64;++rep) {
    Int a;
    do {a=unit(rng);} while(a%p==0 || a%l==0);
    const Int b=offset(rng);
    std::vector<std::vector<int>> current(p);
    for(int x=begin;x<=p*p;++x)
      if(x%p && x%l && (a*cubes[x]+b)%q<width) current[x%p].push_back(x);
    int good=0;
    for(const auto& g:current) if(g.size()>=2) ++good;
    if(good>largest) {
      largest=good; best_a=a; best_b=b; best=std::move(current);
    }
  }
  std::vector<int> roots;
  for(const auto& g:best) if(g.size()>=2) {
    std::uniform_int_distribution<int> draw(0,static_cast<int>(g.size())-1);
    roots.push_back(g[draw(rng)]);
    if(roots.size()==120) break;
  }
  assert(static_cast<int>(roots.size())==std::min(120,largest));
  std::vector<int> seen(p);
  for(int x:roots) {
    assert(x>=begin && x%p && x%l && !seen[x%p]++);
    assert((best_a*cubes[x]+best_b)%q<width);
  }
  const U64 e=proper_moment(roots,0), q8=proper_moment(roots,q), p3=proper_moment(roots,cube(p));
  assert(e < q8 && q8 <= p3);
  const double benchmark=std::pow(roots.size(),8)/width;
  std::cout << "composite p=" << p << " ell=" << l << " n=" << roots.size() 
    << " eligible=" << largest << " modulus_exponent=" << std::log(q)/std::log(p)
    << " width/p^3=" << static_cast<double>(width)/cube(p)
    << " multiplier=" << best_a << " offset=" << best_b << " width=" << width
    << " proper exact/modq/modp3=" << e << "/" << q8 << "/" << p3
    << " proper_mod_q/(n^8/width)=" << q8/benchmark << '\n';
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
      const U64 i4=proper_moment(x4,0), p4=proper_moment(x4,q4), p3=proper_moment(x4,q3);
      assert(i4<=p4 && p4<=p3);
      std::cout << "  p4-winner eight-distinct exact/mod4/mod3=" << i4 << "/" << p4
        << "/" << p3 << '\n';
      std::cout << "  last p4-selected original roots:";
      for (int x : x4) std::cout << " " << x;
      std::cout << '\n';
    }
  }
  for(int p:{53,101,149,197}) generic_upper_half(p);
  for(const auto& [p,l]:std::vector<std::pair<int,int>>{{53,11},{101,17},{149,23},{197,29}}) critical_composite(p,l);
  std::cout << "Finite exact tests only; angles p>17 sampled, and arc optimization is not arbitrary moment optimization.\n";
}
