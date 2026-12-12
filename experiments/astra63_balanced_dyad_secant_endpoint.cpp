#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cmath>
#include <iostream>
#include <numeric>
#include <random>
#include <map>
#include <set>
#include <tuple>
#include <vector>

using I = long long;
using Wide = __int128_t;
using Row = std::array<I, 4>;
using Pair = std::pair<I, I>;
using Reading = std::pair<Pair, Pair>;

I cube(I x) { return x*x*x; }
I score(const Row& x) { I s=0; for (I v:x) s+=cube(v); return s; }
I beta(const Row& x) { return cube(x[0])+cube(x[1]); }
I mod(I x, I p) { x%=p; return x<0?x+p:x; }

struct Binary { int x,y; I s; };
struct Node { Row x; I c,z; };

bool unary(const Row& x, I c, I t, I p) {
    if (!mod(c,p) || !mod(t,p) || !mod(c-t,p) || !mod(2*t-c,p)) return false;
    for (int i=0; i<4; ++i) {
        if (!mod(x[i],p)) return false;
        for (int j=i+1;j<4;++j)
            if (!mod(std::abs(x[i])-std::abs(x[j]),p)) return false;
    }
    return mod(x[0]*x[3]-x[1]*x[2],p) &&
           mod(x[0]*x[2]-x[1]*x[3],p);
}

bool proper(const Row& a, const Row& b) {
    std::array<I,8> raw{a[0],a[1],-a[2],-a[3],b[0],b[1],-b[2],-b[3]};
    std::sort(raw.begin(),raw.end());
    if(std::adjacent_find(raw.begin(),raw.end())!=raw.end()) return false;
    std::array<I,4> pos{cube(a[0]),cube(a[1]),cube(-b[2]),cube(-b[3])};
    std::array<I,4> neg{cube(b[0]),cube(b[1]),cube(-a[2]),cube(-a[3])};
    for(int s=1;s<15;++s){
        I L=0;for(int i=0;i<4;++i)if(s>>i&1)L+=pos[i];
        for(int t=1;t<15;++t){
            I R=0;for(int i=0;i<4;++i)if(t>>i&1)R+=neg[i];
            if(L==R) return false;
        }
    }
    return true;
}

bool actual_read(const Row& a, const Row& b, I p, Pair& r) {
    I A=0,B=0,C=0,U=0,V=0;
    for(int i=0;i<4;++i){
        I d=b[i]-a[i];
        A+=cube(d); B+=3*a[i]*d*d; C+=3*a[i]*a[i]*d;
        U+=a[i]*b[i]*b[i]; V+=a[i]*a[i]*b[i];
    }
    assert(A+B+C==0);
    if(!mod(A,p)||!mod(C,p)||!mod(A-C,p)) return false;
    I inv=1; while(mod(A*inv,p)!=1)++inv;
    I lam=mod(C*inv,p);
    Row third{};
    Wide exact=0;
    for(int i=0;i<4;++i){
        third[i]=mod(a[i]+lam*(b[i]-a[i]),p);
        Wide z=Wide(A)*a[i]+Wide(C)*(b[i]-a[i]);
        exact+=z*z*z;
    }
    const I c=score(a);
    assert(exact==Wide(c)*A*A*A);
    assert(mod(score(third)-c,p)==0);
    assert(Wide(C)*U+Wide(A-C)*V==Wide(c)*A);
    if(mod(beta(third)-beta(a),p)==0) return false;
    assert(mod((score(third)-beta(third))-(c-beta(a)),p)!=0);
    I g=std::gcd(A,C);
    r={C/g,A/g};
    if(r.second<0){r.first=-r.first;r.second=-r.second;}
    assert(mod(r.first-lam*r.second,p)==0);
    // Pure dilation to the actual primitive critical-height host.
    Row ka=a,kb=b;
    constexpr I k=67;
    for(int i=0;i<4;++i){ka[i]*=k;kb[i]*=k;}
    I Ak=0,Ck=0,Uk=0,Vk=0;
    for(int i=0;i<4;++i){
        I d=kb[i]-ka[i];
        Ak+=cube(d); Ck+=3*ka[i]*ka[i]*d;
        Uk+=ka[i]*kb[i]*kb[i]; Vk+=ka[i]*ka[i]*kb[i];
    }
    assert(Wide(Ak)*C==Wide(Ck)*A);
    assert(Wide(Ck)*Uk+Wide(Ak-Ck)*Vk==Wide(score(ka))*Ak);
    return true;
}

