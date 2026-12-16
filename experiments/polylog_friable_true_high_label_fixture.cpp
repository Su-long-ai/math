// Exact genuine high future-tag search; no local runs and no asymptotic inference.
#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <iterator>
#include <map>
#include <numeric>
#include <set>
#include <string>
#include <utility>
#include <vector>
using u64=std::uint64_t;
using i64=std::int64_t;
using u128=__uint128_t;
struct Sieve {
    std::vector<int> largest,primes;
    explicit Sieve(int t):largest(t+1) {
        largest[1]=1;
        for(int q=2;q<=t;++q) if(!largest[q]) {
            primes.push_back(q);
            for(int i=q;i<=t;i+=q) largest[i]=q;
        }
    }
    bool old(int x,int t,int p) const { return x>0 && x<=t && largest[x]<p; }
};
static bool scaled_power_at_least(int n,int a,int t,int b) {
    u128 goal=1,now=1;
    for(int i=0;i<b;++i) goal*=unsigned(t);
    for(int i=0;i<a;++i) { now*=unsigned(n); if(now>=goal) return true; }
    return false;
}
static void get_labels(const std::vector<int>& bank,int i,int value,int t,std::vector<int>& result) {
    if(scaled_power_at_least(value,3,t,2)) result.push_back(value);
    for(int j=i;j<int(bank.size());++j) {
        if(value>(t-1)/bank[j]) break;
        get_labels(bank,j+1,value*bank[j],t,result);
    }
}
static bool allowed(int x,int t,int mode) {
    return (mode==0 || x>t/2) && (mode!=2 || x%2==0);
}
struct PairWord { int x,b; bool dual; };
struct Witness {
    int n=0,j=0,nx=0,nb=0,dx=0,db=0;
    u64 all=0,dual=0,primitive_dual=0,gpn=0;
    std::vector<PairWord> stock;
};
struct Tally {
    u64 labels=0,eligible_labels=0,eligible_signed_rows=0,raw_rows=0,raw_both_ge2=0,dual_rows=0,dual_both_ge2=0,
        all_words=0,dual_words=0,primitive_dual_words=0,wide_short_raw_both=0;
    Witness best{},highest{};
};
static void word_moments(const Witness& w) {
    if(w.stock.empty() || w.stock.size()>768) {
        std::cout<<" moment_ran=0";return;
    }
    const int j=w.j,k=w.n*j;
    const i64 n2=i64(w.n)*w.n,g=std::gcd<i64>(std::abs(j),n2),C=n2/g;
    std::map<std::array<i64,2>,u64> two;
    std::map<std::array<i64,4>,u64> four;
    for(const auto u:w.stock) for(const auto v:w.stock) if(u.dual && v.dual) {
        assert(std::gcd<i64>(i64(u.x)*u.b,C)==1 && std::gcd<i64>(i64(v.x)*v.b,C)==1);
        const std::array<i64,2> z{i64(u.x)*v.x%C,i64(u.b)*v.b%C};
        ++two[z];
        ++four[{z[0],z[1],i64(u.x+k)*(v.x+k)%C,i64(u.b+k)*(v.b+k)%C}];
    }
    u64 e2=0,e4=0;
    for(const auto& qv:two) e2+=qv.second*qv.second;
    for(const auto& qv:four) e4+=qv.second*qv.second;
    const u64 diag=2*w.dual*w.dual-w.dual;
    assert(e2>=e4 && e4>=diag);
    std::cout<<" moment_ran=1 conductor="<<C<<" old_two_product_L4="<<e2
        <<" four_endpoint_L4="<<e4<<" permutation_floor="<<diag;
}
static void print_witness(const char* kind,int T,int p,int mode,const char* bin,const Witness& w) {
    if(!w.n) return;
    std::cout<<kind<<" T="<<T<<" p="<<p<<" mode="<<mode<<" bin="<<bin
        <<" n="<<w.n<<" j="<<w.j<<" nu="<<std::log((long double)w.n)/std::log((long double)T)
        <<" raw_mixed="<<w.nx<<" raw_old="<<w.nb<<" dual_distinct_x="<<w.dx<<" dual_distinct_b="<<w.db
        <<" all_words="<<w.all<<" dual_words="<<w.dual<<" primitive_dual="<<w.primitive_dual
        <<" G_off="<<w.gpn<<" entire_short_residue_injective="<<(i64(w.n)*p>T)
        <<" example_roots=";
    int out=0;
    if(w.stock.size()<=768) for(const auto qv:w.stock) {
        if(!qv.dual) continue;
        const int k=w.n*w.j;
        if(out++) std::cout<<';';
        std::cout<<qv.x+k<<','<<qv.b<<','<<qv.b+k<<','<<qv.x;
        if(out==4) break;
    }
    word_moments(w);std::cout<<"\n";
}
static void add(Tally& s,int n,int j,const std::vector<int>& mx,const std::vector<int>& oo,
                const Sieve& sieve,int T,int p,int mode,u64 gpn) {
    if(mx.empty() || oo.empty()) return;
    ++s.raw_rows;
    const bool raw_two=mx.size()>=2 && oo.size()>=2;
    if(raw_two) ++s.raw_both_ge2;
    if(raw_two && i64(p)*n<=T) ++s.wide_short_raw_both;
    const u64 raw=u64(mx.size())*oo.size();
    s.all_words+=raw;
    const int k=n*j,step=p*n;
    std::vector<bool> xs(mx.size()),bs(oo.size());
    u64 dual=0,primitive=0;
    for(std::size_t i=0;i<mx.size();++i) for(std::size_t b=0;b<oo.size();++b) {
        const int x=mx[i],bb=oo[b],a=x+k,c=bb+k;
        bool bh=true,ss=true;
        for(int xp=x%step;xp<=T && (bh || ss);xp+=step) {
            if(xp<=0 || xp==x || !allowed(xp,T,mode) || !sieve.old(xp/p,T/p,p)) continue;
            assert(xp%p==0 && (xp-x)%n==0);
            const int u=bb+xp-x,v=c+x-xp;
            if(sieve.old(u,T,p) && allowed(u,T,mode)) bh=false;
            if(sieve.old(v,T,p) && allowed(v,T,mode)) ss=false;
        }
        assert(a+bb==x+c && a!=x && (a-x)%n==0);
        assert(sieve.old(a,T,p)&&sieve.old(bb,T,p)&&sieve.old(c,T,p)
               &&x%p==0&&sieve.old(x/p,T/p,p));
        if(i64(step)>T) assert(bh&&ss);
        if(bh&&ss) {
            xs[i]=true; bs[b]=true; ++dual;
            const int common=std::gcd(std::gcd(x,std::abs(k)),bb);
            if(common==(mode==2?2:1)) ++primitive;
        }
    }
    const int dx=int(std::count(xs.begin(),xs.end(),true)),db=int(std::count(bs.begin(),bs.end(),true));
    s.dual_words+=dual;
    s.primitive_dual_words+=primitive;
    if(dual) ++s.dual_rows;
    if(dx>=2 && db>=2) ++s.dual_both_ge2;
    auto& w=s.best;
    const auto quality=std::array<u64,4>{u64(std::min(dx,db)),dual,u64(std::min(mx.size(),oo.size())),u64(n)};
    const auto old=std::array<u64,4>{u64(std::min(w.dx,w.db)),w.dual,u64(std::min(w.nx,w.nb)),u64(w.n)};
    const bool high=(dx>=2&&db>=2&&n>s.highest.n);
    if(quality<=old && !high) return;
    Witness candidate{n,j,int(mx.size()),int(oo.size()),dx,db,raw,dual,primitive,gpn,{}};
    if(raw<=768) for(int x:mx) for(int bb:oo) {
        bool bh=true,ss=true; const int c=bb+k;
        for(int xp=x%step;xp<=T&&(bh||ss);xp+=step) {
            if(xp<=0||xp==x||!allowed(xp,T,mode)||!sieve.old(xp/p,T/p,p)) continue;
            const int u=bb+xp-x,v=c+x-xp;
            if(sieve.old(u,T,p)&&allowed(u,T,mode)) bh=false;
            if(sieve.old(v,T,p)&&allowed(v,T,mode)) ss=false;
        }
        candidate.stock.push_back({x,bb,bh&&ss});
    }
    if(raw<=768) assert(u64(std::count_if(candidate.stock.begin(),candidate.stock.end(),[](PairWord w0){return w0.dual;}))==dual);
    if(quality>old) w=candidate;
    if(high) s.highest=std::move(candidate);
}
static void scan(const Sieve& sieve,int T,int p,int y) {
    std::vector<int> A,X,bank,labels;
    for(int z=1;z<=T;++z) if(sieve.old(z,T,p)) A.push_back(z);
    for(int d:A) { if(d>T/p) break; X.push_back(p*d); }
    for(int q:sieve.primes) { if(q>y) break; if(q>p) bank.push_back(q); }
    get_labels(bank,0,1,T,labels);
    std::sort(labels.begin(),labels.end());
    assert(std::adjacent_find(labels.begin(),labels.end())==labels.end());
    std::array<std::array<Tally,2>,3> st{};
    for(int n:labels) {
        const int hi=scaled_power_at_least(n,6,T,5);
        for(int mode=0;mode<3;++mode) {
            auto& tally=st[mode][hi];
            ++tally.labels;
            const int max_gap=mode==0 ? T-1 : mode==1 ? T/2-1 : T/2-2;
            const int jcount=max_gap/n;
            const int eligible=(mode==2 ? jcount/2-(jcount/(2*p)) : jcount-jcount/p);
            if(eligible) ++tally.eligible_labels;
            tally.eligible_signed_rows+=2*u64(eligible);
        }
        int residual=n;
        for(int q:bank) if(residual%q==0) { residual/=q; assert(residual%q!=0); }
        assert(residual==1 && std::gcd(p,n)==1);
        std::array<u64,3> gpn{};
        for(int k=p*n;k<T;k+=p*n) {
            std::array<u64,3> r{};
            for(int bb:A) {
                if(bb+k>T) break;
                if(!sieve.old(bb+k,T,p)) continue;
                for(int mode=0;mode<3;++mode)
                    if(allowed(bb,T,mode)&&allowed(bb+k,T,mode)) ++r[mode];
            }
            for(int mode=0;mode<3;++mode) gpn[mode]+=2*r[mode]*r[mode];
        }
        for(int j=-((T-1)/n);j<=(T-1)/n;++j) if(j && j%p) {
            const int k=n*j;
            std::array<std::vector<int>,3> mx,oo;
            for(int x:X) if(sieve.old(x+k,T,p))
                for(int mode=0;mode<3;++mode)
                    if(allowed(x,T,mode)&&allowed(x+k,T,mode)) mx[mode].push_back(x);
            if(mx[0].empty()) continue;
            for(int bb:A) if(sieve.old(bb+k,T,p))
                for(int mode=0;mode<3;++mode)
                    if(allowed(bb,T,mode)&&allowed(bb+k,T,mode)) oo[mode].push_back(bb);
            for(int mode=0;mode<3;++mode) add(st[mode][hi],n,j,mx[mode],oo[mode],sieve,T,p,mode,gpn[mode]);
        }
    }
    std::cout<<std::setprecision(9);
    for(int mode=0;mode<3;++mode) for(int band=0;band<2;++band) {
        const auto& s=st[mode][band];const char* bin=band?"ge5of6":"2of3-to-5of6";
        std::cout<<"HIGH_SCAN T="<<T<<" y="<<y<<" p="<<p<<" mode="<<mode<<" bin="<<bin
            <<" old_roots_prefix="<<A.size()<<" new_roots_prefix="<<X.size()
            <<" labels="<<s.labels<<" eligible_labels="<<s.eligible_labels
            <<" eligible_signed_rows="<<s.eligible_signed_rows<<" both_positive_rows="<<s.raw_rows<<" both_raw_ge2_rows="<<s.raw_both_ge2
            <<" both_raw_ge2_with_pn_le_T="<<s.wide_short_raw_both
            <<" dual_positive_rows="<<s.dual_rows<<" both_dual_ge2_rows="<<s.dual_both_ge2
            <<" all_words="<<s.all_words<<" dual_words="<<s.dual_words
            <<" primitive_dual_words="<<s.primitive_dual_words<<"\n";
        print_witness("HIGH_BEST",T,p,mode,bin,s.best);
        print_witness("HIGH_HIGHEST_BOTH_GE2",T,p,mode,bin,s.highest);
    }
}
int main() {
    Sieve sieve(1<<22);
    for(int exp:{20,22}) {
        const int T=1<<exp,y=int(std::pow(std::log((long double)T),1.5L));
        // Smaller cutoffs give legal four-prime tags below T/4, so the
        // high even-dyad scan is not vacuous by parity/physical width.
        std::set<int> p{13,17,19};
        for(int v:{2*y/5,y/2,3*y/5})
            p.insert(*std::prev(std::upper_bound(sieve.primes.begin(),sieve.primes.end(),v)));
        for(int q:p) scan(sieve,T,q,y);
    }
    std::cout<<"PASS: genuine legal high-tag scan; mode 0 prefix, 1 dyadic, 2 even dyadic.\n";
}
