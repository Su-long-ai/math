#include <algorithm>
#include <array>
#include <cassert>
#include <iostream>
#include <numeric>
#include <tuple>
#include <vector>
using I=long long;
using Q=std::array<I,4>;
I cube(I a){return a*a*a;}
I sumcube(const Q&a){I x=0;for(I z:a)x+=cube(z);return x;}
I sum2(const Q&a){I x=0;for(I z:a)x+=z*z;return x;}
void testHadamard(){
  for(I a=-8;a<=8;++a)for(I b=-8;b<=8;++b)
  for(I c=-8;c<=8;++c)for(I d=-8;d<=8;++d)for(I k:{I(0),I(2),I(-5)}){
     I s=a+b+c+d,u=a+b-c-d,v=a-b+c-d,w=a-b-c+d;
     assert(16*(cube(a)+cube(b)+cube(c)+cube(d)+k*s)==s*(s*s+3*(u*u+v*v+w*w)+16*k)+6*u*v*w);
  }
}
void testPureBadBoundary(){
  Q a{4,1,-22,-23},b{1,4,-23,-22},v{};
  I c=sumcube(a),p=0,q=0,dotA=0,dotB=0;
  assert(c==sumcube(b)&&c!=0);
  for(int i=0;i<4;++i){v[i]=a[i]-b[i];assert(v[i]);p+=a[i]*a[i]*b[i];q+=a[i]*b[i]*b[i];dotA+=a[i]*v[i]*v[i];dotB+=b[i]*v[i]*v[i];}
  assert(sumcube(v)==0&&dotA==0&&dotB==0);
  assert(c-3*p+3*q-c==0);
  assert(3*c-6*p+3*q==0);
  std::cout<<"polar_repeated_root_fixture c="<<c<<" mixed="<<p<<','<<q<<" rational_root=1:-1\n";
}
bool clean(const Q&a,const Q&b,I&maxg){
  for(auto x:a)for(auto y:b)if(x==y)return false;
  maxg=0;
  for(int i=0;i<4;++i)for(int j=i+1;j<4;++j)
  for(int k=0;k<4;++k)for(int l=k+1;l<4;++l){
    I s=a[i]+a[j]-b[k]-b[l],d=cube(a[i])+cube(a[j])-cube(b[k])-cube(b[l]);
    if(!s||!d)return false;
    I g=std::gcd(s,d);if(432%g)return false;
    maxg=std::max(maxg,g);
  }
  return true;
}
void testProperNativeOctet(){
  std::vector<std::pair<I,Q>> vec;
  for(I a=64;a<=128;++a)for(I b=a+1;b<=128;++b)for(I c=b+1;c<=128;++c)for(I d=c+1;d<=128;++d)
    vec.emplace_back(cube(a)+cube(b)+cube(c)+cube(d),Q{a,b,c,d});
  std::sort(vec.begin(),vec.end());
  bool found=false;
  for(size_t i=0;i<vec.size()&&!found;++i)for(size_t j=i+1;j<vec.size()&&vec[j].first==vec[i].first;++j){
    I g=0;if(!clean(vec[i].second,vec[j].second,g))continue;
    assert(vec[i].first==sumcube(vec[i].second)&&vec[i].first==sumcube(vec[j].second));
    std::cout<<"all_distinct_recut_fixture score="<<vec[i].first<<" left=";
    for(auto x:vec[i].second)std::cout<<x<<',';
    std::cout<<" right=";for(auto x:vec[j].second)std::cout<<x<<',';
    std::cout<<" all_36_true_2plus2_nonzero=yes maximum_raw_sum_cubic_diff_gcd="<<g<<"\n";
    found=true;break;
  }
  assert(found);
}
int main(){testHadamard();testPureBadBoundary();testProperNativeOctet();std::cout<<"AFFINE_GATE_AND_RECUT_CHECKS_PASS\n";}
