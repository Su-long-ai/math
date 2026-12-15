#include <map>
#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <complex>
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


static Num integer_sqrt_floor(Num x) {
    Num q=Num(sqrtl((long double)x));
    while((q+1)*(q+1)<=x) ++q;
    while(q*q>x) --q;
    return q;
}
// A deliberately odd native band. Each retained smooth modulus actually divides
// an original dyadic-even root. The other three slots use actual smooth units.
// Coverage, finite densities, signs and the all-unit principal reference differ.
static void true_marker_fourier_ledger(const std::vector<int>& roots,
                                       const std::vector<int>& p,int X,int y) {
    const int Q=integer_sqrt_floor(X);
    std::vector<bool> covered(roots.size(),false);
    int markers=0,plus_sign=0,minus_sign=0,zero_sign=0;
    Num min_units=0,max_units=0,max_beta=0;
    long double m2=0,m4=0,triple=0,unit_ref=0,signed_sum=0,absolute_sum=0;
    for(int q=(Q|1);q<=2*Q;q+=2) if(p[q]<=y) {
        bool native=false;
        for(std::size_t i=0;i<roots.size();++i) if(roots[i]%q==0)
            {native=true;covered[i]=true;}
        if(!native) continue;
        std::vector<Num> w(q), h(q);
        std::vector<int> nz;
        Num n=0;
        for(int x:roots) if(std::gcd(x,q)==1) {++w[x%q];++n;}
        if(markers==0) min_units=n;
        min_units=std::min(min_units,n);
        max_units=std::max(max_units,n);
        for(int r=0;r<q;++r) if(w[r]>0) nz.push_back(r);
        for(int r:nz) for(int s:nz) {
            int a=r+s; if(a>=q) a-=q;
            h[a]+=w[r]*w[s];
        }
        assert(std::accumulate(h.begin(),h.end(),Num(0))==n*n);
        Num v2=0,v4=0,c=0;
        for(int r=0;r<q;++r) {
            v2+=w[r]*w[r]; v4+=h[r]*h[r]; c+=w[r]*h[r];
        }
        using Wide=__int128_t;
        const Wide v2_num=Wide(q)*v2-Wide(n)*n;
        const Wide v4_num=Wide(q)*v4-Wide(n)*n*n*n;
        assert(v2_num>=0 && v4_num>=0);
        const std::int64_t numerator=std::int64_t(Num(q)*c)-std::int64_t(n*n*n);
        const long double e=(long double)numerator/q;
        plus_sign+=(numerator>0);minus_sign+=(numerator<0);zero_sign+=(numerator==0);
        m2+=(long double)v2_num/q;
        m4+=(long double)v4_num/q;
        triple+=c;
        long double unit_factor=1.0L/q;
        // CRT ratio to the all-residue scale: product_p p(p−2)/(p−1)^2.
        for(int a=q;a>1;) {
            const int prime_divisor=p[a];
            unit_factor*=((long double)prime_divisor*(prime_divisor-2))
                          /((long double)(prime_divisor-1)*(prime_divisor-1));
            while(a%prime_divisor==0) a/=prime_divisor;
        }
        unit_ref+=(long double)n*n*n*unit_factor;
        signed_sum+=e;absolute_sum+=std::fabs(e);
        max_beta=std::max(max_beta,c);
        // Exact nonprincipal Hölder: |q C−n³|² ≤ (q M₂°)(q M₄°).
        assert(Wide(numerator)*numerator<=v2_num*v4_num);
        ++markers;
    }
    std::cout << "native odd band X="<<X<<" Q="<<Q<<" q-count="<<markers
              <<" root-coverage="<<std::count(covered.begin(),covered.end(),true)<<'/'<<roots.size()
              <<" unit-stock-range="<<min_units<<':'<<max_units
              <<" signed-plus-minus-zero="<<plus_sign<<':'<<minus_sign<<':'<<zero_sign
              <<" positive-triples="<<triple<<" unit-reference="<<unit_ref
              <<" signed-nonprincipal="<<signed_sum<<" absolute-nonprincipal="<<absolute_sum
              <<" M2-nonprincipal-total="<<m2<<" M4-nonprincipal-total="<<m4
              <<" max-triple="<<max_beta<<'\n';
}


static void native_offzero_receiver_ledger(const std::vector<int>& roots,
     const std::vector<int>& pair_sums,const std::vector<int>& p,int X,int y,Num energy4) {
    const int Q=int(powl((long double)X,9.0L/16.0L));
    std::vector<bool> covered(roots.size(),false);
    const Num n=roots.size();
    int markers=0;
    __int128_t B2=0,B4=0;
    long double reciprocals=0;
    for(int q=Q;q<=2*Q;++q) if(p[q]<=y) {
        bool native=false;
        for(std::size_t i=0;i<roots.size();++i)
            if(roots[i]%q==0) {native=true;covered[i]=true;}
        if(!native) continue;
        std::vector<Num> W(q),H(q);
        for(int x: roots) ++W[x%q];
        int a=0;
        for(int c: pair_sums) {
            H[a]+=c;
            if(++a==q) a=0;
        }
        assert(std::accumulate(H.begin(),H.end(),Num(0))==n*n);
        Num C2=0,C4=0;
        for(int i=0;i<q;++i) {C2+=W[i]*W[i];C4+=H[i]*H[i];}
        assert(C2>=n&&C4>=energy4);
        // The subtraction is of the zero *integer shift*, not of
        // the zero *additive Fourier frequency*.
        B2+=C2-n;
        B4+=C4-energy4;
        reciprocals+=1.0L/q;
        ++markers;
    }
    std::cout << "native offzero receiver X="<<X<<" Q="<<Q<<" q-count="<<markers
              <<" root-coverage="<<std::count(covered.begin(),covered.end(),true)<<'/'<<n
              <<" B2="<<(long double)B2<<" B2-diagonal-reference="<<n*markers
              <<" B4="<<(long double)B4
              <<" B4-random-reference="<<(long double)n*n*n*n*reciprocals<<'\n';
}

using WideInt = __int128_t;

static std::int64_t reduce_log(WideInt a, std::int64_t m) {
    const auto b = std::int64_t(a % m);
    return b < 0 ? b+m : b;
}
static std::int64_t pow_log(std::int64_t a, std::int64_t k, std::int64_t m) {
    std::int64_t b=1;
    for (; k; k>>=1) {
        if(k&1) b=reduce_log(WideInt(a)*b,m);
        a=reduce_log(WideInt(a)*a,m);
    }
    return b;
}
static std::int64_t log_digit_two(int u,int gap,int p) {
    assert(p>2 && gap%p==0 && (gap/p)%p && u%p);
    const std::int64_t m=std::int64_t(p)*p;
    const auto inv=pow_log(u,std::int64_t(p)*(p-1)-1,m);
    assert(reduce_log(WideInt(u)*inv,m)==1);
    const auto a=reduce_log(WideInt(gap/p)*inv,m);
    return reduce_log(WideInt(a)-WideInt(p)*a*a*((m+1)/2),m);
}
static void signed_native_log_fixture(const std::vector<int>& factors,
                                       int X,int y,int q,int r,int t,int p,
                                       int expectU,int expectV) {
    assert(std::gcd(q,r)==1 && t>0 && p>y && factors[p]==p);
    const auto m=std::int64_t(p)*p;
    const int HU=X/q,HV=X/r,hU=r*t,hV=q*t;
    assert(m>std::max(HU,HV));
    std::vector<std::pair<int,std::int64_t>> U,V;
    for(int u=1;u+hU<=HU;++u)
        if(factors[u]<=y && factors[u+hU]<=y) U.emplace_back(u,log_digit_two(u,hU,p));
    for(int v=1;v+hV<=HV;++v)
        if(factors[v]<=y && factors[v+hV]<=y) V.emplace_back(v,log_digit_two(v,hV,p));
    assert(!U.empty() && !V.empty() && (int)U.size()==expectU && (int)V.size()==expectV);
    auto verify=[&](const auto& lane,int h) {
        std::vector<std::int64_t> L;
        for(auto [u,b]:lane) {
            assert(reduce_log(WideInt(u)*b-h/p,p)==0);
            L.push_back(b);
        }
        std::sort(L.begin(),L.end());
        assert(std::adjacent_find(L.begin(),L.end())==L.end());
    };
    verify(U,hU); verify(V,hV);
    const auto capU=std::min<std::size_t>(U.size(),32), capV=std::min<std::size_t>(V.size(),32);
    const std::vector<std::pair<std::size_t,std::size_t>> seeds={
        {0,0},{U.size()/2,V.size()/2},{U.size()-1,V.size()-1},
        {0,V.size()-1},{U.size()-1,0}
    };
    Num checked=0,zeroPhysical=0,zeroLog=0;
    for(auto [k,l]:seeds) {
        const auto [s,w]=U[k]; const auto [z,j]=V[l];
        const WideInt A=WideInt(s+hU)*z,B=WideInt(s)*(z+hV),C=(A-B)/t;
        assert(A-B==C*t);
        for(std::size_t i=0;i<capU;++i) for(std::size_t n=0;n<capV;++n) {
            const auto [u,d]=U[i*U.size()/capU]; const auto [v,f]=V[n*V.size()/capV];
            const WideInt a=WideInt(u+hU)*v,b=WideInt(u)*(v+hV);
            assert((a-b)%t==0);
            if(a==b) { ++zeroPhysical; assert(WideInt(q)*u==WideInt(r)*v); }
            const bool at0=reduce_log(WideInt(d)-f,m)==0;
            if(at0) {
                ++zeroLog;
                if(m>std::int64_t(r)*HV+std::int64_t(q)*HU) assert(a==b);
            }
            const WideInt R=B*r*v-A*q*u-C*u*v;
            assert(R*t==B*a-A*b);
            assert((C*u-B*r)*(C*v+A*q)==-A*B*r*q-C*R);
            const bool eq=reduce_log(WideInt(d)-f-w+j,m)==0;
            assert(eq==(R%m==0));
            if(C && eq) assert((-A*B*r*q-C*R)%p != 0);
            ++checked;
        }
    }
    std::cout<<"native signed log X="<<X<<" q:r:t:p="<<q<<':'<<r<<':'<<t<<':'<<p
             <<" lane-bins="<<U.size()<<':'<<V.size()<<" compared="<<checked
             <<" center-exact="<<zeroPhysical<<" center-modular="<<zeroLog<<'\n';
}

