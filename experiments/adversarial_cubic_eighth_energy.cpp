// Exact finite eighth-energy search. Compile: c++ -O3 -std=c++17 <file> -o /tmp/cube-e8
// Run: /tmp/cube-e8 [proposals per chain=1800]. No external libraries.
#include <algorithm>
#include <array>
#include <cassert>
#include <cmath>
#include <cstdint>
#include <cstdlib>
#include <iomanip>
#include <iostream>
#include <map>
#include <numeric>
#include <random>
#include <set>
#include <string>
#include <unordered_map>
#include <vector>
using I = std::int64_t;
using Mask = std::uint32_t;
using V = std::vector<int>;
static I cube(int x) { return I(x)*x*x; }
struct Quad {
    std::array<int,4> at;
    int multiplicity;
    Mask bits;
    bool distinct;
};
struct Design {
    int n;
    std::vector<Quad> quads;
    std::vector<std::vector<std::pair<int,int>>> reverse;
    I diagonal = 0;
    explicit Design(int n_) : n(n_), reverse(n) {
        for (int a=0;a<n;++a) for(int b=a;b<n;++b)
        for (int c=b;c<n;++c) for(int d=c;d<n;++d) {
            std::array<int,4> at{a,b,c,d};
            int weight=24;
            Mask mask=0;
            auto index=int(quads.size());
            for(int i=0,j;i<4;i=j) {
                j=i+1;while(j<4 && at[j]==at[i])++j;
                static constexpr int factorial[]={1,1,2,6,24};
                weight/=factorial[j-i];
                reverse[at[i]].push_back({index,j-i});
                mask|=Mask(1)<<at[i];
            }
            quads.push_back({at,weight,mask,a<b&&b<c&&c<d});
            diagonal+=I(weight)*weight;
        }
    }
};
struct State {
    const Design& d;
    V roots;
    std::vector<I> score;
    std::unordered_map<I,I> counts;
    std::unordered_map<I,std::vector<Mask>> all_distinct;
    I total=0, disjoint8=0;
    State(const Design& d_, V a) : d(d_), roots(std::move(a)), score(d.quads.size()) {
        counts.reserve(d.quads.size()*2);
        all_distinct.reserve(d.quads.size()*2);
        for(unsigned i=0;i<d.quads.size();i++){
            for(int j:d.quads[i].at)score[i]+=cube(roots[j]);
            insert(i);
        }
    }
    void insert(int i) {
        const auto &q=d.quads[i];
        auto &w=counts[score[i]];
        total+=2*w*q.multiplicity+I(q.multiplicity)*q.multiplicity;
        w+=q.multiplicity;
        if(!q.distinct)return;
        auto &ls=all_distinct[score[i]];
        for(Mask s:ls) if((s&q.bits)==0)disjoint8+=1152;
        ls.push_back(q.bits);
    }
    void erase(int i) {
        const auto &q=d.quads[i];
        auto it=counts.find(score[i]);
        auto w=it->second;
        total-=2*w*q.multiplicity-I(q.multiplicity)*q.multiplicity;
        if(w==q.multiplicity)counts.erase(it);
        else it->second-=q.multiplicity;
        if(!q.distinct)return;
        auto kt=all_distinct.find(score[i]);
        auto &ls=kt->second;
        unsigned found=0;
        for(unsigned j=0;j<ls.size();++j){
            if(ls[j]==q.bits)found=j;
            if((ls[j]&q.bits)==0)disjoint8-=1152;
        }
        assert(ls[found]==q.bits);
        ls[found]=ls.back();ls.pop_back();
        if(ls.empty()) all_distinct.erase(kt);
    }
    void replace(int idx,int x) {
        I delta=cube(x)-cube(roots[idx]);
        for(auto [q,m]:d.reverse[idx])erase(q);
        roots[idx]=x;
        for(auto [q,m]:d.reverse[idx]){score[q]+=delta*m;insert(q);}
    }
};
struct Metrics { I total, disjoint, no_common; std::array<I,5> core; };
// Exact carry-over checkable by padding the common multiset. For each
// fully-distinct ordered 3-vs-3 core, k=3 receives factor 16(n-3).
// For each fully-distinct ordered 2-vs-2 core, k=2 receives
// 144 * (((n-2)^2-(n-3))/2 + n/4-2/3) = 72n^2-324n+408.
// Reservations already occupied by core roots are weighted by the extra
// factorial denominators, which is why naive n or n^2 padding is not exact.
static Metrics verify(const Design& d,const V& a) {
    std::vector<std::pair<I,int>> rows;
    for(unsigned i=0;i<d.quads.size();++i){
        I s=0;for(int j:d.quads[i].at)s+=cube(a[j]);
        rows.push_back({s,i});
    }
    std::sort(rows.begin(),rows.end());
    Metrics z{};
    for(unsigned i=0,j=0;i<rows.size();i=j){
        for(j=i+1;j<rows.size()&&rows[j].first==rows[i].first;++j){}
        for(unsigned u=i;u<j;++u)for(unsigned v=i;v<j;++v){
            const auto &q=d.quads[rows[u].second],&r=d.quads[rows[v].second];
            I w=I(q.multiplicity)*r.multiplicity;
            int k=0,l=0,shared=0;
            while(k<4&&l<4){
                if(q.at[k]==r.at[l]){++k;++l;++shared;}
                else if(q.at[k]<r.at[l])++k;
                else ++l;
            }
            z.total+=w;z.core[4-shared]+=w;
            if(!shared){
                z.no_common+=w;
                if(q.distinct&&r.distinct)z.disjoint+=w;
            }
        }
    }
    assert(z.core[0]==d.diagonal&&z.core[1]==0);
    return z;
}
static int complete_ap(const V& a, int M) {
    std::vector<bool> has(M+1);
    for(int x:a)has[x]=true;
    int best=1;
    for(int x:a)for(int y:a)if(x<y){
        int d=y-x,k=2;
        for(int z=y+d;z<=M&&has[z];z+=d)++k;
        best=std::max(best,k);
    }
    return best;
}
struct Cover{int one,two;};
static Cover ap_cover(V a,int M){
    // Largest union of 1 or 2 APs of at most 2n terms each, holes allowed.
    std::sort(a.begin(),a.end());
    int n=a.size(),ones=1;
    std::set<Mask> windows;
    for(int d=1;d<=M;++d)for(int i=0;i<n;++i){
        Mask s=Mask(1)<<i;
        for(int j=i+1;j<n && a[j]-a[i]<=(2*n-1)*d;++j)
            if((a[j]-a[i])%d==0)s|=Mask(1)<<j;
        windows.insert(s);
        ones=std::max(ones,__builtin_popcount(s));
    }
    int twos=ones;
    for(Mask u:windows)for(Mask v:windows){
        twos=std::max(twos,__builtin_popcount(u|v));
        if(twos==n)return{ones,twos};
    }
    return {ones,twos};
}
static void report(const Design& d,int M,const std::string& name,V a){
    std::sort(a.begin(),a.end());
    auto z=verify(d,a);auto c=ap_cover(a,M);
    std::cout<<d.n<<" "<<M<<" "<<name<<" "<<z.total<<" "<<d.diagonal<<" "
      <<z.core[2]<<" "<<z.core[3]<<" "<<z.core[4]<<" "<<z.disjoint<<" "
      <<complete_ap(a,M)<<" "<<c.one<<" "<<c.two<<" :";
    for(int x:a)std::cout<<" "<<x;
    std::cout<<"\n";
}
static V random_set(int n,int M,std::mt19937_64 &rng){
    V a;
    while((int)a.size()<n){
        int x=1+rng()%M;
        if(std::find(a.begin(),a.end(),x)==a.end())a.push_back(x);
    }
    return a;
}
static bool prime(int n){
    if(n<2)return false;
    for(int d=2;d*d<=n;++d)if(n%d==0)return false;
    return true;
}
static V inverse_cube(int n,int M){
    int p=M;while(p%3!=2||!prime(p))--p;
    V a;
    for(int x=1;x<p;++x){
        auto y=cube(x)%p;
        if(y>=1&&y<=n)a.push_back(x);
    }
    assert((int)a.size()==n);
    return a;
}
static bool cap_one_short_ap(V a,int cap,int M){
    // For >cap points, step <= (M-1)/cap. Every relevant window can
    // start at one of its covered roots.
    std::sort(a.begin(),a.end());
    int n=a.size();
    for(int d=1;d*cap<M;++d)for(int i=0;i+cap<n;++i){
        int found=1;
        for(int j=i+1;j<n&&a[j]-a[i]<=(2*n-1)*d;++j)
            if((a[j]-a[i])%d==0&&++found>cap)return false;
    }
    return true;
}
static V start_dense_no5(int n,std::mt19937_64& r){
    V candidates(3*n);
    std::iota(candidates.begin(),candidates.end(),1);
    for(int trial=0;trial<100;++trial){
        V a;
        std::shuffle(candidates.begin(),candidates.end(),r);
        for(int x:candidates){
            a.push_back(x);
            if(complete_ap(a,3*n)>4)a.pop_back();
            if((int)a.size()==n)return a;
        }
    }
    std::abort();
}
static V start_anti_cover(int n,int M,std::mt19937_64& r){
    int cap=n/2+2;
    for(int trial=0;trial<100;++trial){
        auto a=random_set(n,std::min(M,5*n),r);
        if(cap_one_short_ap(a,cap,M))return a;
    }
    std::abort();
}
static V anneal(const Design& d,int M,V initial,int steps,int mode,unsigned seed){
    // mode 0: all nonpermutation collisions. mode 1: 8-distinct.
    // mode 2: 8-distinct, no complete AP longer than 4.
    // mode 3: 8-distinct, at most n/2+2 roots in one AP with at most 2n terms.
    assert(mode!=2||complete_ap(initial,M)<=4);
    assert(mode!=3||cap_one_short_ap(initial,d.n/2+2,M));
    State s(d,initial);
    std::mt19937_64 r(seed);
    auto key=[&](){return mode?s.disjoint8:s.total-d.diagonal;};
    auto best=key();V result=s.roots;
    const double unit=mode?1152.:1000.;
    const double hot=std::max(unit*2.,key()*.01);
    for(int j=0;j<steps;++j){
        int i=r()%d.n, x=s.roots[i], y=0;
        switch(r()%5){
          case 0:y=1+r()%M;break;
          case 1:y=x+int(r()%17)-8;break;
          case 2:y=2*s.roots[r()%d.n]-s.roots[r()%d.n];break;
          case 3:y=s.roots[r()%d.n]+int(r()%21)-10;break;
          case 4:y=x+s.roots[r()%d.n]-s.roots[r()%d.n];break;
        }
        if(y<1||y>M||std::find(s.roots.begin(),s.roots.end(),y)!=s.roots.end())continue;
        if(mode==2||mode==3){
            V candidate=s.roots;candidate[i]=y;
            if(mode==2&&complete_ap(candidate,M)>4)continue;
            if(mode==3&&!cap_one_short_ap(candidate,d.n/2+2,M))continue;
        }
        I previous=key();
        s.replace(i,y);
        I next=key();
        const double t=unit*.25+hot*(steps-j)*(steps-j)/(double(steps)*steps);
        if(next<previous && std::generate_canonical<double,53>(r)>std::exp((next-previous)/t))
            s.replace(i,x);
        else if(next>best){best=next;result=s.roots;}
        if(j%701==0){
            auto z=verify(d,s.roots);
            assert(z.total==s.total&&z.disjoint==s.disjoint8);
        }
    }
    assert((mode?verify(d,result).disjoint:verify(d,result).total-d.diagonal)==best);
    return result;
}
static void exact_affine(int M,V a){
    // Exhaust all rational shifts t>0 of this affine shape whose primitive
    // integer realization fits [1,M].  For a fixed disjoint pair of index
    // four-sets, the true equality is 3H1*t*t+3H2*t+H3=0.
    std::sort(a.begin(),a.end());
    assert(a.size()>=8&&a.size()<=32&&a.front()>=1&&a.back()<=M&&M<=4096);
    assert(std::adjacent_find(a.begin(),a.end())==a.end());
    int start=a.front(), d=0;
    for(int x:a)d=std::gcd(d,x-start);
    assert(d>0);
    for(int &x:a)x=(x-start)/d;
    Design design(a.size());
    struct Q{Mask m; I s1,s2,s3;};
    std::vector<Q> q;
    for(const Quad& t:design.quads)if(t.distinct){
        Q u{t.bits,0,0,0};
        for(int j:t.at){ I x=a[j];u.s1+=x;u.s2+=x*x;u.s3+=x*x*x; }
        q.push_back(u);
    }
    std::map<std::pair<I,I>,I> count;
    I common=0;
    auto add=[&](I r,I d_){
        if(!r||!d_||(r>0)!=(d_>0))return;
        r=std::abs(r);d_=std::abs(d_);
        I h=std::gcd(r,d_);
        r/=h;d_/=h;
        if(r+d_*a.back()<=M)++count[{r,d_}];
    };
    std::array<bool,64> sq{};
    for(int i=0;i<64;++i)sq[i*i%64]=true;
    for(unsigned i=0;i<q.size();++i)for(unsigned j=0;j<i;++j){
        if(q[i].m&q[j].m)continue;
        I a_=3*(q[i].s1-q[j].s1),b_=3*(q[i].s2-q[j].s2),c=q[i].s3-q[j].s3;
        if(!a_){
            if(b_)add(-c,b_);
            else if(!c)++common;
            continue;
        }
        if((a_>0&&b_>=0&&c>=0)||(a_<0&&b_<=0&&c<=0))continue;
        I disc=b_*b_-4*a_*c;
        if(disc<0||!sq[disc%64])continue;
        I h=std::llround(std::sqrt((long double)disc));
        if(h*h!=disc)continue;
        add(-b_+h,2*a_);
        if(h)add(-b_-h,2*a_);
    }
    auto k=std::gcd(start,d);
    auto k0=std::make_pair(I(start/k),I(d/k));
    std::cout<<"span "<<a.back()<<" initial_t "<<k0.first<<"/"<<k0.second
             <<" initial_E8distinct "<<1152*(common+count[k0])
             <<" all_offsets_base "<<1152*common<<"\n";
    I best=0;for(auto &z:count)best=std::max(best,z.second);
    if(!best){std::cout<<"all admissible offsets tie at "<<1152*common<<"\n";return;}
    for(auto &z:count)if(z.second==best)
      std::cout<<"max "<<1152*(common+best)<<" at t="
               <<z.first.first<<"/"<<z.first.second<<"\n";
}
int main(int argc,char**argv){
    if(argc>3&&std::string(argv[1])=="--affine-shape"){
        V a;
        for(int i=3;i<argc;++i)a.push_back(std::atoi(argv[i]));
        exact_affine(std::atoi(argv[2]),std::move(a));
        return 0;
    }
    int steps=(argc>1?std::atoi(argv[1]):1800);
    assert(steps>=0);
    std::cout<<"n M family total perm_diag cancel2_core cancel1_core no_overlap eight_dist max_complete_AP AP2n1 AP2n2 : roots\n";
    for(int n:{16,24,32}){
      int M=n*n;
      Design d(n);
      V dense,scaled,shifted,packed,clusters,lattice,multiscale;
      for(int i=0;i<n;++i){
        dense.push_back(i+1); scaled.push_back(n*(i+1));
        shifted.push_back(1+n*i); packed.push_back(M/2+i);
        int j=i%(n/4),k=i/(n/4);
        clusters.push_back(1+(M/5)*k+j);
        lattice.push_back(1+(M/5)*k+3*j);
        multiscale.push_back(i<n/2?i+1:2*n*(i-n/2+1));
      }
      auto inv=inverse_cube(n,M);
      for(auto item:std::vector<std::pair<std::string,V>>{
          {"dense",dense},{"scaled_AP",scaled},{"shifted_AP",shifted},
          {"translated_cluster",packed},{"four_clusters",clusters},{"rank2_clusters",lattice},
          {"small_and_scaled",multiscale},{"inverse_cube_AP",inv}})
          report(d,M,item.first,item.second);
      assert(verify(d,dense).total==verify(d,scaled).total);
      std::mt19937_64 random(4036+n);
      V rb, median;
      std::vector<std::pair<I,V>> samples;
      for(int t=0;t<12;++t){auto a=random_set(n,M,random);samples.push_back({verify(d,a).disjoint,a});}
      std::sort(samples.begin(),samples.end());
      median=samples[5].second;rb=samples.back().second;
      report(d,M,"random_median_12",median);report(d,M,"random_best_12",rb);
      report(d,M,"climb_total_random",anneal(d,M,rb,steps,0,123+n));
      report(d,M,"climb_total_AP",anneal(d,M,scaled,steps,0,313+n));
      report(d,M,"climb_8distinct_AP",anneal(d,M,scaled,steps,1,439+n));
      if(complete_ap(rb,M)>4)rb=start_dense_no5(n,random);
      report(d,M,"climb_8distinct_no5AP",anneal(d,M,rb,steps,2,619+n));
      if(n>=24){
          V dense_no5=start_dense_no5(n,random), anti=start_anti_cover(n,M,random);
          report(d,M,"dense_no5_start",dense_no5);
          report(d,M,"anti_cover_start",anti);
          report(d,M,"climb_8distinct_dense_no5",anneal(d,M,dense_no5,steps,2,743+n));
          report(d,M,"climb_8distinct_anti_cover",anneal(d,M,anti,steps,3,805+n));
          V outliers(scaled.begin(),scaled.begin()+3*n/4);
          while((int)outliers.size()<n){
              int a=1+random()%M;
              if(std::find(outliers.begin(),outliers.end(),a)==outliers.end())outliers.push_back(a);
          }
          report(d,M,"scaled_AP_with_outliers",outliers);
      }
    }
}
