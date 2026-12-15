#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <random>
#include <set>
#include <vector>

using I=long long;
I mod(I n,I q){return (n%q+q)%q;}
I powi(I x,int e){I r=1;for(int i=0;i<e;++i)r*=x;return r;}
I inv(I x,I q){for(I i=1;i<q;++i)if(mod(x*i,q)==1)return i;return -1;}
I ram(I n,I p,I q){return (mod(n,q)==0?q:0)-(mod(n,q/p)==0?q/p:0);}

struct Word{ I a,b,c,d; };
I form(const Word &x,I v,I w,I H){return x.a*v*w+x.b*v-x.c*w-x.d-H;}
void dummy(){
 std::mt19937 rng(203803u);
 for(auto [p,j]:std::vector<std::pair<I,int>>{{5,2},{5,3},{7,2}}){
  I q=powi(p,j), H=1;
  std::set<int> tiers;
  for(int attempt=0;attempt<30000 && tiers.size()<3;++attempt){
   auto pick=[&](){I a=1+rng()%(2*q),b=1+rng()%(2*q),c=1+rng()%(2*q);return Word{a,b,c,a+b-c};};
   Word x=pick(), y=pick();
   auto valid=[&](const Word &z){return z.d>0 && z.a%p && z.b%p && z.c%p && z.d%p && (z.d+H)%p;};
   if(!valid(x)||!valid(y)||(x.a-y.a)%p==0)continue;
   I v0=mod((x.c-y.c)*inv(x.a-y.a,q),q);
   I w0=mod((y.b-x.b)*inv(x.a-y.a,q),q);
   if(v0%p==0||w0%p==0||form(x,v0,w0,H)%p==0||form(y,v0,w0,H)%p==0)continue;
   I C=form(x,v0,w0,H)-form(y,v0,w0,H);
   I s=x.a+x.b-y.a-y.b,t=x.a-x.c-y.a+y.c;
   assert(mod(C+s*t*inv(x.a-y.a,q),q)==0);
   int tier=(ram(C,p,q)>0)-(ram(C,p,q)<0);
   if(!tiers.insert(tier).second)continue;
   I direct=0, after=0, cells=0;
   for(I v=1;v<q;++v)if(v%p)for(I w=1;w<q;++w)if(w%p){
    I f=form(x,v,w,H),g=form(y,v,w,H), zsum=0;
    for(I z=1;z<q;++z)if(z%p)zsum+=ram(f+H*v*z,p,q)*ram(g+H*v*z,p,q);
    I local=(f%p&&g%p) ? q*ram(f-g,p,q) : 0;
    assert(local==zsum);
    after+=local; direct+=zsum; ++cells;
   }
   assert(direct==after && after==q*q*ram(C,p,q));
   std::cout<<"dummy p="<<p<<" level="<<j<<" signed-tier="<<tier<<" cells="<<cells<<"\n";
  }
  assert(tiers.size()==3);
 }
}

void denominator(){
 struct Fixture{std::array<I,4> nums, dens; bool equal;};
 std::vector<Fixture> tests={
   {{11,3,1,17},{5,7,5,7},true},
   {{1,9,3,7},{5,5,5,5},true},
   {{8,9,2,3},{5,5,5,1},true},
   {{1,2,1,2},{5,7,5,7},true},
   {{1,1,1,1},{5,1,1,1},false}
 };
 int paired=0, shared=0, triple=0, zero=0, single=0;
 for(auto f:tests){
   int E[16];std::fill(std::begin(E),std::end(E),1);
   I Q=1;
   for(int i=0;i<4;++i){
     assert(std::gcd(f.nums[i],f.dens[i])==1);
     Q=std::lcm(Q,f.dens[i]);
   }
   I sum=0;
   for(int i=0;i<4;++i)sum+=(i<2?1:-1)*f.nums[i]*(Q/f.dens[i]);
   assert((sum==0)==f.equal);
   for(int p:{5,7})if(Q%p==0){
     int m=0;for(int i=0;i<4;++i)if(f.dens[i]%p==0)m|=1<<i;
     E[m]*=p;
     int c=__builtin_popcount((unsigned)m);
     if(c==1){ assert(!f.equal); ++single; }
     if(c==3)++triple;
     if(c==4)++shared;
   }
   if(f.equal && E[5]>1 && E[10]>1){
     I g=E[5],h=E[10],K=Q/(g*h);
     assert(std::gcd(g,h)==1);
     I p1=f.nums[0]*(K/(f.dens[0]/g))-f.nums[2]*(K/(f.dens[2]/g));
     I p2=f.nums[3]*(K/(f.dens[3]/h))-f.nums[1]*(K/(f.dens[1]/h));
     assert(p1%g==0 && p2%h==0 && p1/g==p2/h);
     if(p1==0)++zero;else ++paired;
   }
 }
 assert(paired==1&&shared==1&&triple==1&&zero==1&&single==1);
 std::cout<<"five genuine reduced-denominator patterns incl. zero and singleton rejection\n";
}