// Exact cofactor Cauchy, including noncoprime labels and physical gaps.
static void cofactor_pair_ledger(const std::vector<int>& roots,
     const std::vector<int>& sums,const std::vector<int>& p,int X,int y,Num E,int mode) {
    using Wide=__int128_t;
    const int low=std::ceil(powl(3.0L*X,1.0L/mode));
    std::vector<std::vector<int>> chosen(y*low+1);
    for(int x:roots) {
        int q=low;
        while(q<=y*low && (x%q || p[q]>y)) ++q;
        assert(q<=y*low && x%q==0 && p[q]<=y);
        chosen[q].push_back(x/q);
    }
    std::vector<int> bank, bounds;
    std::vector<std::vector<int>> dif;
    for(int q=low;q<=y*low;++q) if(!chosen[q].empty()) {
        bank.push_back(q);
        bounds.push_back(X/q);
        dif.push_back(pair_counts(support(p,X/q,y,false),X/q,true));
    }
    Num Ctotal=0,B0=0,Blow=0,Bshort=0,Bproper=0,Blow3=0,Bcoprime=0,Bnoncoprime=0;
    Num properNonzeroCells=0, rich16=0, logBest=0;
    int logQ=0,logR=0,logT=0,logP=0,logN=0,logM=0;
    Wide crossLong=0, squareLeft=0, squareRight=0;
    std::vector<Num> topBurden(bank.size(),0);
    std::vector<std::vector<Num>> coveredRight(bank.size(),std::vector<Num>(bank.size(),0));
    int maxfirst=0,maxsecond=0;
    const int short_bound=std::floor(powl((long double)X,1.0L/20));
    if(mode==5) {
        auto raw=pair_counts(roots,X,true);
        for(std::size_t i=0;i<bank.size();++i) {
            int q=bank[i],H=bounds[i];
            Num C=0,B=0;
            for(int u:chosen[q]) for(int x:roots) C+=sums[q*u+x];
            Ctotal+=C;
            for(int t=-H;t<=H;++t) {
                const int a=raw[X+q*t], b=dif[i][H+t];
                const Num term=Num(a)*b; B+=term;
                if(t==0) B0+=term;
                else if(b<=3) Blow3+=term;
                else {
                    Bproper+=term;
                    if(term) ++properNonzeroCells;
                    if(b>=16) rich16+=term;
                }
                if(t && b>0) {
                    Blow+=Num(a);
                    Bshort+=Num(a)*std::min(b,3);
                }
                if(t) maxfirst=std::max(maxfirst,b);
            }
            assert(Wide(C)*C<=Wide(E)*B);
        }
        assert(Bshort>=Blow && Bshort<=Blow3+Bproper);
    } else {
        for(std::size_t i=0;i<bank.size();++i) for(std::size_t j=0;j<bank.size();++j) {
            int q=bank[i],r=bank[j],g=std::gcd(q,r);
            int q0=q/g,r0=r/g,H=bounds[i],K=bounds[j];
            const int T=std::min(H/r0,K/q0);
            Num C=0,B=0;
            for(int u:chosen[q]) for(int v:chosen[r]) C+=sums[q*u+r*v];
            Ctotal+=C;
            coveredRight[i][j]=C;
            for(int t=-T;t<=T;++t) {
                const int a=dif[i][H+r0*t],b=dif[j][K+q0*t];
                const Num term=Num(a)*b; B+=term;
                if(!t) B0+=term;
                else {
                    if(g==1) Bcoprime+=term; else Bnoncoprime+=term;
                    if(t>0 && g==1 && term>logBest) {
                        const int lp=p[t];
                        if(lp>y && lp>2 && std::int64_t(lp)*lp>std::max(H,K)
                            && (t/lp)%lp) {
                            logBest=term; logQ=q; logR=r; logT=t; logP=lp; logN=a; logM=b;
                        }
                    }
                    if(std::abs(t)<=short_bound) Bshort+=term;
                    if(std::min(a,b)<=1) Blow+=term;
                    if(std::min(a,b)<=3) Blow3+=term;
                    else {
                        Bproper+=term; ++properNonzeroCells;
                        if(std::min(a,b)>=16) {
                            rich16+=term;
                            if(g==1 && std::abs(t)>short_bound) {
                                crossLong+=term; squareLeft+=Wide(a)*a; squareRight+=Wide(b)*b;
                                topBurden[i]+=term;
                            }
                        }
                    }
                    maxfirst=std::max(maxfirst,a); maxsecond=std::max(maxsecond,b);
                }
            }
            assert(Wide(C)*C<=Wide(E)*B);
            // An independent signed-difference matching on the chosen
            // dyadic fourth-root stocks; it is included in the full B.
            if(X<=4096) {
                std::unordered_map<int,Num> L,T0;
                for(int a:chosen[q]) for(int b:chosen[q]) ++L[q*(a-b)];
                for(int a:chosen[r]) for(int b:chosen[r]) ++T0[r*(a-b)];
                Num d0=0;
                for(auto [h,c]:L) if(T0.count(h)) d0+=c*T0[h];
                assert(d0<=B && Wide(C)*C<=Wide(E)*d0);
            }
        }
        assert(Bcoprime+Bnoncoprime==Blow3+Bproper && Blow<=Blow3);
    }
    assert(Ctotal==E); // unique actual marks, no aliases or repetitions in C
    if(mode==10) {
        // Same exact q,r,t and same proper coloured sector in both squares.
        assert(squareLeft==squareRight && crossLong<=squareLeft);
        if(logBest) signed_native_log_fixture(p,X,y,logQ,logR,logT,logP,logN,logM);
        else {
            assert(X < (1<<16));
            std::cout<<"native signed log X="<<X<<" no eligible finite cell\n";
        }
        std::vector<std::size_t> order(bank.size());
        std::iota(order.begin(),order.end(),0);
        std::sort(order.begin(),order.end(),[&](auto i,auto j) {
            return topBurden[i]!=topBurden[j] ? topBurden[i]>topBurden[j] : bank[i]<bank[j];
        });
        Num Rcovered=0,Sbudget=0;
        std::cout<<"cofactor long-cross X="<<X<<" cross="<<(long double)crossLong
                 <<" square="<<(long double)squareLeft<<" rho="
                 <<(squareLeft?(long double)crossLong/(long double)squareLeft:0.0L)
                 <<" top-prefix(k:cross-burden:covered-original-E)";
        for(std::size_t k=0;k<order.size();++k) {
            const auto i=order[k];
            Sbudget+=topBurden[i];
            Rcovered+=coveredRight[i][i];
            for(std::size_t j=0;j<k;++j)
                Rcovered+=coveredRight[i][order[j]]+coveredRight[order[j]][i];
            if(((k+1)&k)==0 || k+1==order.size())
                std::cout<<' '<<k+1<<':'<<Sbudget<<':'<<Rcovered;
        }
        assert(Wide(Sbudget)==crossLong && Rcovered==E);
        std::cout<<'\n';
    }
    std::cout << "cofactor-gap ledger X="<<X<<" mode="<<mode<<" low="<<low<<" q-count="<<bank.size()
              <<" exact-covered-E="<<Ctotal<<" zero="<<B0<<" low-first="<<Blow
              <<" low-entire-up-to-three="<<Blow3<<" short="<<Bshort
              <<" proper="<<Bproper<<" proper-cells="<<properNonzeroCells
              <<" rich16="<<rich16<<" proper-max="<<maxfirst<<':'<<maxsecond
              <<" coprime-nonzero="<<Bcoprime<<" noncoprime-nonzero="<<Bnoncoprime<<'\n';
}

static int inverse_small(int a,int m) {
    int x=m,y=a;
    long long u=0,v=1;
    while(y) {
        int q=x/y,r=x%y; x=y;y=r;
        long long w=u-q*v;u=v;v=w;
    }
    assert(x==1);
    int r=u%m; if(r<0) r+=m;
    assert(1LL*a*r%m==1); return r;
}

// Literal genuine unit cofactor stocks and positive Fejer kernel.
// The six marks are real divisors in each fixture, but their scaled
// sizes and the tiny numerical stock are not asymptotic evidence.
static void native_dilate_fixture(const std::vector<int>& lp,int X,int y) {
    constexpr std::array<int,6> q={3,5,7,11,13,17};
    constexpr int P=255255;
    const long double pi=acosl(-1.0L), K0=4/(pi*pi);
    std::array<std::vector<std::array<int,3>>,6> W;
    Num checks=0,matched=0,positive=0,lanes=0;
    long double maxGap=0,maxObserved=0;
    for(std::size_t i=0;i<q.size();++i) {
        const int D=P/q[i], X1=X/(2*q[i]), U=X/q[i];
        assert(lp[q[i]]<=y);
        std::vector<int> A;
        for (int u=X1+1;u<=U;++u) if(lp[u]<=y && std::gcd(u,D)==1) A.push_back(u);
        assert(!A.empty());
        assert(std::any_of(A.begin(),A.end(),[&](int u){return !(u%2)&&2*q[i]*u>X&&q[i]*u<=X;}));
        int M=0,J=0,m0=0; long double mx=-1e100L;
        for(int m=1;m<=std::min(U,8192);++m) {
            if(lp[m]>y||std::gcd(m,P)!=1) continue;
            int j=1LL*D*m/(10*U);
            if(j<2||j>64) continue;
            int t=0;
            for(int b=X1/m+1;b<=U/m;++b)
                if(lp[b]<=y&&std::gcd(b,D)==1) ++t;
            long double score=K0*t-(long double)A.size()/j;
            if(t&&score>mx) {mx=score;M=t;J=j;m0=m;}
        }
        assert(M>0 && J>=2);
        const int xinv=inverse_small(m0,D);
        long double kernel=0,harmonic=A.size(),obs=0;
        int counted=0;
        for(int u:A) {
            const int r=1LL*u*xinv%D;
            long double k=J;
            if(r) {
                long double sin0=sinl(pi*r/D);
                long double sin1=sinl(pi*(1LL*J*r%D)/D);
                k=sin1*sin1/(J*sin0*sin0);
            }
            if(!(u%m0)) {
                ++counted;
                assert(r==u/m0 && 10LL*J*r<=D && k+1e-9L>=K0*J);
            }
            kernel+=k;
        }
        assert(counted==M && kernel+1e-7L>=K0*J*M);
        for(int j=1;j<J;++j) {
            const int f=1LL*j*xinv%D, con=D/std::gcd(f,D);
            assert(1LL*con*J>=D && 1LL*f*m0%D==j);
            long double c=0,z=0;
            for(int u:A) {
                const int r=(1LL*u*f)%D;
                const long double t=2*pi*r/D;
                c+=cosl(t); z+=sinl(t);
            }
            harmonic+=2*(1-(long double)j/J)*c;
            obs=std::max(obs,hypotl(c,z));
        }
        assert(fabsl(harmonic-kernel)<1e-6L*(1+kernel));
        assert(obs+1e-7L>=mx);
        positive+=mx>0;
        maxGap=std::max(maxGap,mx/std::sqrt((long double)A.size()));
        maxObserved=std::max(maxObserved,obs/std::sqrt((long double)A.size()));
        ++lanes;
        for(int m=1;m<=24;++m) if (lp[m]<=y&&std::gcd(m,P)==1)
            for(int j=1;j<=8;++j) W[i].push_back({m,j,int(1LL*j*inverse_small(m,D)%D)});
    }
    for(std::size_t i=0;i<q.size();++i) for(std::size_t k=0;k<i;++k) {
        const int C=P/(q[i]*q[k]),D=P/q[i],B=P/q[k];
        for(auto x:W[i]) for(auto z:W[k]) {
            int det=x[0]*z[1]-x[1]*z[0];
            assert(std::abs(det)<C);
            assert(((x[2]-z[2])%C==0)==(det==0));
            if(det==0) {
                const int g=std::gcd(x[0],x[1]),m=x[0]/g,j=x[1]/g;
                const int a=1LL*j*inverse_small(m,P)%P;
                assert(a%D==x[2] && a%B==z[2]);
                ++matched;
            }
            ++checks;
        }
    }
    assert(lanes==6 && matched>0);
    std::cout<<"native Fejer X="<<X<<" lanes="<<lanes<<" positive-lower="<<positive
             <<" lower/sqrtN="<<maxGap<<" observed/sqrtN="<<maxObserved
             <<" exact-shared-witness="<<matched<<'/'<<checks<<'\n';
}