void check_deep_plant(const Row& root, const std::vector<Row>& targets, I p, I k){
    constexpr I L=64;
    constexpr long double circle=6.283185307179586476925286766559005768L;
    const I J=cube(p);
    I a=1;
    while(mod(mod(cube(k),J)*a,J)!=1)++a;
    std::set<I> A;
    for(I x:root)A.insert(std::abs(x));
    for(const auto& w:targets)for(I x:w)A.insert(std::abs(x));
    std::set<I> used;
    for(I x:A)used.insert(mod(x,p));
    bool consecutive=false;
    for(I r=1;r<p&&!consecutive;++r)
        if(!used.count(mod(k*r,p))&&!used.count(mod(k*(r+1),p))){
            A.insert(k*r);A.insert(k*(r+1));used.insert(mod(k*r,p));used.insert(mod(k*(r+1),p));consecutive=true;
        }
    assert(consecutive);
    I good=0,bad=0;
    for(I r=1;r<=p;++r){
        I z=mod(k*r,p); if(used.count(z))continue;
        I t=1;
        for(;t<=L;++t){
            I j=r+p*t,s=mod(cube(j),J);
            if(20*std::min(s,J-s)<J){ // true arc \|phase\|<1/20
                I x=k*j;
                assert(mod(a*mod(cube(x),J),J)==s);
                A.insert(x);good++;break;
            }
        }
        if(t>L){
            I h=1+mod(1103515245*z+12345,p);
            A.insert(z+p*h);bad++;
        }
        used.insert(z);
    }
    assert(I(A.size())==p&&I(used.size())==p&&good>0);
    I gcd=0;
    for(I x:A)gcd=std::gcd(gcd,x);
    assert(gcd==1);
    for(const auto& y:targets){
        Pair t;
        assert(score(root)==score(y)&&actual_read(root,y,p,t));
        for(I x:y)assert(A.count(std::abs(x)));
    }
    std::map<I,int> pairs;
    for(I x:A)for(I y:A)++pairs[cube(x)+cube(y)];
    std::vector<std::pair<I,int>> lag;
    lag.reserve(pairs.size()*pairs.size());
    for(auto [x,wx]:pairs)for(auto [y,wy]:pairs)lag.emplace_back(x-y,wx*wy);
    std::sort(lag.begin(),lag.end());
    std::vector<I> floor_weight(p);
    const I p2=p*p;
    std::vector<I> lower_depth(p2);
    std::vector<long double> lower_cos(p2),lower_sin(p2);
    long double deep=0;
    I T8=0;
    for(size_t i=0,j=0;i<lag.size();i=j){
        I w=lag[i].second;
        for(j=i+1;j<lag.size()&&lag[j].first==lag[i].first;++j)w+=lag[j].second;
        I s=lag[i].first,e=w*w;
        T8+=e;
        floor_weight[mod(s,p)]+=e;
        const long double phase=circle*mod(a*mod(s,J),J)/J;
        deep+=e*std::cos(phase);
        const I r=mod(s,p2);
        lower_depth[r]+=e;
        lower_cos[r]+=e*std::cos(phase);
        lower_sin[r]+=e*std::sin(phase);
    }
    long double shallow_max=0;
    for(I b=1;b<p;++b){
        long double H=0;
        for(I t=0;t<p;++t)H+=floor_weight[t]*std::cos(circle*mod(t*b,p)/p);
        shallow_max=std::max(shallow_max,H);
    }
    long double depth2=0,coset_neighbor=0;
    std::vector<long double> trig_c(p2),trig_s(p2);
    for(I r=0;r<p2;++r){trig_c[r]=std::cos(circle*r/p2);trig_s[r]=std::sin(circle*r/p2);}
    for(I b=1;b<p2;++b){
        long double h0=0,h1=0;
        for(I r=0;r<p2;++r){
            const I angle=mod(b*r,p2);
            h0+=lower_depth[r]*trig_c[angle];
            h1+=lower_cos[r]*trig_c[angle]-lower_sin[r]*trig_s[angle];
        }
        depth2=std::max(depth2,h0);
        coset_neighbor=std::max(coset_neighbor,h1);
    }
    assert(depth2<=1.000001L*T8&&coset_neighbor<=1.000001L*T8);
    assert(deep>=-1e-6L*T8&&deep<=1.000001L*T8);
    assert(shallow_max<=1.000001L*T8);
    std::cout<<"deep same-prime host n=p="<<p<<" M="<<*A.rbegin()
             <<"; true numerator "<<a<<" / "<<J
             <<"; good filler "<<good<<" fallback filler "<<bad
             <<"; T8="<<T8<<"; H(deep)/T="<<deep/T8
             <<"; maximum H(nonprincipal shallow)/T="<<shallow_max/T8
             <<"; maximum H(nonprincipal depth-two)/T="<<depth2/T8
             <<"; maximum H(other units in center coset)/T="<<coset_neighbor/T8<<"\n";
}

