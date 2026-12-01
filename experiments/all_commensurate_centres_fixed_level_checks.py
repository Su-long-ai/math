from itertools import product
from math import comb
import sympy as s

eps=(1,1,-1,-1)
x,y,z,q,w=s.symbols("x y z q w")
vs=(x,y,z,q,w)
fixtures=[((1,3,4,5), (2,-5,3,11)),((1,12,9,10),(1,0,0,0)),((3,4,5,6),(-3,17,-2,-4))]
N=T=J=0
for r, (a,b,c,e) in fixtures:
    G=17
    P=lambda u: ((a*u+b)*u+c)*u+e
    D0=sum(ei*P(ri*G) for ei,ri in zip(eps,r))
    for H in (1,2,4):
        for ts in product(range(-H,H+1),repeat=4):
            k=sum(ei*ri**2*ti for ei,ri,ti in zip(eps,r,ts))
            Q=sum(ei*(3*a*ri*ti**2+2*b*ri*ti) for ei,ri,ti in zip(eps,r,ts))
            C=sum(ei*((a*ti+b)*ti+c)*ti for ei,ti in zip(eps,ts))
            d=sum(ei*P(ri*G+ti) for ei,ri,ti in zip(eps,r,ts))
            A=d-D0-3*a*G**2*k
            q0=A//G
            assert A==G*Q+C
            assert C+G*(Q-q0)==A-G*q0
            assert abs(Q-q0)<=1+(4*(abs(a)*H**3+abs(b)*H**2+abs(c)*H))//G
            N+=1

    # Homogeneous intersection in original graph dimension; fixed h0 and k
    # chosen to exercise lower terms and polynomial-height translated scores.
    for k,A in [(0,0),(3,1120),(-17,-1011)]:
        q0=A//G
        ts=[x,y,z,(k*w-sum(ei*ri**2*ti for ei,ri,ti in zip(eps,r,[x,y,z])))/(eps[3]*r[3]**2)]
        Q=s.expand(sum(ei*(3*a*ri*ti**2+2*b*ri*ti*w) for ei,ri,ti in zip(eps,r,ts)))
        C=s.expand(sum(ei*((a*ti+b*w)*ti+c*w*w)*ti for ei,ti in zip(eps,ts)))
        Qi=Q.subs(w,0); Ci=C.subs(w,0)
        assert Qi!=0 and s.gcd(Qi,Ci) in [1,-1]
        R=s.groebner([Q-q*w-q0*w*w,C+G*q*w*w-(A-G*q0)*w**3],vs,order="grevlex")
        leading=[p.LM(order=R.order).exponents for p in R.polys]
        def vectors(total,dims):
            if dims==1:
                yield (total,)
            else:
                for first in range(total+1):
                    for rest in vectors(total-first,dims-1):
                        yield (first,)+rest
        def dim(degree):
            return sum(not any(all(ep>=cp for ep,cp in zip(m,f)) for f in leading)
                       for m in vectors(degree,5))
        for degree in range(5,11):
            want=comb(degree+4,4)-comb(degree+2,4)-comb(degree+1,4)+comb(degree-1,4)
            assert dim(degree)==want
        assert (dim(10)-2*dim(9)+dim(8))==6
        if r==(3,4,5,6):
            direction=dict(zip((x,y,z),(3,4,-5)))
            assert Ci.subs(direction)==0
            assert all(s.diff(Ci,u).subs(direction)==0 for u in (x,y,z))
        # Exact check of the bounded one-parameter projection. Here set
        # t=(y1+v1*s/v3,y2+v2*s/v3,s), with 2 <= v3 bounded if needed.
        v=next(v for v in product(range(1,6),repeat=3)
               if Qi.subs(dict(zip((x,y,z),v))) and Ci.subs(dict(zip((x,y,z),v))))
        u1,u2,jp=s.symbols("u1 u2 jp")
        params={x:(u1+v[0]*z)/v[2],y:(u2+v[1]*z)/v[2],w:1}
        Qa=s.expand(Q.subs(params)-q0)
        Fa=s.expand(C.subs(params)+G*Qa-(A-G*q0))
        assert s.Poly(Qa,z).degree()==2 and s.Poly(Fa,z).degree()==3
        for lam in (1,3,7):
            image=s.resultant(Fa,z+lam*Qa-jp,z)
            assert s.Poly(image,u1,u2,jp).total_degree()==6
            assert s.Poly(image,jp).degree()==3
            J+=1
        T+=1
print(f"PASS: {N} actual carry lifts and {T} degree-six projective Hilbert-function fixtures, including singular infinity, {J} degree-six explicit resultant projections")
