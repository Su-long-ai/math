// Finite, exact 3+1 cutoff ledger. All ordered tuples; not an asymptotic test.
// No local execution is required: see the branch-restricted companion workflow.
#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <iomanip>
#include <iostream>
#include <map>
#include <numeric>
#include <string>
#include <utility>
#include <vector>
using i64 = std::int64_t;
using u64 = std::uint64_t;
using i128 = __int128_t;
using u128 = __uint128_t;
constexpr int P1=998244353, P2=469762049;
constexpr u64 CRT_MOD=u64(P1)*P2;

static std::string dec(i128 v) {
    if (!v) return "0";
    bool neg=v<0; if (neg) v=-v;
    std::string s;
    while(v) { s.push_back(char('0'+int(v%10))); v/=10; }
    if(neg) s.push_back('-');
    std::reverse(s.begin(),s.end()); return s;
}
template<int P> static int mpow(int a,int n) {
    int r=1;
    while(n) { if(n&1) r=int(i64(r)*a%P); a=int(i64(a)*a%P); n>>=1; }
    return r;
}
template<int P> static void ntt(std::vector<int>& a,bool inv) {
    int n=int(a.size()); assert((P-1)%n==0);
    for(int i=1,j=0;i<n;++i) {
        int b=n>>1;
        while(j&b) { j^=b; b>>=1; }
        j^=b;
        if(i<j) std::swap(a[i],a[j]);
    }
    for(int len=2;len<=n;len*=2) {
        int root=mpow<P>(3,(P-1)/len);
        if(inv) root=mpow<P>(root,P-2);
        for(int i=0;i<n;i+=len) {
            int w=1;
            for(int j=0;j<len/2;++j) {
                int u=a[i+j],v=int(i64(a[i+j+len/2])*w%P);
                int z=u+v; if(z>=P) z-=P;
                int t=u-v; if(t<0) t+=P;
                a[i+j]=z; a[i+j+len/2]=t; w=int(i64(w)*root%P);
            }
        }
    }
    if(inv) {
        int n_inv=mpow<P>(n,P-2);
        for(int& z:a) z=int(i64(z)*n_inv%P);
    }
}
template<int P> static std::vector<int> conv_mod(
    const std::vector<u64>& a,const std::vector<u64>& b) {
    std::size_t need=a.size()+b.size()-1,n=1;
    while(n<need) n*=2;
    std::vector<int> x(n),y;
    for(std::size_t i=0;i<a.size();++i) x[i]=int(a[i]%P);
    ntt<P>(x,false);
    if(&a==&b) {
        for(int& z:x) z=int(i64(z)*z%P);
    } else {
        y.resize(n); for(std::size_t i=0;i<b.size();++i) y[i]=int(b[i]%P);
        ntt<P>(y,false);
        for(std::size_t i=0;i<n;++i) x[i]=int(i64(x[i])*y[i]%P);
    }
    ntt<P>(x,true); x.resize(need); return x;
}
static std::vector<u64> conv(const std::vector<u64>& a,
                             const std::vector<u64>& b, u128 bound) {
    assert(bound<CRT_MOD);
    auto x=conv_mod<P1>(a,b);
    std::vector<u64> out(x.size());
    if(bound<P1) {
        for(std::size_t i=0;i<x.size();++i) out[i]=u64(x[i]);
    } else {
        auto y=conv_mod<P2>(a,b);
        static const int inv=mpow<P2>(P1%P2,P2-2);
        for(std::size_t i=0;i<x.size();++i) {
            int delta=y[i]-x[i]%P2; if(delta<0) delta+=P2;
            out[i]=u64(x[i])+u64(P1)*u64(i64(delta)*inv%P2);
        }
    }
    for(u64 z:out) assert(u128(z)<=bound);
    return out;
}
struct Sieve {
    std::vector<int> spf, lp, mu, primes;
    explicit Sieve(int n):spf(n+1),lp(n+1),mu(n+1) {
        lp[1]=1; mu[1]=1;
        for(int i=2;i<=n;++i) {
            if(!spf[i]) { spf[i]=i; primes.push_back(i); }
            int p=spf[i],q=i/p; lp[i]=std::max(p,lp[q]);
            mu[i]=(q%p==0)?0:-mu[q];
            for(int r:primes) {
                if(r>p || i64(r)*i>n) break;
                spf[r*i]=r;
            }
        }
    }
    std::vector<int> stock(int h,int exclusive) const {
        std::vector<int> a;
        for(int n=1;n<=h;++n) if(lp[n]<exclusive) a.push_back(n);
        return a;
    }
};
static std::vector<u64> indicator(const std::vector<int>& a,int h) {
    std::vector<u64> f(h+1);
    for(int x:a) { assert(x>=1 && x<=h); f[x]=1; }
    return f;
}
static i128 squared(const std::vector<u64>& a) {
    i128 z=0; for(u64 x:a) z+=i128(x)*x; return z;
}
static std::vector<int> tail(const std::vector<int>& a,int lo) {
    return {std::upper_bound(a.begin(),a.end(),lo),a.end()};
}
static i128 energy_small(const std::vector<int>& a,int h,int lo=0) {
    std::vector<u64> s(2*h+1);
    const auto begin=std::upper_bound(a.begin(),a.end(),lo);
    const auto end=std::upper_bound(begin,a.end(),h);
    for(auto x=begin;x!=end;++x)
        for(auto y=begin;y!=end;++y) ++s[*x+*y];
    return squared(s);
}
static i128 primitive(const Sieve& s,const std::vector<int>& stock,int h,int p,int lo=0) {
    std::map<std::pair<int,int>,i64> mass;
    for(int g=1;g<=h;++g) if(s.lp[g]<p && s.mu[g]) mass[{h/g,lo/g}]+=s.mu[g];
    i128 out=0;
    for(auto [bounds,k]:mass) if(k) out+=i128(k)*energy_small(stock,bounds.first,bounds.second);
    assert(out>=0);
    if(h<=170) {
        const auto b=tail(stock,lo);
        auto f=indicator(b,h); i128 brute=0;
        for(int a:b) for(int b0:b) for(int c:b) {
            int d=a+b0-c;
            if(d>0 && d<=h && f[d] && std::gcd(std::gcd(a,b0),std::gcd(c,d))==1) ++brute;
        }
        assert(out==brute);
    }
    return out;
}
static long double frac(i128 a,i128 b) {
    return b ? static_cast<long double>(a)/static_cast<long double>(b) : 0;
}
static void gcd_ledger(const Sieve& sieve,int t,int p,bool dyadic,
                       const std::vector<int>& a_full,const std::vector<int>& b,
                       const std::vector<int>& b_full,const std::vector<u64>& gap,
                       i128 energy_donor,i128 primitive_short,i128 expected_offdiag) {
    const int h=t/p,lo=(dyadic ? h/2 : 0);
    std::vector<i128> direct(h+1);
    for(std::size_t i=0;i<b.size();++i) for(std::size_t j=0;j<i;++j) {
        const int g=std::gcd(b[i],b[j]),k=p*(b[i]-b[j]);
        assert(g<=h/2 && sieve.lp[g]<p);
        direct[g]+=i128(gap[t+k])+gap[t-k];
    }
    i128 total=0,one=0,le4=0,le16=0,le64=0,primitive1=0;
    i128 bands[4]={}; // g=17..32, 33..64, 65..256, and >256.
    int gcd_with_pairs=0,gcd_with_hits=0;
    long double sum_donor_upper=0,max_donor_utilization=0,max_cauchy_utilization=0;
    for(int g=1;g<=h/2;++g) if(sieve.lp[g]<p) {
        const int cut=h/g,low=lo/g,step=p*g;
        // Independent source: normalized primitive short pairs. Build the
        // positive-gap half; reflection is accounted for explicitly below.
        const auto normalized=tail(sieve.stock(cut,p),low);
        const auto normalized_from_full=std::upper_bound(b_full.begin(),b_full.end(),cut);
        assert(normalized.size()==std::size_t(normalized_from_full-
                                     std::upper_bound(b_full.begin(),b_full.end(),low)));
        std::vector<u64> primitive_gaps(cut+1);
        for(std::size_t i=0;i<normalized.size();++i)
            for(std::size_t j=0;j<i;++j)
                if(std::gcd(normalized[i],normalized[j])==1)
                    ++primitive_gaps[normalized[i]-normalized[j]];
        i128 mixed=0,short_primitive_offdiag=0,long_gap_offdiag=0;
        for(int j=1;j<=cut;++j) {
            const u64 left_plus=gap[t+step*j],left_minus=gap[t-step*j],s=primitive_gaps[j];
            mixed+=(i128(left_plus)+left_minus)*s;
            short_primitive_offdiag+=2*i128(s)*s;
            long_gap_offdiag+=i128(left_plus)*left_plus+i128(left_minus)*left_minus;
        }
        assert(mixed==direct[g]); total+=mixed;
        if(short_primitive_offdiag) ++gcd_with_pairs;
        if(mixed) ++gcd_with_hits;
        assert(mixed*mixed<=long_gap_offdiag*short_primitive_offdiag);
        const i128 psi=std::upper_bound(a_full.begin(),a_full.end(),step)-a_full.begin();
        if(g==1) {
            assert(short_primitive_offdiag<=primitive_short);
            primitive1=short_primitive_offdiag;
        }
        // Each shortened equal-gap quadruple has gcd one, since each
        // shortened pair is coprime. Multiplication by any of the psi
        // old smooth factors <= p*g gives a distinct full-prefix donor
        // with that factor as its actual gcd. This uses full-prefix E
        // even in dyadic mode; the donor need not remain in the window.
        assert(psi*short_primitive_offdiag<=energy_donor);
        assert(mixed*mixed*psi<=long_gap_offdiag*energy_donor);
        max_donor_utilization=std::max(max_donor_utilization,
                                      frac(psi*short_primitive_offdiag,energy_donor));
        max_cauchy_utilization=std::max(max_cauchy_utilization,
                                      frac(mixed*mixed,long_gap_offdiag*short_primitive_offdiag));
        if(short_primitive_offdiag)
            sum_donor_upper+=std::sqrt(frac(long_gap_offdiag*energy_donor,psi));
        if(g==1) one=mixed;
        if(g<=4) le4+=mixed;
        if(g<=16) le16+=mixed;
        if(g<=64) le64+=mixed;
        if(g>16) bands[g<=32?0:g<=64?1:g<=256?2:3]+=mixed;
        if(g==1 || g==2 || g==4 || g==8 || g==16)
            std::cout<<"GCD_PART T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
                <<" p="<<p<<" g="<<g<<" mixed="<<dec(mixed)
                <<" short_pair_primitive_gap_energy="<<dec(short_primitive_offdiag)
                <<" long_gap_offdiag="<<dec(long_gap_offdiag)<<" psi_pg="<<dec(psi)
                <<" donor_energy_full_prefix="<<dec(energy_donor)
                <<" primitive_donor_share="<<frac(psi*short_primitive_offdiag,energy_donor)
                <<" centered_gap_cauchy_sq_share="<<frac(mixed*mixed,long_gap_offdiag*short_primitive_offdiag)
                <<" donor_cauchy_sq_share="<<frac(mixed*mixed*psi,long_gap_offdiag*energy_donor)<<"\n";
    }
    assert(total==expected_offdiag && le16+bands[0]+bands[1]+bands[2]+bands[3]==total);
    std::cout<<"GCD_LEDGER T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
        <<" p="<<p<<" B_p_offdiagonal="<<dec(total)<<" gcd1="<<dec(one)
        <<" gcd_le4="<<dec(le4)<<" gcd_le16="<<dec(le16)<<" gcd_le64="<<dec(le64)
        <<" share_gcd1="<<frac(one,total)<<" share_gcd_le4="<<frac(le4,total)
        <<" share_gcd_le16="<<frac(le16,total)<<" share_gcd_le64="<<frac(le64,total)
        <<" tail_17_32_share="<<frac(bands[0],total)<<" tail_33_64_share="<<frac(bands[1],total)
        <<" tail_65_256_share="<<frac(bands[2],total)<<" tail_gt256_share="<<frac(bands[3],total)
        <<" short_pair_primitive_g1_fraction="<<frac(primitive1,primitive_short)
        <<" max_donor_utilization="<<max_donor_utilization
        <<" max_gap_cauchy_sq_share="<<max_cauchy_utilization
        <<" B_over_sum_donor_upper="<<(sum_donor_upper ? static_cast<long double>(total)/sum_donor_upper:0)
        <<" gcd_with_pairs="<<gcd_with_pairs<<" gcd_with_hits="<<gcd_with_hits<<"\n";
}
struct OrthogonalGapRow {
    int modulus;
    std::vector<u64> long_counts,short_counts,by_p;
    i128 cross_direct=0,cross_direct_diag=0,cross_orth=0,cross_orth_diag=0;
    i128 g_orth=0,g_orth_diag=0,e_orth=0,e_orth_diag=0;
    i128 same_axis=0,g_same=0,e_same=0;
    OrthogonalGapRow(int m,int p):modulus(m),long_counts(m),short_counts(m),by_p(p) {}
};
static void orthogonal_gap_ledger(const Sieve& sieve,int t,int p,int cutoff,bool dyadic,
                                  const std::vector<int>& a,const std::vector<int>& b,
                                  const std::vector<u64>& f,const std::vector<u64>& bf,
                                  const std::vector<u64>& ap,const std::vector<u64>& bg,
                                  i128 bp,i128 g_p,i128 e_short) {
    const int h=t/p;
    const auto next_p=std::upper_bound(sieve.primes.begin(),sieve.primes.end(),p);
    assert(sieve.primes.end()-next_p>=2);
    const int q=*next_p,r=*(next_p+1);
    assert(std::gcd(q,r)==1 && std::gcd(p,q*r)==1);
    std::vector<OrthogonalGapRow> rows;
    for(int m:{q,r,q*r}) rows.emplace_back(m,p);
    std::vector<u64> cross(2*t+1);
    // Direct route: opposite true long/short difference, before choosing
    // any pair of words. Its zero bin is empty because all long roots are p-units.
    for(int x:a) for(int d:b) ++cross[t+x-p*d];
    assert(cross[t]==0 && squared(cross)==bp);
    assert(std::accumulate(cross.begin(),cross.end(),u64(0))==u64(a.size())*b.size());
    for(auto& row:rows) for(int z=-t;z<=t;++z) if(z%row.modulus==0) {
        const u64 c=cross[t+z];
        row.cross_direct+=i128(c)*c;
        row.cross_direct_diag+=c;
    }
    // Orthogonal route: fix the common INTERNAL step j, then classify the
    // old endpoint of each pair modulo m. The other endpoint residue is
    // determined by j, so a length-m vector is the full (r,r') array.
    std::vector<int> ends_a,ends_b;
    ends_a.reserve(a.size()); ends_b.reserve(b.size());
    for(int j=0;j<=h;++j) {
        ends_a.clear(); ends_b.clear();
        for(int x:a) {
            if(x+p*j>t) break;
            if(f[x+p*j]) ends_a.push_back(x);
        }
        for(int d:b) {
            if(d+j>h) break;
            if(bf[d+j]) ends_b.push_back(d);
        }
        assert(ends_a.size()==ap[h+j] && ends_b.size()==bg[h+j]);
        if(j==0) assert(ends_a.size()==a.size() && ends_b.size()==b.size());
        int mult=(j==0 ? 1 : 2);
        for(auto& row:rows) {
            int m=row.modulus;
            std::fill(row.long_counts.begin(),row.long_counts.end(),0);
            std::fill(row.short_counts.begin(),row.short_counts.end(),0);
            for(int x:ends_a) ++row.long_counts[x%m];
            for(int d:ends_b) ++row.short_counts[(p*d)%m];
            i128 mixed=0,g=0,e=0;
            for(int res=0;res<m;++res) {
                const u64 u=row.long_counts[res],v=row.short_counts[res];
                mixed+=i128(u)*v; g+=i128(u)*u; e+=i128(v)*v;
            }
            row.cross_orth+=mult*mixed; row.g_orth+=mult*g; row.e_orth+=mult*e;
            if(j==0) {
                row.cross_orth_diag=mixed; row.g_orth_diag=g; row.e_orth_diag=e;
            }
            // Comparison only: this instead puts m on the SAME internal step.
            if(j%m==0) {
                const u64 u=ap[h+j],v=bg[h+j];
                row.same_axis+=mult*i128(u)*v;
                row.g_same+=mult*i128(u)*u;
                row.e_same+=mult*i128(v)*v;
            }
        }
    }
    for(auto& row:rows) {
        const int m=row.modulus;
        const i128 raw_diag=i128(a.size())*b.size();
        assert(row.cross_orth==row.cross_direct && row.cross_orth_diag==row.cross_direct_diag);
        assert(row.cross_orth*row.cross_orth<=row.g_orth*row.e_orth);
        const i128 off=row.cross_orth-row.cross_orth_diag;
        const i128 goff=row.g_orth-row.g_orth_diag,eoff=row.e_orth-row.e_orth_diag;
        assert(off*off<=goff*eoff);
        assert(row.cross_orth<=bp && row.g_orth<=g_p && row.e_orth<=e_short);
        assert(row.same_axis>=raw_diag && row.same_axis<=bp);
        assert(row.e_orth==row.e_same);
        // Third long-axis audit by real swap: m now fixes the ordinary
        // long difference; two pairs also share the STARTING residue mod p.
        i128 g_swapped=0;
        for(int j=0;j<=t/m;++j) {
            const int step=m*j;
            std::fill(row.by_p.begin(),row.by_p.end(),0);
            for(int x:a) {
                if(x+step>t) break;
                if(f[x+step]) ++row.by_p[x%p];
            }
            for(u64 c:row.by_p) g_swapped+=(j ? 2 : 1)*i128(c)*c;
        }
        assert(g_swapped==row.g_orth);
        std::cout<<"ORTH_GAP T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
            <<" p="<<p<<" m="<<m<<" prime_m="<<(m!=q*r)
            <<" all_modulus_primes_within_y="<<(m==q ? q<=cutoff : r<=cutoff)
            <<" B_m="<<dec(row.cross_orth)<<" B_m_direct="<<dec(row.cross_direct)
            <<" B_m_cross_diag="<<dec(row.cross_orth_diag)<<" B_m_off="<<dec(off)
            <<" G_orth="<<dec(row.g_orth)<<" G_orth_diag="<<dec(row.g_orth_diag)
            <<" G_orth_swapped="<<dec(g_swapped)
            <<" E_B_m="<<dec(row.e_orth)<<" E_B_m_diag="<<dec(row.e_orth_diag)
            <<" G_same_axis="<<dec(row.g_same)<<" E_same_axis="<<dec(row.e_same)
            <<" B_same_axis="<<dec(row.same_axis)<<" B_same_axis_off="<<dec(row.same_axis-raw_diag)
            <<" orth_over_all="<<frac(row.cross_orth,bp)
            <<" same_over_all="<<frac(row.same_axis,bp)
            <<" orth_off_over_all_off="<<frac(off,bp-raw_diag)
            <<" same_off_over_all_off="<<frac(row.same_axis-raw_diag,bp-raw_diag)
            <<" m_times_orth_off_share="<<frac(m*off,bp-raw_diag)
            <<" m_times_same_off_share="<<frac(m*(row.same_axis-raw_diag),bp-raw_diag)
            <<" orth_cauchy_sq_share="<<frac(row.cross_orth*row.cross_orth,row.g_orth*row.e_orth)
            <<" orth_off_cauchy_sq_share="<<frac(off*off,goff*eoff)<<"\n";
    }
}

