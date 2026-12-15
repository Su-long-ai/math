#include <algorithm>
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

I val(I x,I p){I k=0;assert(x);while(x%p==0){++k;x/=p;}return k;}
I anti_count(I J,I C,I p,int level){
 if(!J&&!C)return power(p,level-1);
 if(!J)return power(p,std::min<I>(level-1,val(C,p)));
 if(!C)return power(p,level-std::max<I>(1,(level-val(J,p)+1)/2));
 const I d=val(J,p),c=val(C,p);
 if(c<=d)return power(p,std::min<I>(level-1,c));
 if(level<=2*c-d)return power(p,level-std::max<I>(1,(level-d+1)/2));
 return 2*power(p,c);
}
void same_gap_charts(){
 const auto A=smooth(2048,{2,3,5,7,11}), B=smooth(2048,{13,17,19,23});
 I anti=0,origin=0,literal=0,delayed=0,nonzero=0;
 for(I p:{5,7,11,13}){
  const I qp=p*p;
  std::map<I,std::vector<std::array<I,2>>> X,Y;
  for(I a:A)for(I c:A)if(a>c&&a%p&&c%p&&(a-c)%p==0)X[a-c].push_back({a,c});
  for(I b:B)for(I d:B)if(b>d&&b%p&&d%p&&(b-d)%p==0)Y[b-d].push_back({b,d});
  int takes=0;
  for(const auto &[h,aa]:X){
   if(!Y.count(h))continue;
   std::vector<W> bank;
   for(const auto &[a,c]:aa)for(const auto &[b,d]:Y.at(h))
    if((a+b)%p&&(a-b)%p)bank.push_back({a,b,d,c});
   if(bank.size()<2)continue;
   for(auto x:bank)for(auto y:bank){
    if(x==y)continue;
    auto [a,b,d,c]=x;auto [A0,B0,D,C]=y;
    assert(a-c==h && b-d==h && A0-C==h && B0-D==h);
    const I r=a-b,t=A0-B0,J=a*B0-b*A0,L=h*(r-t),C0=L-2*J;
    for(I v:{-3LL,-1LL,0LL,1LL,2LL,7LL}){
     const I ax=a*v-d,bx=b*v-c,ay=A0*v-D,by=B0*v-C;
     assert(ax*by-ay*bx==(v+1)*(J*(v-1)+L));
    }
    for(int k=1;k<=4;++k){
     const I q=power(p,k); I aa0=0,oo=0,prior=0;
     for(I z=0;z<q;z+=p){
      aa0+=(z*(J*z+C0))%q==0;
      oo+=(J*z+L)%q==0;
      if(k>1&&z<q/p)prior+=(J*z+L)%(q/p)==0;
     }
     assert(aa0==anti_count(J,C0,p,k));
     if(k>1) {
      assert(aa0>=anti_count(J,C0,p,k-1));
      const I want=(J%(q/p)==0)?power(p,k-2)*(p*(L%q==0)-(L%(q/p)==0)):0;
      assert(oo-prior==want); ++origin;
     }
     ++anti;
    }
    const I e=val(h,p),k=h/power(p,e);
    I normalized=0;
    for(I u=0;u<p;++u)for(I w=0;w<p;++w){
      const I v=1+power(p,e+1)*u,W0=p*w;
      const W xx{a,b,c,d},yy{A0,B0,C,D};
      const I P=p*power(p,e);
      I fx=f(xx,v,-1+W0),fy=f(yy,v,-1+W0);
      assert(fx%P==0&&fy%P==0);
      assert(mod(fx/P,p)==mod(-r*u+k*w,p));
      assert(mod(fy/P,p)==mod(-t*u+k*w,p));
      normalized+=rn(fx/P,p,p)*rn(fy/P,p,p);
    }
    assert(normalized==((r-t)%p==0?p*p*(p-1):0));
    ++delayed;
    const I actual=allsum(x,y,p,qp);
    assert(actual>=0 && (J%p==0 || actual==0));
    if(actual>0)++nonzero;
    ++literal;
    if(++takes>=36)goto next_p;
   }
  }
  next_p:;
 }
 assert(anti&&origin&&literal&&delayed&&nonzero);
 std::cout<<"same physical nonzero gap swapped forms: "<<literal
          <<" anti disk="<<anti<<" origin="<<origin
          <<" delayed="<<delayed<<" positive whole Gram="<<nonzero<<"\n";
}


