#include <algorithm>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

using ll = long long;
using i128 = __int128_t;
using ld = long double;
static const int P = 998244353;
static const int ROOT = 3;

static std::string decimal(i128 v) {
    if (!v) return "0";
    bool neg = v < 0;
    if (neg) v = -v;
    std::string s;
    while (v) { s.push_back(char('0' + v % 10)); v /= 10; }
    if (neg) s.push_back('-');
    std::reverse(s.begin(), s.end());
    return s;
}
static int modpow(int a, int n) {
    ll s = 1;
    for (; n; n >>= 1, a = ll(a)*a%P) if (n&1) s = s*a%P;
    return int(s);
}
static void ntt(std::vector<int>& a, bool inv) {
    int n = (int)a.size();
    for (int i=1,j=0;i<n;++i) {
        int b=n>>1;
        for (;j&b;b>>=1) j^=b;
        j^=b;
        if (i<j) std::swap(a[i],a[j]);
    }
    for (int gap=1;gap<n;gap*=2) {
        int w=modpow(ROOT,(P-1)/(2*gap)); if (inv) w=modpow(w,P-2);
        for (int i=0;i<n;i+=2*gap) {
            int z=1;
            for (int j=i;j<i+gap;++j) {
                int x=a[j],y=ll(a[j+gap])*z%P;
                a[j]=x+y<P?x+y:x+y-P;
                a[j+gap]=x>=y?x-y:x-y+P;
                z=ll(z)*w%P;
            }
        }
    }
    if (inv) {
        int v=modpow(n,P-2); for (int& x:a) x=ll(x)*v%P;
    }
}
static std::vector<int> autocorrelation(const std::vector<int>& a) {
    assert(!a.empty() && a.back()<P);
    int width=(a.back()-a.front())/2, n=1;
    while (n<2*width+1) n*=2;
    assert(n<=(1<<23) && (P-1)%n==0);
    std::vector<int> f(n);
    for (int x:a) f[(x-a.front())/2]=1;
    ntt(f,false);
    for (int i=1;i<n-i;++i) f[n-i]=f[i]=ll(f[i])*f[n-i]%P;
    f[0]=ll(f[0])*f[0]%P;
    if (n>1) f[n/2]=ll(f[n/2])*f[n/2]%P;
    ntt(f,true);
    f.resize(width+1);
    assert(f[0]==(int)a.size());
    assert(2*std::accumulate(f.begin()+1,f.end(),0LL)+f[0]==ll(a.size())*a.size());
    return f;
}

struct Divisor {
    int d, phi, sign;
};
struct Read {
    int q=0, na=0, nu=0, nv=0, cover=0, minp=0, omega=0;
    std::vector<int> units;
    std::vector<ll> gap, word;
    std::vector<Divisor> divisors;
    std::vector<i128> levels;
    i128 primitive=0, gamma=0, positive=0;
    ld norm() const { return (ld)primitive/divisors.back().phi/nu/nu; }
    i128 centered_num() const { return i128(divisors.back().phi)*levels.back()-levels.front(); }
    ld center() const { return (ld)centered_num()/divisors.back().phi/nu/nu; }
};

static std::vector<int> factors(int r,const std::vector<int>& sp) {
    std::vector<int> v;
    while (r>1 && sp[r]) { v.push_back(sp[r]); r/=sp[r]; }
    if (r>1) return {};
    return v;
}

