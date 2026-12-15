#include <array>
#include <cassert>
#include <iostream>
using I=long long;
using Vec=std::array<I,4>;
struct Case{
 Vec x,v;
 I bn,bd,gn,gd;
};
Vec plus(const Vec&x,const Vec&v,I scale){
 return {x[0]+scale*v[0],x[1]+scale*v[1],x[2]+scale*v[2],x[3]+scale*v[3]};
}
I form(const Case &s,const Vec&x){
 auto [a,b,c,d]=x;
 assert(a+b==c+d);
 return -s.gd*b*c*(s.bd*d+s.bn*b)-s.gn*a*d*(s.bd*a+s.bn*c);
}
I dform(const Case&s,const Vec&v){
 return form(s,plus(s.x,v,1))-form(s,plus(s.x,v,-1))-2*form(s,v);
}
int main(){
 const std::array<Case,8> examples{{
  {{0,0,1,-1},{1,-2,0,-1},1,1,2,1},
  {{1,-1,0,0},{0,1,2,-1},1,1,2,1},
  {{0,1,0,1},{1,0,0,1},1,1,2,1},
  {{1,0,1,0},{0,1,1,0},1,1,2,1},
  {{1,-1,2,-2},{0,1,0,1},-4,3,-2,5},
  {{1,2,1,2},{0,0,-1,1},-2,1,-2,1},
  {{1,2,2,1},{0,0,1,-1},-1,4,-4,1},
  {{1,2,2,1},{0,0,1,-1},-1,2,-8,1}
 }};
 const std::array<Vec,3> basis{{{1,0,0,1},{0,1,0,1},{0,0,1,-1}}};
 for(const auto&s:examples){
  assert(form(s,s.x)==0 && dform(s,s.v)==0);
  bool nonsingular=false;
  for(const auto&v:basis)nonsingular|=dform(s,v)!=0;
  assert(nonsingular);
  assert(form(s,plus(s.x,s.v,1))+form(s,plus(s.x,s.v,-1))!=0);
  auto [a,b,c,d]=s.x;
  assert((a+b)*(a-c)*(a-d)==0);
 }
 std::cout<<"exact limiting smooth nonflex axis witnesses: "<<examples.size()<<"\n";
}