void weighted_shifts(){
 const auto A=smooth(320,{2,3,5,7,11}),B=smooth(250,{2,3,7,13,17});
 Counts W;
 for(I a:A)for(I b:B)W[a+b]+=(a%5+1)*(b%3+1);
 I complete=0,shift=0,off=0,zero=0;
 for(I d:{12,15,18,20,24,27,28,32,33,36,40}){
  Counts residue,gap;
  for(auto [a,w]:W)residue[a%d]+=w;
  for(auto [a,u]:W)for(auto [b,v]:W)gap[a-b]+=u*v;
  I A0=0,B0=0,A1=0;
  for(auto [r,w]:residue){(void)r;A0+=w*w;}
  for(auto [h,w]:gap)if(h%d==0){B0+=w;if(h)A1+=w;}
  assert(A0==B0&&A0==A1+gap.at(0));
  ++complete;off+=A1;zero+=gap.at(0);
  for(auto [h,w]:gap)if(h&&h%d==0&&w)++shift;
 }
 assert(complete&&shift&&off&&zero);
 std::cout<<"weighted two-sum complete congruence ledgers: "<<complete
          <<" nonzero observed shift residues="<<shift<<"\n";
}
I chi(I a,I p){
 a=mod(a,p);
 if(!a)return 0;
 for(I v=1;v<p;++v)if(v*v%p==a)return 1;
 return -1;
}
void sideband(){
 const auto A=smooth(20000,{2,3,5,7}),B=smooth(20000,{11,13,17,19,23});
 I tot=0,nonzero=0;
 for(I p:{7,11,13,17}){
  using Bank=std::map<I,std::array<std::vector<I>,2>>;
  Bank U,V;
  auto lane=[&](I a){a=mod(a,p);return 4*std::min(a,p-a)<=p-1;};
  auto fill=[&](const std::vector<I>&S,Bank& bank,bool first){
   for(I a:S)if(a%p&&lane(a)==first)
    for(I c:S)if(a>c&&c%p&&lane(c)==first&&chi(a,p)==chi(c,p))
     bank[a-c][chi(a,p)==1].push_back(a);
  };
  fill(A,U,true);fill(B,V,false);
  for(const auto &[h,X]:U){
   if(!V.count(h))continue;
   auto Y=V.at(h);
   for(int sx:{0,1})for(int sy:{0,1}){
    const auto &x=X[sx], &y=Y[sy];
    const I W=I(x.size())*I(y.size());
    if(!W)continue;
    I S=0,Sminus=0;
    for(I t=1;t<p;++t){
     I C=0;
     for(I a:x)for(I b:y){
      assert(a%p&&b%p&&mod(a-b,p)&&mod(a+b,p));
      C+=mod(a+t*b,p)==0;
     }
     const I Nj=p*C-W;
     S+=chi(t,p)*Nj;
     if(t==p-1)Sminus=Nj;
    }
    assert(S==chi(-1,p)*(2*sx-1)*(2*sy-1)*p*W);
    assert(Sminus==-W);
    ++tot;nonzero+=h%p!=0;
   }
  }
 }
 assert(tot&&nonzero);
 std::cout<<"exact primitive linear signed same-gap lanes: "<<tot
          <<" with unit literal gap="<<nonzero<<"\n";
}
void three_denominators(){
 const I p=7,L=121,Z=4013*p;
 I all=0,triples=0;
 for(I a=1;a<Z/p;++a){
  const I root=a*p;
  auto list=[&](I S){
   std::vector<std::array<I,2>> d;
   for(I q=1;q<=L;++q){
    const I b=(S<0?-1:1)*(2*q*std::abs(S)+Z)/(2*Z);
    if(std::gcd(b,q)==1&&L*std::abs(q*S-b*Z)<=Z)
     d.push_back({b,q});
   }
   return d;
  };
  bool no_p=true;
  for(I j=0;j<p;++j)for(const auto &w:list(root+j*Z/p))no_p&=w[1]%p!=0;
  if(!no_p)continue;
  for(I j=1;j<p;++j)for(I t=1;t<p-1;++t){
   std::array<I,3> Js{0,j,-t*j};
   std::array<std::array<I,2>,3> tuple{};
   bool ok=true;
   for(int k=0;k<3;++k){
    auto D=list(root+Js[k]*Z/p);
    if(D.empty()||D.front()[1]<=L/4){ok=false;break;}
    tuple[k]=D.front();
   }
   if(!ok)continue;
   auto small=[&](int i,int j0){
    const auto [b,q]=tuple[i];
    const auto [B,Q]=tuple[j0];
    I K=p*(B*q-b*Q)-(Js[j0]-Js[i])*q*Q;
    assert(q%p&&Q%p&&q!=Q&&K&&std::abs(K)<=2*p&&K%std::gcd(q,Q)==0);
    ++all;return K;
   };
   I k01=small(0,1),k02=small(0,2),k12=small(1,2);
   assert(k12*tuple[0][1]-k02*tuple[1][1]+k01*tuple[2][1]==0);
   ++triples;
  }
 }
 assert(triples&&all==3*triples);
 std::cout<<"literal three-way ordinary denominator transitions: "<<triples
          <<" nonzero small minors="<<all<<"\n";
}


