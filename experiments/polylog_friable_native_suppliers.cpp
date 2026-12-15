#include <array>
#include <cassert>
#include <iostream>
#include <vector>
#include <map>
#include <numeric>
#include <set>
using I=long long;
using W=std::array<I,4>;
I power(I p,int j){I v=1;while(j--)v*=p;return v;}
I mod(I x,I m){I r=x%m;return r<0?r+m:r;}
I f(const W&x,I v,I w){return x[0]*v*w+x[1]*v-x[2]*w-x[3];}
I rn(I x,I p,I q){return x%(q/p)?0:(x%q?-1:p-1);}
I allsum(const W&x,const W&y,I p,I q){
 I t=0;
 for(I v=1;v<q;++v)if(v%p)for(I w=1;w<q;++w)if(w%p)
   t+=rn(f(x,v,w),p,q)*rn(f(y,v,w),p,q);
 return t;
}
void mixed(){
 int layer=0,parallel=0;
 for(I p:{3,5,7})for(int k:{2,3,4}){
  I q=power(p,k);
  for(int r=1;r<k;++r)for(I h:{0LL,1LL,q/p,q}){
   const W x{power(p,r),1,1,1},y{x[0]+h,1,1,1};
   if(h%power(p,r) || (y[0]/power(p,r))%p==0)continue;
   I n=(p-2)*power(p,k-2)*rn(h,p,q);
   assert(allsum(x,y,p,q)==p*p*n);
   ++layer;
  }
 }
 for(I p:{5,7,11,13})for(I l=1;l<p;++l)
   for(I j:{0LL,1LL,2LL,3LL}){
  if((l+j)%p==0)continue;
  const W x{p,2,3,1},y{p*(l+j),l*2+p*j,l*3+p,l+p*(j+1)};
  I J=0;
  for(I v=1;v<p;++v){
   I w=0;
   for(I t=1;t<p;++t)if(mod(2*v-3*t-1,p)==0)w=t;
   if(!w)continue;
   J+=mod(j*v*w+j*v-w-(j+1),p)==0;
  }
  assert(allsum(x,y,p,p*p)==p*p*(p*J-(p-2)));
  ++parallel;
 }
 std::cout<<"mixed-conductor same-three-root and parallel-line exact comparisons: "<<layer<<" + "<<parallel<<"\n";
}
using Counts=std::map<I,I>;
Counts gaps(const std::vector<I>&A,I q){
 Counts d;
 for(I a:A)if(a%q==0)for(I b:A)if(b%q==0)++d[a-b];
 return d;
}
std::vector<I> smooth(I n,const std::vector<I>& P){
 std::vector<I> a;
 auto rec=[&](auto&&self,int k,I v)->void {
  if(k==int(P.size())){if(v>1)a.push_back(v);return;}
  do{self(self,k+1,v);if(v>n/P[k])break;v*=P[k];}while(true);
 };
 rec(rec,0,1);return a;
}
void supplier(){
 const auto A=smooth(8192,{2,5,7}), B=smooth(8192,{3,11,13,19});
 const auto G=gaps(A,1),H=gaps(B,1);
 constexpr I q=10,r=33,D=q*r;
 for(I a:A)assert(std::gcd(a,r)==1);
 for(I b:B)assert(std::gcd(b,q)==1);
 const auto A0=gaps(A,q),B0=gaps(B,r);
 int checks=0,marked=0;
 auto inner=[](const Counts& x,const Counts&y,I m,int mode){
  I s=0;
  for(auto [h,z]:x){
   auto it=y.find(h);
   if(it==y.end())continue;
   if(mode==1&&h==0)continue;
   if(mode==2&&h%m)continue;
   if(mode==3&&(h==0||h%m))continue;
   s+=z*it->second;
  }
  return s;
 };
 const I E=inner(G,H,1,0),E0=G.at(0)*H.at(0);
 for(I p:{17,19,23,29}){
  I raw=inner(A0,B0,D*p,2);
  I m0=A0.at(0)*B0.at(0);
  I nz=inner(A0,B0,D*p,3);
  assert(raw==m0+nz);
  marked+=(int)nz;
  I J=inner(G,H,D*p,3);
  Counts primitive;
  const std::array<I,5> primes{2,3,5,11,p};
  for(auto [h,c]:G)if(H.count(h)){
   // Group the exact nonzero-numerator grid by reduced denominator.
   I cj=0;
   for(int mask=1;mask<32;++mask){
    I ram=1;
    for(int i=0;i<5;++i)if(mask>>i&1)
     ram*=h%primes[i]? -1:primes[i]-1;
    cj+=ram;
   }
   primitive[h]=c*H.at(h)*cj;
  }
  I sum=0;for(auto [h,v]:primitive)sum+=v;
  assert(sum-(D*p-1)*E0==D*p*J-(E-E0));
  assert(J>=nz);++checks;
 }
 assert(marked>0);
 std::cout<<"same true marked diagonal and ordinary-shift residue comparisons: "<<checks
          <<" with "<<marked<<" nonzero marked words\n";
}
I inv(I a,I m){for(I v=1;v<m;++v)if(a*v%m==1)return v;assert(false);return 0;}
void crt(){
 const std::array<I,4> primer{8,9,10,11};
 const std::array<I,4> retained{8,9,5,11};
 for(int i=0;i<4;++i){
  assert(primer[i]%retained[i]==0);
  for(int j=0;j<i;++j)assert(std::gcd(retained[i],retained[j])==1);
 }
 const I D=retained[0]*retained[1]*retained[2];
 const auto A=smooth(1700,{2,3,5,7,11,13});
 std::map<I,std::vector<I>> carries;
 std::map<I,std::array<I,3>> addresses;
 for(I x:A){
  std::array<I,3> u{};
  I s=0;
  for(int i=0;i<3;++i){
   I q=retained[i],c=D/q;
   u[i]=mod(x*inv(c,q),q);s+=c*u[i];
  }
  assert((s-x)%D==0);
  carries[(s-x)/D].push_back(x);addresses[x]=u;
 }
 int cells=0;
 for(const auto &[k,X]:carries){
  (void)k;
  if(X.size()<3)continue;
  std::set<std::array<I,3>> seen;
  std::array<std::set<I>,3> small;
  for(I x:X){
   const auto u=addresses[x];
   assert(seen.insert(u).second);
   for(int i=0;i<3;++i)small[i].insert(u[i]);
  }
  std::set<I> sum;
  for(I x:X)for(I y:X)sum.insert(x+y);
  I product=1;
  for(const auto& U:small){
   std::set<I> S;
   for(I a:U)for(I b:U)S.insert(a+b);
   product*=(I)S.size();
  }
  assert((I)sum.size()<=product);++cells;
 }
 assert(cells>0);
 std::cout<<"true smooth roots frozen-carry CRT cells: "<<cells<<"\n";
}
I mu(I n){
 I a=1;
 for(I p=2;p*p<=n;++p)if(n%p==0){
  n/=p;a=-a;
  if(n%p==0)return 0;
 }
 return n==1?a:-a;
}
I ram(I q,I h){
 I out=0;
 for(I d=1;d<=q;++d)if(q%d==0&&h%d==0)out+=d*mu(q/d);
 return out;
}
void conductors(){
 auto a=smooth(20,{2,3,5});
 Counts W;
 for(I x:a)for(I y:a)++W[x*y];
 const std::array<I,8> marks{18,24,27,30,36,40,45,48};
 constexpr I scale=2160;
 I raw=0,grouped=0,d0=0;
 Counts by_d;
 for(auto [a,w]:W){(void)a;d0+=w*w;}
 for(I q:marks)for(I d=1;d<=q;++d)if(q%d==0&&d>=3&&d<=16){
  assert(scale%q==0);by_d[d]+=scale/q;
  for(auto [x,u]:W)for(auto [y,v]:W)raw+=(scale/q)*u*v*ram(d,x-y);
 }
 for(auto [d,w]:by_d){
  I cd=0,pairs=0,all=0;
  for(auto [x,u]:W)for(auto [y,v]:W){
   cd+=u*v*ram(d,x-y);
   if((x-y)%d==0&&x!=y)pairs+=u*v;
   for(I j=1;j<=d;++j)if(d%j==0)all+=u*v*ram(j,x-y);
  }
  assert(all==d*(d0+pairs));
  grouped+=w*cd;
 }
 assert(raw==grouped&&by_d.size()>5);
 std::cout<<"actual additive conductor bins with exact marked complete moments: "<<by_d.size()<<"\n";
}
int main(){mixed();supplier();crt();conductors();}
