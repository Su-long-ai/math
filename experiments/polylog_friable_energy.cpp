#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <functional>
#include <numeric>
#include <unordered_map>
#include <vector>

using Num = std::uint64_t;
constexpr int prime = 998244353;

static int mul(int x,int y) { return (long long)x*y%prime; }
static int powm(int x,int p) {
    int r=1;
    for (;p;p>>=1,x=mul(x,x)) if(p&1) r=mul(r,x);
    return r;
}
static void transform(std::vector<int>& v,bool invert) {
    const int n=v.size();
    assert(n>0 && (n&(n-1))==0 && (prime-1)%n==0);
    for(int i=1,j=0;i<n;++i) {
        int bit=n>>1;
        for(;j&bit;bit>>=1) j^=bit;
        j^=bit;
        if(i<j) std::swap(v[i],v[j]);
    }
    for(int len=2;len<=n;len*=2) {
        int root=powm(3,(prime-1)/len);
        if(invert) root=powm(root,prime-2);
        for(int i=0;i<n;i+=len) {
            int w=1;
            for(int j=0;j<len/2;++j) {
                int x=v[i+j],y=mul(w,v[i+j+len/2]);
                v[i+j]=(x+y>=prime)?x+y-prime:x+y;
                v[i+j+len/2]=(x>=y)?x-y:x-y+prime;
                w=mul(w,root);
            }
        }
    }
    if(invert) {
        int ni=powm(n,prime-2);
        for(int& x:v) x=mul(x,ni);
    }
}

static std::vector<int> pair_counts(const std::vector<int>& a,int cap,bool dif) {
    int n=1;
    while(n<2*cap+1) n*=2;
    std::vector<int> f(n),h;
    for(int x:a) f[x]=1;
    if(dif) {
        h.resize(n);
        for(int x:a) h[cap-x]=1;
        transform(h,false);
    }
    transform(f,false);
    for(int i=0;i<n;++i) f[i]=mul(f[i],dif?h[i]:f[i]);
    transform(f,true);
    f.resize(2*cap+1);
    Num total=0;
    for(int x:f) {
        assert(x>=0 && x<=int(a.size()));
        total+=x;
    }
    // Each coefficient is a count <= |a| < prime, not a modular estimate.
    assert(a.size()<prime && total==Num(a.size())*a.size());
    if(cap<=(1<<18)) {
        std::vector<int> direct(2*cap+1);
        for(int x:a) for(int y:a) ++direct[dif?cap+x-y:x+y];
        assert(f==direct);
    }
    return f;
}
static Num energy(const std::vector<int>& r) {
    Num e=0;
    for(int x:r) e+=Num(x)*x;
    return e;
}
static std::vector<int> largest_factors(int cap) {
    std::vector<int> p(cap+1,1);
    for(int d=2;d<=cap;++d) if(p[d]==1)
        for(int j=d;j<=cap;j+=d) p[j]=d;
    return p;
}
static std::vector<int> support(const std::vector<int>& p,int x,int y,bool dyadic_even) {
    std::vector<int> a;
    for(int i=dyadic_even?x/2+1:1;i<=x;++i)
        if(p[i]<=y && (!dyadic_even || i%2==0)) a.push_back(i);
    return a;
}

static void primitive_buckets(const std::vector<int>& a,int x,Num e) {
    std::vector<std::vector<std::pair<int,int>>> sums(2*x+1);
    for(int i:a) for(int j:a) sums[i+j].emplace_back(i,j);
    Num whole=0, nondiag=0, all_unit=0, short_gcd=0, short_gcd_and_squarefree=0;
    Num n2=Num(a.size())*a.size(), non_diag=e-(2*n2-a.size());
    for(const auto& b:sums) for(auto [u,v]:b) for(auto [s,t]:b){
        ++whole;
        if((u==s&&v==t)||(u==t&&v==s)) continue;
        ++nondiag;
        std::array<int,4> z{u,v,s,t};
        int g=std::gcd(std::gcd(u,v),std::gcd(s,t));
        for(auto& j:z) j/=g;
        std::vector<int> edges;
        for(int i=0;i<4;++i) for(int j=i+1;j<4;++j) edges.push_back(std::gcd(z[i],z[j]));
        for(int i=0;i<6;++i) for(int j=i+1;j<6;++j) assert(std::gcd(edges[i],edges[j])==1);
        constexpr int G=8;
        if(*std::max_element(edges.begin(),edges.end())==1) ++all_unit;
        if(*std::max_element(edges.begin(),edges.end())>=G) continue;
        ++short_gcd;
        bool squarefree=true;
        for(int k:z) for(int d=2;d*d<=k;++d) if(k%(d*d)==0){squarefree=false;break;}
        if(squarefree) ++short_gcd_and_squarefree;
    }
    assert(whole==e && nondiag==non_diag);
    std::cout << " finite ledger primitive pairwise-unit=" << all_unit
              << " all pair gcd<8=" << short_gcd
              << " all pair gcd<8 and all squarefree=" << short_gcd_and_squarefree << '\n';
}