static Read read_q(int q,const std::vector<int>& p,const std::vector<int>& a,
                   const std::vector<int>& u,const std::vector<int>& v,int cover) {
    Read out;
    out.q=q; out.cover=cover; out.omega=(int)p.size(); out.minp=p.front();
    out.divisors={{1,1,1}};
    for (int f:p) {
        int m=(int)out.divisors.size();
        for (int i=0;i<m;++i) {
            auto old=out.divisors[i];
            out.divisors.push_back({old.d*f,old.phi*(f-1),old.sign});
            out.divisors[i].sign=-old.sign;
        }
    }
    assert(out.divisors.back().d==q);
    for (int i=1;i<q;++i) if (std::gcd(i,q)==1) out.units.push_back(i);
    std::vector<ll> A(q),U(q),V(q);
    for (int x:a) if (std::gcd(x,q)==1) ++A[x%q],++out.na;
    for (int x:u) if (std::gcd(x,q)==1) ++U[x%q],++out.nu;
    for (int x:v) if (std::gcd(x,q)==1) ++V[x%q],++out.nv;
    assert(out.nu && out.na && out.nv && out.nv<=int(out.units.size()));
    out.gap.assign(q,0); out.word.assign(q,0);
    for (int h:out.units)
        for (int r:out.units) out.gap[h]+=A[r]*A[(r+q-h)%q];
    for (int r:out.units)
        for (int z:out.units) out.word[r]+=U[z]*out.gap[ll(r)*z%q];
    ll gap_sum=std::accumulate(out.gap.begin(),out.gap.end(),0LL);
    assert(std::accumulate(out.word.begin(),out.word.end(),0LL)==gap_sum*out.nu);
    assert(out.divisors.back().phi==int(out.units.size()));
    for (auto [d,ph,sgn]:out.divisors) {
        std::vector<ll> z(d),v(d);
        for (int r:out.units) z[r%d]+=out.word[r],v[r%d]+=V[r];
        i128 H=0,G=0;
        for (int r=0;r<d;++r) H+=i128(z[r])*z[r],G+=i128(z[(d-r)%d])*v[r];
        out.levels.push_back(H);
        out.primitive+=i128(sgn)*ph*H;
        out.gamma+=i128(sgn)*ph*G;
        if (d==q) out.positive=G;
    }
    assert(out.primitive>=0 && out.primitive<=out.centered_num());
    ld gamma=(ld)out.gamma/out.divisors.back().phi;
    ld bound=out.nu*std::sqrt(out.nv*out.norm());
    assert(std::fabs(gamma)<=bound*(1+1e-15L)+1e-15L);
    return out;
}

static ll literal_marked(const std::vector<int>& aa,const std::vector<int>& a,int q) {
    if (ll(aa.size())*aa.size()>=P) return -1;
    int origin=aa.front()/2,w=(aa.back()-aa.front())/2,n=1;
    while (n<3*w+1) n*=2;
    assert(n<=(1<<23) && (P-1)%n==0);
    std::vector<int> f(n);
    for (int x:aa) f[x/2-origin]=1;
    ntt(f,false);
    for (int i=1;i<n-i;++i) {
        int j=n-i; ll x=f[i],y=f[j],z=x*y%P;
        f[i]=x*z%P; f[j]=y*z%P;
    }
    f[0]=ll(f[0])*f[0]%P*f[0]%P;
    if (n>1) f[n/2]=ll(f[n/2])*f[n/2]%P*f[n/2]%P;
    ntt(f,true);
    assert(std::accumulate(f.begin(),f.end(),0LL)==ll(aa.size())*aa.size()*aa.size());
    ll cnt=0;
    for (int d:a) if (!(d%q)) {
        int r=d/2-origin;
        if (r>=-w && r<=2*w) cnt+=f[(n+r)%n];
    }
    return cnt;
}

