#include <algorithm>
#include <array>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <vector>
using I=long long;
using Word=std::array<I,4>;
I pw(I p,int d){I a=1;while(d-->0)a*=p;return a;}
I mod(I x,I q){I r=x%q;return r<0?r+q:r;}
I form(const Word &x,I v,I w){
 return x[0]*v*w+x[1]*v-x[2]*w-x[3];
}
I det(const Word&x){return x[0]*x[3]-x[1]*x[2];}
I rnum(I x,I p,I q){return x%(q/p)?0:(x%q?-1:p-1);}
bool allowed(const Word&x,I p,I v){
 return v%p&&(x[0]*v-x[2])%p&&(x[1]*v-x[3])%p;
}
I roots(const Word &x,const Word &y,I p,int k){
 I q=pw(p,k),out=0;
 for(I v=0;v<q;++v)if(allowed(x,p,v)&&allowed(y,p,v)){
   I P=(x[0]*v-x[2])*(y[1]*v-y[3])-(y[0]*v-y[2])*(x[1]*v-x[3]);
   if(P%q==0)++out;
 }
 return out;
}
void crossed(){
 const std::vector<Word> words{{1,7,3,5},{2,6,3,5},{1,8,3,4},
                               {2,7,6,3},{3,5,2,6},{4,7,5,8}};
 int checked=0;
 for(I p:{3,5,7})for(int k:{2,3,4}){
   I q=pw(p,k);
   for(size_t i=0;i<words.size();++i)for(size_t j=i;j<words.size();++j){
     const Word &x=words[i], &y=words[j];
     if(det(x)%p==0||det(y)%p==0)continue;
     I sum=0;
     for(I v=1;v<q;++v)if(allowed(x,p,v)&&allowed(y,p,v))
       for(I w=1;w<q;++w)if(w%p)sum+=rnum(form(x,v,w),p,q)*rnum(form(y,v,w),p,q);
     assert(sum==p*p*(roots(x,y,p,k)-roots(x,y,p,k-1)));
     ++checked;
   }
 }
 std::cout<<"direct deep unit crossed-Gram comparisons: "<<checked<<"\n";
}
int legendre(I z,I p){
 z=mod(z,p);if(!z)return 0;
 for(I a=1;a<p;++a)if(a*a%p==z)return 1;
 return -1;
}
I local_roots(I D,I p,int k){
 I q=pw(p,k),n=0;
 for(I v=1;v<q;v+=p)if(((v-1)*(v-1)-D)%q==0)++n;
 return n;
}
void discriminants(){
 int checked=0;
 for(I p:{3,5,7})for(int k:{2,3,4,5,6}){
   std::vector<I> ds{0};
   for(int j=1;j<=k+1;++j)for(I u=1;u<p;++u)ds.push_back(pw(p,j)*u);
   I q=pw(p,k);
   for(I D:ds){
     I want;
     if(k%2==0)want=pw(p,k/2-1)*rnum(D,p,q);
     else want=(D%(q/p)?0:pw(p,k/2)*legendre(D/(q/p),p));
     assert(local_roots(D,p,k)-local_roots(D,p,k-1)==want);
     ++checked;
   }
 }
 std::cout<<"exact even/odd local discriminant comparisons: "<<checked<<"\n";
}
I inv(I a,I m){for(I b=1;b<m;++b)if(mod(a*b,m)==1)return b;assert(false);return 0;}
void linked(){
 const Word a{1,7,3,5},b{1,7,5,3};
 // z F3(w,z^-1) for the genuine orientation (a,-c,d,-b).
 auto f3=[&](I w,I z){return a[0]*w-a[2]*w*z-a[3]+a[1]*z;};
 int checked=0;
 for(I p:{11,17})for(int k:{2,3,4}){
   I q=pw(p,k),s=q/p,sum=0;
   for(I v=1;v<s;++v)if(allowed(a,p,v)&&allowed(b,p,v)){
     I w=mod(-(a[1]*v-a[3])*inv(mod(a[0]*v-a[2],s),s),s);
     I z=mod(-(b[1]*v-b[3])*inv(mod(b[0]*v-b[2],s),s),s);
     if(f3(w,z)%s)continue;
     for(I u1=0;u1<p;++u1)for(I u2=0;u2<p;++u2)for(I u3=0;u3<p;++u3){
       I vv=v+s*u1,ww=w+s*u2,zz=z+s*u3;
       sum+=rnum(form(a,vv,ww),p,q)*rnum(form(b,vv,zz),p,q)*rnum(f3(ww,zz),p,q);
     }
   }
   I diff=k%2?0:(p-1)*pw(p,k/2-1);
   assert(sum==p*p*p*diff);
   ++checked;
 }
 std::cout<<"exact true linked origin lifts at even/odd levels: "<<checked<<"\n";
}
void tangent(){
 int checked=0,normals=0;
 for(I p:{3,5,7})for(int k:{2,3,4,5,6}){
   I q=pw(p,k);
   for(I r=0;r<p;++r)for(I c=0;c<p;++c){
     I even=0,odd=0;
     for(I s=0;s<p;++s){
       even+=rnum(s*p,p,p*p)*rnum((r+c*s)*p,p,p*p);
       odd+=legendre(s,p)*legendre(r+c*s,p);
     }
     I rho=(r==0?p-1:-1);
     assert(even==(c? p*rho:0));
     assert(odd==(c?legendre(c,p)*rho:0));
     ++normals;
   }
   for(int d=0;2*d+1<k;++d){
     I step=pw(p,d+1);
     for(I C:{0LL,1LL,q/p,q/p+step}){
       I n=0;
       for(I v=0;v<q;v+=step)n+=rnum(C+pw(p,d)*v+v*v,p,q);
       assert(n==0);
       ++checked;
     }
   }
 }
 std::cout<<"normal character correlations and centered tangent discs: "<<normals<<" + "<<checked<<"\n";
}
void origin(){
 int checked=0;
 for(I p:{3,5,7})for(int k:{2,3,4,5}){
   I q=pw(p,k);
   for(int e=0;e<=k+1;++e){
     I sum=0;
     for(I t=0;t<q;t+=p)sum+=rnum(pw(p,e)*(t+t*t),p,q);
     assert(sum==(e>=k-1?(q/p)*(p-1):0));
     ++checked;
   }
 }
 std::cout<<"full-depth origin tangent disc comparisons: "<<checked<<"\n";
}
int main(){crossed();discriminants();linked();tangent();origin();}