// Fixed physical divisor per root.  These finite menu frequencies do
// not supply a pre-target asymptotic menu, or assume both raw sums match.
static void true_deviation_and_swap_fixture(const std::vector<int>& a,
                                            int X,Num E) {
    struct Pair { int q,r,u,v; long long product; int swap; };
    struct Root { int q,u; };
    std::vector<Root> mark(X+1,{0,0});
    for(int x:a) {
        int q=integer_sqrt_floor(x);
        while(x%q) --q;
        mark[x]={q,x/q};
    }
    std::vector<std::vector<Pair>> B(2*X+1);
    for(int x:a) for(int y:a) {
        auto [q,u]=mark[x]; auto [r,v]=mark[y];
        int S=x+y,T=q*v+r*u;
        const long long P=1LL*x*y;
        assert((1LL*q*v)*(r*u)==P);
        assert(S+T==(q+r)*(u+v) && S-T==(q-r)*(u-v));
        B[S].push_back({q,r,u,v,P,T});
    }
    Num total=0,zero=0,proper=0,balance=0,swap=0,product=0,det=0;
    std::unordered_map<Num,Num> histogram;
    for(std::size_t S=0;S<B.size();++S) for(auto x:B[S]) for(auto y:B[S]) {
        ++total;
        const int s=x.q+x.r-y.q-y.r, t=x.u+x.v-y.u-y.v;
        const long long d=y.q-x.q+s, f=y.u-y.v;
        const long long r=1LL*(x.q-x.r)*(x.u-y.u)+1LL*s*y.u+1LL*x.r*t;
        assert(d*f==r && y.r==x.r-d);
        if(!r) {
            assert(x.r==y.r || y.u==y.v);
            ++zero;
        } else {
            assert(r % d==0 && r/d==f);
        }
        if(x.product!=y.product) {
            ++proper;
            balance+=s==0;
            if(s==0) assert(1LL*y.q*(y.u-y.v)==(long long)S-1LL*(x.q+x.r)*y.v);
            const Num key=(Num(std::uint32_t(s))<<32)|std::uint32_t(t);
            histogram[key]++;
            if(x.swap==y.swap && x.swap!=(int)S) {
                ++swap;
                const long long K=1LL*S*S-1LL*x.swap*x.swap;
                const long long d1=1LL*x.q*x.u-1LL*x.r*x.v;
                const long long d2=1LL*x.q*x.v-1LL*x.r*x.u;
                const long long d3=1LL*y.q*y.u-1LL*y.r*y.v;
                const long long d4=1LL*y.q*y.v-1LL*y.r*y.u;
                assert(K!=0 && K==(d1-d2)*(d1+d2) && K==(d3-d4)*(d3+d4));
                ++det;
            }
        } else {
            ++product;
            assert(x.q*x.u==y.q*y.u || x.q*x.u==y.r*y.v);
        }
    }
    assert(total==E && proper+product==E && swap==det);
    const Num mode=histogram.empty()?0:std::max_element(histogram.begin(),histogram.end(),
                          [](const auto& x,const auto& y){return x.second<y.second;})->second;
    std::cout<<"native deviations X="<<X<<" words="<<total<<" distinct-product="<<proper
             <<" zero-factor="<<zero<<" exact-q-sum="<<balance<<" joint-bins="<<histogram.size()
             <<" largest-bin="<<mode<<" different-swap-forks="<<swap<<'\n';
}

static int ordinary_ramanujan(int m,int h,const std::vector<int>& phi,
                               const std::vector<int>& mob) {
    const int quotient=m/std::gcd(m,h);
    return mob[quotient]*(phi[m]/phi[quotient]);
}

static void real_arc_shift_fixture(const std::vector<int>& a,
              const std::vector<int>& sums,const std::vector<int>& lp,
              int X,int y,Num E) {
    constexpr int M=96;
    const long double pi=acosl(-1.0L);
    std::vector<int> phi(M+1), mob(M+1);
    long double HM=0;
    for(int m=1;m<=M;++m) {
        for(int b=0;b<m;++b) if(std::gcd(b,m)==1) ++phi[m];
        mob[m]=small_mobius(m);
        HM+=1.0L/m;
    }
    std::vector<int> tau(2*X+1);
    for(int d=1;d<=2*X;++d) for(int h=d;h<=2*X;h+=d) ++tau[h];
    Num count=0;
    for(int h=1;h<=2*X;++h) {
        int unweighted=0; long double weighted=0;
        for(int q=1;q<=M;++q) {
            const int r=ordinary_ramanujan(q,h,phi,mob);
            assert(r==prime_power_ramanujan(q,h));
            unweighted+=std::abs(r);
            weighted+=(long double)std::abs(r)/q;
            ++count;
        }
        assert(unweighted<=M*tau[h] && weighted<=HM*tau[h]+1e-10L);
    }
    std::vector<Num> R(2*X+1);
    for(int h=0;h<=2*X;++h)
        for(int j=h;j<=2*X;++j) R[h]+=Num(sums[j])*sums[j-h];
    assert(R[0]==E);
    Num all=0;
    for(int m:{3,5,7,12,35,77}) for(long double t:{0.0L,0.413L}) {
        long double exact=phi[m]*(long double)R[0],direct=0;
        for(int h=1;h<=2*X;++h)
            exact+=2.0L*R[h]*ordinary_ramanujan(m,h,phi,mob)*cosl(2*pi*t*h/X);
        for(int b=0;b<m;++b) if(std::gcd(b,m)==1) {
            long double re=0,im=0;
            for(int x:a) {
                const long double angle=2*pi*((b*x%m)/(long double)m +t*x/X);
                re+=cosl(angle); im+=sinl(angle);
            }
            const long double v=re*re+im*im;
            direct+=v*v;
        }
        assert(fabsl(direct-exact)<1e-8L*(1+direct));
        ++all;
    }
    int primitive=0,positive=0;
    for(int m=1;m<=M;++m) {
        if(m<=y/2 ||lp[m]>y || mob[m]==0) continue;
        bool good=true; for(int z=m;z>1;z/=lp[z]) if(lp[z]<=y/2 ||lp[z]==2) good=false;
        if(!good) continue;
        long long A=0,B=0;
        for(int x:a) A+=ordinary_ramanujan(m,x,phi,mob);
        for(int d=1;d<=m;++d) if(m%d==0) {
            const auto cnt=std::count_if(a.begin(),a.end(),[&](int x){return x%d==0;});
            B+=1LL*d*mob[m/d]*cnt;
        }
        assert(A==B);
        ++primitive;positive+=A>0;
    }
    std::cout<<"real arc X="<<X<<" exact Ramanujan comparisons="<<count
             <<" actual offsets="<<all<<" primitive-mean-positive="<<positive
             <<'/'<<primitive<<'\n';
}

// Same positive independent G in both true prime roles.  Derive the
// covariance by exact integer coincidences, not random residue models.
static void dual_prime_bank_fixture(const std::vector<int>& lp,int X,int y) {
    std::array<std::vector<int>,2> P;
    int k=0;
    for(int p=std::max(3,y/2+1);p<=y;++p)
        if(lp[p]==p) P[(k++)%2].push_back(p);
    if(P[0].empty() || P[1].empty()) return;
    const int Z=X/(P[0][0]*P[1][0]);
    const auto B=support(lp,Z,y,false);
    if(B.empty()) return;
    std::array<std::vector<Num>,2> F,D,UF;
    const int H=P[0].back()*P[1].back()*Z;
    std::vector<Num> G(H+1),GG(H+1);
    Num unitSquares[2]={},divSquares[2]={};
    for(int i=0;i<2;++i) {
        const int J=P[1-i].back()*Z;
        F[i].assign(J+1,0);
        D[i].assign(2*J+1,0);
        UF[i].assign(2*H+1,0);
        for(int b:P[1-i]) for(int z:B) ++F[i][b*z];
        std::vector<int> W;
        for(int u=1;u<=J;++u) if(F[i][u]) W.push_back(u);
        for(int u:W) {
            for(int v:W) D[i][J+u-v]+=F[i][u]*F[i][v];
            for(int b:P[i]) (i?GG:G)[b*u]+=F[i][u];
        }
        for(int b:P[i]) for(int h=-J;h<=J;++h) UF[i][H+b*h]+=D[i][J+h];
        Num full=0;
        for(int b:P[1-i]) {
            std::vector<Num> Ddiv(2*J+1,0);
            for(int u:W) if(u%b==0) for(int v:W) if(v%b==0)
                Ddiv[J+u-v]+=F[i][u]*F[i][v];
            for(int h=-J;h<=J;++h) if(h && h%b==0) {
                const Num r=D[i][J+h], div=Ddiv[J+h];
                assert(div<=r);
                const Num unit=r-div;
                unitSquares[i]+=unit*unit;divSquares[i]+=div*div;
                full+=r*r;
            }
        }
        assert(full<=2*(unitSquares[i]+divSquares[i]));
    }
    assert(G==GG);
    std::vector<int> W;
    for(int u=1;u<=H;++u) if(G[u]) W.push_back(u);
    std::vector<Num> DG(2*H+1,0);
    for(int u:W) for(int v:W) DG[H+u-v]+=G[u]*G[v];
    using Big=__int128_t;
    Big E=0,cov=0,literal=0;
    const int J=P[1].back()*Z,K=P[0].back()*Z;
    for(int h=0;h<=2*H;++h) {
        E+=Big(DG[h])*DG[h];
        if(h!=H) cov+=Big(UF[0][h])*UF[1][h];
    }
    int exactCells=0;
    for(int a:P[0]) for(int b:P[1]) {
        assert(std::gcd(a,b)==1);
        const int T=std::min(J/b,K/a);
        for(int t=-T;t<=T;++t) if(t) {
            literal+=Big(D[0][J+b*t])*D[1][K+a*t];
            ++exactCells;
        }
    }
    assert(cov==literal);
    assert(E<=Big(P[0].size())*P[1].size()*(cov+Big(UF[0][H])*UF[1][H]));
    std::cout<<"true independent prime covariance X="<<X
        <<" banks="<<P[0].size()<<':'<<P[1].size()<<" support="<<W.size()
        <<" exact-cells="<<exactCells<<" cross="<<(long double)cov
        <<" filtered-unit="<<unitSquares[0]<<':'<<unitSquares[1]
        <<" filtered-divisible="<<divSquares[0]<<':'<<divSquares[1]
        <<" energy="<<(long double)E<<'\n';
}

// Two exact smooth-factor diagonals; the exchanged receiver factors
// the genuinely equal real gaps (or sums) through the primitive ratio.
static void factored_double_diagonal_fixture(const std::vector<int>& lp,int X,int y) {
    const int U=integer_sqrt_floor(X), V=U+1;
    const auto A=support(lp,U,y,false),B=support(lp,V,y,false);
    using Big=__int128_t;
    for(bool diff:{false,true}) {
        int H=diff?U:2*U;
        const auto rr=pair_counts(A,U,diff);
        const auto r=[&](int h)->Num {return (diff?rr[U+h]:rr[h]);};
        Big original=0,readback=0;
        Num cells=0,realRatios=0;
        if(diff) readback=Big(B.size())*B.size()*A.size()*A.size();
        for(int a:B) for(int b:B) {
            const int g=std::gcd(a,b),u=a/g,v=b/g;
            for(int t=diff?-H/std::max(u,v):1;t<=H/std::max(u,v);++t)
                original+=Big(r(v*t))*r(u*t);
        }
        for(int h=1;h<=H;++h) for(int k=1;k<=H;++k) {
            if(!r(h)||!r(k)) continue;
            const int g=std::gcd(h,k),u=h/g,v=k/g,R=std::max(u,v);
            if(R>V || lp[u]>y || lp[v]>y) continue;
            const auto bound=std::upper_bound(B.begin(),B.end(),V/R)-B.begin();
            readback+=(diff?2:1)*Big(bound)*r(h)*r(k);
            ++cells;
            realRatios+=g==1;
        }
        assert(readback==original);
        std::cout<<"true paired-factor diagonal X="<<X<<" difference="<<diff
                 <<" ordered-positive-cells="<<cells<<" primitive-ratio-cells="<<realRatios
                 <<" weight="<<(long double)readback<<'\n';
    }
}

// For genuine relative multiplicative labels mod a small prime,
// check the complete signed kernel and the literal pair-sum Mellin
// identity independently.  This is not a character cancellation test.
static void crossed_jacobi_fixture(const std::vector<int>& lp) {
    using C=std::complex<long double>;
    const long double pi=acosl(-1.0L);
    Num total=0,words=0;
    for(int p:{11,17,29}) {
        std::vector<int> L;
        for(int g=2;g<p && L.empty();++g) {
            std::vector<int> a(p,-1);
            for(int v=1,k=0;k<p-1 && a[v]<0;++k,v=v*g%p) a[v]=k;
            if(std::count(a.begin(),a.end(),-1)==1) L=a;
        }
        assert(!L.empty());
        const auto A=support(lp,p-1,3,false),B=support(lp,p-1,5,false);
        std::vector<Num> u(p),v(p),mu(p),nu(p);
        for(int t:A) ++u[t];
        for(int t:B) ++v[t];
        for(int a:A) for(int b:B) ++mu[a*b%p];
        for(int r=1;r<p;++r) for(int s=1;s<p;++s) nu[(r+s)%p]+=mu[r]*mu[s];
        for(int j:{1,2,p-2}) {
            std::vector<C> ch(p),R(p),T(p);
            for(int x=1;x<p;++x) ch[x]=std::polar(1.0L,2*pi*j*L[x]/(p-1));
            for(int r=1;r<p;++r) for(int s=1;s<p;++s) {
                C z=0;
                for(int t=1;t<p;++t)
                    z+=ch[(1+r*t)%p]*std::conj(ch[(1+s*t)%p]);
                const C expected=(r==s?p:0)-1.0L-ch[r]*std::conj(ch[s]);
                assert(std::abs(z-expected)<1e-10L);
                ++total;
            }
            for(int r=1;r<p;++r) for(int x=1;x<p;++x) {
                R[r]+=((long double)u[r*x%p]*u[x])*ch[x];
                T[r]+=((long double)v[r*x%p]*v[x])*ch[x];
            }
            C pair=0,literal=0;
            for(int x=1;x<p;++x) literal+=(long double)nu[x]*ch[x];
            for(int r=1;r<p;++r) for(int s=1;s<p;++s)
                pair+=R[r]*T[s]*ch[(1+r*s)%p];
            assert(std::abs(pair-literal)<1e-10L*(1+std::abs(literal)));
            ++words;
        }
    }
    std::cout<<"crossed genuine Jacobi kernel="<<total
             <<" signed pair records="<<words<<'\n';
}