I kernel(I n){
 I k=1;
 for(I p=2;p*p<=n;++p){
  int parity=0;while(n%p==0){n/=p;parity^=1;}
  if(parity)k*=p;
 }
 return k*n;
}
void quadratic_transport(){
 const auto A=smooth(8192,{2,3,5,7}),B=smooth(8192,{11,13,17,19,23});
 I checks=0,shifts=0;
 for(I p:{11,13,17,19,23}){
  std::vector<I> U,V;
  for(I a:A)if(a%p)U.push_back(a);
  for(I b:B)if(b%p)V.push_back(b);
  Counts X=gaps(U,1),Y=gaps(V,1),chi_X,chi_Y;
  for(I a:U)for(I c:U)chi_X[a-c]+=chi(a,p)*chi(c,p);
  for(I b:V)for(I d:V)chi_Y[b-d]+=chi(b,p)*chi(d,p);
  I I0=0,S=0,Z=0;
  for(auto [h,w]:X)if(Y.count(h)){
   I0+=chi_X[h]*Y[h];
   Z+=chi_X[h]*Y[h]*rn(h,p,p);
   if(h%p==0){
    assert(chi_X[h]==w && chi_Y[h]==Y[h]);
    S+=w*Y[h];
    if(h)++shifts;
   }
   std::vector<I> poly(p);
   for(I j=1;j<p;++j)poly[mod(h*j,p)]+=chi(j,p);
   for(I t=0;t<p;++t)assert(poly[t]==chi(h,p)*chi(t,p));
   ++checks;
  }
  assert(Z==p*S-I0);
 }
 // Use literal squarefree private palettes, not factored mock words.
 auto pool=[](std::vector<I> primes){
  std::vector<I> V{1};
  for(I p:primes){auto W=V;for(I v:W)V.push_back(p*v);}
  return V;
 };
 const auto U=pool({2,3,5,7,11,13}),V=pool({17,19,23,29,31});
 std::map<I,std::vector<std::array<I,2>>> B0;
 for(I b:V)for(I d:V)if(b>d)B0[b-d].push_back({b,d});
 I coded=0;
 std::map<I,std::set<W>> menu;
 for(I a:U)for(I c:U)if(a>c&&B0.count(a-c))
  for(auto [b,d]:B0[a-c]){
   I g1=std::gcd(a,c),g2=std::gcd(b,d);
   I u=a/g1,v=c/g1,x=b/g2,y=d/g2,D=(u*v)*(x*y);
   assert(std::gcd(g1,g2)==1 && kernel(D)==D);
   assert(std::gcd(u*v,a-c)==1);
   I d1=u-v,d2=x-y,G=std::gcd(d1,d2);
   assert(g1==d2/G && g2==d1/G);
   assert(g1*d1==g2*d2 && g1*d1==a-c);
   menu[D].insert({a,c,b,d});
   ++coded;
  }
 for(const auto &[D,words]:menu){
  std::set<std::array<I,4>> seen;
  for(auto [a,c,b,d]:words){
   I g1=std::gcd(a,c),g2=std::gcd(b,d);
   assert(seen.insert({a/g1,c/g1,b/g2,d/g2}).second);
   assert((a/g1)*(c/g1)*(b/g2)*(d/g2)==D);
  }
 }
 assert(checks&&shifts&&coded);
 std::cout<<"physical quadratic primitive shift checks: "<<checks<<" divisible nonzero shifts="<<shifts
          <<" squareclass-decoded private words="<<coded<<"\n";
}


void combined_ap_product(){
 const auto A=smooth(1500,{2,3,5,7,11,13,17,19});
 I tests=0,positions=0;
 for(I m:{8,9,12,25,36})for(I q:{11,13,17,19,23,29}){
  if(std::gcd(m,q)!=1)continue;
  const I z=m*q;
  Counts U,P,additive;
  std::map<I,Counts> row;
  for(I a:A)if(std::gcd(a,z)==1){
   ++U[mod(a,z)];++row[a%m][(a-a%m)/m];
  }
  I complete=0,index_colls=0;
  for(auto [r,w]:U)complete+=w*w;
  for(const auto &[t, J]:row){
   (void)t;
   for(auto [a,u]:J)for(auto [b,v]:J)if((a-b)%q==0)index_colls+=u*v;
  }
  assert(index_colls==complete);
  for(auto [a,u]:U)for(auto [b,v]:U)P[mod(a*b,z)]+=u*v;
  for(I r=1;r<z;++r)if(std::gcd(r,z)==1){
   I same=0;
   for(auto [a,u]:U){
    I b=mod(r*inv(a,z),z);
    if(U.count(b))same+=u*U.at(b);
   }
   assert(same==P[r]&&same<=complete);
   ++positions;
  }
  ++tests;
 }
 assert(positions&&tests);
 std::cout<<"combined progression product/Cauchy banks: "<<tests
          <<" literal unit positions="<<positions<<"\n";
}


