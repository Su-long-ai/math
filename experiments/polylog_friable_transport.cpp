#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <map>
#include <numeric>
#include <vector>
using I=long long;
using W=__int128_t;
struct Occ{int slot,coordinate;};
struct Edge{I p;Occ a,b;};
std::vector<I> factors(I n){
 std::vector<I> out;
 for(I p=2;p*p<=n;++p)while(n%p==0){out.push_back(p);n/=p;}
 if(n>1)out.push_back(n);
 return out;
}
struct Cut{
 int mask;std::vector<std::vector<I>> known;
};
Cut transport(const std::vector<std::vector<I>>& a,const std::vector<int>& eps,
             const std::vector<int>& orient){
 std::map<I,std::vector<Occ>> pos,neg;std::vector<Edge> edges;
 int n=int(a.size()), k=int(orient.size());
 for(int i=0;i<n;++i){
   assert(a[i].size()==orient.size());
   for(int j=0;j<k;++j)for(I p:factors(a[i][j]))
     (eps[i]*orient[j]>0?pos:neg)[p].push_back({i,j});
 }
 assert(pos.size()==neg.size());
 for(auto &[p,v]:pos){
   assert(neg.count(p)&&neg[p].size()==v.size());
   for(size_t i=0;i<v.size();++i){
     assert(v[i].slot!=neg[p][i].slot);
     edges.push_back({p,v[i],neg[p][i]});
   }
 }
 W best=-1;int mask=0;
 for(int m=0;m<(1<<n);++m){
   W prod=1;
   for(auto e:edges)if(((m>>e.a.slot)^(m>>e.b.slot))&1)prod*=e.p;
   if(prod>best){best=prod;mask=m;}
 }
 if(__builtin_popcount(unsigned(mask))>n/2)mask^=(1<<n)-1;
 std::vector<std::vector<I>> known(n,std::vector<I>(k,1));
 for(auto e:edges){
   bool ba=(mask>>e.a.slot)&1,bb=(mask>>e.b.slot)&1;
   if(ba==bb)continue;
   auto hid=ba?e.b:e.a;
   known[hid.slot][hid.coordinate]*=e.p;
 }
 for(int i=0;i<n;++i)if(!(mask>>i&1)){
   W knownprod=1,totprod=1;
   for(int j=0;j<k;++j){
     assert(a[i][j]%known[i][j]==0);
     knownprod*=known[i][j];totprod*=a[i][j];
     for(int l=0;l<j;++l)assert(std::gcd(known[i][j],known[i][l])==1);
   }
   assert(knownprod*knownprod>=totprod);
 }
 return {mask,known};
}
void pairs(){
 std::vector<int> signs{1,1,-1,-1};
 const std::vector<std::vector<I>> s{{2,3},{5,7},{2,7},{5,3}};
 const std::vector<std::vector<I>> h{{3,2},{7,5},{7,6},{9,5}};
 const std::vector<I> gs{72,30,40,45}, gh{4,2,4,1};
 for(int which:{0,1,2}){
   auto a=which==1?h:s;
   auto g=which==1?gh:gs;
   if(which==2){
     a={{2,3},{5,7},{5,7},{2,3}};
     g={72,30,30,72};
   }
   auto out=transport(a,signs,which==2?std::vector<int>{1,1}:std::vector<int>{1,-1});
   for(size_t j=0;j<a.size();++j){
     I target=(which==1?a[j][0]-a[j][1]:a[j][0]+a[j][1])*g[j];
     assert(target==(which==1?4:360));
     if(out.mask>>j&1)continue;
     I d=out.known[j][0]*out.known[j][1];I n=0;
     for(I v=1;v<=d;++v){
       for(int small:{0,1}){
         I other;
         if(which==1){if(small==0)continue;other=v+target/g[j];}
         else{other=target/g[j]-v;if(other<v)continue;}
         if(other<1)continue;
         I x=small==0?v:other, y=small==0?other:v;
         if(x%out.known[j][0]==0 && y%out.known[j][1]==0 && std::gcd(x,y)==1)
           ++n;
       }
     }
     assert(n>=1&&n<=2);
   }
 }
 std::cout<<"fixed-sum, fixed-gap and product max-cut reconstruction fixtures: 3\n";
}
void blocks(){
 std::vector<std::vector<I>> draws{{11,13,15,17},{19,23,31,35},{19,23,31,35},{11,13,15,17}};
 for(auto row:draws){
   assert(row[0]-row[1]==row[2]-row[3]);
   for(size_t i=0;i<row.size();++i)for(size_t j=0;j<i;++j)assert(std::gcd(row[i],row[j])==1);
 }
 auto o=transport(draws,{1,1,-1,-1},{1,-1,-1,1});
 for(size_t i=0;i<draws.size();++i)if(!(o.mask>>i&1)){
  I n=0;
  for(I a=o.known[i][0];a<=35;a+=o.known[i][0])
   for(I b=o.known[i][1];b<=35;b+=o.known[i][1])
    for(I c=o.known[i][2];c<=35;c+=o.known[i][2]){
      I d=c-a+b;if(0<d&&d<=35&&d%o.known[i][3]==0)++n;
    }
  assert(n>0);
 }
 std::cout<<"private four-endpoint transport and reconstruction fixtures: 1\n";
}
void twists(){
 const std::vector<I> a{11,13,15,17,19,23,31,35};
 size_t cases=0;
 for(I p:{37,41,43,47,53,59,61,67,71,73,79,83,89,97,101}){
  std::vector<int> ch(p,-1);for(I j=1;j<p;++j)ch[j*j%p]=1;
  std::map<I,I> r,re;I diagonal=I(a.size())*a.size();
  for(I x:a)for(I y:a)if(x!=y){
    ++r[x-y]; re[x-y]+=ch[x]*ch[y];
  }
  I h=0, direct=0, alias=0;
  for(auto [gap,weight]:re){(void)gap;h+=weight*weight;}
  for(I x:a)for(I y:a)for(I z:a)for(I w:a)if(x-y==z-w){
    direct+=ch[x]*ch[y]*ch[z]*ch[w];
    if(x!=y&&(x*w-y*z)%p==0)++alias;
  }
  assert(direct==diagonal+h);
  I q=0;for(auto [gap,n]:r){(void)gap;q+=n;}
  assert(alias>=q);
  ++cases;
 }
 std::cout<<"exact real twisted fourth-moment/difference decompositions: "<<cases<<"\n";
}
void receivers(){
 constexpr int U=24;
 I crt=0,seq=0;
 for(int a=0;a<=U;++a)for(int b=0;b<=a;++b)
  for(int c=0;c<=b;++c)for(int d=0;d<=c;++d)
   for(int z=0;z<=d;++z){
    int x=a+b+c+d;
    int C=U-a+std::max(0,U-b-z)+std::max(0,U-c-d+z);
    assert(x<=2*U?C<=3*U-x:2*C<=4*U-x);
    ++crt;
   }
 auto g6=[](int x){return x<=2*U?6*U-2*x:4*U-x;};
 for(int b=2*U;b<=6*U;++b)for(int x=0;x<=4*U;++x){
  int score=std::min(b,g6(x))+std::min(b,g6(4*U-x));
  assert(2*score<=6*U+b);
  ++seq;
 }
 std::cout<<"exact gcd/size receiver and order-reversal grid fixtures: "<<crt<<" + "<<seq<<"\n";
}
int main(){pairs();blocks();twists();receivers();}
