// Exact B08 audit: generic cubics P(X)=X^3+kappa*X on the A08.20
// quadratic depth-one root architecture.
//
// Build: g++ -O3 -std=c++17 a08_20_generic_cubic_family_audit.cpp -o audit
// Run:   ./audit
//
// For b=400, the exact level is p=3*b^2-3*b+1+kappa. The tested kappa
// values make p prime and keep the cubic genuinely generic modulo p.
// The entire 1,600-root set is used; no conflict thinning is performed.

#include <bits/stdc++.h>
using namespace std;
using i64 = long long;

struct PairRec { i64 score; int x,y; };
struct Group { i64 score; int lo,hi; };
struct Record { int x,y,z,w,g,gx,ha,hb; };

static i64 P(i64 x,int k) { return x*x*x + 1LL*k*x; }
static int modp(i64 x,int p) { x%=p; if(x<0)x+=p; return (int)x; }
static bool is_prime(int n) {
    if(n<2)return false;
    for(int d=2;1LL*d*d<=n;++d)if(n%d==0)return false;
    return true;
}
static int invmod(int a,int p) {
    i64 x=a,y=p,u=1,v=0;
    while(y){i64 q=x/y; i64 nx=x-q*y;x=y;y=nx; i64 nu=u-q*v;u=v;v=nu;}
    if(x!=1)throw runtime_error("nonunit modular denominator");
    return modp(u,p);
}
static int projective_height(i64 num,i64 den,int p) {
    int d=modp(den,p);
    if(!d)return p;
    int alpha=(int)(1LL*modp(num,p)*invmod(d,p)%p);
    int best=p,limit=(int)sqrt((double)p)+2;
    for(int k=1;k<=limit;++k){
        int m=(int)(1LL*k*alpha%p);
        if(m>p/2)m-=p;
        m=abs(m);
        if(m&&gcd(k,m)==1)best=min(best,max(k,m));
    }
    return best;
}
static array<i64,4> roots(int u,int b) {
    i64 x=2LL*u*u+4LL*b*u+4LL*u+7LL*b+1;
    i64 y=2LL*u*u+4LL*b*u+3LL*u+5LL*b;
    i64 z=2LL*u*u+4LL*b*u+5LL*u+7LL*b+2;
    i64 w=2LL*u*u+4LL*b*u+4LL*u+5LL*b+2;
    return {x,y,z,w};
}
static array<int,4> support_key(int x,int y,int z,int w) {
    array<int,4>s={x,y,z,w};sort(s.begin(),s.end());return s;
}