void genuine_kloosterman(){
 I words=0,grams=0,off=0,ramchecks=0,fixed=0;
 auto U=smooth(240,{2,3,5,7,11,13});
 for(I p:{5,7,11,13,17}){
  std::vector<std::array<I,2>> X;
  for(I a:U)if(a%p)
   for(I c:U)if(c%p && a!=c && X.size()<18 && (a+2*c)%7==0)
    if(std::find(X.begin(),X.end(),std::array<I,2>{a-c,4*a*c})==X.end())
     X.push_back({a-c,4*a*c});
  std::vector<I> I4(p);
  for(I a:{1LL,2LL,3LL,7LL})if(a%p){
   Counts r;
   I T0=0,T1=0,real=0;
   for(I c:U)if(c%p){
    I w=c%5+1;
    r[c%p]+=w;T0+=w*chi(c,p);T1+=w*chi(1-a*inv(c%p,p),p);
   }
   for(I x=0;x<p;++x){
    I P=0;
    for(I c:U)if(c%p)
     P+=(c%5+1)*chi((1-x*inv(a%p,p))*(1-x*inv(c%p,p)),p);
    real+=P*P;
   }
   I diagonal=0;for(auto [u,v]:r){(void)u;diagonal+=v*v;}
   assert(real==p*diagonal-T0*T0-T1*T1);
   ++fixed;
  }
  for(I j=1;j<p;++j)I4[j]=inv(4*j%p,p);
  for(auto x:X){
   const auto [h,A]=x;
   std::vector<I> src(p);
   for(I t=1;t<p;++t)for(I j=1;j<p;++j)
    ++src[mod(t*h+j*A-t*t*I4[j],p)];
   const I sq=(h*h+A)%p!=0;
   for(I v=1;v<p;++v)assert(src[0]-src[v]==p*sq+1);
   assert(kernel(h*h+A)==1);
   ++words;
  }
  for(auto x:X)for(auto y:X){
   const auto [h,A]=x;const auto [H,B]=y;const I diff=h-H;
   std::vector<I> hist(p);
   for(I t=0;t<p;++t)for(I j=1;j<p;++j)for(I k=1;k<p;++k)
    ++hist[mod(t*diff+A*j-B*k-t*t*(I4[j]-I4[k]),p)];
   I z=((diff%p==0)?p*rn(A-B,p,p):0);
   for(I l=2;l<p;++l)
    z+=chi(-1,p)*p*chi(l*(B*l*l-(A+B+diff*diff)*l+A),p);
   for(I u=1;u<p;++u)assert(hist[0]-hist[u]==z);
   ++grams;off+=(diff%p!=0||((A-B)%p!=0));
   for(I x0=0;x0<p;++x0){
    auto aa=mod(h+h,p);
    if(x0==0||x0==aa){
     assert(chi((x0-h)*(x0-h)+A,p)==chi(h*h+A,p));
     ++ramchecks;
    }
   }
  }
 }
 assert(words&&grams&&off&&ramchecks&&fixed);
 std::cout<<"unmasked true Kloosterman sources: "<<words
          <<" exact cubic Grams="<<grams<<" nonidentical addresses="<<off
          <<" same-gap square atoms="<<ramchecks<<" shared-owner Grams="<<fixed<<"\n";
}