// Separate actual B-pair Gram diagonal, actual B-pair off-diagonal,
// and the larger A-ratio Jensen ledger on the SAME ordinary prime.
// All decisions except the initial scale cut are exact integer counts.
static void native_crossed_projection_fixture(const std::vector<int>& lp,int X,
                                              int y,bool balanced) {
    const int U=int(powl((long double)X,balanced?0.5L:0.875L)),V=X/U;
    const auto A=support(lp,U,y,false),B=support(lp,V,y,false);
    int p=std::max(y+1,int(powl((long double)X,7.0L/12.0L)));
    while(lp[p]!=p) ++p;
    assert(p>y && B.size()>1 && !A.empty());
    using Big=__int128_t;
    const std::size_t S=std::size_t(B.size())*B.size();
    std::vector<std::vector<Num>> mod(S,std::vector<Num>(p));
    std::vector<Num> global(p),G(X+1),ratio(p);
    std::vector<std::vector<Num>> touches(B.size(),std::vector<Num>(2*X+1));
    std::vector<std::vector<Num>> touchesMod(B.size(),std::vector<Num>(p));
    Big actDiag=0,actOff=0,noShared=0,alias=0;
    Big realDiagNZ=0,realDiagAll=0,duplicateShared=0,duplicateSharedMod=0;
    for(int a:A) for(int b:B) ++G[a*b];
    for(int a:A) for(int b:A)
        ++ratio[1LL*(a%p)*inverse_small(b%p,p)%p];
    assert(std::accumulate(ratio.begin(),ratio.end(),Num(0))==Num(A.size())*A.size());
    for(std::size_t i=0;i<B.size();++i) for(std::size_t j=0;j<B.size();++j) {
        auto& R=mod[i*B.size()+j];
        // First form the actual image of A times each genuine B pair.
        std::vector<Num> residue(p),other(p);
        for(int a:A) {
            ++residue[(1LL*a*B[i])%p];
            ++other[(1LL*a*B[j])%p];
        }
        for(int r=1;r<p;++r) if(residue[r]) for(int s=1;s<p;++s) if(other[s])
            R[(r+s)%p]+=residue[r]*other[s];
        for(int s=1;s<p;++s) {
            actDiag+=Big(R[s])*R[s];
            if(i<j) duplicateSharedMod+=4*Big(R[s])*R[s];
            touchesMod[i][s]+=R[s];
            if(i!=j) touchesMod[j][s]+=R[s];
        }
        for(int s=0;s<p;++s) global[s]+=R[s];
        std::vector<Num> actual(2*X+1);
        for(int a:A) for(int b:A) ++actual[B[i]*a+B[j]*b];
        for(int s=1;s<=2*X;++s) if(actual[s]) {
            realDiagAll+=Big(actual[s])*actual[s];
            if(s%p) {
                realDiagNZ+=Big(actual[s])*actual[s];
                if(i<j) duplicateShared+=4*Big(actual[s])*actual[s];
                touches[i][s]+=actual[s];
                if(i!=j) touches[j][s]+=actual[s];
            }
        }
    }
    Big full=0,nz=0,exact=0;
    for(int s=0;s<p;++s) {
        full+=Big(global[s])*global[s];
        if(s) nz+=Big(global[s])*global[s];
    }
    actOff=nz-actDiag;
    assert(actOff>=0);
    Big hitMod=0,hitReal=0;
    for(const auto& v:touchesMod) for(Num z:v) hitMod+=Big(z)*z;
    for(const auto& v:touches) for(Num z:v) hitReal+=Big(z)*z;
    noShared=nz-hitMod+duplicateSharedMod;
    assert(noShared>=0 && noShared<=actOff);
    // Exact real sums from convolution, then integer aliases only.
    std::vector<int> active;
    for(int a=1;a<=X;++a) if(G[a]) active.push_back(a);
    std::vector<Num> integer(2*X+1);
    for(int a:active) for(int b:active) integer[a+b]+=G[a]*G[b];
    std::vector<Num> projected(p);
    Big exactNZ=0;
    for(int s=0;s<=2*X;++s) {
        exact+=Big(integer[s])*integer[s];
        if(s%p) exactNZ+=Big(integer[s])*integer[s];
        projected[s%p]+=integer[s];
    }
    assert(projected==global && full>=exact);
    alias=full-exact;
    const Big realOffNZ=exactNZ-realDiagNZ;
    const Big realNoShared=exactNZ-hitReal+duplicateShared;
    assert(actDiag>=realDiagNZ && actOff>=realOffNZ);
    assert(realNoShared>=0 && realNoShared<=realOffNZ && noShared>=realNoShared);
    assert(realDiagAll>=realDiagNZ);
    Big jensen=0,jensenDiag=0;
    for(int r=1;r<p;++r) if(ratio[r]) {
        std::vector<Num> W(p);
        for(int b:B) for(int c:B) ++W[(1LL*r*b+c)%p];
        for(int t=1;t<p;++t) {
            jensen+=Big(ratio[r])*W[t]*W[t];
            jensenDiag+=Big(ratio[r])*W[t];
        }
    }
    const Big A2=Big(A.size())*A.size();
    assert(jensen*A2>=nz && jensenDiag<=jensen);
    std::cout<<"exact crossed projection X="<<X<<" balanced="<<balanced
      <<" prime="<<p<<" true-roots="<<active.size()<<" roles="<<A.size()<<':'<<B.size()
      <<" actual-diag="<<(long double)actDiag<<" actual-offdiag="<<(long double)actOff
      <<" actual-no-shared="<<(long double)noShared
      <<" Jensen-diag="<<(long double)(jensenDiag*A2)
      <<" Jensen-offdiag="<<(long double)((jensen-jensenDiag)*A2)
      <<" real-energy="<<(long double)exact<<" false-alias="<<(long double)alias
      <<" real-diag-nz="<<(long double)realDiagNZ
      <<" real-offdiag-nz="<<(long double)realOffNZ
      <<" real-no-shared-nz="<<(long double)realNoShared<<'\n';
}


static void native_gcd_character_fixture(const std::vector<int>& a,int X) {
    using Cx=std::complex<long double>;
    const long double tau=2*acosl(-1.0L);
    const auto expi=[](long double t){return Cx(cosl(t),sinl(t));};
    const auto close=[](Cx a,Cx b,long double scale) {
        return std::abs(a-b) <= 1e-9L*(1+scale);
    };
    std::unordered_map<int,std::vector<std::vector<Cx>>> tables;
    auto get_table=[&](int m)->const std::vector<std::vector<Cx>>& {
        if(tables.count(m)) return tables.at(m);
        std::vector<int> subgroup{1%m};
        std::vector<std::vector<Cx>> tab(1,std::vector<Cx>(m));
        tab[0][1%m]=1;
        std::vector<bool> included(m);
        included[1%m]=true;
        for(int g=1;g<m;++g) if(std::gcd(g,m)==1&&!included[g]) {
            std::vector<int> powers{1};
            int v=g;
            while(!included[v]) {powers.push_back(v);v=v*g%m;}
            int r=powers.size();
            std::vector<std::vector<Cx>> next;
            for(const auto& chi:tab) for(int k=0;k<r;++k) {
                std::vector<Cx> out(m);
                long double root=(std::arg(chi[v])+tau*k)/r;
                for(int j=0;j<r;++j) for(int h:subgroup)
                    out[powers[j]*h%m]=chi[h]*expi(root*j);
                next.push_back(std::move(out));
            }
            tab=std::move(next);
            auto old=subgroup;
            for(int j=1;j<r;++j) for(int h:old) {
                const int b=powers[j]*h%m;
                assert(!included[b]); included[b]=true;subgroup.push_back(b);
            }
        }
        assert(tab.size()==subgroup.size());
        return tables.emplace(m,std::move(tab)).first->second;
    };
    Num gauss_checks=0, primitive_checks=0, aliases=0, additive_aliases=0,
        lane_checks=0, weak_checks=0, projector_checks=0;
    for(int q:{12,15,16,24,26,27,32,35,40,45,56,63,64,72,75,81,96,105,125,128,135,143,169}) {
        std::vector<std::vector<std::pair<int,int>>> lanes(q+1);
        std::vector<int> W(q+1);
        for(int n:a) {
            int w=1+(n%7);
            int d=std::gcd(n,q);
            lanes[d].push_back({n/d,w});
            for(int b=1;b<=q;++b) if(q%b==0&&n%b==0) W[b]+=w;
        }
        std::vector<Cx> main(q),paid(q),weak(q);
        for(int d=1;d<=q;++d) if(!lanes[d].empty()) {
            ++lane_checks;
            int m=q/d;
            const auto& chars=get_table(m);
            std::vector<int> units;
            for(int u=0;u<m;++u) if(std::gcd(u,m)==1) units.push_back(u);
            assert(chars.size()==units.size());
            for(int offset:{0,1}) {
                std::vector<Cx> f(m);
                for(auto [u,w]:lanes[d])
                    f[u%m]+=((long double)w)*expi(tau*offset*d*u/(7.L*X));
                std::vector<Cx> first(m),large(m),small(m),imprimitive(m),primitive_trace(m);
                long double char4=0;
                for(const auto& chi:chars) {
                    Cx Cf=0,T=0;
                    int cond=m;
                    for(int u:units) {
                        Cf+=f[u]*chi[u];
                        T+=std::conj(chi[u])*expi(tau*u/m);
                    }
                    {
                        for(int s=1;s<=m;++s) if(m%s==0) {
                            bool trivial=true;
                            for(int u:units) if((u-1)%s==0&&!close(chi[u],1,1)) {
                                trivial=false;break;
                            }
                            if(trivial) {cond=s;break;}
                        }
                        int co=m/cond;
                        bool sf=true;
                        for(int p=2;p*p<=co;++p) if(co%(p*p)==0) sf=false;
                        int size2=(sf&&std::gcd(cond,co)==1)?cond:0;
                        assert(close(std::norm(T),size2,m));
                        if(!offset) ++gauss_checks;
                    }
                    char4+=std::norm(Cf)*std::norm(Cf);
                    bool strong=std::abs(Cf)>=.31L*W[d];
                    for(int u:units) {
                        Cx term=Cf*T*chi[u]/((long double)units.size());
                        (strong?large[u]:small[u])+=term;
                        if(cond<m) imprimitive[u]+=term;
                        if(cond==m) primitive_trace[u]+=chi[u];
                    }
                    if(!strong) ++weak_checks;
                }
                if(!offset) {
                    std::vector<Num> prod(m), add(m);
                    std::unordered_map<long long,Num> literal, literal_add;
                    for(auto [u,w]:lanes[d]) for(auto [v,z]:lanes[d]) {
                        long long uv=(long long)u*v;
                        prod[uv%m]+=w*z;
                        literal[uv]+=w*z;
                        add[(u+v)%m]+=w*z;
                        literal_add[u+v]+=w*z;
                    }
                    Num combined=0,exact=0;
                    for(Num x:prod) combined+=x*x;
                    for(auto [v,freq]:literal) exact+=freq*freq;
                    assert(combined>=exact);
                    aliases+=combined-exact;
                    Num add_mod=0,add_exact=0;
                    for(Num x:add) add_mod+=x*x;
                    for(auto [v,freq]:literal_add) add_exact+=freq*freq;
                    assert(add_mod>=add_exact);
                    additive_aliases+=add_mod-add_exact;
                    long double add4=0;
                    for(int b=0;b<m;++b) {
                        Cx value=0;
                        for(int v:units) value+=f[v]*expi(tau*b*v/m);
                        add4+=std::norm(value)*std::norm(value);
                    }
                    assert(close(add4,(long double)m*add_mod,add4));
                    assert(close(char4,(long double)units.size()*combined,char4));
                }
                std::vector<Cx> crt_imprimitive(m);
                for(int v=2;v<=m;++v) if(m%v==0&&std::gcd(v,m/v)==1) {
                    bool sf=true;
                    for(int p=2;p*p<=v;++p) if(v%(p*p)==0) sf=false;
                    if(!sf) continue;
                    const int j=m/v;
                    int phiv=0,inv=0;
                    for(int b=1;b<v;++b) phiv+=std::gcd(b,v)==1;
                    for(int b=0;b<j;++b) if(v*b%j==1%j) {inv=b;break;}
                    for(int u:units) for(int x:units)
                        crt_imprimitive[u]-=f[x]*expi(tau*(u*inv*x%j)/j)/((long double)phiv);
                }
                int ramified=m;
                for(int p=2;p<=m;++p) if(m%p==0) {
                    bool prime=true;
                    for(int u=2;u*u<=p;++u) if(p%u==0) prime=false;
                    if(prime) ramified/=p;
                }
                long double normfirst=0,normlarge=0,normsmall=0;
                for(int u:units) {
                    for(int j:units) first[u]+=f[j]*expi(tau*u*j/m);
                    normfirst+=std::norm(first[u]);
                    normlarge+=std::norm(large[u]);
                    normsmall+=std::norm(small[u]);
                    assert(close(first[u],large[u]+small[u],W[d]));
                    assert(close(imprimitive[u],crt_imprimitive[u],W[d]));
                    if((u-1)%ramified!=0) assert(close(primitive_trace[u],0,units.size()));
                    ++projector_checks;
                }
                assert(close(normfirst,normlarge+normsmall,normfirst));
                for(int b=1;b<q;++b) if(std::gcd(b,q)==1) {
                    ++primitive_checks;
                    Cx literal=0;
                    for(auto [u,w]:lanes[d])
                        literal+=((long double)w)*expi(tau*(b*d*u/(long double)q+
                                                          offset*d*u/(7.L*X)));
                    assert(close(literal,first[b%m],W[d]));
                    if(!offset) {
                        main[b]+=literal;paid[b]+=large[b%m];weak[b]+=small[b%m];
                    }
                }
            }
        }
        for(int b=1;b<q;++b) if(std::gcd(b,q)==1) {
            Cx literal=0;
            for(int n:a) literal+=((long double)(1+n%7))*expi(tau*b*n/q);
            assert(close(literal,main[b],(long double)7*a.size()));
            assert(close(literal,paid[b]+weak[b],(long double)7*a.size()));
        }
    }
    assert(weak_checks&&aliases&&lane_checks);
    std::cout<<"native composite gcd/character X="<<X
             <<" lanes="<<lane_checks<<" Gauss="<<gauss_checks
             <<" primitive="<<primitive_checks<<" signed conductor="<<projector_checks<<" weak="<<weak_checks
             <<" false product aliases="<<aliases
             <<" false sum aliases="<<additive_aliases<<'\n';
}