// This finite test checks exact integers, not the Bourgain inequality:
// all conductors, including d=1; genuine marks; and positive weights.
static int small_mobius(int n) {
    int sign=1;
    for(int p=2;p*p<=n;++p) if(n%p==0) {
        n/=p; sign=-sign;
        if(n%p==0) return 0;
    }
    return n==1 ? sign : -sign;
}
static int prime_power_ramanujan(int d,int t) {
    int out=1;
    for(int p=2;d>1;++p) if(d%p==0) {
        int e=1;
        while(d%p==0) {d/=p;e*=p;}
        if(t%e==0) out*=e-e/p;
        else if(t%(e/p)==0) out*=-e/p;
        else return 0;
    }
    return out;
}
static void conductor_regression(const std::vector<int>& p) {
    using Wide=__int128_t;
    std::size_t cases=0;
    for(int X:{64,128,256,512}) {
        const int y=floorl(powl(logl((long double)X),1.5L));
        const auto roots=support(p,X,y,false);
        for(int k:{2,3,4}) {
            int root=1;
            auto power=[&](int b){int z=1;for(int j=0;j<k;++j)z*=b;return z;};
            while(power(root)<X) ++root;
            const int N=y*root;
            const auto B=support(p,N,y,false);
            std::vector<int> marked(X+1,0);
            for(int n: roots) {
                std::vector<int> b(k,1);
                for(int t=n;t>1;t/=p[t]) *std::min_element(b.begin(),b.end())*=p[t];
                assert(*std::max_element(b.begin(),b.end())<=N);
                assert(std::accumulate(b.begin(),b.end(),1,std::multiplies<int>())==n);
            }
            for(int Q:{2,3,5}) {
                for(int n: roots) if(n>=Q) {
                    int d=1;
                    for(int t=n;d<Q;t/=p[t]) {assert(t>1);d*=p[t];}
                    assert(n%d==0 && d>=Q && d<=y*Q);
                    marked[n]=d;
                }
                std::vector<Wide> actual(y*Q+1,0);
                for(int x: roots) for(int z: roots) for(int w: roots) {
                    int last=x+z-w;
                    if(last>=Q && last<=X && p[last]<=y) {
                        const int q=marked[last];
                        assert(q>=Q && q<=y*Q && last%q==0);
                        ++actual[q];
                    }
                }
                for(int q=Q;q<=y*Q;++q) if(p[q]<=y) {
                    std::vector<Wide> W(q),V(q);
                    W[1%q]=1;
                    for(int j=0;j<k;++j) {
                        std::fill(V.begin(),V.end(),0);
                        for(int r=0;r<q;++r) for(int a:B) V[(r*a)%q]+=W[r];
                        W.swap(V);
                    }
                    for(int r=0;r<q;++r) {
                        int lo=0;
                        for(int a:roots) lo+=int(a%q==r);
                        assert(W[r]>=lo);
                    }
                    std::vector<Wide> sum(q),T(q);
                    for(int r=0;r<q;++r) for(int s=0;s<q;++s)
                        sum[(r+s)%q]+=W[r]*W[s];
                    for(int r=0;r<q;++r) for(int s=0;s<q;++s)
                        T[(q+r-s)%q]+=sum[r]*W[s];
                    assert(T[0]>=actual[q]);
                    std::vector<Wide> C(q+1);
                    for(int d=1;d<=q;++d) if(q%d==0)
                        for(int t=0;t<q;t+=d) C[d]+=T[t];
                    Wide total=0;
                    for(int d=1;d<=q;++d) if(q%d==0) {
                        Wide via_mobius=0, via_prime_powers=0;
                        for(int h=1;h<=d;++h) if(d%h==0)
                            via_mobius+=small_mobius(d/h)*h*C[h];
                        for(int t=0;t<q;++t)
                            via_prime_powers+=prime_power_ramanujan(d,t)*T[t];
                        assert(via_mobius==via_prime_powers);
                        total+=via_mobius;
                    }
                    assert(total==q*T[0]);
                    ++cases;
                }
            }
        }
    }
    std::cout << "PASS exact factor cover, marked-root positive majorization, and integer conductor partition: "
              << cases << " cases; not a Fourier estimate\n";
}

int main() {
    const int cap=1<<21;
    auto p=largest_factors(2*cap);
    conductor_regression(p);
    for(int k:{8,10,12,14,16,18,20,21}) {
        const int x=1<<k;
        long double r=powl(logl((long double)x),1.5L);
        int y=floorl(r);
        assert(fabsl(r-rintl(r))>1e-9L);
        auto a=support(p,x,y,true);
        auto sums=pair_counts(a,x,false);
        const Num e=energy(sums),diagonal=2*Num(a.size())*a.size()-a.size();
        assert(e>=diagonal);
        if(k<=18) assert(e==energy(pair_counts(a,x,true)));
        std::cout << "X=" << x << " y=" << y << " roots=" << a.size()
                  << " E=" << e << " diagonal=" << diagonal
                  << " nondiagonal=" << e-diagonal
                  << " max positive sum bucket=" << *std::max_element(sums.begin(),sums.end()) << '\n';
        if(k<=12) primitive_buckets(a,x,e);
        if(k<=16) {
            auto b=support(p,x,y,false), c=support(p,2*x,y,true);
            const Num full=energy(pair_counts(b,x,false));
            const Num dyad=energy(pair_counts(c,2*x,false));
            assert(full<=Num(k+1)*(k+1)*(k+1)*(k+1)*dyad);
        }
    }
    std::cout << "PASS finite exact energy and primitive invariants; not an asymptotic bound\n";
}