void check_coherent_lifts(){
    for(I p:{59,101,149,257,503,1013}){
        const I D=cube(p);
        const I early_bound=64;
        I minima=p, reserve_residue=0, reserve_x=0;
        std::vector<I> first(p,0),chosen(p,0);
        for(I r=0;r<p;++r){
            I cnt=0,last=0;
            for(I t=(p+1)/2;t<=p;++t){
                I x=r+p*t;
                I phase=I((Wide(x)*x*x)%D);
                if(10*std::min(phase,D-phase)<D){++cnt;last=x;}
            }
            minima=std::min(minima,cnt);
            chosen[r]=last;
            if(last&&!reserve_x){reserve_residue=r;reserve_x=last;}
            for(I t=1;t<=early_bound;++t){
                I x=r+p*t,phase=I((Wide(x)*x*x)%D);
                if(10*std::min(phase,D-phase)<D){first[r]=x;break;}
            }
        }
        if(p==1013) assert(minima>0);
        std::cout<<"inert p "<<p<<" min coherent upper-half lifts per raw residue "<<minima<<"\n";
        if(p!=101)continue;
        assert(reserve_x&&minima>0);
        std::set<I> host,residues;
        I forced=1;
        while(reserve_residue==forced||reserve_residue==forced+1)++forced;
        host.insert(forced);host.insert(forced+1);
        host.insert(reserve_x);
        std::vector<I> bulk;
        for(I r=0;r<p;++r){
            if(r==reserve_residue||r==forced||r==forced+1)continue;
            I pick=first[r]?first[r]:chosen[r];
            assert(pick);
            host.insert(pick);
            if(first[r]&&r)bulk.push_back(pick);
        }
        assert(I(host.size())==p&&*host.rbegin()>=p*p/2);
        I gg=0;
        for(I x:host){residues.insert(mod(x,p));gg=std::gcd(gg,x);I t=I((Wide(x)*x*x)%D);assert(10*std::min(t,D-t)<D);}
        assert(I(residues.size())==p&&gg==1);
        std::vector<std::vector<I>> bs(p);
        for(size_t i=0;i<bulk.size();++i)
            for(size_t j=i+1;j<bulk.size();++j){
                I s=cube(bulk[i])+cube(bulk[j]); if(mod(s,p))bs[mod(s,p)].push_back(s);
            }
        std::map<I,I> C;
        for(const auto& b:bs)for(I x:b)for(I y:b)if(x!=y){assert(mod(x-y,p)==0);++C[x-y];}
        I labels=0,raw=0;
        for(const auto& [d,n]:C){labels+=n;raw+=n*n;}
        std::cout<<"fully coherent finite host n="<<p<<" M="<<*host.rbegin()
                 <<"; early interval bulk "<<bulk.size()<<"; true nonzero marked comparison mass "<<labels
                 <<"; exact squared ledger before proper trimming "<<raw<<"\n";
    }
}