static void ramified_numerator_fixture() {
    using Cx=std::complex<long double>;
    const long double tau=2*acosl(-1.0L);
    Num checks=0;
    for(int R:{8,12,72}) for(int m:{3,5,8,9,10,15,25}) {
        int q=R*m;
        for(int s:{1,2,3,4,9}) if(R%s==0&&std::gcd(s,m)==1) {
            const int reduced=R/s;
            for(int h=-q-1;h<=q+1;++h) {
                const int value=h%reduced==0?
                    reduced*prime_power_ramanujan(m,h/reduced):0;
                Cx lit=0;
                for(int b=0;b<q;b+=s) if(std::gcd(b,m)==1) {
                    auto phase=tau*b*h/q;
                    lit+=Cx(cosl(phase),sinl(phase));
                }
                assert(std::abs(lit-Cx(value))<1e-8L*(1+q));
                ++checks;
            }
        }
    }
    assert(checks);
    std::cout<<"ramified real numerator factor checks="<<checks<<'\n';
}


static void crossed_conductor_masks_fixture(const std::vector<int>& lp) {
    Num exact_cases=0,generic_cases=0,switched=0;
    for(int p:{2,3,5,7}) for(int j:{2,3,4}) {
        if(p>=5&&j==4) continue;
        std::vector<int> powers{1};
        while(int(powers.size())<=j) powers.push_back(p*powers.back());
        int q=powers[j],phi=q-q/p;
        std::vector<int> a;
        for(int n=9;n<81;++n)
            if(lp[n]<=13&&std::gcd(n,p)==1) a.push_back(n);
        assert(a.size()>=14);
        auto direct=[&](int aa,int b,int c,int d,int h1,int h2) {
            long long z=0;
            for(int v=1;v<q;v+=powers[h1])
                for(int w=1;w<q;w+=powers[h2]) {
                    int s=(aa*v*w+b*v-c*w-d)%q;
                    z+=prime_power_ramanujan(q,s);
                }
            return z;
        };
        auto zero=[](long long v,int m){return v%m==0;};
        std::vector<std::array<int,4>> words;
        for(int b=0;b<17;++b) {
            int i=a[b%13], k=a[(5*b+1)%13];
            int s=a[(7*b+9)%13], t=a[(11*b+3)%13];
            words.push_back({i,k,s,t});
            if(i+k-s>0&&i+k-s<=80&&lp[i+k-s]<=13&&std::gcd(i+k-s,p)==1)
                words.push_back({i,k,s,i+k-s});
        }
        for(auto w:words) {
            int aa=w[0],b=w[1],c=w[2],d=w[3],S=aa+b,D=aa-c,T=aa-d,H=S-c-d;
            for(int h1=1;h1<=j;++h1) for(int h2=1;h2<=j;++h2) {
                long long count=(long long)powers[j-h1]*powers[j-h2];
                long long z=direct(aa,b,c,d,h1,h2);
                if(h1+h2>=j) {
                    auto expect=zero(S,powers[j-h1])&&zero(D,powers[j-h2])?
                        prime_power_ramanujan(q,H):0;
                    assert(z==count*expect);
                } else {
                    int k=j-h1-h2;
                    auto expect=zero(S,powers[h2])&&zero(D,powers[h1])?
                        prime_power_ramanujan(q,b*c-aa*d):0;
                    assert(z*powers[k]==count*expect);
                    if(expect) ++switched;
                }
                ++exact_cases;
            }
            if(p>2) for(int h1=1;h1<j;++h1)
                for(int h2=1;h2<j;++h2) for(int h3=1;h3<j;++h3) {
                    if(h1+h2<j||h1+h3<j||h2+h3<j) continue;
                    auto read=[&](int aa,int b,int c,int d,int x,int y) {
                        long long count=(long long)powers[j-x]*powers[j-y];
                        long long raw=direct(aa,b,c,d,x,y);
                        assert(raw%count==0);
                        return raw/count;
                    };
                    long long full=prime_power_ramanujan(q,H);
                    long long generic=full-read(aa,b,c,d,h1,j)
                           -read(aa,b,c,d,j,h2)-read(aa,b,d,c,j,h3)
                           +read(aa,b,c,d,h1,h2)+read(aa,b,d,c,h1,h3)
                           +read(aa,-c,d,-b,h2,h3);
                    assert(!full||!zero(S,p)||!zero(D,p)||!zero(T,p));
                    long long expect=(!zero(S,powers[j-h1])&&!zero(D,powers[j-h2])
                                      &&!zero(T,powers[j-h3]))?full:0;
                    assert(generic==expect);
                    ++generic_cases;
                }
        }
        assert(phi>0);
    }
    assert(generic_cases&&exact_cases&&switched);
    std::cout<<"crossed ramified conductor exact="<<exact_cases
             <<" generic="<<generic_cases<<" nonzero multiplicative-switch="<<switched<<'\n';
}