void mixed(){
 constexpr int B=7;
 const std::array<I,B> p={2,3,5,7,11,13,17};
 std::array<I,1<<B> prod;
 for(int mask=0;mask<(1<<B);++mask){prod[mask]=1;for(int i=0;i<B;++i)if(mask>>i&1)prod[mask]*=p[i];}
 int cnt[3]={};
 auto nbits=[&](int z){return __builtin_popcount((unsigned)z);};
 auto take=[&](int z,int k){int r=0;for(int i=0;i<B && k>0;++i)if(z>>i&1){r|=1<<i;--k;}assert(k==0);return r;};
 for(int x=1;x<(1<<B);++x)if(nbits(x)==3)
 for(int u=1;u<(1<<B);++u)for(int v=1;v<(1<<B);++v)if(!(u&v)&&nbits(u)==nbits(v)){
    int r=nbits(u),c=nbits(u&x),d=nbits(v&~x),b=std::max(c,d),g=r-b;
    int uc=take(u&~x,g),vc=take(v&x,g),xp=(x|uc)&~vc;
    int ur=u&~uc,vr=v&~vc;
    assert(nbits(xp)==nbits(x)&&nbits(ur)==b&&nbits(vr)==b);
    assert((ur&xp)==(ur&x)&&(vr&xp)==(vr&x));
    if(!b)++cnt[0];
    I num, den;
    if(d>=c){
     assert((vr&xp)==0);
     num=prod[xp]*prod[ur];den=prod[vr];
     if(b)++cnt[1];
    } else {
     assert((ur&xp)==ur);
     int cn=vr&xp, ex=vr&~xp, w=xp&~(ur|cn);
     assert(nbits(cn)==b-d);
     num=prod[ur]*prod[ur]*prod[w];den=prod[ex];
     ++cnt[2];
    }
    assert(std::gcd(num,den)==1);
    assert(num*prod[v]==den*prod[u]*prod[x]);
 }
 assert(cnt[0]&&cnt[1]&&cnt[2]);
 std::cout<<"literal clean, denominator-first, numerator-first "<<cnt[0]<<" "<<cnt[1]<<" "<<cnt[2]<<"\n";
}

using Sig=std::array<I,4>;
struct QuarticPair{I n, x, v, y, w, sum;};
void phase(){
 for(auto A:std::vector<std::vector<I>>{{3,5,7,11},{6,10,14,15,21},{15,21,33,35,55,77}}){
   I K=1;for(auto a:A)K=std::lcm(K,a);
   std::map<Sig,std::vector<QuarticPair>> by;
   I clean=0;
   for(auto u:A)for(auto x:A)for(auto v:A)for(auto U:A)for(auto y:A)for(auto w:A){
     Sig s;for(int j=1;j<=4;++j)s[j-1]=powi(x,j)+powi(y,j)-powi(v,j)-powi(w,j);
     by[s].push_back({u*x*(K/v)+U*y*(K/w),x,v,y,w,u+U});
     if(x==v&&y==w)++clean;
   }
   assert(clean==powi(A.size(),4));
   I real=0, phased=0, direct=0, nontrivial=0,wanted=0,sync=0,sync_direct=0,private_tests=0;
   I q=13;assert(std::gcd(K,q)==1);
   for(auto const& [s,items]:by){
     std::map<I,I> exact,fiber;
     std::map<std::pair<I,I>,I> original_sums; 
     for(auto x:items){++exact[x.n];++fiber[mod(x.n,q)];++original_sums[{x.sum,mod(x.n,q)}];}
     for(auto [n,f]:exact)real+=f*f;
     for(auto [n,f]:fiber)phased+=f*f;
     for(auto [key,f]:original_sums)sync+=f*f;
     for(auto x:items)for(auto y:items)if(mod(x.n-y.n,q)==0){
       std::array<I,4> a={x.x,x.y,y.v,y.w}, b={x.v,x.w,y.x,y.y};
       std::sort(a.begin(),a.end());std::sort(b.begin(),b.end());
       assert(a==b);
       ++direct;
       if(x.sum==y.sum)++sync_direct;
       if(x.n==y.n && x.x!=x.v && x.y!=x.w && y.x!=y.v&&y.y!=y.w && std::set<I>(a.begin(),a.end()).size()==4){
         std::array<I,4> V={x.v,x.w,y.v,y.w}, X={x.x,x.y,y.x,y.y};
         int pivots=0; for(auto v:V)if(v!=V[0])++pivots;
         assert(pivots>=2);
         for(I p=2;p<=V[0];++p)if(V[0]%p==0&&std::gcd(p,V[0]/p)==1){
           bool prime=true;for(I f=2;f*f<=p;++f)if(p%f==0)prime=false;
           if(!prime)continue;
           bool priv=true; for(I z:a)if(z!=V[0] && z%p==0)priv=false;
           if(priv){assert(X[0]%p!=0);++private_tests;}
         }
       }
       if(x.n!=y.n)++wanted;
       if(x.x!=x.v&&y.x!=y.v)++nontrivial;
     }
   }
   I primitive=0;
   for(auto a:A)for(auto b:A)for(auto c:A)for(auto d:A)if(a+b==c+d)++primitive;
   assert(sync==sync_direct);
   assert(phased==direct&&phased-real==wanted&&real>=primitive*powi(A.size(),4));
   assert(wanted>0 && nontrivial>0);
   std::cout<<"Newton alias A="<<A.size()<<" true="<<real<<" offzero aliases="<<wanted
            <<" nontrivial multiset returns="<<nontrivial<<" original-sum synchronized="<<sync<<" private-pivot checks="<<private_tests<<"\n";
 }
}