void linked_chirps(){
 const auto U=smooth(360,{2,5,7}), V=smooth(360,{3,11,13});
 std::map<I,std::vector<std::array<I,2>>> GU,GV;
 for(I a:U)for(I c:U)if(a>c)GU[a-c].push_back({a,c});
 for(I b:V)for(I d:V)if(b>d)GV[b-d].push_back({b,d});
 std::vector<W> bank;
 I tangents=0, axes=0, factors=0, moving=0, signed_ok=0, depths=0;
 for(auto &[h,ux]:GU)if(GV.count(h))
  for(auto [a,c]:ux)for(auto [b,d]:GV[h]){
   I k=a-b,s=a+d,A=4*a*d,B=4*b*c;
   assert(a-c==b-d && a-b==c-d && a+d==b+c);
   assert(A==s*s-(h+k)*(h+k)&&B==s*s-(h-k)*(h-k));
   if(!k || h==k || h==-k)continue;
   I u=k*k-h*h,z=2*h*s;
   if(u==z||u==-z||h*u==k*z||h*u==-k*z)continue;
   using J=__int128;
   J j=u,r=z,S=s,H=h,K=k;
   J witness=S*j*r+H*r*r-H*j*j;
   assert(witness*witness==H*H*j*j*j*j+(S*S-H*H-K*K)*j*j*r*r+K*K*r*r*r*r);
   assert(witness);
   bank.push_back({h,k,s,u*z});++tangents;
  }
 for(I p:{5,7,11,13,17,19,23,29}){
  I n=0;std::set<W> seen;
  for(auto [h,k,s,uz]:bank){
   I A=mod(s*s-(h+k)*(h+k),p),B=mod(s*s-(h-k)*(h-k),p);
   I m=mod(B-A,p);
   if(!(h%p&&k%p&&s%p&&uz%p&&A&&B&&m))continue;
   I ell=mod((k*k-h*h)*inv(mod(2*h*s,p),p),p);
   I v1=mod(2*h,p),v0=mod(v1*ell,p);
   if(v0==v1||mod(v0+v1,p)==0)continue;
   I L=mod(v1-v0,p);
   I M=mod(m*(inv(v1,p)-inv(v0,p)),p);
   if(!(M&&mod(L+M,p)&&mod(L-M,p)))continue;
   if(mod(s+h*(inv(ell,p)-ell),p)==0)continue;
   I tau=mod(-L*inv(M,p),p);
   if(mod(tau*tau*tau*tau-1,p)==0)continue;
   if(!seen.insert({A,B,L,M}).second)continue;
   if(n++>=12)break;
   I i2=inv(2,p),i4=inv(4,p);
   std::vector<I> vi(p),w(p);
   for(I v=1;v<p;++v){
    vi[v]=mod(m*inv(v,p),p);
    I z=mod(v-vi[v],p),r=mod(v+vi[v],p);
    w[v]=chi(z*z*i4+B,p);
    assert(w[v]==chi(r*r*i4+A,p));
   }
   assert(w[v1]==1&&w[v0]==1);
   std::vector<std::vector<I>> g(p,std::vector<I>(p));
   for(I l=1;l<p;++l){
    I alpha=mod(2*k*inv(l,p),p), gamma=mod(2*h*l,p);
    I Xp=mod(h*l+k*inv(l,p),p), Xm=mod(-h*l+k*inv(l,p),p);
    assert(mod(alpha*gamma,p)==m);
    I Q=mod(Xp*Xp+A,p);
    assert(Q==mod(Xm*Xm+B,p)&&chi(Q,p)==w[gamma]);
    for(I x=0;x<p;++x)for(I y=0;y<p;++y){
     I P=mod((x+Xp)*(x+Xp)+A,p),R=mod((y+Xm)*(y+Xm)+B,p);
     assert((P==R)==(mod((x+y+alpha)*(x-y+gamma),p)==m));
     I rhs=p*chi(R,p)*(P==R)-chi(P,p)-chi(R,p);
     I raw=0;
     for(I lmd=1;lmd<p-1;++lmd)raw+=chi(1+lmd,p)*chi(P+lmd*R,p);
     assert(rhs==raw);
     g[x][y]+=chi(Q,p)*rhs;
    }
   }
   std::vector<std::vector<I>> D(p,std::vector<I>(p));
   I pairs=0;
   for(I v=1;v<p;++v)for(I r=1;r<p;++r){
    I dx=mod(v-r,p),dy=mod(vi[v]-vi[r],p);
    D[dx][dy]+=w[v]*w[r];
    if(dx==L&&dy==M)++pairs;
   }
   assert(pairs==2&&D[L][M]==2);
   I nw=0,norm=0;for(I v=1;v<p;++v)nw+=w[v]*w[v];
   for(I x=0;x<p;++x)for(I y=0;y<p;++y)if(x||y)norm+=D[x][y]*D[x][y];
   assert(norm==2*nw*(nw-1)-nw);
   for(auto [t,u]:{std::array<I,2>{1,1},{1,2},{2,1},{1,p-1},{2,p-1}}){
    I xi=mod((t+u)*i2,p),eta=mod((t-u)*i2,p);
    std::vector<I> lf(p),rf(p);
    for(I x=0;x<p;++x)for(I y=0;y<p;++y){
     lf[mod(-t*x-u*y,p)]+=g[x][y];
     rf[mod(xi*x+eta*y,p)]+=p*D[x][y];
    }
    for(I z=1;z<p;++z)assert(lf[z]-rf[z]==lf[0]-rf[0]);
    ++factors;
   }
   I flat=std::accumulate(w.begin(),w.end(),I(0));
   I fixedsum=0, moving_sum=0;
   for(I rho=0;rho<p;++rho){
    I d0=mod(L+rho*M,p), proj=0,paired=0;
    std::vector<I> fiber(p);
    for(I v=1;v<p;++v)fiber[mod(v+rho*vi[v],p)]+=w[v];
    for(I x=0;x<p;++x)for(I y=0;y<p;++y)
     if(mod(x+rho*y,p)==d0)proj+=D[x][y];
    for(I x=0;x<p;++x)paired+=fiber[x]*fiber[mod(x-d0,p)];
    assert(proj==paired);++axes;
    if(rho==1||rho==p-1){
     I replay=0;
     I delta=(rho==1?L+M:L-M);
     auto rr=[&](I x){
      return rho==1?(1+chi(x*x-4*m,p))*chi(x*x+4*A,p)
                   :(1+chi(x*x+4*m,p))*chi(x*x+4*B,p);
     };
     for(I x=0;x<p;++x)replay+=rr(x)*rr(x-delta);
     assert(proj==replay);fixedsum+=proj;
    }
    if(rho==tau){
     I diag=0,other=0;
     for(I v=1;v<p;++v){
      I r=mod(tau*vi[v],p);
      diag+=w[v]*w[v];
      if(r!=v)other+=w[v]*w[r];
     }
     assert(proj==diag+other);moving_sum=proj;++moving;
    }
   }
   I sign=2*p*p-p*(fixedsum+moving_sum)+2*flat*flat;
   if(sign>0)++signed_ok;
   if(n==1 && p<=13) for(int j:{2,3,4}){
    if(j==4 && p>=11)continue;
    I q=power(p,j),mp=mod(4*h*k,q);
    I bq=mod((k*k-h*h)*inv(mod(s,q),q),q);
    I aq=mod(2*h,q);
    assert(aq%p==v1&&bq%p==v0);
    std::vector<I> mi(q);
    for(I v=1;v<q;++v)if(v%p)mi[v]=mod(mp*inv(v,q),q);
    I U1=mod(aq-bq,q),U2=mod(mi[aq]-mi[bq],q);
    I T1=mod(2*aq,q),T2=mod(2*mi[aq],q);
    I simple=0,tangent=0;
    for(I v=1;v<q;++v)if(v%p)for(I r=1;r<q;++r)if(r%p){
     I dx=v-r,dy=mi[v]-mi[r], weight=w[v%p]*w[r%p];
     simple+=weight*rn(dx-U1,p,q)*rn(dy-U2,p,q);
     tangent+=weight*rn(dx-T1,p,q)*rn(dy-T2,p,q);
    }
    I expected=power(p,j/2)-power(p,(j-1)/2);
    assert(simple==0&&tangent==p*p*expected);
    ++depths;
   }
  }
 }
 assert(tangents&&factors&&moving&&signed_ok&&depths);
 std::cout<<"linked true chirps: "<<tangents<<" rational witnesses, "
          <<factors<<" exact squared coefficients, "<<axes<<" exact slope ledgers, "
          <<moving<<" moving-line exclusions ("<<signed_ok<<" positive at finite primes), "
          <<depths<<" primitive square/two-simple lift checks\n";
}


