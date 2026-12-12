#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <complex>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <map>
#include <numeric>
#include <random>
#include <set>
#include <vector>

using I = std::int64_t;
using U = std::uint64_t;
using Wide = __int128_t;

struct Cubic {
  I a, b, c, d;
  I score(I x) const { return ((a*x+b)*x+c)*x+d; }
  I deriv(I x) const { return (3*a*x+2*b)*x+c; }
};

I mod(Wide x, I m) {
  const I r = static_cast<I>(x%m);
  return r < 0 ? r+m : r;
}

void finite_pair_independence(I p, I ell, Cubic f) {
  const I q = p*p*p*(ell ? ell : p), g0 = p*(ell ? ell : 1);
  const I width = g0*(q/(5*g0));
  int checked_p = 0, checked_pl = 0;
  for(I x=1; x<=p*p; ++x) for(I y=x+p; y<=p*p; y+=p) {
    if(f.deriv(x)%p==0 || (ell && (f.deriv(x)%ell==0 || f.deriv(y)%ell==0))) continue;
    const I g=std::gcd(q,f.score(x)-f.score(y));
    if(g==p && checked_p++) continue;
    if(g==p*ell && checked_pl++) continue;
    assert(g==p || (ell && g==p*ell));
    I both=0;
    for(I k=0;k<q;++k) for(I b=0;b<q;++b)
      both+=(mod(Wide(k)*f.score(x)-b,q)<width
           && mod(Wide(k)*f.score(y)-b,q)<width);
    assert(both==width*width);
    std::cout << "finite pair q=" << q << " x=" << x << " y=" << y
              << " gcd=" << g << " both=" << both << " expected=" << width*width << '\n';
  }
  assert(checked_p);
  if(ell) assert(checked_pl);
}

struct Word {
  I value;
  U lo, hi;
  unsigned copies;
  bool operator<(const Word& other) const { return value<other.value; }
};

std::pair<U,U> moments(const std::vector<int>& roots, Cubic f, I q,
                       std::vector<std::array<I,8>>* witness=nullptr) {
  const int n=static_cast<int>(roots.size());
  assert(n<=112);
  std::vector<I> score;
  for(int x:roots) score.push_back(q ? mod(f.score(x),q) : f.score(x));
  std::vector<Word> book;
  book.reserve(static_cast<std::size_t>(n)*(n+1)*(n+2)*(n+3)/24);
  const int fact[5]={1,1,2,6,24};
  for(int a=0;a<n;++a) for(int b=a;b<n;++b)
    for(int c=b;c<n;++c) for(int d=c;d<n;++d) {
      const std::array<int,4> js={a,b,c,d};
      unsigned w=24;
      for(int i=0,j;i<4;i=j) {
        for(j=i+1;j<4 && js[i]==js[j];++j) {}
        w/=fact[j-i];
      }
      U lo=0,hi=0;
      for(int j:js) {
        if(j<64) lo|=1ULL<<j;
        else hi|=1ULL<<(j-64);
      }
      const I v=score[a]+score[b]+score[c]+score[d];
      book.push_back({q ? mod(v,q) : v,lo,hi,w});
    }
  std::sort(book.begin(),book.end());
  U all=0, proper=0, cardinal=0;
  for(std::size_t i=0,j;i<book.size();i=j) {
    U c=book[i].copies;
    for(j=i+1;j<book.size() && book[j].value==book[i].value;++j) c+=book[j].copies;
    all+=c*c; cardinal+=c;
    for(std::size_t x=i;x<j;++x) if(book[x].copies==24)
      for(std::size_t y=x+1;y<j;++y) if(book[y].copies==24 &&
          !(book[x].lo&book[y].lo) && !(book[x].hi&book[y].hi)) {
        ++proper;
        if(witness && witness->size()<12) {
          std::array<I,8> w{};
          int count=0;
          for(auto z:{x,y}) for(int k=0;k<n;++k) {
            const U flag=k<64 ? book[z].lo>>k : book[z].hi>>(k-64);
            if(flag&1ULL) w[count++]=f.score(roots[k]);
          }
          assert(count==8);
          I gap=0;
          for(int k=0;k<8;++k) gap+=(k<4 ? 1 : -1)*w[k];
          assert(mod(gap,q)==0);
          if(gap) witness->push_back(w);
        }
      }
  }
  assert(cardinal==U(n)*n*n*n);
  return {all,1152*proper};
}

bool no_extra_short_row(const std::array<I,8>& w,I q) {
  constexpr int paths=390625; // 5^8, exact cube [-2,2]^8.
  for(int path=0;path<paths;++path) {
    int k=path, sum=0, a0=path%5-2;
    I reading=0;
    bool parallel=true;
    for(int i=0;i<8;++i,k/=5) {
      const int a=k%5-2;
      sum+=a; reading+=a*w[i];
      parallel &= a==(i<4 ? a0 : -a0);
    }
    if(!parallel && sum==0 && mod(reading,q)==0) return false;
  }
  return true;
}

U fourth(const std::vector<int>& roots,Cubic f,I q) {
  std::map<I,U> pairs;
  for(const int x:roots) for(const int y:roots) {
    const I score=f.score(x)+f.score(y);
    ++pairs[q ? mod(score,q) : score];
  }
  U total=0;
  for(const auto& pair:pairs) total+=pair.second*pair.second;
  return total;
}