static void crossed_deep_coset_fixture(const std::vector<int>& lp) {
    using Cx=std::complex<long double>;
    const long double tau=2*acosl(-1.L);
    Num labels=0,compatible=0,incompatible=0,nonzero_gap=0,half_phase=0,p2=0,gram_checks=0,gram_offzero=0;
    for(auto cfg:std::vector<std::array<int,3>>{
        {2,2,1},{2,3,1},{2,4,2},{2,6,2},{3,2,1},{3,3,1},{3,4,1},
        {3,5,1},{3,5,2},{5,3,1},{5,4,2},{5,5,1},{5,5,2},{7,3,1}
    }) {
        auto [p,j,r]=cfg;
        int q=1,P=1;
        for(int k=0;k<j;++k) q*=p;
        for(int k=0;k<r;++k) P*=p;
        const int phi=q-q/p, phip=P-P/p, T=q/(P*P);
        const int signs=(p==2)?2:1, order=phi/signs;
        auto md=[](int x,int m){x%=m;return x<0?x+m:x;};
        std::vector<int> lg(q,-1),sg(q),units;
        int gen=5;
        if(p>2) for(gen=2;gen<q;++gen) if(gen%p) {
            int k=1,x=gen;
            while(x!=1&&k<phi) {x=x*gen%q;++k;}
            if(k==phi&&x==1) break;
        }
        assert(gen<q||p==2);
        int x=1;
        for(int k=0;k<order;++k) {
            assert(lg[x]==-1);
            lg[x]=k; units.push_back(x);
            if(p==2) {
                assert(lg[q-x]==-1);
                lg[q-x]=k;sg[q-x]=1;units.push_back(q-x);
            }
            x=x*gen%q;
        }
        assert(x==1&&int(units.size())==phi);
        auto ch_plus=[&](int a,int b){
            return md(a%order+b%order,order)+md(a/order+b/order,signs)*order;
        };
        auto ch_minus=[&](int a,int b){
            return md(a%order-b%order,order)+md(a/order-b/order,signs)*order;
        };
        auto idx=[&](int ch,int unit) {
            const int u=md(unit,q);
            assert(lg[u]>=0);
            return md((ch%order)*lg[u]*signs+(ch/order)*sg[u]*(phi/2),phi);
        };
        std::vector<Cx> cq(q), cp(phi), gauss(phi);
        for(int k=0;k<q;++k) cq[k]=Cx(cosl(tau*k/q),sinl(tau*k/q));
        for(int k=0;k<phi;++k) cp[k]=Cx(cosl(tau*k/phi),sinl(tau*k/phi));
        std::vector<int> w(phi),twists, done(phi);
        std::vector<std::vector<int>> by_read(P);
        for(int ch=0;ch<phi;++ch) {
            const int A=idx(ch,1+q/P);
            assert(A*P%phi==0);
            w[ch]=A*P/phi;
            by_read[w[ch]].push_back(ch);
            bool trivial=true;
            for(int h=1;h<q&&trivial;h+=P) trivial=idx(ch,h)==0;
            if(trivial) twists.push_back(ch);
        }
        assert(int(twists.size())==phip);
        auto G=[&](int ch)->Cx {
            if(!done[ch]) {
                Cx z=0;
                for(int h:units) z+=cq[h]*cp[idx(ch,h)];
                gauss[ch]=z/sqrtl(q);done[ch]=1;
                assert(std::abs(std::abs(gauss[ch])-(w[ch]%p?1.L:0.L))<1e-10L);
            }
            return gauss[ch];
        };
        auto term=[&](int a,int b,int c,int d,int i,int A,int B) {
            const int i2=ch_minus(A,i),i3=ch_minus(i,B),i4=ch_minus(ch_plus(A,B),i);
            const int phase=md(-idx(i,a)-idx(i2,b)+idx(i3,c)+idx(i4,d),phi);
            return cp[phase]*G(i)*G(i2)*std::conj(G(i3)*G(i4));
        };
        auto check=[&](std::array<int,4> word,int z,int A,int B) {
            auto [a,b,c,d]=word;
            int H=a+b-c-d,S=a+b,D=a-c,active=0;
            for(int u=1;u<P;++u) if(u%p&&md(w[z]+u*a,P)==0&&
                md(w[A]+u*S,P)==0&&md(w[B]+u*D,P)==0&&H%P==0) {
                assert(!active);active=u;
            }
            Cx val=0,rep=term(a,b,c,d,z,A,B);
            for(int i:twists) for(int k:twists) for(int l:twists) {
                Cx v=term(a,b,c,d,ch_plus(z,i),ch_plus(A,k),ch_plus(B,l));
                if(active) assert(std::abs(v-rep)<1e-10L);
                val+=v;
            }
            val/=((long double)phip*phip*phip);
            const long double scale=((long double)q*q*phip*phip*phip)/
                        ((long double)phi*phi*phi*phi);
            assert(std::abs(scale*phip*T*T-1)<1e-12L);
            assert(std::abs(std::abs(val)-(active?1.L:0.L))<1e-10L);
            if(T==1&&active) {
                assert(std::abs(val-cq[md(active*H,q)])<1e-10L);
                ++half_phase;
            }
            ++labels;
            if(active) {++compatible;if(H) ++nonzero_gap;if(p==2) ++p2;}
            else ++incompatible;
            return scale*val;
        };
        std::vector<int> stock;
        for(int n=9;n<=160;++n) if(n%p&&lp[n]<=13) stock.push_back(n);
        auto element=[&](int i){return stock[md(i,stock.size())];};
        for(int k=0;k<12;++k) {
            int a=element(3*k),b=element(7*k+2),c=element(11*k+1),d=element(13*k+4);
            std::vector<std::array<int,4>> words{{a,b,c,d},{a,b,b,a}};
            if(a+b-c>0&&a+b-c<=160&&(a+b-c)%p&&lp[a+b-c]<=13)
                words.push_back({a,b,c,a+b-c});
            for(int d0:stock) if(d0!=a+b-c&&(a+b-c-d0)%P==0) {
                words.push_back({a,b,c,d0});break;
            }
            for(auto word:words) {
                auto [a,b,c,d]=word;
                const int u=P-1;
                auto pick=[&](int read,int salt) {
                    auto& A=by_read[md(read,P)];assert(!A.empty());
                    return A[(k+salt)%A.size()];
                };
                int z=pick(-u*a,1), A=pick(-u*(a+b),3), B=pick(-u*(a-c),7);
                check(word,z,A,B);
                check(word,z,A,pick(1-u*(a-c),4));
                check(word,md(7*k+5,phi),md(11*k+1,phi),md(13*k+3,phi));
            }
        }
        if(q<=27) {
            std::vector<int> fixed;
            for(int ch=0;ch<phi;++ch) {
                bool first=true;
                for(int i:twists) if(ch_plus(ch,i)<ch) first=false;
                if(first) fixed.push_back(ch);
            }

            auto entry=[&](std::array<int,4> v,int z,int A,int B) {
                Cx t=0;
                for(int i:twists) for(int k:twists) for(int l:twists)
                    t+=term(v[0],v[1],v[2],v[3],ch_plus(z,i),ch_plus(A,k),ch_plus(B,l));
                return t*((long double)q*q)/((long double)phi*phi*phi*phi);
            };
            const int D=q/P;
            for(int k=0;k<7;++k) {
                int a=element(k),b=element(2*k+1);
                std::array<int,4> v={a,b,b,a};
                std::vector<std::array<int,4>> trials{v,{a,b,element(k+9),element(3*k+5)},{b,a,a,b}};
                if(2*b<=160&&p!=2) trials.push_back({2*a,2*b,2*b,2*a});
                for(int j:stock) {
                    if(j!=a&&(j-a)%D==0) {trials.push_back({a,b,b,j});break;}
                }
                for(int j:stock) {
                    if((j-a)%P==0&&(j-a)%D!=0) {trials.push_back({j,b,b,j});break;}
                }
                for(auto w:trials) {
                    const int H0=v[0]+v[1]-v[2]-v[3],H1=w[0]+w[1]-w[2]-w[3];
                    Cx actual=0;
                    for(int z:fixed) for(int A:fixed) for(int B:fixed)
                        actual+=entry(v,z,A,B)*std::conj(entry(w,z,A,B));
                    int inv=0;
                    for(int x:units) if(md(x*w[3],q)==md(v[3],q)) {inv=x;break;}
                    assert(inv);
                    bool ray=true;
                    for(int i=0;i<4;++i) if(md(inv*w[i]-v[i],D)) ray=false;
                    long double expect=0;
                    if(H0%P==0&&H1%P==0&&ray) {
                        const int delta=md(inv*H1-H0,q);
                        assert(delta%D==0);
                        expect=(long double)prime_power_ramanujan(P,delta/D)/(phip*(D-D/p));
                    }
                    assert(std::abs(actual-Cx(expect))<1e-10L);
                    ++gram_checks;
                    if(expect&&H0!=H1) ++gram_offzero;
                }
            }

            for(auto word:std::vector<std::array<int,4>>{
                {element(0),element(2),element(2),element(0)},
                {element(0),element(2),element(4),element(6)}
            }) {
                Cx s=0;
                for(int z:fixed) for(int A:fixed) for(int B:fixed)
                    for(int i:twists) for(int k:twists) for(int l:twists)
                        s+=term(word[0],word[1],word[2],word[3],ch_plus(z,i),ch_plus(A,k),ch_plus(B,l));
                const long double scale=((long double)q*q)/((long double)phi*phi*phi*phi);
                const long double exact=(long double)prime_power_ramanujan(q,
                    word[0]+word[1]-word[2]-word[3])/phi;
                assert(std::abs(scale*s-Cx(exact))<1e-10L);
            }
        }
    }
    assert(labels&&compatible&&incompatible&&nonzero_gap&&half_phase&&p2&&gram_checks&&gram_offzero);
    std::cout<<"crossed deep read cosets checks="<<labels
             <<" compatible="<<compatible<<" incompatible="<<incompatible
             <<" nonzero actual gap="<<nonzero_gap<<" half-phase="<<half_phase
             <<" compatible 2-adic="<<p2<<" projective Gram="<<gram_checks<<" Gram offzero="<<gram_offzero<<'\n';
}

static void reciprocal_moment_fixture(const std::vector<int>& lp) {
    using ll=long long;
    Num rational_classes=0,true_collisions=0,offs=0,modular_replays=0;
    for(int U:{48,80,128,192}) {
        const int y=std::max(3,int(powl(logl((long double)U),1.5L)));
        std::vector<int> v;
        for(int n=U/2+1;n<=U;++n) if(lp[n]<=y) v.push_back(n);
        assert(v.size()>4);
        for(int r:{2,3}) {
            std::map<std::pair<ll,ll>,std::map<std::pair<ll,ll>,Num>> half;
            auto gen=[&](auto&& self,int k,ll num,ll den,ll actual_prod)->void{
                if(k==r) {
                    ll g=std::gcd(num,den);
                    ++half[{num/g,den/g}][{den,actual_prod}];return;
                }
                for(ll x:v) {
                    ll l=std::lcm(den,x);
                    self(self,k+1,num*(l/den)+l/x,l,actual_prod*x);
                }
            };
            gen(gen,0,0,1,1);
            ll upper=1,words=1;
            for(int j=0;j<r;++j){upper*=U;words*=v.size();}
            Num real=0;
            for(auto& [frac,stock]:half) {
                Num k=0;
                for(auto& [u,c]:stock) {
                    k+=c;
                    for(auto& [z,a]:stock) {
                        ll L=std::lcm(u.first,z.first);
                        assert(L<=upper);
                        assert(((__int128)u.second*z.second)%((__int128)L*L)==0);
                    }
                }
                real+=k*k;
            }
            rational_classes+=half.size();
            true_collisions+=real;
            Num sum_alias=0;
            int begin=std::max(23,U/3),end=begin*2+20;
            ll numerator_bound=2*r*upper*upper;
            int allowance=0;
            for(ll rem=numerator_bound;rem>=begin;rem/=begin) ++allowance;
            for(int p=begin;p<=end;++p) {
                if(lp[p]!=p||p<=y) continue;
                std::vector<Num> hist(p);
                std::vector<int> inv(p);
                inv[1]=1;
                for(int i=2;i<p;++i) inv[i]=p-((long long)(p/i)*inv[p%i])%p;
                for(auto& [frac,stock]:half) {
                    assert(frac.second%p);
                    int res=(frac.first%p)*inv[frac.second%p]%p;
                    for(auto [data,k]:stock) hist[res]+=k;
                }
                Num alias=0;
                for(Num q:hist) alias+=q*q;
                assert(alias>=real);
                sum_alias+=alias-real;
                ++modular_replays;
            }
            assert(sum_alias<=((Num)allowance*words*words));
            offs+=sum_alias;
        }
    }
    assert(rational_classes&&true_collisions&&offs&&modular_replays);
    std::cout<<"true reciprocal moment classes="<<rational_classes<<" collisions="<<true_collisions
             <<" prime-modulus replays="<<modular_replays<<" false rational aliases="<<offs<<'\n';
}

static void crossed_tangency_fixture(const std::vector<int>& lp) {
    using ll=long long;
    Num whole=0,transversal=0,pos=0,neg=0,disc=0;
    for(int p:{3,5,7,11}) {
        const int q=p*p;
        auto md=[](ll t,int s){t%=s;return int(t<0?t+s:t);};
        auto ev=[](std::array<int,4> x,int v,int w)->ll {
            auto [a,b,c,d]=x;return (ll)a*v*w+b*v-c*w-d;
        };
        auto H=[](std::array<int,4> x){return x[0]+x[1]-x[2]-x[3];};
        auto nd=[&](std::array<int,4> x){return md(x[1]*x[2]-x[0]*x[3],p)!=0;};
        std::vector<int> r;
        for(int n=11;n<137;++n) if(lp[n]<=13&&n%p) r.push_back(n);
        auto a=[&](int k){return r[md(k,r.size())];};
        std::vector<std::array<int,4>> v;
        for(int k=0;k<17;++k) {
            int x=a(7*k+3),y=a(3*k+1),z=a(13*k+7),w=a(29*k+6);
            if(nd({x,y,z,w})) v.push_back({x,y,z,w});
            int h=x+y-z;
            if(h>0&&h<=160&&h%p&&lp[h]<=13&&nd({x,y,z,h})) v.push_back({x,y,z,h});
            for(int w0:r) if(w0!=w&&(w0-w)%p==0&&nd({x,y,z,w0})) {
                v.push_back({x,y,z,w0});break;
            }
        }
        for(auto x:v) for(auto y:v) {
            ll direct=0;
            for(int s=1;s<q;++s) if(s%p) for(int t=1;t<q;++t) if(t%p)
                direct+=(ll)prime_power_ramanujan(q,ev(x,s,t))*prime_power_ramanujan(q,ev(y,s,t));
            auto [a,b,c,d]=x;auto [A,B,C,D]=y;
            ll u0=a*B-b*A,u1=d*A+b*C-D*a-B*c,u2=D*c-d*C;
            ll delta=u1*u1-4*u0*u2,expected=0;
            for(int s=1;s<p;++s) for(int t=1;t<p;++t) if(!md(ev(x,s,t),p)&&!md(ev(y,s,t),p)) {
                const int sx=md(a*t+b,p),tx=md(a*s-c,p),sy=md(A*t+B,p),ty=md(A*s-C,p);
                assert(tx&&ty);
                assert(md(u0*s*s+u1*s+u2,p)==0);
                if(md(sx*ty-tx*sy,p)) {
                    assert(md(2*u0*s+u1,p)!=0);
                    ++transversal;
                } else {
                    assert(md(2*u0*s+u1,p)==0);
                    int l=1;while(md(l*tx-ty,p))++l;
                    const bool agree=md(ev(y,s,t)/p-l*ev(x,s,t)/p,p)==0;
                    if(md(u0,p)) {assert(agree==(md(delta,q)==0));++disc;}
                    if(agree) ++pos;else ++neg;
                    if(H(x)==0&&H(y)==0&&md(u0,p)&&s==1&&t==1) assert(agree);
                    expected+=p*agree-1;
                }
            }
            assert(direct==expected*q*q);
            ++whole;
        }
    }
    assert(whole&&transversal&&pos&&neg&&disc);
    std::cout<<"square-level crossed tangent Gram="<<whole<<" transversal cells="<<transversal
             <<" compatible tangent="<<pos<<" negative tangent="<<neg<<" discriminant tests="<<disc<<'\n';
}