void native_uncompensated(){
 I checked=0, bands=0, actual=0;
 for(auto [a,b,c,d,u]:{std::array<I,5>{70,9,64,3,35},
                         {154,27,128,1,77},{143,25,128,10,143}}){
  I h=a-c,k=a-b,s=a+d,m=4*h*k,B=4*b*c,Q=u*u;
  assert(a-c==b-d&&a-b==c-d&&a+d==b+c&&a%u==0);
  if(std::gcd(b*c*d,u)!=1)continue;
  assert(std::gcd(m*s,u)==1);
  std::vector<I> ps;I z=u;
  for(I p=2;p*p<=z;++p)if(z%p==0){ps.push_back(p);z/=p;assert(z%p);}
  if(z>1)ps.push_back(z);
  for(I D:{-1LL,0LL,1LL,2LL,3LL}){
   if(a+u*D<=0)continue;
   I x=2*k+u*D;
   assert(std::gcd(x,u)==1);
   I y=mod(m*inv(mod(x,Q),Q),Q);
   assert(mod(y-2*h,Q)==mod(-u*h*D*inv(mod(k,u),u),Q));
   for(I p:ps){
    I q=p*p;
    for(I be=1;be<q;++be)if(be%p){
     std::vector<I> hst(q);
     for(I v=1;v<q;++v)if(v%p){
      I rm=mod(v-m*inv(v,q),p);
      I w=chi(rm*rm*inv(4%p,p)+B,p);
      hst[mod(be*m*inv(v,q),q)]+=w*rn(v-x,p,q);
     }
     hst[mod(be*m*inv(mod(x,q),q),q)]-=p;
     for(I t=0;t<q;++t)assert(hst[t]==hst[t%p]);
     ++checked;
    }
   }
   I H=std::max(1LL,std::max(-D,D));
   for(I be=1;be<u;++be)if(std::gcd(be,u)==1){
    I slot=mod(be*h*inv(mod(k,u),u),u);
    if(std::min(slot,u-slot)*10*H>u)continue;
    for(I i=0;i<u;++i){
     I beta=be+i*u;assert(std::gcd(beta,u)==1);
     I phase=mod(beta*(y-2*h),Q);
     assert(phase%u==0);
     assert(std::min(phase,Q-phase)*10<=Q);
     ++bands;
    }
   }
   ++actual;
  }
 }
 assert(checked&&bands&&actual);
 std::cout<<"true uncompensated partial inverse: "<<checked
          <<" primitive alpha completions, "<<bands<<" live beta lifts, "
          <<actual<<" actual shift fixtures\n";
}


