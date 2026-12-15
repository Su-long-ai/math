#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <cmath>
#include <iostream>
#include <map>
#include <numeric>
#include <random>
#include <set>
#include <vector>
using I=long long;
using Z=__int128_t;
I mod(Z x,I q){I r=I(x%q); return r<0?r+q:r;}
I inv(I x,I q){
 I a=mod(x,q),b=q; Z s=1,t=0;
 while(b){I k=a/b; I c=a-k*b; a=b;b=c; Z u=s-k*t;s=t;t=u;}
 return a==1?mod(s,q):-1;
}
bool prime(I n){
 if(n<2)return false;
 for(I p=2;p*p<=n;++p)if(n%p==0)return false;
 return true;
}
bool smooth(I n,I y){
 for(I p=2;p<=y;++p)while(n%p==0)n/=p;
 return n==1;
}
I ppow(I p,int e){I q=1;while(e-->0)q*=p;return q;}
I powerful(I n){
 I h=1;
 for(I p=2;p*p<=n;++p)if(n%p==0){
   I q=1;int e=0;while(n%p==0){n/=p;q*=p;++e;}
   if(e>1)h*=q;
 }
 return h;
}
void inverse_primes(){
 size_t checks=0, accepted=0, nonsquare=0;
 std::mt19937 gen(20261215u);
 for(int e:{11,13,15,17,19}){
  I X=1LL<<e, y=I(std::pow(std::log(double(X)),1.5)), P=I(std::cbrt(double(X)));
  std::vector<I> a,ps;
  for(I u=X/2+1;u<=X;++u)if(smooth(u,y))a.push_back(u);
  for(I p=std::max(P,y+1);p<=2*P;++p)if(prime(p))ps.push_back(p);
  assert(!a.empty()&&!ps.empty());
  std::shuffle(a.begin(),a.end(),gen);if(a.size()>95)a.resize(95);
  for(I x:a)for(I z:a)if(x!=z){
   I g=std::gcd(x,z),D=x*(z/g),C=(z-x)/g, d=std::gcd(D,std::abs(C));
   D/=d;C/=d; I H=powerful(D),M=D/H;
   assert(std::gcd(D,std::abs(C))==1&&powerful(M)==1&&H>=1);
   assert(Z(C)*x*z==Z(z-x)*D&&Z(D)*2>=X);
   if(H>1)++nonsquare;
   for(I p:ps){
    I q=p*p, r=mod(Z(inv(x,q))-inv(z,q)+q/2,q)-q/2;
    Z num=Z(r)*D-C;
    assert(num%q==0);
    I k=I(num/q), j=inv(p,D);
    assert(j>0 && mod(k,D)==mod(-Z(C)*j*j,D));
    if(M>1){I l=inv(p,M);assert(l>0&&mod(k,M)==mod(-Z(C)*l*l,M));}
    if(std::abs(r)<=P)++accepted;
    ++checks;
   }
  }
 }
 assert(checks>10000&&accepted>50&&nonsquare>0);
 std::cout<<"primitive reciprocal marked readings: "<<checks<<" ("<<accepted<<" short; "<<nonsquare<<" powerful pair records)\n";
}
void strip_fixture(){
 std::array<I,3> q{43*43,47*47,53*53},b{},base{};
 for(size_t i=0;i<3;++i){b[i]=mod(-105*inv(2,q[i]),q[i]);base[i]=q[i]/2-20;}
 std::vector<std::array<I,4>> points;
 for(I v=1;v<=20;++v){
   std::array<I,4> row{v,0,0,0};bool fit=true;
   for(int j=0;j<3;++j){
     I r=mod(Z(b[j])*inv(v,q[j]),q[j]);
     if(r<base[j]||r>=base[j]+22){fit=false;break;}
     row[j+1]=(r*v-b[j])/q[j]; assert((r*v-b[j])%q[j]==0);
   }
   if(fit)points.push_back(row);
 }
 std::set<I> vals;for(auto row:points)vals.insert(row[0]);
 assert(vals.count(3)&&vals.count(5)&&vals.count(7));
 assert(points.size()>=3);
 for(auto row:points){
   I v=row[0], t=row[1]; assert(2*t==v-1);
   assert(2*b[0]-q[0]==-105&&105%v==0);
 }
 // Exact nonzero divisor constant from a two-modulus plane with both B nonzero.
 I Q=q[0]*q[1], A=1, B=-1,E=-1, C0=1;
 I rhs=Q*C0+B*b[0]*q[1]+E*b[1]*q[0];
 assert(rhs!=0 && rhs%q[0]!=0 && rhs%q[1]!=0);
 for(auto row:points){
   auto [v,t,u,w]=row;(void)w;
   assert(A*v+B*t+E*u==C0);
   I r=mod(Z(b[0])*inv(v,q[0]),q[0]),s=mod(Z(b[1])*inv(v,q[1]),q[1]);
   assert(Z(v)*(Q*A+B*q[1]*r+E*q[0]*s)==rhs);
 }
 std::cout<<"integer reciprocal strip fixture: "<<points.size()<<" actual cofactors\n";
}
void native(){
 size_t exact=0, boxes=0;
 for(I p:{7,11,17,23}){
   I q=p*p,a0=2;
   std::map<std::pair<I,I>,std::set<I>> bt;
   for(I x=1;x<q;++x)if(x%p){
     I b=inv(x,q),u=mod(a0*b,q)/p,j=b%p;
     for(I c=0;c<p;++c){
       assert(mod((a0+p*c)*b,q)/p==mod(u+c*j,p)); ++exact;
     }
     bt[{mod(u+2*j,p),mod(u+4*j,p)}].insert(x);
   }
   for(I l=0;l<p;++l)for(I k=0;k<p;++k){
     std::set<I> seen;
     for(I s:{l,mod(l+1,p)})for(I t:{k,mod(k+1,p)})
       for(I x:bt[{s,t}])seen.insert(x);
     assert(seen.size()<=4); ++boxes;
   }
 }
 std::cout<<"native top-digit identities: "<<exact<<"; arbitrary two-arc top boxes: "<<boxes<<"\n";
}
void farey(){
 size_t checked=0,big=0;
 for(I Q:{4,7,12,19,32})for(I b=1;b<160;++b)for(I a=(b+1)/2;a<=2*b;++a){
  I u=a,v=b,h0=0,h1=1,k0=1,k1=0; bool done=false;
  while(v){
   I t=u/v,h=h0+t*h1,k=k0+t*k1;
   I delta=a*k-b*h;
   if(Z(delta)*delta*Q*Q*Q<=Z(b)*b*k){
     if(k>Q){
       assert(k1>0&&k1<Q&&Z(k)*k*k1<Z(Q)*Q*Q);
       assert(std::abs(h*k1-h1*k)==1);
       ++big;
     }
     assert(h>0&&h<=3*k);++checked;done=true;break;
   }
   h0=h1;h1=h;k0=k1;k1=k;
   I rem=u%v;u=v;v=rem;
  }
  assert(done);
 }
 assert(big>50);
 std::cout<<"literal Farey admissions: "<<checked<<"; next-convergent branch: "<<big<<"\n";
}
void heavy(){
 size_t checked=0,vanishes=0;
 // Use two shifts here so the exact finite-difference factor and the
 // local derivative can be checked against a fully enumerated small period.
 for(I p:{2,3,5,7})for(int L=2;L<=3;++L){
   int m=p==2?5:3;
   I A=ppow(p,m),B=2*A, common=A*B;
   int shift_valuation=2*m+(p==2),c_valuation=(p==2||p==3),fact_valuation=c_valuation;
   I local=ppow(p,L), large=ppow(p,L+shift_valuation+fact_valuation);
   I lead=6/ppow(p,fact_valuation);
   I scale=ppow(p,shift_valuation+fact_valuation);
   I phase_coeff=common/ppow(p,shift_valuation)*lead;
   std::vector<I> values;values.reserve(local);
   for(I u=1;u<local;++u)if(u%p){
     auto f=[&](I x){I j=inv(x,large);assert(j>0);return mod(Z(j)*j,large);};
     I rem=mod(Z(f(u+A+B))-f(u+A)-f(u+B)+f(u),large);
     assert(rem%scale==0);
     I a=rem/scale,v=inv(u,p); I power=mod(Z(v)*v*v*v,p);
     assert(mod(a,p)==mod(Z(phase_coeff)*power,p)); ++checked;
     values.push_back(a);
   }
   I der=4; int dv=0;
   while(der%p==0){der/=p;++dv;}
   if(L/2>dv){
     // Exact sum zero: hist counts constant across each phase class
     // modulo local/p due to the top digit Taylor shifts.
     std::map<I,std::vector<I>> hist;
     for(I a:values){I low=a%(local/p);if(!hist.count(low))hist[low]=std::vector<I>(p);
       ++hist[low][a/(local/p)];}
     for(const auto &row:hist)for(I v:row.second)assert(v==row.second[0]);
     ++vanishes;
   }
 }
 assert(vanishes>0);
 std::cout<<"p-adic inverse-square finite-difference values: "<<checked
          <<"; exact local Taylor cancellation fixtures: "<<vanishes<<"\n";
}
int main(){inverse_primes();strip_fixture();native();farey();heavy();}
