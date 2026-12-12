#include <algorithm>
#include <cassert>
#include <cstdint>
#include <iostream>
#include <map>
#include <numeric>
#include <set>
#include <vector>
using I = long long;

I mod(I v,I q) { return (v%q+q)%q; }
I eval(I x,I a,I b,I c) { return ((a*x+b)*x+c)*x; }
bool prime(I x) { if(x<2) return false; for(I d=2;d*d<=x;++d) if(x%d==0) return false; return true; }
I nextprime(I x) { while(!prime(x)) ++x; return x; }

std::map<I,I> sums(const std::map<I,I>& a,const std::map<I,I>& b,I q=0) {
    std::map<I,I> c;
    for(auto [x,v]:a) for(auto [y,w]:b) c[q ? mod(x+y,q) : x+y]+=v*w;
    return c;
}
I square(const std::map<I,I>& a) {I r=0; for(auto [x,v]:a){(void)x;r+=v*v;} return r;}
std::map<I,I> hist(const std::vector<I>& s) {std::map<I,I> h;for(I x:s)++h[x];return h;}
I moment(const std::vector<I>& vals,I q,int j) {
    auto r=hist(vals);
    auto s=sums(r,r,q);
    return j==4 ? square(s) : square(sums(s,s,q));
}

void test_mod(I U,I q,I A,I B,I C) {
    std::vector<I> s;
    for(I x=1;x<=U;++x) s.push_back(mod(eval(x,A,B,C),q));
    I t4=moment(s,q,4),t8=moment(s,q,8);
    std::map<I,I> v,vm;
    I n0=0,q0=0,total=0;
    std::set<I> dprod;
    for(I h=1-U;h<U;++h)for(I j=1-U;j<U;++j)for(I x=1;x<=U;++x) {
        for(I y:{x+h,x+j,x+h+j}) if(y<1||y>U) goto outside;
        {
            I d=eval(x+h+j,A,B,C)-eval(x+h,A,B,C)-eval(x+j,A,B,C)+eval(x,A,B,C);
            I test=h*j*(6*A*x+3*A*(h+j)+2*B);
            assert(d==test);
            ++total;
            if(!d)++n0; else{++v[d];dprod.insert(mod(d,q));}
            if(!mod(d,q))++q0; else{++vm[mod(d,q)];}
        }
        outside:;
    }
    for(I x=1;x<=U;++x)for(I y=1;y<=U;++y)
    for(I z=1;z<=U;++z)for(I w=1;w<=U;++w) {
        I t=x+y-z-w,s0=x+y,a=x-y,b=z-w;
        I phi=A*(x*x*x+y*y*y-z*z*z-w*w*w)+B*(x*x+y*y-z*z-w*w);
        I check=(3*A*s0+2*B)*a*a-(3*A*(s0-t)+2*B)*b*b
          +A*(s0*s0*s0-(s0-t)*(s0-t)*(s0-t))+2*B*(s0*s0-(s0-t)*(s0-t));
        assert(4*phi==check);
        assert(mod(eval(x,A,B,C)+eval(y,A,B,C)-eval(z,A,B,C)-eval(w,A,B,C),q)==mod(phi+C*t,q));
    }
    std::map<I,I> r;
    for(I x:s)for(I y:s)++r[mod(x-y,q)];
    auto a4=sums(r,r,q);
    assert(square(a4)==t8);
    I signed_Hua=(2*U-1)*q0*t4;
    for(auto [d,j]:vm) signed_Hua+=(2*U-1)*j*a4[mod(-d,q)];
    assert(t8<=signed_Hua);
    assert(n0<=3*U*U && q0<=3*U*U && total>=n0 && !dprod.empty());
    auto maxv=std::max_element(v.begin(),v.end(),[](auto a,auto b){return a.second<b.second;})->second;
    std::cout<<"modular U="<<U<<" q="<<q<<" coeff="<<A<<','<<B<<','<<C<<" T4="<<t4<<" T8="<<t8
             <<" exact0="<<n0<<" residue0="<<q0<<" max_integer_product_count="<<maxv
             <<" diff_nonzero_l2="<<square(vm)<<"\n";
}

void test_mean(I U,I q,I h,I a,I b,I c) {
    assert(prime(q)&&mod(a*h,q)!=0);
    I diagonal=2*U*U-U,extra=0,bad=0,maxextra=0;
    for(I w=0;w<q;++w) {
        std::vector<I> vals;
        for(I u=1;u<=U;++u) vals.push_back(mod(eval(mod(w+h*u,q),a,b,c),q));
        auto s=sums(hist(vals),hist(vals),q);
        I e=square(s)-diagonal;
        extra+=e;
        if(e>U*U)++bad;
        maxextra=std::max(maxextra,e);
        assert(e>=0);
    }
    assert(extra<=2*(U*U*U*U-diagonal)); // At most two actual zeroes per nonpermutation quadruple.
    assert(bad*U*U<=extra);
    std::cout<<"translate U="<<U<<" q="<<q<<" central_shift_not_assumed total_extra="<<extra
             <<" max_extra="<<maxextra<<" exceptions="<<bad<<"\n";
}

void test_real_chart(I U,I V,I h,I k,I w,I a,I b,I c) {
    assert(std::gcd(h,k)==1 && h>V*V*V/2 && k>U*U*U/2);
    std::vector<I> actual,axis_u,axis_v;
    std::set<I> roots;
    for(I u=1;u<=U;++u)for(I v=1;v<=V;++v)roots.insert(w+h*u+k*v);
    assert((I)roots.size()==U*V);
    for(I x:roots)actual.push_back(eval(x,a,b,c));
    for(I u=1;u<=U;++u)axis_u.push_back(mod(eval(mod(w+h*u,k),a,b,c),k));
    for(I v=1;v<=V;++v)axis_v.push_back(mod(eval(mod(w+k*v,h),a,b,c),h));
    I T=moment(actual,0,8),Du=moment(axis_u,k,8),Dv=moment(axis_v,h,8);
    assert(T<=Du*Dv);
    std::cout<<"physical_chart U="<<U<<" V="<<V<<" h="<<h<<" k="<<k<<" w="<<w
             <<" N="<<roots.size()<<" height="<<*roots.rbegin()<<" exact_T8="<<T<<" axis_product="<<Du*Dv<<"\n";
}
int main() {
    test_mod(7,343,1,0,147);
    test_mod(8,510,3,-13,489);
    test_mod(9,729,2,17,513);
    test_mod(10,nextprime(1000),1,693,370);
    test_mod(12,nextprime(1728),1,198,1461);
    test_mean(9,nextprime(729),31,1,-9,5);
    test_mean(11,nextprime(1331),127,5,33,-11);
    test_real_chart(5,6,230,131,0,1,0,2);
    test_real_chart(6,6,nextprime(216),nextprime(255),229,2,7,3);
    std::cout<<"DIGIT_PROJECTION_CHECKS_PASS\n";
}