I exact_lift_moment(const std::vector<I>& X,int linear){
    std::map<I,int> two;
    auto f=[linear](I x){return cube(x)+linear*x;};
    for(I x:X)for(I y:X)++two[f(x)+f(y)];
    std::vector<std::pair<I,int>> d;
    d.reserve(two.size()*two.size());
    for(const auto& [x,m]:two)for(const auto& [y,n]:two)d.emplace_back(x-y,m*n);
    std::sort(d.begin(),d.end());
    I T=0;
    for(size_t i=0,j=0;i<d.size();i=j){
        I w=d[i].second;
        for(j=i+1;j<d.size()&&d[j].first==d[i].first;++j)w+=d[j].second;
        T+=w*w;
    }
    return T;
}
void check_independent_lifts(){
    std::mt19937 rng(90739);
    for(I p:{41,59}){
        const I J=cube(p);
        std::vector<I> X;
        for(I r=0;r<p;++r){
            std::vector<I> options;
            for(I t=(p+1)/2;t<=p;++t){
                I x=r+p*t;
                I a=mod(cube(x),J);
                if(10*std::min(a,J-a)<J)options.push_back(x);
            }
            if(options.empty())for(I t=1;t<=p;++t){
                I x=r+p*t;
                I a=mod(cube(x),J);
                if(10*std::min(a,J-a)<J)options.push_back(x);
            }
            assert(!options.empty());
            std::uniform_int_distribution<size_t> pick(0,options.size()-1);
            X.push_back(options[pick(rng)]);
        }
        I permutations=0;
        for(I a:X)for(I b:X)for(I c:X)for(I d:X){
            std::array<I,4> w{a,b,c,d}; std::sort(w.begin(),w.end());
            I den=1;
            for(size_t i=0,j=0;i<4;i=j){
                for(j=i+1;j<4&&w[j]==w[i];++j)den*=j-i+1;
            }
            permutations+=24/den;
        }
        assert(permutations==24*p*p*p*p-72*p*p*p+82*p*p-33*p);
        for(int b:{0,2}){
            I T=exact_lift_moment(X,b);
            assert(T>=permutations);
            std::cout<<"independent residue-constrained lift p="<<p<<" b="<<b
                     <<"; exact E8 "<<T<<" permutation "<<permutations
                     <<" nonpermutation "<<T-permutations<<"\n";
        }
    }
}