static void literal(Read const& rd,const std::vector<int>& a,const std::vector<int>& u,bool tiny,bool levels) {
    int q=rd.q;
    std::vector<int> aa,uu;
    for (int x:a) if (std::gcd(x,q)==1) aa.push_back(x);
    for (int x:u) if (std::gcd(x,q)==1) uu.push_back(x);
    auto freq=autocorrelation(aa);
    int H=(int)freq.size()-1;
    i128 all_energy=i128(freq[0])*freq[0],unit_energy=0;
    std::vector<ll> fold(q);
    for (int h=1;h<=H;++h) {
        all_energy+=i128(2)*freq[h]*freq[h];
        if (std::gcd(h,q)>1) { freq[h]=0; continue; } // q is odd
        unit_energy+=i128(2)*freq[h]*freq[h];
        fold[2*h%q]+=freq[h]; fold[(q-2*h%q)%q]+=freq[h];
    }
    assert(fold==rd.gap);
    i128 S0=unit_energy*uu.size();
    std::unordered_map<uint64_t,ll> small;
    for (std::size_t i=0;i<uu.size();++i) for (std::size_t j=i+1;j<uu.size();++j) {
        int g=std::gcd(uu[i],uu[j]),a0=uu[i]/g,b0=uu[j]/g;
        if (b0>H) continue;
        ll c;
        auto inner=[&]() {
            ll z=0;
            for (int n=1;n<=H/b0;++n) z+=ll(freq[n*a0])*freq[n*b0];
            return z;
        };
        if (b0<=512) {
            uint64_t key=uint64_t(b0)*(b0+1)/2+a0;
            auto z=small.try_emplace(key,0);
            if (z.second) z.first->second=inner();
            c=z.first->second;
        } else c=inner();
        S0+=i128(4)*c;
    }
    if (tiny) {
        std::map<ll,ll> physical;
        for (int x:uu) for (int h=1;h<=H;++h) if (freq[h]) physical[ll(2)*x*h]+=freq[h];
        i128 test=0; for (auto [address,count]:physical) { assert(address>0); test+=i128(2)*count*count; }
        assert(test==S0);
    }
    i128 P0=0,wrap=0;
    for (std::size_t i=0;i<rd.divisors.size();++i) {
        auto [d,ph,sign]=rd.divisors[i];
        assert(rd.levels[i]>=S0);
        P0+=i128(sign)*ph*S0;
        wrap+=i128(sign)*ph*(rd.levels[i]-S0);
        if (levels) std::cout<<"  level d="<<d<<" phi="<<ph<<" sign="<<sign
          <<" physical="<<decimal(S0)<<" wraps="<<decimal(rd.levels[i]-S0)<<"\n";
    }
    assert(P0>=0 && wrap+P0==rd.primitive);
    ld den=(ld)rd.divisors.back().phi*rd.nu*rd.nu;
    ll exact=literal_marked(aa,a,q);
    if (exact>=0) assert(i128(exact)<=rd.positive);
    std::cout<<" physical q="<<q<<" omega="<<rd.omega<<" A_q="<<rd.na<<" U_q="<<rd.nu
       <<" V_q="<<rd.nv<<" mark_hits="<<rd.cover<<" minprime="<<rd.minp
       <<" E_Aq="<<decimal(all_energy)<<" E_unit_gap="<<decimal(unit_energy)
       <<" D0prim="<<(ld)P0/den<<" wrapSigned="<<(ld)wrap/den
       <<" D_over_D0="<<(P0?(ld)rd.primitive/(ld)P0:0)
       <<" D_all_nonprincipal="<<rd.center()
       <<" centeredWrapSigned="<<(ld)(rd.centered_num()-(rd.divisors.back().phi-1)*S0)/den
       <<" principal="<<(ld)rd.levels[0]/den
       <<" gamma="<<(ld)rd.gamma/rd.divisors.back().phi
       <<" gammaCS="<<rd.nu*std::sqrt(rd.nv*rd.norm())
       <<" positiveCover="<<decimal(rd.positive)
       <<" literalOriginalUnitMarked="<<exact<<"\n";
}