I inv_euclid(I a,I m){
 I r=m,s=a,t=0,u=1;
 while(s){I q=r/s,z=r-q*s;r=s;s=z;z=t-q*u;t=u;u=z;}
 assert(r==1);return mod(t,m);
}
I mul_mod(I a,I b,I m){return I((static_cast<__int128>(a)*b)%m);}
void deep_native_stencils(){
 I exact=0,recon=0,psdcross=0,positive=0,negative=0,flat=0;
 for(auto [a,b,c,d,u]:{std::array<I,5>{70,9,64,3,35},
                         {154,27,128,1,77},{143,25,128,10,143}}){
  I h=a-c,k=a-b,m=4*h*k;
  assert(a+d==b+c&&std::gcd(m,u)==1);
  for(I C:{1LL,2LL})if(std::gcd(C,u)==1)
   for(I p:{5,7,11,13})if(u%p==0)for(int r:{2,3,4})if(p>r+1){
    I q=power(p,r+2),product=1,main=0,fact=1;
    for(int i=1;i<=r;++i)fact*=i;
    I bin=1;
    for(int j=0;j<=r;++j){
     I x=mod(2*k-u*C*(j+1),q), t=inv_euclid(x,q);
     main=mod(main+((r-j)%2?-1:1)*bin*t,q);
     product=mul_mod(product,x,q);
     if(j<r)bin=bin*(r-j)/(j+1);
    }
    I norm=mul_mod(m,inv_euclid(product,q),q);
    I rhs=mul_mod(mul_mod(fact,mod(power(u*C,r),q),q),norm,q);
    assert(mod(mul_mod(m,main,q)-rhs,q)==0);++exact;
   }
  I D=1;for(I j=1;j<=3;++j)D*=2*k-u*j;
  I N=8*h*k,z=std::gcd(N,D),num=N/z,den=D/z;
  if(den<0){den=-den;num=-num;}
  I p0=power(u,6),res=mod(mul_mod(num,inv_euclid(mod(den,p0),p0),p0),p0);
  assert(mod(mul_mod(res,den,p0)-num,p0)==0);
  assert((num*6*power(u,3))%k==0);
  ++recon;
 }
 for(I p:{5,7,11,13}){
  I q=p*p,h=2,c0=-h,a=2*p,c=a-h,alpha=1;
  assert(c>0&&a%p==0&&std::gcd(c,p)==1);
  std::vector<I> bs;
  for(I b=3;b<5*q;b+=2)if(b%p&&(b-h)%p&&(b+4*c0)%p)bs.push_back(b);
  auto cross=[&](I b,I t,I modulus){
   I k=b-a,kt=t-a,m=4*c0*k;
   I D1=2*alpha*kt,D2=8*c0;
   I S=0;
   for(I v=1;v<modulus;++v)if(v%p){
    I r=mod(v-D1,modulus);
    if(!r||r%p==0)continue;
    I vx=inv_euclid(v,modulus),rx=inv_euclid(r,modulus);
    if(mod(m*(vx-rx)-D2,modulus))continue;
    I X=mod(v+m*vx,p),Y=mod(r+m*rx,p);
    S+=(X!=0)&&(Y!=0);
   }
   return S;
  };
  for(I b:bs)for(I t:bs){
   if((b+3*t)%7)continue;
   I v=cross(b,t,q)-cross(b,t,p);
   I ideal=p*((b-t)%q==0)-((b-t)%p==0);
   assert(v==ideal);++psdcross;
   if(b!=t && v>0)++positive;
   if(b!=t && v<0)++negative;
  }
  for(I r=0;r<p;++r){
   std::vector<I> top(p);
   for(I b:bs)if(b%p==r && b/p%p<=(p-1)/2)top[b/p%p]+=b%4+1;
   I R=std::accumulate(top.begin(),top.end(),I(0)),C=0;
   for(I s=0;s<p;++s)for(I t=0;t<p;++t)
    C+=top[s]*top[t]*(p*(s==t)-1);
   I sq=0;for(I v:top)sq+=v*v;
   assert(C==p*sq-R*R);
   assert((p+1)*C>=(p-1)*R*R);
   std::vector<I> uniform(p,7);
   I mask_term=0;
   for(I s=0;s<p;++s)for(I t=0;t<p;++t){
    assert(uniform[s]-7==0);
    if(s<=(p-1)/2&&t<=(p-1)/2)mask_term+=uniform[s]*uniform[t]*(p*(s==t)-1);
   }
   assert(mask_term>0);++flat;
  }
 }
 assert(exact&&recon&&psdcross&&positive&&negative&&flat);
 std::cout<<"deep native stencils: "<<exact<<" modular differences, "
          <<recon<<" rational reconstructions; "<<psdcross<<" exact fine-minus-coarse crosses ("
          <<positive<<" positive, "<<negative<<" negative physical offdiagonal), "
          <<flat<<" masked-flat obstructions\n";
}