using Point = std::array<I,3>;
Point diff(Point x, Point y){return {x[0]-y[0],x[1]-y[1],x[2]-y[2]};}
Point cross(Point x, Point y){return {x[1]*y[2]-x[2]*y[1],x[2]*y[0]-x[0]*y[2],x[0]*y[1]-x[1]*y[0]};}
I dot(Point x,Point y){return x[0]*y[0]+x[1]*y[1]+x[2]*y[2];}
void two_charts(){
 std::mt19937 rng(161851u);
 I normals=0,proper=0,lift_classes=0,full=0;
 for(I p:{17,29,53,89}){
   I q=p*p,R=1,S;
   while(6*(R+1)*(R+1)<p)++R;
   R=std::max<I>(2,R);S=R;
   assert(2*R*S<p);
   for(int attempt=0;attempt<600;++attempt){
     I a=1+rng()%(q-1),b=1+rng()%(q-1),z=rng()%q;
     if(attempt<50){
       // Exact two-dimensional lattice plane, chart generator scale a.
       if(a%p==0)++a;
       b=mod(a*R,q);z=mod(a,q);
     }
     if(attempt==50){a=p;b=p*R;z=0;}
     std::set<I> res;
     for(I i=0;i<R;++i)for(I j=0;j<S;++j)res.insert(mod(a*i+b*j+z,q));
     if(res.size()!=static_cast<size_t>(R*S))continue;
     ++proper;
     for(int trial=0;trial<10;++trial){
       I d=trial==0&&attempt<50?a:1+rng()%(q-1);
       if(d%p==0)continue;
       I dinv=inv(d,q);
       assert(dinv>0);
       std::vector<Point> trace;
       for(I i=0;i<R;++i)for(I j=0;j<S;++j){
         I v=mod((a*i+b*j+z)*dinv,q);
         if(v>=1&&v<=p)trace.push_back({i,j,v});
       }
       if(a%p==0&&b%p==0){assert(trace.size()<=1);++lift_classes;}
       if(trace.size()<3)continue;
       Point b1=diff(trace[1],trace[0]),n={0,0,0};
       for(auto t:trace){n=cross(b1,diff(t,trace[0]));if(n!=Point{0,0,0})break;}
       if(n==Point{0,0,0})continue;
       bool plane=true;
       for(auto t:trace)if(dot(n,diff(t,trace[0]))!=0)plane=false;
       if(!plane){assert(trace.size()<=8);++full;continue;}
       assert(n[2]!=0&&std::abs(n[2])<p);
       I g=std::gcd(std::gcd(n[0],n[1]),n[2]);for(auto &t:n)t/=g;
       assert(mod(n[0]*b-n[1]*a,q)==0);
       assert(mod(n[0]*d+n[2]*a,q)==0&&mod(n[1]*d+n[2]*b,q)==0);
       assert(n[0]%p!=0||n[1]%p!=0);
       I known=n[0]%p? -n[2]*a*inv(n[0],q) : -n[2]*b*inv(n[1],q);
       assert(mod(known,q)==d);
       ++normals;
     }
   }
 }
 assert(normals>=100&&proper>=1000&&lift_classes>0);
 std::cout<<"proper finite chart probes "<<proper<<" recovered plane normals "<<normals
          <<" one-low-digit checks "<<lift_classes<<" full-dimensional traces "<<full<<"\n";
}
int main(){denominator();mixed();dummy();phase();two_charts();}