static void run(int k) {
    int T=1<<k,y=int(std::pow(std::log((ld)T),1.5L));
    int Q=int(std::ceil(std::pow((ld)T,0.405L)));
    int Z=int(std::ceil(std::pow((ld)T,0.625L)));
    std::vector<int> sp(T+1);
    for (int p=2;p<=y;++p) if (!sp[p])
        for (int j=p;j<=T;j+=p) if (!sp[j]) sp[j]=p;
    std::vector<uint8_t> smooth(T+1);
    smooth[1]=1;
    for (int n=2;n<=T;++n) if (sp[n]) smooth[n]=smooth[n/sp[n]];
    std::vector<int> A; std::set<int> U,V;
    for (int n=T/2+2;n<=T;n+=2) if (smooth[n]) {
        A.push_back(n);
        int uu=1,v=n;
        while (uu<Z && v>1) { int p=sp[v]; uu*=p; v/=p; }
        assert(uu>=Z && uu<=y*Z && v<=T/Z && uu*v==n);
        U.insert(uu); V.insert(v);
    }
    std::vector<int> us(U.begin(),U.end()),vs(V.begin(),V.end());
    assert(!A.empty() && !us.empty() && vs.back()<Q);
    std::vector<Read> bank;
    std::vector<uint8_t> marked(T+1);
    int top=0,count_squarefree=0;
    std::map<int,int> sizes;
    for (int q=Q+(Q%2==0);q<=2*Q;q+=2) if (smooth[q]) {
        auto p=factors(q,sp);
        if (p.empty() || std::adjacent_find(p.begin(),p.end())!=p.end()) continue;
        if (k>=24 && 2*p.front()<=y) continue;
        int covers=0;
        for (int n:A) if (!(n%q)) ++covers,marked[n]=1;
        if (!covers) continue;
        ++count_squarefree;
        if (2*p.front()>y) ++top;
        ++sizes[p.size()];
        bank.push_back(read_q(q,p,A,us,vs,covers));
    }
    assert(!bank.empty() && int(bank.size())==count_squarefree);
    ld sum=0,add=0,principal=0,mass=0,maxnorm=0,minnorm=1e99L;
    ld gsum=0,gabs=0,cs=0,pos=0,cen=0,cs_cen=0;
    for (auto const& r:bank) {
        ld v=r.norm();sum+=v;maxnorm=std::max(maxnorm,v);minnorm=std::min(minnorm,v);
        add+=(ld)r.levels.back()/r.nu/r.nu;
        principal+=(ld)r.levels[0]/r.divisors.back().phi/r.nu/r.nu;
        mass+=(ld)r.cover;
        ld ga=(ld)r.gamma/r.divisors.back().phi;
        gsum+=ga;gabs+=std::fabs(ga);cs+=r.nu*std::sqrt(r.nv*v);
        pos+=(ld)r.positive;
        cen+=r.center();cs_cen+=r.nu*std::sqrt(r.nv*r.center());
    }
    ld D=sum/bank.size(),Tbar=std::pow((ld)T,17.0L/24-2.0L*.03L/3);
    std::cout<<"scale T="<<T<<" y="<<y<<" Q="<<Q<<" Z="<<Z<<" A="<<A.size()
      <<" U="<<us.size()<<" V="<<vs.size()<<" marks="<<bank.size()<<" strictTop="<<top
      <<" root_coverage="<<std::accumulate(marked.begin(),marked.end(),0)
      <<" total_mark_hits="<<mass<<" D_avg="<<D<<" D_min="<<minnorm<<" D_max="<<maxnorm
      <<" D_over_reference="<<D/Tbar
      <<" centered_avg="<<cen/bank.size()
      <<" centered_over_reference="<<cen/bank.size()/Tbar
      <<" centered_CS_over_T3_4="<<cs_cen/std::pow((ld)T,.75L)<<" raw_avg="<<add/bank.size()
      <<" principal_avg="<<principal/bank.size()
      <<" Gamma_signed="<<gsum<<" Gamma_abs="<<gabs<<" Gamma_CS="<<cs
      <<" CS_over_T3_4="<<cs/std::pow((ld)T,0.75L)
      <<" positiveCoverSum="<<pos<<" omega:";
    for (auto [n,m]:sizes) std::cout<<" "<<n<<":"<<m;
    std::cout<<"\n";
    if (k>=24) return; // strict high top-bank only; no cubic FFT at this scale
    std::set<int> sample={(int)bank.size()/2};
    if (k<=18 && k>=14) { sample.insert(0); sample.insert((int)bank.size()-1); }
    for (int i:sample) literal(bank[i],A,us,k<=10,i==(int)bank.size()/2);
}

int main() {
    std::cout<<std::setprecision(10);
    for (int k:{10,14,16,18,20,24}) run(k);
}