std::vector<I> square_dyad(I T,std::vector<I> ps){
 std::vector<I> out;
 for(I mask=1;mask<(1LL<<ps.size());++mask){
  I x=1; for(std::size_t j=0;j<ps.size();++j)if(mask>>j&1)x*=ps[j];
  if(x>T/2&&x<=T)out.push_back(x);
 }
 return out;
}
void reciprocal_quartets(){
 I words=0,zero=0,fringe=0,grams=0,unitkern=0,rows=0;
 for(I T:{360,400,440,500}){
  auto A=square_dyad(T,{2,17,19,23}),B=square_dyad(T,{3,7,43,47});
  auto C=square_dyad(T,{5,13,59,67}),D=square_dyad(T,{11,29,31,37});
  if(A.empty()||B.empty()||C.empty()||D.empty())continue;
  std::map<std::array<I,2>,I> rationals;
  std::vector<std::array<I,2>> physical;
  for(I a:A)for(I b:B)for(I c:C)for(I d:D){
   W x{a,b,c,d},l{},r{};I H=a+d-b-c,P=a*b*c*d;
   if(!H){++zero;continue;}
   I g=std::gcd(H,P),A0=H/g,L=P/g;
   I lp=1,rp=1;
   for(int i=0;i<4;++i){
    l[i]=std::gcd(L,x[i]);r[i]=x[i]/l[i];lp*=l[i];rp*=r[i];
   }
   assert(lp==L&&rp==g);
   std::array<int,4> ord{0,1,2,3};
   std::sort(ord.begin(),ord.end(),[&](int i,int j){return r[i]<r[j];});
   auto [i,j,k,t]=ord;
   assert(power(r[i]*r[j],2)<=g);
   auto sg=[](int i){return i==0||i==3?1:-1;};
   I U=A0*r[i]*r[j],S=sg(i)*x[i]+sg(j)*x[j],L1=sg(k)*l[k],L2=sg(t)*l[t];
   I factor=U*S+L1*L2;
   assert(factor && (U*r[k]-L2)*(U*r[t]-L1)==factor);
   ++rationals[{A0,L}];physical.push_back({A0,L});++words;
  }
  for(I p:{503,1009}){
   I c2=0; std::vector<I> hist(p);
   for(auto [A0,L]:physical){
    I res=mod(A0*inv_euclid(L%p,p),p);assert(res);++hist[res];
   }
   for(I v:hist)c2+=v*v;
   I direct=0,real=0;
   for(auto x:physical)for(auto y:physical)direct+=mod(x[0]*y[1]-x[1]*y[0],p)==0;
   for(auto [x,count]:rationals){(void)x;real+=count*count;}
   assert(direct==c2&&c2>=real);
   fringe+=c2-real;++grams;
  }
 }
 for(I p:{5,11,17}){
  std::vector<I> invp(p),hist(p);
  for(I a=1;a<p;++a)invp[a]=inv_euclid(a,p);
  for(I a=1;a<p;++a)for(I b=1;b<p;++b)for(I c=1;c<p;++c){
   I H=mod(a-b-c,p),U=mod(invp[a]*invp[b]*invp[c],p);
   std::vector<I> row(p);
   for(I d=1;d<p;++d){
    I z=mod((H+d)*U*invp[d],p);++hist[z];++row[z];
   }
   if(H==0)assert(row[U]==p-1);
   else for(I t=0;t<p;++t)assert(row[t]==(t!=U));
   ++rows;
  }
  for(I t=1;t<p;++t)assert(hist[0]-hist[t]==1);
  ++unitkern;
 }
 I corners=0;
 for(I p:{11,13,17,19,23}){
  const I u=35,a=70,b=9,c=64,d=3,h=a-c,k=a-b,v=3,e0=3,e1=2;
  assert(a+d==b+c);
  const I omnum=2*h*k*(e1-e0),omden=v*e0*e1;
  for(int depth:{1,2})for(I ell:{1LL,3LL,4LL}){
   I Q=power(u,depth)*p;
   I d1=mod(ell*e1*b*inv_euclid(mod(k,Q),Q),Q);
   I b1=2*e1,b2=mod(b1+d1,Q);
   if(std::gcd(b2,u)!=1)continue;
   I x=mod(-2*b,Q),y=mod(-2*v*e1,Q);
   I X=inv_euclid(x,Q),Y=inv_euclid(y,Q),m=4*h*k;
   assert(mod(m*(Y-X),Q)==mod(mul_mod(omnum,inv_euclid(mod(omden,Q),Q),Q),Q));
   assert(mod(mul_mod(d1,mod(m*(Y-X),Q),Q)-2*ell*h*(e1-e0),Q)==0);
   ++corners;
  }
 }
 assert(words&&zero&&grams&&unitkern&&corners);
 std::cout<<"full reciprocal quartet: "<<words<<" nonzero physical words, "<<zero
          <<" exact zeros, "<<grams<<" modular variance comparisons ("<<fringe
          <<" alias pairs), "<<unitkern<<" uniform kernels and "<<rows
          <<" partial marginals; linked physical corners: "<<corners<<"\n";
}

int main(){mixed();supplier();crt();conductors();same_gap_charts();weighted_shifts();sideband();three_denominators();quadratic_transport();combined_ap_product();genuine_kloosterman();linked_chirps();native_uncompensated();deep_native_stencils();reciprocal_quartets();}