static void three_orientation_triangle_fixture(const std::vector<int>& lp) {
    using ll=long long;
    Num anisotropic=0,sos=0,triangle=0,twist_cases=0,transverse=0,linked=0;
    auto md=[](ll x,int q){x%=q;return int(x<0?x+q:x);};
    for(int p:{3,7,11}) { // derive h=1 by scaling x_i/h
        const int half=(p+1)/2;
        for(int x1=0;x1<p;++x1) for(int x2=0;x2<p;++x2) for(int x3=0;x3<p;++x3)
            for(int d1=0;d1<p;++d1) for(int d2=0;d2<p;++d2) for(int d3=0;d3<p;++d3) {
                std::array<int,3> x{x1,x2,x3}, d{d1,d2,d3};
                int qsum=0,squares=0;bool all=true;
                for(auto t:std::array<std::array<int,3>,3>{{{0,1,2},{0,2,1},{1,2,0}}}) {
                    auto [i,j,k]=t;
                    int A=md(half*d[k]-x[i]*d[j]-x[j]*d[i],p);
                    int Q=md(A*A+4*(half*x[k]-x[i]*x[j])*d[i]*d[j],p);
                    int Z=md(x[i]*d[j]-x[j]*d[i],p);
                    qsum+=Q; squares+=Z*Z+half*half*d[k]*d[k];
                    all&=(Q==0);
                }
                assert(md(qsum-squares,p)==0);
                if(all) {assert(!d1&&!d2&&!d3);++anisotropic;}
                ++sos;
            }
    }
    for(int p:{3,5,7,11}) {
        int q=p*p;
        std::vector<int> S;
        for(int n=11;n<=160;++n) if(n%p&&lp[n]<=13) S.push_back(n);
        auto el=[&](int k){return S[md(k,S.size())];};
        auto nd=[&](std::array<int,4> x) {
            auto [a,b,c,d]=x;
            return md(b*c-a*d,p)&&md(b*d-a*c,p)&&md(a*b-c*d,p);
        };
        for(int m=0;m<18;++m) {
            int a=el(7*m+4),b=el(11*m+6),c=el(3*m+2),d=a+b-c;
            if(d<=0||d>160||d%p==0||lp[d]>13||!nd({a,b,c,d})) continue;
            const bool generic=md(a+b,p)&&md(a-c,p)&&md(a-d,p)&&md(a*d+b*c,p);
            if(!generic) continue;
            for(auto twists:std::vector<std::array<int,3>>{{1,1,1},
                      {1,1+p,1},{el(m+2)%q,el(m+5)%q,el(m+9)%q}}) {
                auto [al,be,ga]=twists;
                auto F1=[&](int v,int w){return (ll)a*v*w+b*v-c*w-d;};
                auto F2=[&](int v,int z){return (ll)a*v*z+b*v-al*(d*z+c);};
                auto F3=[&](int w,int z){return (ll)a*ga*w-c*w*z-(ll)d*be*ga+(ll)b*be*z;};
                ll direct=0;
                for(int v=1;v<q;++v) if(v%p) for(int w=1;w<q;++w) if(w%p&&md(F1(v,w),p)==0)
                    for(int z=1;z<q;++z) if(z%p) direct+=(ll)prime_power_ramanujan(q,F1(v,w))*
                          prime_power_ramanujan(q,F2(v,z))*prime_power_ramanujan(q,F3(w,z));
                ll expected=0;
                for(int v=1;v<p;++v) for(int w=1;w<p;++w) for(int z=1;z<p;++z) {
                    ll X=F1(v,w),Y=F2(v,z),Z=F3(w,z);
                    if(md(X,p)||md(Y,p)||md(Z,p)) continue;
                    int Av=md(a*w+b,p),Aw=md(a*v-c,p),Bv=md(a*z+b,p),Bz=md(a*v-al*d,p),
                         Cw=md(a*ga-c*z,p),Cz=md(b*be-c*w,p);
                    assert(Av&&Aw&&Bv&&Bz&&Cw&&Cz);
                    int R=1,S=1;while(md(R*Aw-Cw,p))++R;while(md(S*Bz-Cz,p))++S;
                    if(md(R*Av+S*Bv,p)) {++transverse;continue;}
                    const int del=md((Z-R*X-S*Y)/p,p);
                    expected+=p*(del==0)-1;
                    ++linked;
                }
                ll scale=(ll)q*q*q;
                assert(direct==expected*scale);
                if(al==1&&be==1&&ga==1) {assert(direct==(p-1)*scale);++triangle;}
                ++twist_cases;
            }
        }
    }
    assert(anisotropic==3*3*3+7*7*7+11*11*11&&sos&&triangle&&twist_cases&&linked&&transverse);
    std::cout<<"three-orientation anisotropy="<<sos<<" triangle-generic="<<triangle
             <<" twist cases="<<twist_cases<<" transverse="<<transverse<<" linked="<<linked<<'\n';
}

static void rational_same_shift_tangent_fixture(const std::vector<int>& lp) {
    using ll=long long;
    using W=std::array<ll,4>;
    auto g4=[](const W& x) {
        ll g=0;for(ll i:x) g=std::gcd(g,i);return g;
    };
    auto H=[](const W& x){return x[0]+x[1]-x[2]-x[3];};
    auto J=[](const W& x){return x[1]*x[2]-x[0]*x[3];};
    auto maxnorm=[](const W& x){ll m=0;for(ll i:x)m=std::max(m,std::abs(i));return m;};
    auto upper_square_root=[&](ll m) {
        ll r=1;
        while(m>1) {
            const ll p=lp[m]; int k=0;
            do {m/=p;++k;} while(m%p==0);
            for(int i=0;i<(k+1)/2;++i) r*=p;
        }
        return r;
    };
    Num exact=0,lattice=0,wedge=0,nontrivial=0;
    for (int X:{128,256,512}) {
        const auto stock=support(lp,X,floorl(powl(logl((long double)X),1.5L)),true);
        auto in=[&](ll n){return std::binary_search(stock.begin(),stock.end(),n);};
        for(int v0:{-2,-1,2}) for(int w0:{-2,-1,2}) {
            const W R{1,-w0,v0,-v0*w0};
            const ll eR=H(R);
            assert(J(R)==0 && eR==(1-v0)*(1-w0) && eR);
            for(int a:stock) for(int b:stock) for(int c:stock) {
                const ll d=(ll)a*v0*w0+(ll)b*v0-(ll)c*w0;
                if(!in(d))continue;
                const W x{a,b,c,d};
                const ll h=H(x),det=J(x),s=a+b,t=a-c;
                if(!h||!det) continue;
                for(int den=2;den<=12;++den) {
                    W y{};
                    bool valid=true;
                    for(int i=0;i<4;++i) {
                        const ll top=(ll)(den-1)*eR*x[i]+h*R[i];
                        if(top%(den*eR)||!in(top/(den*eR))) {valid=false;break;}
                        y[i]=top/(den*eR);
                    }
                    if(!valid||x==y)continue;
                    assert(H(y)==h && J(y)*den*den==det*(den-1)*(den-1));
                    ++exact;
                    W E{};for(int i=0;i<4;++i) E[i]=y[i]-x[i];
                    const ll ng=g4(E);assert(ng>0);
                    for(auto& i:E)i/=ng;
                    assert(g4(E)==1 && H(E)==0);
                    const ll A=E[0],S=E[0]+E[1],T=E[0]-E[2],L=h*A-s*T-t*S;
                    assert(L*L+4*det*S*T==0);
                    if(!S||!T)continue;
                    const ll g=std::gcd(S,T);
                    assert(g && h%g==0 && L%g==0);
                    auto sqpart=[&](ll n){
                        n=std::abs(n); ll r=1,j=1;
                        while(n>1) {
                            const ll p=lp[n];int k=0;
                            do {n/=p;++k;} while(n%p==0);
                            if(k%2)r*=p;
                            for(int i=0;i<k/2;++i) j*=p;
                        }
                        return std::pair{r,j};
                    };
                    const auto [r,j]=sqpart(det);
                    const auto [r1,u]=sqpart(S/g);
                    const auto [r2,v]=sqpart(T/g);
                    const ll sig=S>0?1:-1, tau=T>0?1:-1, eps=det>0?1:-1;
                    const ll kap=L>0?1:-1, lm=sig*t*r1*u+kap*r*j*v;
                    assert(r1*r2==r && sig*tau==-eps && std::gcd(u,v)==1);
                    assert(L==kap*2*g*r*j*u*v);
                    assert(sig*t*r1*(h/g)*A==lm*lm-eps*r*h*a*v*v);
                    const ll D=upper_square_root(std::abs(h/g));
                    assert(lm%D==0);
                    if(D>1&&lm!=0)++nontrivial;
                    ++lattice;
                    ll gp=0,B=0;
                    for(int i=0;i<4;++i)for(int k=i+1;k<4;++k) {
                        const ll minor=x[i]*E[k]-x[k]*E[i];
                        gp=std::gcd(gp,minor);
                        B=std::max(B,std::abs(minor));
                    }
                    assert(gp>0 && h%gp==0 && eR%(h/gp)==0);
                    const ll delta=std::abs(h/gp), K=maxnorm(E);
                    assert(B%gp==0 && delta*K<=3*(B/gp));
                    assert((B/gp)*std::abs(h)<=2*X*delta*K);
                    ++wedge;
                }
            }
        }
    }
    assert(exact&&lattice&&wedge&&nontrivial);
    std::cout<<"same-shift rational tangencies="<<exact<<" primitive lattice="<<lattice
             <<" saturated wedge="<<wedge<<" nontrivial rootup="<<nontrivial<<'\n';
}

static void inverse_square_correlation_fixture(const std::vector<int>& lp) {
    using ll=long long;
    auto mod=[](ll x,int p){int r=int(x%p);return r<0?r+p:r;};
    auto roots=[&](int r,int C,int p) {
        std::vector<int> out;
        for(int j=0;j<p;++j) if(mod((ll)r*j*j-C,p)==0)out.push_back(j);
        return out;
    };
    Num charts=0,repeated=0,zero_shift=0,crt=0,source_tables=0;
    for(int p:{3,5,7,11,13,17,19}) for(int a=0;a<p;++a) for(int b=0;b<p;++b) {
        const std::array<int,4> shift{0,a,b,mod(a+b,p)};
        const std::array<int,4> sign{1,-1,-1,1};
        std::map<int,int> times;
        for(int d:shift)++times[d];
        const bool good=(a&&b);
        if(good) {
            assert(std::any_of(times.begin(),times.end(),[](const auto& x){return x.second==1;}));
            if(times.size()<4)++repeated;
        } else ++zero_shift;
        for(int C:std::vector<int>{1, p-1}) for(int r=0;r<p;++r) {
            std::array<std::vector<int>,4> stock{};
            for(int i=0;i<4;++i) stock[i]=roots(mod(r+shift[i],p),C,p);
            std::vector<int> literal(p),merged(p);
            for(int x:stock[0]) for(int y:stock[1]) for(int z:stock[2]) for(int w:stock[3])
                ++literal[mod(x-y-z+w,p)];
            std::map<int,int> fixed;
            auto visit=[&](auto&& self,int i,int exponent)->void {
                if(i==4){++merged[mod(exponent,p)];return;}
                auto it=fixed.find(shift[i]);
                if(it!=fixed.end()) {
                    self(self,i+1,exponent+sign[i]*it->second);
                    self(self,i+1,exponent-sign[i]*it->second);
                } else {
                    for(int x:stock[i]) {
                        fixed[shift[i]]=x;self(self,i+1,exponent+sign[i]*x);
                        fixed.erase(shift[i]);
                    }
                }
            };
            visit(visit,0,0);
            assert(merged==literal);
            ++charts;
        }
    }
    for(int X:{256,512,1024}) {
        const int y=floorl(powl(logl((long double)X),1.5L));
        auto S=support(lp,X,y,true);
        for(int n:S) {
            int M=1;
            for(int p=3;p<=y;p+=2) if(lp[p]==p&&n%p==0) M*=p;
            if(M<15)continue;
            for(int b:S) for(int c:S) {
                const int C=mod((ll)b*c,M);
                if(std::gcd(C,M)!=1) continue;
                int recovered=0,direct=0;
                for(int r=1;(ll)r*r*r<=M;++r) {
                    auto R=roots(r,C,M);
                    Num product=1;
                    for(int p=3;p<=y;p+=2) if(lp[p]==p&&M%p==0)
                        product*=roots(r%p,C%p,p).size();
                    assert(product==R.size());
                    recovered+=std::count_if(R.begin(),R.end(),[&](int j){return j>0&&j<=M/2;});
                    for(int j=1;j<=M/2;++j)direct+=(mod((ll)r*j*j-C,M)==0);
                    ++crt;
                }
                assert(direct==recovered);
                ++source_tables;
                if(source_tables>=144)break;
            }
            if(source_tables>=144)break;
        }
    }
    assert(charts&&repeated&&zero_shift&&crt&&source_tables);
    std::cout<<"inverse-square local histogram="<<charts<<" repeated good shift="<<repeated
             <<" frozen bad shift="<<zero_shift<<" CRT rows="<<crt
             <<" genuine source tables="<<source_tables<<'\n';
}