static void audit(int b,int kappa) {
    int p=3*b*b-3*b+1+kappa;
    if(!is_prime(p))throw runtime_error("selected p is not prime");

    vector<array<i64,4>> packet(b+1);
    vector<i64>A;
    for(int u=1;u<=b;++u){
        packet[u]=roots(u,b);
        auto r=packet[u];
        if(P(r[0],kappa)-P(r[1],kappa)-P(r[2],kappa)+P(r[3],kappa)!=p)
            throw runtime_error("quadratic packet lost its exact level");
        if(r[0]-r[1]-r[2]+r[3]!=1)
            throw runtime_error("ordinary defect is not one");
        if(set<i64>(r.begin(),r.end()).size()!=4)
            throw runtime_error("packet is not four-distinct");
        for(i64 x:r)A.push_back(x);
    }
    sort(A.begin(),A.end());
    if(A.size()!=4*b||adjacent_find(A.begin(),A.end())!=A.end())
        throw runtime_error("parameter packets are not pairwise root-disjoint");
    unordered_map<i64,int>root_id;
    root_id.reserve(A.size()*2);
    for(int i=0;i<(int)A.size();++i)root_id[A[i]]=i;

    map<array<int,4>,int>expected;
    for(int u=1;u<=b;++u){
        array<int,4>s;
        for(int i=0;i<4;++i)s[i]=root_id.at(packet[u][i]);
        sort(s.begin(),s.end());expected[s]=u;
    }

    // Exact lift pair (U,V)=(0,-1) for every designated packet.
    int designated_high=0,min_ha=p,max_ha=0,min_hb=p,max_hb=0;
    set<int>designated_g,designated_gx,designated_ends;
    for(int u=1;u<=b;++u){
        auto r=packet[u];i64 x=r[0],y=r[1],z=r[2],w=r[3];
        i64 rho=u+2LL*b,j=x-y,jp=z-w,k=x-z,ell=y-w;
        int ha=projective_height(j,jp,p),hb=projective_height(k,ell,p);
        if(16LL*ha*ha>=p&&16LL*hb*hb>=p){
            ++designated_high;
            min_ha=min(min_ha,ha);max_ha=max(max_ha,ha);
            min_hb=min(min_hb,hb);max_hb=max(max_hb,hb);
            int g=modp(P(x,kappa)-P(y,kappa),p);
            int gx=modp(P(x,kappa)-P(z,kappa),p);
            designated_g.insert(g);designated_gx.insert(gx);
            designated_ends.insert(root_id.at(x));
            designated_ends.insert(root_id.at(y));
            i64 q=x*x+x*y+y*y+kappa;
            i64 qp=z*z+z*w+w*w+kappa;
            i64 U=(rho*j-(rho+1)*jp)/p;
            i64 V=(rho*qp-(rho+1)*q)/p;
            if(U!=0||V!=-1)throw runtime_error("exact lift pair changed");
        }
    }
    if((int)designated_g.size()!=designated_high||
       (int)designated_gx.size()!=designated_high||
       (int)designated_ends.size()!=2*designated_high)
        throw runtime_error("designated high-high subfamily is not a rainbow matching");

    // Full ordered-pair-score join on all 4b roots.
    vector<PairRec>pairs;
    pairs.reserve(A.size()*(A.size()-1));
    for(int x=0;x<(int)A.size();++x)
        for(int y=0;y<(int)A.size();++y)
            if(x!=y)pairs.push_back({P(A[x],kappa)-P(A[y],kappa),x,y});
    sort(pairs.begin(),pairs.end(),[](const PairRec&a,const PairRec&b){
        if(a.score!=b.score)return a.score<b.score;
        if(a.x!=b.x)return a.x<b.x;
        return a.y<b.y;
    });
    vector<Group>groups;
    for(int i=0;i<(int)pairs.size();){
        int j=i+1;while(j<(int)pairs.size()&&pairs[j].score==pairs[i].score)++j;
        groups.push_back({pairs[i].score,i,j});i=j;
    }

    vector<Record>records;
    for(const Group&G:groups){
        auto it=lower_bound(groups.begin(),groups.end(),G.score-p,
            [](const Group&a,i64 v){return a.score<v;});
        if(it==groups.end()||it->score!=G.score-p)continue;
        for(int i=G.lo;i<G.hi;++i)for(int j=it->lo;j<it->hi;++j){
            const auto&L=pairs[i];const auto&R=pairs[j];
            if(L.x==R.x||L.x==R.y||L.y==R.x||L.y==R.y)continue;
            int g=modp(P(A[L.x],kappa)-P(A[L.y],kappa),p);
            int gx=modp(P(A[L.x],kappa)-P(A[R.x],kappa),p);
            records.push_back({L.x,L.y,R.x,R.y,g,gx,0,0});
        }
    }
    if(records.size()!=4*b)throw runtime_error("unexpected exact record count");

    map<array<int,4>,vector<int>>by_support;
    for(int i=0;i<(int)records.size();++i){
        auto&r=records[i];
        by_support[support_key(r.x,r.y,r.z,r.w)].push_back(i);
    }
    if(by_support.size()!=b)throw runtime_error("cross-packet support found");
    for(auto&[s,ids]:by_support)
        if(ids.size()!=4||!expected.count(s))
            throw runtime_error("exact support is not one four-role packet");

    // All local units and the two high projective heights on every orientation.
    int generic_units=0,high_both=0;
    map<array<int,4>,int>high_supports;
    for(auto&r:records){
        i64 x=A[r.x],y=A[r.y],z=A[r.z],w=A[r.w];
        i64 j=x-y,jp=z-w,k=x-z,ell=y-w;
        i64 h=x-y-z+w,q=x*x-y*y-z*z+w*w;
        i64 R=(x-y)*(x-z)*(w-y)*(w-z);
        i64 Delta=j*jp*((z+w)-(x+y));
        i64 Omega=j*(z*z+z*w+w*w+kappa)-jp*(x*x+x*y+y*y+kappa);
        if(!modp(x,p)||!modp(y,p)||!modp(z,p)||!modp(w,p)||
           !modp(j,p)||!modp(jp,p)||!modp(k,p)||!modp(ell,p)||
           !r.g||!r.gx||!modp(h,p)||!modp(q,p)||!modp(R,p)||
           !modp(Delta,p)||!modp(Omega,p))
            continue;
        ++generic_units;
        r.ha=projective_height(j,jp,p);
        r.hb=projective_height(k,ell,p);
        if(16LL*r.ha*r.ha>=p&&16LL*r.hb*r.hb>=p){
            ++high_both;
            high_supports[support_key(r.x,r.y,r.z,r.w)]++;
        }
    }
    if(generic_units!=4*b||high_supports.size()!=designated_high)
        throw runtime_error("generic/high-height audit mismatch");
    for(auto&[s,m]:high_supports)if(m!=4)
        throw runtime_error("high support orientation multiplicity is not four");

    cout<<"kappa="<<kappa<<" p=T="<<p
        <<" n="<<A.size()<<" M="<<A.back()
        <<" M/p="<<fixed<<setprecision(6)<<(double)A.back()/p
        <<" M/n^2="<<(double)A.back()/(A.size()*1.0*A.size())<<"\n";
    cout<<" exact_records="<<records.size()<<" supports="<<by_support.size()
        <<" cross_packet=0 generic_units="<<generic_units<<"\n";
    cout<<" high_both_orientations="<<high_both
        <<" high_both_supports="<<high_supports.size()
        <<" designated_rainbow="<<designated_high
        <<" row_colours=("<<designated_g.size()<<","<<designated_gx.size()<<")\n";
    cout<<" heights_alpha="<<min_ha<<".."<<max_ha
        <<" beta="<<min_hb<<".."<<max_hb
        <<" lifts=(0,-1) distinct_endpoints="<<designated_ends.size()<<"\n";
    cout<<" distinct-support cycles=0 (all "<<b
        <<" supports are pairwise root-disjoint)\n";
}

int main(){
    constexpr int b=400;
    for(int kappa:{10,12,22,30,52,70})audit(b,kappa);
    cout<<"B08 generic-cubic A08.20 family audit: PASS\n";
}
