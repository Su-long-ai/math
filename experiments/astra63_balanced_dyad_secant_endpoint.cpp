#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <numeric>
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

}