static void palette_swap_and_chart_fixture(const std::vector<int>& lp) {
    using ll=long long;
    const std::vector<int> P{5,7,11,13,17,19,23,29};
    std::vector<int> A;
    for(int i=0;i<int(P.size());++i) for(int j=i+1;j<int(P.size());++j)
        for(int k=j+1;k<int(P.size());++k) A.push_back(P[i]*P[j]*P[k]);
    std::sort(A.begin(),A.end());
    const int B=P.size(), k=3;
    Num all=0,clean_count=0,mod_rows=0,chart=0,chart_gaps=0;
    auto inv=[](ll a,ll m) {
        ll r=m,s=a,u=0,v=1;
        while(s){ll t=r/s; r-=t*s;std::swap(r,s);u-=t*v;std::swap(u,v);}
        assert(r==1);return (u%m+m)%m;
    };
    for(int r:{1,2}) {
        std::map<std::pair<ll,ll>,Num> literal;
        std::map<int,Num> clean_frequency;
        std::array<int,4> marks{};
        std::array<std::vector<Num>,3> addressed{};
        const std::array<int,3> moduli{73,79,83};
        for(int m=0;m<3;++m) addressed[m].resize(moduli[m]);
        auto walk=[&](auto&& self,int at)->void {
            if(at<2*r){for(int p:P){marks[at]=p;self(self,at+1);}return;}
            ll pn=1,pd=1;bool disjoint=true;
            for(int i=0;i<2*r;++i) {
                for(int j=0;j<i;++j) if(marks[i]==marks[j]) disjoint=false;
                if(i<r)pn*=marks[i];else pd*=marks[i];
            }
            for(int n:A) {
                ll num=pn*n,den=pd,g=std::gcd(num,den);num/=g;den/=g;
                ++literal[{num,den}];++all;
                for(int m=0;m<3;++m)++addressed[m][(num%moduli[m])*inv(den%moduli[m],moduli[m])%moduli[m]];
                if(disjoint&&n%pd==0&&std::gcd(n,pn)==1) {
                    assert(den==1&&std::binary_search(A.begin(),A.end(),num));
                    ++clean_frequency[num];++clean_count;
                }
            }
        };
        walk(walk,0);
        Num expected=1;
        for(int i=0;i<r;++i) expected*=Num(k-i)*(B-k-i);
        assert(clean_frequency.size()==A.size());
        for(auto [n,v]:clean_frequency) assert(v==expected);
        for(int m=0;m<3;++m) {
            std::vector<Num> check(moduli[m]);
            for(auto [z,v]:literal) {
                auto [num,den]=z;
                check[(num%moduli[m])*inv(den%moduli[m],moduli[m])%moduli[m]]+=v;
            }
            assert(check==addressed[m]);
            mod_rows+=moduli[m];
        }
    }
    for(int X:{128,256,512}) {
        const int y=floorl(powl(logl((long double)X),1.5L));
        const auto S=support(lp,X,y,true);
        const int qlo=X/8,qhi=X/4;
        std::vector<Num> direct(X),by_lift(X);
        for(int n:S) for(int q=qlo;q<qhi;++q) if(q>y&&lp[q]==q) {
            const int a=inv(n%q,q);
            assert(a>0 && (ll)n*a%q==1);
            ++direct[(ll)X*a/q];++chart;
        }
        for(int n:S)for(int j=0;j<X;++j) {
            Num local=0;
            for(int l=std::max(1,j*n/X-1);l<=std::min(n-1,(j+1)*n/X+1);++l) {
                if(std::gcd(l,n)!=1)continue;
                const int q=n-inv(l,n);
                if(q<qlo||q>=qhi||q<=y||lp[q]!=q) continue;
                const ll a=((ll)l*q+1)/n;
                assert((ll)n*a==(ll)l*q+1);
                if((ll)X*a/q!=j) continue;
                ++local;
            }
            assert(local<=3);by_lift[j]+=local;
        }
        assert(direct==by_lift);
        chart_gaps+=std::count_if(direct.begin(),direct.end(),[](Num n){return n>0;});
    }
    assert(all&&clean_count&&mod_rows&&chart&&chart_gaps);
    std::cout<<"fixed-order palette paths="<<all<<" clean="<<clean_count<<" modular rows="<<mod_rows
             <<" inverse chart addresses="<<chart<<" occupied real bins="<<chart_gaps<<'\n';
}

static void deeper_signed_tangent_fixture(const std::vector<int>& lp) {
    using ll=long long;
    using W=std::array<ll,4>;
    auto md=[](ll x,int p){int u=int(x%p);return u<0?u+p:u;};
    auto lambda=[](W x){return x[0]+x[1]-x[2]-x[3];};
    auto det=[](W x){return x[1]*x[2]-x[0]*x[3];};
    auto disc=[&](W x,W y) {
        const ll h=lambda(x),s=x[0]+x[1],t=x[0]-x[2],A=y[0]-x[0],
                 S=y[0]+y[1]-s,T=y[0]-y[2]-t;
        assert(lambda(y)==h);
        const ll L=h*A-s*T-t*S;
        return L*L+4*det(x)*S*T;
    };
    auto gram=[&](W x,W y,int p,int q) {
        ll sum=0;
        for(int v=1;v<q;++v)if(v%p) for(int w=1;w<q;++w) if(w%p) {
            const ll a=x[0]*v*w+x[1]*v-x[2]*w-x[3],
                     b=y[0]*v*w+y[1]*v-y[2]*w-y[3];
            if(a%p||b%p)continue;
            sum+=(ll)prime_power_ramanujan(q,a)*prime_power_ramanujan(q,b);
        }
        assert(sum%((ll)q*q)==0);
        return sum/((ll)q*q);
    };
    Num oddpos=0,oddneg=0,oddzero=0,even=0,translated=0;
    const ll L=101;
    const W x{11*L,17*L,13*L,13*L};
    for(int j:{2,3,4}) {
        int p=5,q=1;for(int i=0;i<j;++i) q*=p;
        for(int k=0;k<3;++k) {
            const ll jump=(ll)k*q/p;
            const W y{11*L+58+jump,17*L+92,13*L+71,13*L+79+jump};
            assert(lambda(y)==lambda(x));
            assert(disc(x,y)==L*L*(5304*jump+888*jump*jump));
            const ll got=gram(x,y,p,q);
            if(j%2) {
                const ll v=k==0?0:(k==1?5:-5);
                assert(got==v);
                if(v>0)++oddpos;else if(v<0)++oddneg;else ++oddzero;
            } else {
                const ll p0=j==2?1:5;
                assert(got==(k==0?p0*(p-1):-p0));++even;
            }
        }
    }
    const int p=5,q=125,X=256;
    auto S=support(lp,X,floorl(powl(logl((long double)X),1.5L)),true);
    S.erase(std::remove_if(S.begin(),S.end(),[&](int z){return z%p==0;}),S.end());
    std::uint32_t seed=0x312dabcdu;
    auto pick=[&](){seed=1664525u*seed+1013904223u;return S[(seed>>8)%S.size()];};
    for(int it=0;it<40000&&translated<12;++it) {
        const W u{pick(),pick(),pick(),pick()};
        const ll h=lambda(u),s=u[0]+u[1],t=u[0]-u[2];
        if(!md(h,p)||!md(det(u),p))continue;
        W v{pick(),pick(),pick(),0};v[3]=v[0]+v[1]-v[2]-h;
        if(!std::binary_search(S.begin(),S.end(),v[3])||!md(det(v),p)) continue;
        const ll dS=v[0]+v[1]-s,dT=v[0]-v[2]-t;
        if(!md(dS*dT,p)||!md(u[0]*v[1]-u[1]*v[0],p)||md(disc(u,v),q/p)) continue;
        ll total=0;bool got_nonzero=false;
        for(int z=0;z<p;++z) {
            const ll d=(q/p)*z;
            auto u1=u,v1=v;
            for(int i=0;i<4;++i){u1[i]+=(i%2?-d:d);v1[i]+=(i%2?-d:d);}
            assert(lambda(u1)==h&&lambda(v1)==h);
            assert(disc(u1,v1)==disc(u,v)+4*h*dS*dT*d);
            const ll c=gram(u1,v1,p,q);
            assert(c==0||std::abs(c)==p);
            total+=c;got_nonzero|=(c!=0);
        }
        assert(total==0);
        if(got_nonzero)++translated;
    }
    assert(oddpos&&oddneg&&oddzero&&even&&translated);
    std::cout<<"deep signed Gram positive="<<oddpos<<" negative="<<oddneg<<" zero="<<oddzero
             <<" even="<<even<<" genuine nonzero translation orbits="<<translated<<'\n';
}

int main() {
    const int cap=1<<21;
    auto p=largest_factors(2*cap);
    conductor_regression(p);
    ramified_numerator_fixture();
    crossed_conductor_masks_fixture(p);
    crossed_deep_coset_fixture(p);
    reciprocal_moment_fixture(p);
    crossed_tangency_fixture(p);
    three_orientation_triangle_fixture(p);
    rational_same_shift_tangent_fixture(p);
    inverse_square_correlation_fixture(p);
    palette_swap_and_chart_fixture(p);
    deeper_signed_tangent_fixture(p);
    crossed_jacobi_fixture(p);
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
        if(k>=12&&k<=20) native_dilate_fixture(p,x,y);
        if(k<=12) real_arc_shift_fixture(a,sums,p,x,y,e);
        if(k<=12) native_gcd_character_fixture(a,x);
        if(k<=16) {
            dual_prime_bank_fixture(p,x,y);
            factored_double_diagonal_fixture(p,x,y);
            native_crossed_projection_fixture(p,x,y,false);
            if(k<=10) native_crossed_projection_fixture(p,x,y,true);
        }
        if(k<=14) true_deviation_and_swap_fixture(a,x,e);
        if(k<=12) primitive_buckets(a,x,e);
        if(k>=12&&k<=20) true_marker_fourier_ledger(a,p,x,y);
        if(k>=12&&k<=18) native_offzero_receiver_ledger(a,sums,p,x,y,e);
        if(k>=10&&k<=18) {
            cofactor_pair_ledger(a,sums,p,x,y,e,5);
            cofactor_pair_ledger(a,sums,p,x,y,e,10);
        }
        if(k<=16) {
            auto b=support(p,x,y,false), c=support(p,2*x,y,true);
            const Num full=energy(pair_counts(b,x,false));
            const Num dyad=energy(pair_counts(c,2*x,false));
            assert(full<=Num(k+1)*(k+1)*(k+1)*(k+1)*dyad);
        }
    }
    std::cout << "PASS finite exact energy and primitive invariants; not an asymptotic bound\n";
}