struct AltSumCell {
    int residue;
    u64 aa,bb;
};
struct MatchAxisRow {
    int modulus;
    std::vector<u64> a_counts,b_counts;
    std::vector<int> b_root;
    std::vector<std::vector<AltSumCell>> sum_cells;
    bool alternate=false;
    i128 sum_c=0,sum_single=0,sum_single_small=0,sum_b_off=0,sum_donor_gpn=0;
    i128 h_single_iter=0,h_single_small_iter=0,dual_single=0;
    i128 dual_h_small=0,dual_sum_small=0,dual_both_small=0;
    i128 c=0,independent=0,b1=0,b_ge2_error=0;
    i128 active_cells=0,single_cells=0,multi_cells=0,a_off_active_multi=0,b_off_active_multi=0;
    i128 b_off_all=0,donor_gpn=0,donor_gpn_ref=0,b_off_reference=0;
    std::array<i128,7> k_cum{};
    MatchAxisRow(int n):modulus(n),a_counts(n),b_counts(n),b_root(n) {}
};
static void build_sum_matching(MatchAxisRow& row,int t,int p,
                               const std::vector<int>& a,const std::vector<u64>& f,
                               const std::vector<std::vector<int>>& b_by_sum) {
    const int n=row.modulus,pn=p*n;
    row.sum_cells.resize(2*t+1);
    std::vector<u64> pn_count(pn);
    std::vector<int> touched;
    for(int sum=2;sum<=2*t;++sum) {
        const auto& b_first=b_by_sum[sum];
        std::fill(row.a_counts.begin(),row.a_counts.end(),0);
        std::fill(row.b_counts.begin(),row.b_counts.end(),0);
        const int min_first=std::max(1,sum-t),max_first=std::min(t,sum-1);
        touched.clear();
        for(auto it=std::lower_bound(a.begin(),a.end(),min_first);it!=a.end()&&*it<=max_first;++it) {
            const int x=*it;
            if(!f[sum-x]) continue;
            if(!b_first.empty()) ++row.a_counts[x%n];
            const int u=x%pn;
            if(!pn_count[u]) touched.push_back(u);
            // Increment counts ordered nonself pairs in the same residue mod pn.
            row.sum_donor_gpn+=2*i128(pn_count[u]);
            ++pn_count[u];
        }
        for(int u:touched) pn_count[u]=0;
        if(b_first.empty()) continue;
        for(int x:b_first) ++row.b_counts[x%n];
        auto& cells=row.sum_cells[sum];
        for(int res=0;res<n;++res) {
            const u64 aa=row.a_counts[res],bb=row.b_counts[res];
            if(!bb) continue;
            cells.push_back({res,aa,bb});
            row.sum_c+=i128(aa)*bb;
            row.sum_b_off+=i128(bb)*(bb-1);
            if(bb==1) {
                row.sum_single+=aa;
                if(aa<=4) row.sum_single_small+=aa;
            }
        }
    }
}
static void same_mark_crossgap_ledger(int t,int p,bool dyadic,int n,bool legal,
                                      const std::vector<int>& a,const std::vector<int>& b,
                                      const std::vector<u64>& f,const std::vector<u64>& gap,
                                      const std::vector<std::vector<int>>& b_by_gap,
                                      i128 count_c,i128 both_routed_first,i128 both_routed_b) {
    // First regroup on the physically marked nonzero edge k.
    i128 c=0, c_raw_a_ge2=0,c_raw_b_ge2=0,c_raw_both_ge2=0,
        a_first=0,b_first=0,b_active=0;
    for(int k=-t;k<=t;++k) if(k && k%n==0) {
        const i128 aa=gap[t+k],bb=b_by_gap[t+k].size();
        c+=aa*bb;
        b_first+=bb*(bb-1);
        if(aa) b_active+=bb*(bb-1);
        if(aa>=2) c_raw_a_ge2+=aa*bb;
        if(bb>=2) c_raw_b_ge2+=aa*bb;
        if(aa>=2 && bb>=2) {
            c_raw_both_ge2+=aa*bb;
            a_first+=aa*(aa-1);
        }
    }
    assert(c==count_c && c_raw_both_ge2<=c_raw_a_ge2 && c_raw_both_ge2<=c_raw_b_ge2);
    assert(both_routed_first<=c_raw_both_ge2 && both_routed_b<=c_raw_b_ge2);
    assert(c_raw_both_ge2*c_raw_both_ge2<=4*a_first*b_active);
    // Second regroup after two DISTINCT mixed representations. The future
    // label n stays exactly on original k, while p is on the new edge h.
    const int hcap=t/p;
    std::vector<unsigned char> bf(hcap+1);
    for(int d:b) bf[d]=1;
    std::vector<u64> al(n),bl(n),gp_res(p);
    i128 d_again=0, d_rich=0,g_returned=0,e_returned=0,mixed_single_short=0,mixed_single_long=0;
    for(int j=1;j<=hcap;++j) {
        const int h=p*j;
        std::fill(al.begin(),al.end(),0);std::fill(bl.begin(),bl.end(),0);
        for(int x:a) {
            if(x+h>t) break;
            if(f[x+h]) ++al[x%n];
        }
        for(int d:b) {
            if(d+j>hcap) break;
            if(bf[d+j]) ++bl[(p*d)%n];
        }
        for(int r=0;r<n;++r) {
            const i128 aa=al[r],bb=bl[r],ab=2*aa*bb;
            d_again+=ab;
            g_returned+=2*aa*(aa-1);e_returned+=2*bb*(bb-1);
            if(aa>=2 && bb>=2) d_rich+=ab;
            if(aa==1)mixed_single_long+=ab;
            if(bb==1)mixed_single_short+=ab;
        }
    }
    assert(d_again==b_first);
    if(!b.empty() && n>b.back()-b.front())
        assert(d_rich==0 && e_returned==0 && mixed_single_short==d_again);
    assert(d_rich*d_rich<=4*g_returned*e_returned);
    i128 old_axis_swap=0;
    for(int k=n;k<=t;k+=n) {
        std::fill(gp_res.begin(),gp_res.end(),0);
        for(int x:a) {
            if(x+k>t) break;
            if(f[x+k]) ++gp_res[x%p];
        }
        for(u64 u:gp_res) old_axis_swap+=2*i128(u)*(u-1);
    }
    assert(old_axis_swap==g_returned);
    std::cout<<"MATCH_RAW_AXIS T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
        <<" p="<<p<<" n="<<n<<" legal_future="<<legal
        <<" C="<<dec(c)<<" raw_A_ge2="<<dec(c_raw_a_ge2)
        <<" raw_B_ge2="<<dec(c_raw_b_ge2)<<" raw_both_ge2="<<dec(c_raw_both_ge2)
        <<" raw_both_ge2_share="<<frac(c_raw_both_ge2,c)
        <<" dual_single_to_raw_B_ge2="<<dec(both_routed_b)
        <<" dual_single_to_raw_both_ge2="<<dec(both_routed_first)
        <<" B_nonself_raw="<<dec(b_first)<<" B_nonself_crossed="<<dec(d_again)
        <<" comparison_rich_both="<<dec(d_rich)
        <<" comparison_rich_share="<<frac(d_rich,d_again)
        <<" comparison_short_single="<<dec(mixed_single_short)
        <<" comparison_long_single="<<dec(mixed_single_long)
        <<" G_cross_axis_nonzero="<<dec(g_returned)
        <<" G_cross_axis_nonzero_swap="<<dec(old_axis_swap)
        <<" E_cross_short_nonzero="<<dec(e_returned)<<"\n";
}
static i64 reduce_rate(i64 x,i64 m) { x%=m; return x<0 ? x+m : x; }
static i64 inverse_rate(i64 x,i64 m) {
    i64 a=m,b=reduce_rate(x,m),v=0,w=1;
    while(b) { const i64 q=a/b,r=a%b; a=b;b=r; const i64 z=v-q*w;v=w;w=z; }
    assert(a==1);return reduce_rate(v,m);
}
static i64 actual_square_rate(int n,int conductor,int lhs,int rhs) {
    assert(std::gcd(n,lhs)==1&&std::gcd(n,rhs)==1&&lhs!=rhs&&(lhs-rhs)%n==0);
    const i64 M=i64(conductor)*conductor;
    i64 crt=0;
    int rest=conductor;
    // This separately reads each literal q^3 quotient; it does not construct
    // the local rate directly from the known short quotient j.
    for(int q=2;q<=rest;++q) if(rest%q==0) {
        rest/=q;assert(rest%q!=0);
        const i64 q2=i64(q)*q,q3=q2*q;
        const i64 q3quot=i64(lhs)*inverse_rate(rhs,q3)%q3;
        assert(q3quot>=1&&(q3quot-1)%q==0);
        const i64 r=(q3quot-1)/q*inverse_rate(n/q,q2)%q2;
        const i64 e=M/q2;
        crt=i64((i128(crt)+i128(r)*e*inverse_rate(e,q2))%M);
    }
    assert(crt==reduce_rate(i64((lhs-rhs)/n)*inverse_rate(rhs,M),M));
    return crt;
}
static std::pair<int,int> decode_rate_pair(i64 rate,i64 M,int max_j,int t,int sign) {
    assert(M>2*i64(max_j)*t && M>t && std::gcd(rate,M)==1);
    std::pair<int,int> answer{0,0};
    const i64 inv=inverse_rate(rate,M);
    for(int k=1;k<=max_j;++k) if(std::gcd(i64(k),M)==1) {
        const i64 x=reduce_rate(sign*i64(k)*inv,M);
        if(x>0&&x<=t&&std::gcd(i64(k),x)==1) {
            assert(answer.first==0);
            answer={sign*k,int(x)};
        }
    }
    assert(answer.first!=0);
    return answer;
}
struct PrimitiveDoubleRate {
    std::map<std::array<i64,3>,std::array<int,4>> high,low;
    i64 checked=0,primitive=0,positive=0,negative=0,low_aliases=0;
    i64 nonunit=0,zero_local_plane=0,primitive_subbank=0;
    std::map<int,std::vector<std::array<i64,5>>> same_j;
    i128 replay_joint_moment(int n) const {
        i128 full=0;
        for(const auto& entry:same_j) {
            const int j=entry.first; const auto& bucket=entry.second;
            const i64 B=std::gcd(i64(std::abs(j)),i64(n)*n);
            const i64 C=i64(n)*n/B;
            const i64 numerator=i64(i128(j/B)*(j/B)%C);
            std::map<std::array<i64,2>,i64> by_rate,by_product;
            for(const auto& u:bucket) for(const auto& v:bucket) {
                assert(u[4]==C&&v[4]==C);
                const std::array<i64,2> r{i64(i128(u[0])*v[0]%C),i64(i128(u[1])*v[1]%C)};
                const std::array<i64,2> x{i64(i128(u[2])*v[2]%C),i64(i128(u[3])*v[3]%C)};
                ++by_rate[r];++by_product[x];
            }
            assert(by_rate.size()==by_product.size());
            for(const auto& v:by_product) {
                const std::array<i64,2> r{i64(i128(numerator)*inverse_rate(v.first[0],C)%C),
                                          i64(i128(numerator)*inverse_rate(v.first[1],C)%C)};
                assert(by_rate.at(r)==v.second);
            }
            for(const auto& v:by_rate) full+=i128(v.second)*v.second;
        }
        return full;
    }
    void take(int t,bool dyadic,int n,int a,int b,int c,int x) {
        assert((a-x)%n==0&&a+b==x+c&&a!=x);
        if(n==1) return;
        const int j=(a-x)/n,D=n/std::gcd(n,std::abs(j));
        const int max_j=(dyadic ? (t-1)/2 : t-1)/n;
        const i64 M=i64(n)*n;
        if(M<=2*i64(max_j)*t||M<=t) return;
        const i64 r1=actual_square_rate(n,n,a,x),r2=actual_square_rate(n,n,c,b);
        const int sign=j>0 ? 1 : -1;
        const i64 H=std::gcd(r1,M),C=M/H;
        assert(H==std::gcd(r2,M)&&H==std::gcd(i64(std::abs(j)),M));
        assert(H<=max_j&&C>t);
        auto [j1,x1]=decode_rate_pair(r1/H,C,int(max_j/H),t,sign);
        auto [j2,b2]=decode_rate_pair(r2/H,C,int(max_j/H),t,sign);
        j1*=int(H);j2*=int(H);
        if(H>1) ++nonunit;
        int rest=n;
        for(int q=2;q<=rest;++q) if(rest%q==0) {
            rest/=q;
            if(H%(i64(q)*q)==0) { ++zero_local_plane;break; }
        }
        const i64 M_sub=i64(D)*D;
        if(M_sub>2*i64(max_j)*t&&M_sub>t) {
            const auto sub1=decode_rate_pair(actual_square_rate(n,D,a,x),M_sub,max_j,t,sign);
            const auto sub2=decode_rate_pair(actual_square_rate(n,D,c,b),M_sub,max_j,t,sign);
            assert(sub1.first==j1&&sub1.second==x1&&sub2.first==j2&&sub2.second==b2);
            ++primitive_subbank;
        }
        const int da=std::gcd(a,x),db=std::gcd(c,b),common=std::gcd(da,db);
        assert(j1==j/da&&x1==x/da&&j2==j/db&&b2==b/db);
        const int j0=sign*std::lcm(std::abs(j1),std::abs(j2));
        assert(j0==j/common);
        const int rx=x1*(j0/j1),rb=b2*(j0/j2);
        const std::array<int,4> word{rx+n*j0,rb,rb+n*j0,rx};
        assert((word==std::array<int,4>{a/common,b/common,c/common,x/common}));
        const auto hi=high.emplace(std::array<i64,3>{n,r1,r2},word);
        assert(hi.second||hi.first->second==word);
        const auto lo=low.emplace(std::array<i64,3>{n,r1%n,r2%n},word);
        low_aliases+=(!lo.second&&lo.first->second!=word);
        same_j[j].push_back({r1/H,r2/H,x,b,C});
        ++checked;primitive+=(common==1);positive+=(sign>0);negative+=(sign<0);
    }
};
static void matching_axis_ledger(const Sieve& sieve,int t,int p,int y,bool dyadic,
                                  const std::vector<int>& a,const std::vector<int>& b,
                                  const std::vector<u64>& f,const std::vector<u64>& gap,
                                  const std::vector<u64>& short_gap,i128 c3,i128 gp,u64 nold) {
    const int hcap=t/p;
    const auto next_p=std::upper_bound(sieve.primes.begin(),sieve.primes.end(),p);
    assert(sieve.primes.end()-next_p>=2);
    const int q=*next_p,r=*(next_p+1);
    assert(std::gcd(q,r)==1 && std::gcd(p,q*r)==1);
    constexpr std::array<int,7> limits{1,2,4,8,16,32,64};
    std::vector<MatchAxisRow> rows;
    for(int n:{1,q,r,q*r}) rows.emplace_back(n);
    // Two legitimate products and nearby legitimate prime controls.
    const bool test_alternate=(t==2048 && p==13) || (t==16384 && p==19);
    if(test_alternate) {
        assert(r<=y);
        for(auto& row:rows) row.alternate=(row.modulus==q || row.modulus==q*r);
    }
    // B pairs: from the new corner to an old corner with oriented gap h.
    std::vector<std::vector<int>> b_by_gap(2*t+1),b_by_sum;
    if(test_alternate) b_by_sum.resize(2*t+1);
    for(int d:b) for(int x:a) {
        const int new_root=p*d, hh=new_root-x;
        assert(hh && hh%p!=0);
        b_by_gap[t+hh].push_back(new_root);
        if(test_alternate) b_by_sum[new_root+x].push_back(new_root);
        // Completely independent horizontal-vs-vertical orientation:
        // the axis k=new-old is the one required to be divisible by n.
        const i128 old_gap_count=gap[t-hh];
        for(auto& row:rows) if(hh%row.modulus==0) row.independent+=old_gap_count;
    }
    if(test_alternate)
        for(auto& row:rows) if(row.alternate) build_sum_matching(row,t,p,a,f,b_by_sum);
    std::vector<i128> raw_both(rows.size()),raw_b(rows.size());
    std::vector<PrimitiveDoubleRate> rates(rows.size());
    std::vector<int> a_first;
    a_first.reserve(a.size());
    for(int hh=-t;hh<=t;++hh) {
        const auto& b_first=b_by_gap[t+hh];
        if(b_first.empty()) continue;
        assert(hh!=0);
        // A ordered pairs have the SAME true oriented h; first endpoints
        // a (old) and pd (new) must be aligned modulo the actual n.
        a_first.clear();
        const int min_first=std::max(1,1+hh),max_first=std::min(t,t+hh);
        for(auto it=std::lower_bound(a.begin(),a.end(),min_first);it!=a.end()&&*it<=max_first;++it)
            if(f[*it-hh]) a_first.push_back(*it);
        assert(a_first.size()==gap[t+hh]);
        for(auto& row:rows) {
            const int n=row.modulus;
            std::fill(row.a_counts.begin(),row.a_counts.end(),0);
            std::fill(row.b_counts.begin(),row.b_counts.end(),0);
            for(int x:a_first) ++row.a_counts[x%n];
            for(int x:b_first) {
                ++row.b_counts[x%n];
                if(row.alternate) row.b_root[x%n]=x;
            }
            for(int res=0;res<n;++res) {
                const u64 aa=row.a_counts[res],bb=row.b_counts[res];
                if(bb>1) row.b_off_all+=i128(bb)*(bb-1);
                if(!aa || !bb) continue;
                ++row.active_cells;
                row.c+=i128(aa)*bb;
                if(bb==1) {
                    ++row.single_cells; row.b1+=aa;
                    for(std::size_t i=0;i<limits.size();++i)
                        if(aa<=u64(limits[i])) row.k_cum[i]+=aa;
                } else {
                    ++row.multi_cells; row.b_ge2_error+=bb;
                    row.a_off_active_multi+=i128(aa)*(aa-1);
                    row.b_off_active_multi+=i128(bb)*(bb-1);
                }
            }
            if(row.alternate) for(int x:a_first) {
                const int residue=x%n;
                if(row.b_counts[residue]!=1) continue;
                ++row.h_single_iter;
                const bool h_small=row.a_counts[residue]<=4;
                if(h_small) ++row.h_single_small_iter;
                const int new_root=row.b_root[residue], old_b=new_root-hh, old_c=x-hh;
                const int sum=x+old_b;
                assert(old_b>=1 && old_b<=t && f[old_b] && old_c>=1 && old_c<=t && f[old_c]);
                assert(sum==new_root+old_c && sum>=2 && sum<=2*t);
                const auto& cells=row.sum_cells[sum];
                const auto cell=std::lower_bound(cells.begin(),cells.end(),residue,
                    [](const AltSumCell& cell0,int r0){return cell0.residue<r0;});
                assert(cell!=cells.end() && cell->residue==residue && cell->aa>0 && cell->bb>0);
                if(cell->bb!=1) continue;
                ++row.dual_single;
                const int k=new_root-x;
                assert(k!=0 && k%n==0);
                const auto row_idx=std::size_t(&row-rows.data());
                rates[row_idx].take(t,dyadic,n,x,old_b,old_c,new_root);
                if(b_by_gap[t+k].size()>=2) {
                    ++raw_b[row_idx];
                    if(gap[t+k]>=2) ++raw_both[row_idx];
                }
                const bool sum_small=cell->aa<=4;
                if(h_small) ++row.dual_h_small;
                if(sum_small) ++row.dual_sum_small;
                if(h_small && sum_small) ++row.dual_both_small;
            }
        }
    }
    for(auto& row:rows) {
        const int n=row.modulus;
        for(int k=p*n;k<=t;k+=p*n) row.donor_gpn+=2*i128(gap[t+k])*gap[t+k];
        for(int j=n;j<=hcap;j+=n) {
            row.b_off_reference+=2*i128(gap[t+p*j])*short_gap[hcap+j];
            row.donor_gpn_ref+=2*i128(gap[t+p*j])*gap[t+p*j];
        }
        assert(row.c==row.independent && row.c<=c3);
        if(n==1) assert(row.c==c3 && row.donor_gpn==gp-i128(nold)*nold);
        assert(row.donor_gpn==row.donor_gpn_ref && row.donor_gpn<=gp-i128(nold)*nold);
        assert(row.b_off_all==row.b_off_reference && row.b_off_active_multi<=row.b_off_all);
        assert(row.active_cells==row.single_cells+row.multi_cells && row.b1<=row.c);
        const i128 multi_minus_error=row.c-row.b1-row.b_ge2_error;
        assert(multi_minus_error>=0);
        // For B>=2, (A-1)B <= sqrt(2 A(A-1) B(B-1)), then true-cell
        // Cauchy. No inactive B contribution has been assigned to the error.
        assert(multi_minus_error*multi_minus_error<=2*row.a_off_active_multi*row.b_off_active_multi);
        std::cout<<"MATCH_AXIS T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
            <<" p="<<p<<" n="<<n<<" n_kind="<<(n==1 ? "unit" : n==q*r ? "product" : "prime")
            <<" all_modulus_primes_within_y="<<(n==1 || (n==q ? q<=y : r<=y))
            <<" C_n="<<dec(row.c)<<" C_n_independent="<<dec(row.independent)
            <<" match_B1="<<dec(row.b1);
        for(std::size_t i=0;i<limits.size();++i)
            std::cout<<" match_B1_A_le"<<limits[i]<<"="<<dec(row.k_cum[i])
                <<" match_lowA_share_le"<<limits[i]<<"="<<frac(row.k_cum[i],row.b1);
        std::cout<<" B_ge2_error="<<dec(row.b_ge2_error)
            <<" C_share="<<frac(row.c,c3)<<" match_B1_share="<<frac(row.b1,row.c)
            <<" B_ge2_error_share="<<frac(row.b_ge2_error,row.c)
            <<" active_cells="<<dec(row.active_cells)<<" B1_cells="<<dec(row.single_cells)
            <<" B_ge2_cells="<<dec(row.multi_cells)
            <<" A_off_active_multi="<<dec(row.a_off_active_multi)
            <<" B_off_active_multi="<<dec(row.b_off_active_multi)
            <<" B_off_all="<<dec(row.b_off_all)<<" G_p_n_off="<<dec(row.donor_gpn)
            <<" G_p_n_share="<<frac(row.donor_gpn,gp-i128(nold)*nold)
            <<" matching_over_G_p_n="<<frac(row.b1,row.donor_gpn)
            <<" nonzero_match_no_G="<<(row.b1>0 && row.donor_gpn==0)<<"\n";
        if(row.alternate) {
            const auto row_idx=std::size_t(&row-rows.data());
            same_mark_crossgap_ledger(t,p,dyadic,n,true,a,b,f,gap,b_by_gap,row.c,raw_both[row_idx],raw_b[row_idx]);
            assert(raw_b[row_idx]<=row.dual_single);
            const auto& rate=rates[row_idx];
            assert(rate.checked<=row.dual_single);
            if(n==q*r&&(t==2048 ? !dyadic : dyadic)) assert(rate.checked==row.dual_single);
            std::cout<<"MATCH_DOUBLE_RATE T="<<t<<" p="<<p<<" n="<<n
               <<" dyadic="<<dyadic<<" q3_readings="<<rate.checked
               <<" primitive="<<rate.primitive<<" positive="<<rate.positive
               <<" negative="<<rate.negative<<" effective_nonunit="<<rate.nonunit
               <<" all_zero_local_rate="<<rate.zero_local_plane<<" primitive_subbank="<<rate.primitive_subbank
               <<" normalized_distinct="<<rate.high.size()
               <<" q2_aliases="<<rate.low_aliases
               <<" exact_same_j_joint_moment="<<dec(rate.replay_joint_moment(n))<<"\n";
            assert(row.sum_c==row.c && row.sum_b_off==row.b_off_all);
            assert(row.sum_donor_gpn==row.donor_gpn);
            assert(row.h_single_iter==row.b1 && row.h_single_small_iter==row.k_cum[2]);
            assert(row.dual_single<=std::min(row.b1,row.sum_single));
            assert(row.dual_single>=row.b1+row.sum_single-row.c);
            assert(row.dual_h_small<=row.h_single_small_iter && row.dual_sum_small<=row.sum_single_small);
            assert(row.dual_both_small<=std::min(row.dual_h_small,row.dual_sum_small));
            std::cout<<"MATCH_ALTERNATE T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")
                <<" p="<<p<<" n="<<n<<" legal_future=1"
                <<" C_n="<<dec(row.c)<<" C_alt_sum="<<dec(row.sum_c)
                <<" h_single="<<dec(row.b1)<<" sum_single="<<dec(row.sum_single)
                <<" h_single_A_le4="<<dec(row.k_cum[2])<<" sum_single_A_le4="<<dec(row.sum_single_small)
                <<" both_single="<<dec(row.dual_single)
                <<" both_single_A_h_le4="<<dec(row.dual_h_small)
                <<" both_single_A_sum_le4="<<dec(row.dual_sum_small)
                <<" both_single_both_A_le4="<<dec(row.dual_both_small)
                <<" h_single_rescued_by_sum="<<dec(row.b1-row.dual_single)
                <<" sum_single_rescued_by_h="<<dec(row.sum_single-row.dual_single)
                <<" h_single_rescued_by_sum_share="<<frac(row.b1-row.dual_single,row.b1)
                <<" both_single_share_all="<<frac(row.dual_single,row.c)
                <<" B_off_difference="<<dec(row.b_off_all)<<" B_off_sum="<<dec(row.sum_b_off)
                <<" G_p_n_off_difference="<<dec(row.donor_gpn)<<" G_p_n_off_sum="<<dec(row.sum_donor_gpn)<<"\n";
        }
    }
}
static i128 run(const Sieve& sieve,int t,int p,int y,bool dyadic=false,i128 full_eo=0) {
    int h=t/p, lo=(dyadic ? h/2 : 0);
    // For dyadic mode, d>floor(T/(2p)) iff p*d>T/2. Both long and fourth
    // physical roots then lie in (T/2,T]; the present ledger does not impose parity.
    const auto a_full=sieve.stock(t,p),a=tail(a_full,dyadic ? t/2 : 0);
    const auto b_full=sieve.stock(h,p),b=tail(b_full,lo);
    u64 n=a.size(),m=b.size();
    if(dyadic) {
        assert(lo==(t/2)/p);
        for(int d:b) assert(t/2<p*d && p*d<=t);
    }
    auto f=indicator(a,t), rev=f; std::reverse(rev.begin(),rev.end());
    auto ss=conv(f,f,n);
    auto gap=conv(f,rev,n);
    auto triple=conv(ss,rev,u128(n)*n); // signed score H uses triple[t+H].
    auto tetra=conv(gap,gap,u128(n)*n*n); // signed score H uses tetra[2*t+H].
    assert(gap[t]==n && squared(ss)==squared(gap));
    i128 eo=squared(ss),es=energy_small(b_full,h,lo),ep=primitive(sieve,b_full,h,p,lo);
    auto bf=indicator(b,h), br=bf; std::reverse(br.begin(),br.end());
    auto bg=conv(bf,br,m); assert(squared(bg)==es);

    i128 c3=0, c2=0;
    for(int d:b) {
        c3+=triple[t+p*d];
        for(int c:a) c2+=ss[c+p*d];
    }
    assert(c3==c2);
    if(t<=2048) {
        i128 direct=0;
        for(int a0:a) for(int b0:a) for(int d:b) {
            int c=a0+b0-p*d;
            if(c>0 && c<=t) direct+=f[c];
        }
        assert(direct==c3);
    }
    i128 gp=0,gsp=0,bp=0,projected_cubic_l2sq=0;
    std::vector<u64> ap(2*h+1);
    for(int j=-h;j<=h;++j) {
        ap[h+j]=gap[t+p*j]; gp+=i128(ap[h+j])*ap[h+j];
        bp+=i128(ap[h+j])*bg[h+j]; // physical mixed gap, including j=0.
        if(j%p==0) gsp+=i128(bg[h+j])*bg[h+j];
    }
    for(int j=-h;j<=(2*t)/p;++j) projected_cubic_l2sq+=i128(triple[t+p*j])*triple[t+p*j];
    auto apsq=conv(ap,ap,u128(n)*n*n);
    i128 av=0,dp=0,dp_centered=0;
    for(int j=-h;j<=h;++j) {
        assert(tetra[2*t+p*j]>=apsq[2*h+j]);
        u64 v=tetra[2*t+p*j]-apsq[2*h+j];
        av+=i128(ap[h+j])*v; // Integral A V; V=P_p|F|^4-A^2.
        dp+=i128(bg[h+j])*tetra[2*t+p*j]; // Integral P_p|F|^4 times |F_short(p theta)|^2.
        dp_centered+=i128(bg[h+j])*v; // Integral V times |F_short(p theta)|^2.
    }
    assert(gp<=eo && gsp<=es && ep<=es);
    // Separate direct-Cauchy checks, with integer arithmetic throughout.
    assert(c3*c3<=projected_cubic_l2sq*m);
    assert(projected_cubic_l2sq<=av);
    const i128 bp_diagonal=i128(n)*m;
    assert(bp>=bp_diagonal && bp*bp<=gp*es);
    // P_p F=0 because <p-smooth positive roots are p-units. Subtracting
    // P_p |F|^2 from |F|^2 therefore leaves C_p unchanged. The two L2
    // squared factors of the resulting Cauchy bound are E_old-G_p and B_p.
    assert(c3*c3<=(eo-gp)*bp);

    std::vector<int> future;
    if(!dyadic) for(int q:sieve.primes) if(q>p && q<=y && 2*q<=3*p) future.push_back(q);
    i128 donor=0,ef=0;
    int future_h=0;
    if(!future.empty()) {
        int q0=future.back(); future_h=q0*h;
        donor=i128(future.size())*es;
        auto fa=sieve.stock(future_h,q0+1);
        auto fi=indicator(fa,future_h);
        ef=squared(conv(fi,fi,fa.size()));
        // Distinct q lifts are disjoint by their unique prime above p.
        assert(donor<=ef);
        for(int q:future) for(int d:b)
            assert(q*d<=future_h && sieve.lp[q*d]==q && q*d%q==0);
    }
    long double e=static_cast<long double>(eo), e_short=static_cast<long double>(es);
    long double den=std::pow(e,.75L)*std::pow(e_short,.25L), g=static_cast<long double>(gp)/e;
    const long double bp_ld=static_cast<long double>(bp);
    const long double center_22=std::sqrt(static_cast<long double>(eo-gp)*bp_ld);
    assert(bp_ld>0 && den>0);
    std::cout<<std::setprecision(11)
        <<"T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")<<" p="<<p<<" y_floor="<<y<<" N="<<n<<" Nshort="<<m
        <<" C_p="<<dec(c3)<<" E_old="<<dec(eo)<<" E_short="<<dec(es)
        <<" E_primitive_short="<<dec(ep)
        <<" G_p="<<dec(gp)<<" G_short_p="<<dec(gsp)
        <<" B_p="<<dec(bp)<<" B_p_diagonal="<<dec(bp_diagonal)
        <<" B_p_offdiagonal="<<dec(bp-bp_diagonal)
        <<" centered_22_upper="<<center_22<<" centered_22_over_holder="<<center_22/den
        <<" C_over_centered_22="<<(center_22 ? static_cast<long double>(c3)/center_22 : 0)
        <<" D_p="<<dec(dp)<<" D_p_centered="<<dec(dp_centered)
        <<" D_orbit_AV="<<dec(av)<<" cubic_projection_L2_sq="<<dec(projected_cubic_l2sq)
        <<" ratio="<<static_cast<long double>(c3)/den
        <<" p_power_fit="<<(c3 ? -std::log(static_cast<long double>(c3)/den)/std::log(p) : 0)
        <<" centered_ratio_bound="<<std::pow(g,.25L)*std::sqrt(1-g)
        <<" primitive_short_fraction="<<static_cast<long double>(ep)/e_short
        <<" future_count="<<future.size()<<" future_height="<<future_h
        <<" reservoir_donor_count="<<dec(donor)<<" reservoir_future_energy="<<dec(ef)
        <<" reservoir_utilization="<<(ef?static_cast<long double>(donor)/static_cast<long double>(ef):0)
        <<" reservoir_norm_ceiling="<<(future.empty()?0:std::pow(static_cast<long double>(future.size()),-.25L))<<"\n";
    assert(!dyadic || full_eo>=eo);
    gcd_ledger(sieve,t,p,dyadic,a_full,b,b_full,gap,dyadic ? full_eo : eo,ep,bp-bp_diagonal);
    orthogonal_gap_ledger(sieve,t,p,y,dyadic,a,b,f,bf,ap,bg,bp,gp,es);
    if(t<=16384) matching_axis_ledger(sieve,t,p,y,dyadic,a,b,f,gap,bg,c3,gp,n);
    for(int q:sieve.primes) if(2*q>=p && q<p) {
        std::vector<int> bq;
        i128 cq=0,cq_independent=0,mixed_q_gap=0,long_q_gap=0,short_q_gap=0;
        for(int d:b) if(d%q==0) {
            bq.push_back(d); cq+=triple[t+p*d];
            for(int c:a) cq_independent+=ss[c+p*d];
            assert(sieve.lp[d/q]<p);
        }
        assert(cq==cq_independent && cq<=c3 && bq.size()<=m);
        for(int j=-h;j<=h;++j) if(j%q==0) {
            mixed_q_gap+=i128(ap[h+j])*bg[h+j];
            long_q_gap+=i128(ap[h+j])*ap[h+j];
            short_q_gap+=i128(bg[h+j])*bg[h+j];
        }
        // Distinguish a divisible gap from both short endpoints divisible.
        const auto bqf=indicator(bq,h);
        auto bqr=bqf; std::reverse(bqr.begin(),bqr.end());
        const auto bqg=conv(bqf,bqr,bq.size());
        i128 mixed_q_endpoints=0;
        for(int j=-h;j<=h;++j) {
            if(j%q!=0) assert(bqg[h+j]==0);
            mixed_q_endpoints+=i128(ap[h+j])*bqg[h+j];
        }
        const i128 qdiag=i128(n)*bq.size();
        assert(qdiag<=mixed_q_endpoints && mixed_q_endpoints<=mixed_q_gap);
        assert(bp_diagonal<=mixed_q_gap && mixed_q_gap<=bp);
        assert(long_q_gap<=gp && short_q_gap<=es);
        assert(cq*cq<=(eo-gp)*mixed_q_endpoints);
        auto fraction=[](i128 a0,i128 b0) {
            return b0 ? static_cast<long double>(a0)/static_cast<long double>(b0) : 0;
        };
        std::cout<<"MARGINAL T="<<t<<" mode="<<(dyadic ? "dyadic" : "full")<<" p="<<p<<" q="<<q
            <<" C_p_q_div_d="<<dec(cq)<<" N_q_div_d="<<bq.size()
            <<" density_word="<<fraction(cq,c3)<<" density_short="<<fraction(bq.size(),m)
            <<" word_over_short="<<fraction(cq*m,c3*bq.size())
            <<" G_long_pq="<<dec(long_q_gap)<<" G_short_q="<<dec(short_q_gap)
            <<" B_p_q_div_gap="<<dec(mixed_q_gap)
            <<" B_p_q_div_gap_off="<<dec(mixed_q_gap-bp_diagonal)
            <<" B_p_q_div_both_endpoints="<<dec(mixed_q_endpoints)
            <<" B_p_q_div_both_endpoints_off="<<dec(mixed_q_endpoints-qdiag)
            <<" off_share_long_gap="<<fraction(long_q_gap-i128(n)*n,gp-i128(n)*n)
            <<" off_share_short_gap="<<fraction(short_q_gap-i128(m)*m,es-i128(m)*m)
            <<" off_share_mixed_gap="<<fraction(mixed_q_gap-bp_diagonal,bp-bp_diagonal)
            <<" off_share_mixed_q_both_endpoints="<<fraction(mixed_q_endpoints-qdiag,bp-bp_diagonal)
            <<"\n";
    }
    return eo;
}
static void mixed_level_exact_readings(const Sieve& sieve) {
    const int T=1<<20,p=19,n=23*29*31,short_j=23,k=n*short_j;
    const int y=int(std::pow(std::log(static_cast<long double>(T)),1.5L));
    assert(y>=31 && int(sieve.lp.size())>T);
    std::vector<int> mixed,old;
    for(int z=1;z+k<=T;++z) if(sieve.lp[z+k]<p) {
        if(z%p==0&&sieve.lp[z/p]<p) mixed.push_back(z);
        if(sieve.lp[z]<p) old.push_back(z);
    }
    assert(mixed.size()==1&&old.size()==5);
    PrimitiveDoubleRate genuine;
    for(int x:mixed) for(int b:old) genuine.take(T,false,n,x+k,b,b+k,x);
    assert(genuine.checked==5&&genuine.nonunit==5&&genuine.zero_local_plane==0);
    const int n2=11*13*17*19,k2=n2*11*11;
    // Exact synthetic arithmetic test for a fully zero local rate mod 11^2
    // after division by n2. No smoothness is asserted for these endpoints.
    PrimitiveDoubleRate synthetic;
    synthetic.take(k2+50,false,n2,k2+7,2,k2+2,7);
    assert(synthetic.checked==1&&synthetic.nonunit==1&&synthetic.zero_local_plane==1);
    std::cout<<"MATCH_MIXED_LEVEL T="<<T<<" p="<<p<<" n="<<n<<" short_j="<<short_j
             <<" genuine_mixed_pairs="<<mixed.size()<<" genuine_old_pairs="<<old.size()
             <<" genuine_words="<<genuine.checked<<" genuine_effective_nonunit="<<genuine.nonunit
             <<" genuine_primitive_subbank="<<genuine.primitive_subbank
             <<" synthetic_zero_local_only="<<synthetic.zero_local_plane
             <<" genuine_exact_same_j_moment="<<dec(genuine.replay_joint_moment(n))<<"\n";
}
int main() {
    constexpr int largest=1<<17;
    Sieve sieve(8*largest);
    for(int exp:{11,14,17}) {
        int t=1<<exp, y=int(std::pow(std::log(static_cast<long double>(t)),1.5L));
        auto it=std::upper_bound(sieve.primes.begin(),sieve.primes.end(),y);
        for(int j=1;j<=3;++j) {
            const auto full_eo=run(sieve,t,*(it-j),y);
            run(sieve,t,*(it-j),y,true,full_eo);
        }
    }
    mixed_level_exact_readings(sieve);
    std::cout<<"PASS: 18 exact cutoff cases; 48 matching-axis ledgers, 8 same-word alternate-sum audits, 8 exact raw-gap alternate comparisons, and primitive double-rate reconstruction with exact mixed moments.\n";
}