int main(){
    constexpr int H=60;
    const std::array<int,6> primes{23,29,41,47,53,59};
    std::map<I,std::vector<Binary>> pairs;
    for(int x=1;x<=H;++x)for(int y=x+1;y<=H;++y)
        pairs[cube(x)+cube(y)].push_back({x,y,cube(x)+cube(y)});
    std::vector<Binary> one;
    for(const auto& [s,f]:pairs)if(f.size()==1)one.push_back(f[0]);
    std::vector<Node> v;
    v.reserve(one.size()*one.size());
    for(const auto& a:one)for(const auto& b:one){
        if(a.x==b.x||a.x==b.y||a.y==b.x||a.y==b.y||a.s==b.s)continue;
        v.push_back({{a.x,a.y,-b.x,-b.y},a.s-b.s,a.s});
    }
    std::sort(v.begin(),v.end(),[](const Node& a,const Node& b){return std::tie(a.c,a.z)<std::tie(b.c,b.z);});
    for(size_t i=1;i<v.size();++i)
        assert(v[i].c!=v[i-1].c||v[i].z!=v[i-1].z);
    std::vector<I> accepted(primes.size());
    std::vector<std::array<I,8>> coherent_marks;
    I full=0, clones=0, rich=0, single_prime_multitarget=0, certificate_readings=0;
    std::vector<std::tuple<int,Reading,Row,I>> witness;
    Row witness_source{};
    size_t max_local=0;
    Row local_source{};
    int local_p=0;
    size_t local_readings=0;
    std::vector<Row> transplanted;
    Row transplanted_source{};
    I transplanted_p=0;
    for(size_t i=0,j=0;i<v.size();i=j){
        for(j=i+1;j<v.size()&&v[j].c==v[i].c;++j){}
        if(j-i<3)continue;
        std::vector<std::vector<std::tuple<int,Reading,Row,I>>> per(j-i);
        for(size_t l=0;l<primes.size();++l){
            int p=primes[l];
            std::vector<std::vector<size_t>> buckets(p);
            for(size_t u=i;u<j;++u)if(unary(v[u].x,v[u].c,v[u].z,p))
                buckets[mod(v[u].z,p)].push_back(u);
            for(const auto& bin:buckets){
                if(bin.size()<2)continue;
                std::set<size_t> removed;
                for(auto u:bin)for(auto w:bin)
                    if(u<w && ((mod(v[u].x[0]-v[w].x[0],p)==0&&mod(v[u].x[1]-v[w].x[1],p)==0)||
                              (mod(v[u].x[2]-v[w].x[2],p)==0&&mod(v[u].x[3]-v[w].x[3],p)==0))){
                        removed.insert(u);removed.insert(w);
                    }
                clones+=removed.size();
                std::map<size_t,int> admitted;
                for(auto u:bin)if(!removed.count(u))
                    for(auto w:bin)if(u!=w&&!removed.count(w)){
                        const Row& x=v[u].x;
                        const Row& y=v[w].x;
                        if(!proper(x,y))continue;
                        assert(v[u].c==v[w].c&&v[u].z!=v[w].z&&mod(v[u].z-v[w].z,p)==0);
                        Row y1=y; std::swap(y1[0],y1[1]);
                        Row y2=y; std::swap(y2[2],y2[3]);
                        Row y3=y1; std::swap(y3[2],y3[3]);
                        Pair r0,r1,r2,r3;
                        if(!actual_read(x,y,p,r0)||!actual_read(x,y1,p,r1)||
                           !actual_read(x,y2,p,r2)||!actual_read(x,y3,p,r3))continue;
                        if(mod(r0.first*r1.second-r1.first*r0.second,p)==0)continue;
                        full++;accepted[l]++;certificate_readings+=4;
                        if(p==23){
                            std::array<I,8> raw{x[0],x[1],-x[2],-x[3],y[0],y[1],-y[2],-y[3]};
                            std::set<I> rr;
                            bool coherent=true;
                            for(I v:raw){I a=mod(cube(v),cube(p));if(5*std::min(a,cube(p)-a)>=cube(p))coherent=false;rr.insert(mod(v,p));}
                            if(coherent&&rr.size()==8)coherent_marks.push_back(raw);
                        }
                        admitted[u]++;
                        per[u-i].emplace_back(p,Reading{r0,r1},y,v[u].c);
                    }
                for(const auto& [u,h]:admitted)if(h>=2)++single_prime_multitarget;
            }
        }
        for(size_t u=0;u<per.size();++u){
            auto& list=per[u];
            std::map<int,std::map<std::pair<I,I>,int>> local_counts;
            for(const auto& [p,rs,target,c]:list) {
                auto reduce=[&](Pair a) {
                    I inv=1; while(mod(a.second*inv,p)!=1) ++inv;
                    return mod(a.first*inv,p);
                };
                const std::pair<I,I> key{reduce(rs.first),reduce(rs.second)};
                assert(++local_counts[p][key]<=36);
            }
            for(const auto& [p,by_pair]:local_counts){
                std::set<I> used;
                const Row& source=v[i+u].x;
                for(I x:source)used.insert(mod(std::abs(x),p));
                std::vector<Row> fan;
                for(const auto& [pp,rs,target,c]:list)if(pp==p){
                    std::set<I> rr;
                    bool good=true;
                    for(I x:target){
                        I z=mod(std::abs(x),p); if(used.count(z))good=false;
                        rr.insert(z);
                    }
                    if(!good||rr.size()!=4)continue;
                    used.insert(rr.begin(),rr.end());fan.push_back(target);
                }
                if(fan.size()>transplanted.size()){
                    transplanted=fan;transplanted_source=source;transplanted_p=p;
                }

                size_t ct=0;
                for(const auto& [rs,m]:by_pair)ct+=m;
                if(ct>max_local){max_local=ct; local_p=p; local_source=v[i+u].x;local_readings=by_pair.size();}
            }
            std::set<int> prime_set;
            std::set<Reading> reading_set;
            std::set<Row> target_set;
            std::vector<std::tuple<int,Reading,Row,I>> fan;
            for(const auto& rec:list){
                const auto& [p,rs,target,c]=rec;
                if(prime_set.count(p)||reading_set.count(rs)||target_set.count(target))continue;
                prime_set.insert(p); reading_set.insert(rs);target_set.insert(target);
                fan.push_back(rec);
            }
            if(fan.size()>=2)++rich;
            if(fan.size()>witness.size()){witness=fan;witness_source=v[i+u].x;}
        }
    }
    std::cout<<"H="<<H<<" canonical unique-binary owners "<<v.size()
             <<"; removed projection clones "<<clones<<"; proper marks "<<full
             <<"; physical orientation certificates "<<certificate_readings<<"\n";
    for(size_t i=0;i<primes.size();++i)std::cout<<"p="<<primes[i]<<" marks="<<accepted[i]<<"\n";
    std::cout<<"owners with simultaneous distinct witnesses "<<rich
             <<"; same-prime multitarget cells "<<single_prime_multitarget<<"\n";
    std::cout<<"example source";for(I x:witness_source)std::cout<<" "<<x;std::cout<<"\n";
    for(const auto& [p,rs,target,c]:witness){
        std::cout<<"p "<<p<<" exact level "<<c<<" target";
        for(I x:target)std::cout<<" "<<x;
        std::cout<<" rational pair "<<rs.first.first<<"/"<<rs.first.second
                 <<" "<<rs.second.first<<"/"<<rs.second.second<<"\n";
    }
    std::cout<<"max real one-prime targets "<<max_local<<" distinct residue-pair readings "<<local_readings
             <<" at p="<<local_p<<" source";
    for(I x:local_source)std::cout<<" "<<x;
    std::cout<<"\n";

    assert(full>0&&witness.size()>=2&&local_readings>=2&&transplanted.size()>=2);
    std::set<I> planted;
    for(I x:transplanted_source)planted.insert(std::abs(x));
    for(const auto& row:transplanted)for(I x:row)planted.insert(std::abs(x));
    std::set<I> residues;
    for(I x:planted)residues.insert(mod(x,transplanted_p));
    assert(residues.size()==planted.size());
    I k=0;
    for(I q=transplanted_p+1;q<2*transplanted_p;++q){
        bool prime=true;for(I d=2;d*d<=q;++d)if(q%d==0)prime=false;
        if(prime && *planted.begin()%q!=0){k=q;break;}
    }
    assert(k);
    std::set<I> final=planted;
    for(I j=1;j<=transplanted_p;++j)
        if(!residues.count(mod(k*j,transplanted_p)))final.insert(k*j);
    I gg=0;residues.clear();
    for(I x:final){gg=std::gcd(gg,x);residues.insert(mod(x,transplanted_p));}
    assert(gg==1&&final.size()==size_t(transplanted_p)&&residues.size()==final.size());
    for(const auto& y:transplanted){
        assert(score(transplanted_source)==score(y)&&proper(transplanted_source,y));
        Row sw=y;std::swap(sw[0],sw[1]);
        Pair a,b;
        assert(actual_read(transplanted_source,y,transplanted_p,a));
        assert(actual_read(transplanted_source,sw,transplanted_p,b));
    }
    std::cout<<"primitive transplanted host n=p="<<transplanted_p<<" M="<<*final.rbegin()
             <<"; witness-only roots "<<planted.size()<<"; residue-disjoint actual targets "<<transplanted.size()
             <<"; source";
    for(I x:transplanted_source)std::cout<<" "<<x;
    std::cout<<"\n";
    check_deep_plant(transplanted_source,transplanted,transplanted_p,k);
    check_coherent_lifts();
    check_independent_lifts();
    {
        constexpr I p=23;
        std::vector<std::vector<I>> options(p);
        for(I x=1;x<=H;++x){
            I a=mod(cube(x),cube(p));
            if(5*std::min(a,cube(p)-a)<cube(p))options[mod(x,p)].push_back(x);
        }
        long double expect=0;
        for(const auto& raw:coherent_marks){
            long double prob=1;
            for(I x:raw)prob/=options[mod(x,p)].size();
            expect+=prob;
        }
        std::mt19937 rng(37);
        constexpr int repeats=4096;
        I count=0,best=0;
        for(int j=0;j<repeats;++j){
            std::vector<I> A(p);
            for(I r=0;r<p;++r)if(!options[r].empty()){
                std::uniform_int_distribution<size_t> pick(0,options[r].size()-1);
                A[r]=options[r][pick(rng)];
            }
            I retained=0;
            for(const auto& raw:coherent_marks){
                bool hit=true;
                for(I x:raw)if(A[mod(x,p)]!=x)hit=false;
                retained+=hit;
            }
            count+=retained;best=std::max(best,retained);
        }
        std::cout<<"same-prime coherent bulk residue sampling p=23 exact eligible true marks "
                 <<coherent_marks.size()<<" analytically exact expected count "<<expect
                 <<" repeat sample mean "<<static_cast<long double>(count)/repeats<<" best "<<best<<"\n";
        if(expect>=1)assert(count>0);
    }
}