void two_angle_case(int p,int ell,Cubic f,int X=0) {
  if(!X) X=p*p;
  assert(X>=p*p && X<I(p)*p*p);
  const I q=I(p)*p*p*(ell ? ell : p);
  const I div=I(p)*(ell ? ell : 1)*(X>p*p ? p : 1);
  const I width=div*static_cast<I>((static_cast<long double>(q)/div)*
                                  std::sqrt(static_cast<long double>(p)/X));
  const I left=-(width/2), right=left+width;
  std::mt19937_64 rng(0x8dd93c604fed236bULL + q);
  std::uniform_int_distribution<I> choose(0,q-1);
  std::vector<int> candidate;
  for(int x=X/2+1;x<=X;++x)
    if(f.deriv(x)%p && (!ell || f.deriv(x)%ell)) candidate.push_back(x);
  std::array<I,2> best_k{},best_b{};
  std::vector<int> best;
  for(int trial=0;trial<50;++trial) {
    const std::array<I,2> k={choose(rng),choose(rng)}, b={choose(rng),choose(rng)};
    std::set<I> angles;
    for(int a=-1;a<=1;++a) for(int c=-1;c<=1;++c) angles.insert(mod(a*k[0]+c*k[1],q));
    if(angles.size()!=9) continue;
    std::vector<int> current;
    std::vector<bool> seen(p);
    for(int x:candidate) {
      if(seen[x%p]) continue;
      bool ok=true;
      for(int i=0;i<2;++i) ok &= mod(Wide(k[i])*f.score(x)-b[i]-left,q)<width;
      if(ok) { seen[x%p]=true; current.push_back(x); }
    }
    if(current.size()>best.size()) {best=std::move(current);best_k=k;best_b=b;}
  }
  auto roots=best;
  if(roots.size()>112) roots.resize(112);
  assert(roots.size()>static_cast<std::size_t>(p/4));
  std::set<int> classes;
  for(const int x:roots) {
    assert(x>X/2 && x<=X && f.deriv(x)%p && (!ell||f.deriv(x)%ell));
    assert(classes.insert(x%p).second);
    for(int i=0;i<2;++i) {
      const I centered=mod(Wide(best_k[i])*f.score(x)-best_b[i]-left,q)+left;
      assert(centered>=left && centered<right);
    }
  }
  const long double pi=std::acos(-1.0L);
  long double smallest=1;
  for(int a=-1;a<=1;++a) for(int c=-1;c<=1;++c) {
    const I numerator=mod(a*best_k[0]+c*best_k[1],q);
    std::complex<long double> z{};
    for(int x:roots) {
      const long double v=2*pi*mod(Wide(numerator)*f.score(x),q)/q;
      z+=std::complex<long double>(std::cos(v),std::sin(v));
    }
    smallest=std::min(smallest,std::abs(z)/roots.size());
  }
  assert(smallest>=0.9L && smallest>=std::cos(2*pi*(width+2)/q)-1.e-10L);
  const auto [a,proper_a]=moments(roots,f,0);
  std::vector<std::array<I,8>> aliases;
  const auto [b,proper_b]=moments(roots,f,q,&aliases);
  const int independent_free=std::count_if(aliases.begin(),aliases.end(),
      [&](const auto& w){return no_extra_short_row(w,q);});
  assert(aliases.size()==12 && independent_free>=8);
  std::cout << "  genuine sampled modular-only octets without a second [-2,2] row="
            << independent_free << '/' << aliases.size() << '\n';
  const auto [c,proper_c]=moments(roots,f,I(p)*p*p);
  assert(a<=b && b<=c && proper_a<proper_b && proper_b<=proper_c);
  assert(proper_b>20*proper_a);
  const U n=roots.size();
  assert(n*n*n*n<=a && a<=25*n*n*n*n);
  const U raw=fourth(roots,{0,0,1,0},0), square=fourth(roots,{0,1,0,0},0);
  const U modular4=fourth(roots,f,q);
  for(const U x:{raw,square,modular4}) assert(x>=n*n && x<=6*n*n);
  std::cout << "  same-roots raw E2 / square E2 / modular D4=" << raw << '/' << square
            << '/' << modular4 << '\n';
  std::cout << "p=" << p << " ell=" << ell << " q=" << q << " X=" << X
            << " f=(" << f.a << ','
            << f.b << ',' << f.c << ',' << f.d << ")" << " n=" << n
            << " eligible_classes=" << best.size() << " selected_arc_width=" << width << '\n';
  std::cout << "  angle_numerators=" << best_k[0] << ',' << best_k[1]
            << " angle_centers=" << best_b[0] << ',' << best_b[1]
            << " genuine_high_3x3_min=" << std::fixed << std::setprecision(7) << smallest << '\n';
  std::cout << "  ordinary/modq/modp3 full=" << a << '/' << b << '/' << c
            << " eight_distinct=" << proper_a << '/' << proper_b << '/' << proper_c << '\n';
}

int main() {
  finite_pair_independence(5,0,{1,0,2,0});
  finite_pair_independence(5,7,{1,0,0,0});
  two_angle_case(257,0,{1,0,2,0});
  two_angle_case(251,41,{2,-1,3,1});
  two_angle_case(149,0,{1,0,2,0},78390);
  std::cout << "Finite physical calibration only; the asymptotic rank and moment bounds are in the proof.\n";
}
