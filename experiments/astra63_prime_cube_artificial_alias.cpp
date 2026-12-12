#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <complex>
#include <cstdint>
#include <iostream>
#include <numeric>
#include <random>
#include <tuple>
#include <vector>
using I=long long;
using C=std::complex<long double>;
const long double tau=2*acosl(-1);
I mod(I v,I q){return (v%q+q)%q;}
I cube(I x){return x*x*x;}
I diagonal(I n){return 24*n*n*n*n-72*n*n*n+82*n*n-33*n;}
C ep(I x,I q){long double t=tau*mod(x,q)/q;return {cosl(t),sinl(t)};}
C fs(const std::vector<I>& s,I a,I q){C ret=0;for(I x:s)ret+=ep(mod(x,q)*a,q);return ret;}

void one(I p,unsigned seed){
    assert(p%3==2);
    I q=p*p*p,W=q/(4*(I)ceill(powl(p,0.2L)));  // Shrinking arc, fixed finite calibration.
    std::vector<I> roots={p,1}, scores;
    std::vector<std::vector<I>> choices(p);
    I min_candidates=p,max_candidates=0;
    std::mt19937 rng(seed);
    for(I r=2;r<p;++r){
        for(I t=(r==2?(p+1)/2:0);t<p;++t){
            I x=r+p*t,v=mod(cube(x),q);
            if(std::min(v,q-v)<=W) choices[r].push_back(x);
        }
        assert(!choices[r].empty());
        I nc=choices[r].size();
        min_candidates=std::min(min_candidates,nc);max_candidates=std::max(max_candidates,nc);
        roots.push_back(choices[r][std::uniform_int_distribution<I>(0,nc-1)(rng)]);
    }
    assert((I)roots.size()==p && *std::max_element(roots.begin(),roots.end())>=p*p/2);
    I g=0;
    for(I r=0;r<p;++r){assert(mod(roots[r],p)==r);g=std::gcd(g,roots[r]);}
    assert(g==1);
    for(I x:roots){I c=cube(x),v=mod(c,q);assert(std::min(v,q-v)<=W);scores.push_back(c);}
    std::vector<I> pairs;
    for(I x:scores)for(I y:scores) pairs.push_back(x+y);
    std::vector<I> delta, fourth(q);
    delta.reserve(p*p*p*p);
    for(I x:pairs)for(I y:pairs){delta.push_back(x-y);++fourth[mod(x+y,q)];}
    std::sort(delta.begin(),delta.end());
    std::vector<I> alias(q),angle(q);
    I real_T=0;
    for(size_t j=0,k=0;j<delta.size();j=k){
        k=j+1;while(k<delta.size()&&delta[k]==delta[j])++k;
        I r=k-j, v=mod(delta[j],q);
        real_T+=r*r;angle[v]+=r*r;alias[v]+=r;
    }
    I grid1=0,grid2=0,support=0;
    for(I v=0;v<q;++v){grid1+=alias[v]*alias[v];grid2+=fourth[v]*fourth[v];support+=fourth[v]>0;}
    assert(grid1==grid2&&grid1>=real_T&&support<=8*W+1);
    assert(grid1>real_T && real_T>=diagonal(p));
    using Q = std::tuple<I,I,uint64_t>;
    std::vector<Q> exact_quad;
    assert(p<64);
    for(I i=0;i<p;++i)for(I j=i+1;j<p;++j)for(I k=j+1;k<p;++k)for(I l=k+1;l<p;++l){
        I z=scores[i]+scores[j]+scores[k]+scores[l];
        exact_quad.emplace_back(mod(z,q),z,(1ULL<<i)|(1ULL<<j)|(1ULL<<k)|(1ULL<<l));
    }
    std::sort(exact_quad.begin(),exact_quad.end());
    I proper_fake=0,proper_real=0,witness_left=0,witness_right=0;
    for(size_t i=0;i<exact_quad.size();++i)for(size_t j=i+1;j<exact_quad.size();++j){
        auto [ri,xi,mi]=exact_quad[i];
        auto [rj,xj,mj]=exact_quad[j];
        if(ri!=rj)break;
        if(mi&mj)continue;
        if(xi!=xj){
            assert(mod(xi-xj,q)==0);
            proper_fake+=1152;
            if(!witness_left){witness_left=xi;witness_right=xj;}
        } else proper_real+=1152;
    }
    assert(proper_fake>0 && proper_fake<=grid1-real_T && proper_real<=real_T-diagonal(p));
    std::cout<<"proper p="<<p<<" eight_distinct_fake_mod_alias="<<proper_fake<<" eight_distinct_true="<<proper_real
             <<" witness_four_scores="<<witness_left<<','<<witness_right<<" witness_delta_over_p3="<<(witness_right-witness_left)/q<<"\n";
    auto evalH=[&](I k){C ret=0;for(I d=0;d<q;++d) if(angle[d])ret+=(long double)angle[d]*ep(d*k,q);assert(fabsl(ret.imag())<1e-5L*real_T);return ret.real();};
    long double central=evalH(1),lowF=0,deepF=0;
    for(I b=1;b<p*p;++b){lowF=std::max(lowF,std::abs(fs(scores,b,p*p)));deepF=std::max(deepF,std::abs(fs(scores,1+b*p,q)));}
    for(I b=1;b<p;++b) assert(std::abs(fs(scores,b,p))<1e-7L);
    auto model=[&](I a){auto f=std::norm(fs(scores,a,q));return 4.0L*p*p*p*p+16.0L*p*p*f+4.0L*f*f;};
    for(I a:{I(0),I(1),p,p*p,p*p+1}) {
        long double dif=fabsl(evalH(a)-model(a));
        assert(dif<=real_T-diagonal(p)+400*p*p*p);
    }
    std::cout<<"p="<<p<<" candidate_min_max="<<min_candidates<<','<<max_candidates
       <<" true_diagonal="<<diagonal(p)<<" true_nonpermutation="<<real_T-diagonal(p)
       <<" true_T="<<real_T<<" modular_T="<<grid1<<" artificial_alias="<<grid1-real_T
       <<" four_sum_cyclic_support="<<support<<" arc="<<(double)W/q
       <<" H_d_over_T="<<(double)(central/real_T)<<" max_shallow_F_over_n="<<(double)(lowF/p)
       <<" max_shifted_shallow_F_over_n="<<(double)(deepF/p)<<"\n";
}
int main(){
    one(23,623);
    one(41,641);
    one(59,659);
    std::cout<<"EXACT_PRIME_CUBE_ARTIFICIAL_ALIAS_CHECKS_PASS\n";
}
