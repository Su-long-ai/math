# Run: python -B experiments/check_support_complementary_wedge_resultant.py
from collections import defaultdict
from itertools import product
from math import prod
from sympy import Symbol, Poly, resultant, ZZ, factorint

T=Symbol('T')

def f(x,kap):return x*x*x+kap*x
def N(r,kap):
    x,y,u,v=r
    return (u-v)*(x*x+x*y+y*y+kap)-(x-y)*(u*u+u*v+v*v+kap)
def score(r,kap):
    x,y,u,v=r
    return f(x,kap)-f(y,kap)-f(u,kap)+f(v,kap)
def Kt(s,x,y,t):
    return s*s*(x-y)**2*t*t-2*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2
def phi(s,x,a,b):
    B=(x*x+s*s)**2
    D=4*s*x*(x*x-s*s)
    return (a-b)**2*B*B-2*(a+b)*(a*b-1)*B*D+(a*b+1)**2*D*D

def find_E(kap,s,F,Fp,q):
    A=range(2,105)
    ban=set(F+Fp)
    S=defaultdict(list)
    for x,y in product(A,repeat=2):
        if x!=y and not {x,y}&ban:
            S[f(x,kap)-f(y,kap)].append((x,y))
    M=N(F,kap)
    for g,PP in S.items():
        for (x,y),(u,v) in product(PP,S.get(g-s,())):
            E=x,y,u,v
            if len(set(E))!=4 or (u-v)%q==0:continue
            Z=N(E,kap)
            assert score(E,kap)==s
            if s*Z*M*(Z-M)*(Z*Z-s*s)*(M*M-s*s)%q==0:continue
            Avals={r%q for r in (E+F+Fp)}
            if len(Avals)!=len(set(E+F+Fp)):continue
            r=[z for z in range(q) if Kt(s,Z,M,z)%q==0]
            if len(r)==2:
                return E,r
    return None

fixtures=[
  (0,7,(12,61,51,71),(28,61,7,59)),
  (2,3,(4,27,30,36),(16,27,50,52)),
  (-3,2,(9,4,10,7),(13,4,27,26)),
]
out=[]
for kap,s,F,Fp in fixtures:
    r,y,u,v=F
    X,yp,U,V=Fp
    assert y==yp and len(set(F+Fp))==7
    exact_s=score(F,kap)
    assert exact_s==score(Fp,kap)==s
    fixed_score=f(u,kap)-f(v,kap)+f(X,kap)-f(r,kap)
    assert f(U,kap)-f(V,kap)==fixed_score
    # Fifth actual input U; V is read by the exact integer f(V).
    assert [x for x in range(2,105) if f(x,kap)==f(U,kap)-fixed_score]==[V]
    for q in map(int,factorint(abs(N(Fp,kap)-N(F,kap)))):
        if q<13 or (s*(u-v)*(U-V))%q==0:continue
        found=find_E(kap,s,F,Fp,q)
        if found is None:continue
        E,(a,b)=found
        # Distinct global integers realizing the two native complementary roots.
        for lift in range(1,9):
            t1,t2=a+lift*q,b+(2*lift+3)*q
            ss=score((r,T,u,v),kap)
            N0=N((r,T,u,v),kap)
            P=Poly(N((X,T,U,V),kap)-N0,T,domain=ZZ)
            A=Poly(phi(ss,N0,t1,t2),T,domain=ZZ)
            R=int(resultant(P,A))
            if R:break
        else:raise AssertionError("expected a nonzero integer resultant")
        assert P.degree()<=2 and A.degree()<=24 and R%q==0
        assert P.eval(y)%q==A.eval(y)%q==0
        assert phi(s,N(E,kap),t1,t2)%q==phi(s,N(F,kap),t1,t2)%q==0
        rawdict=set(E+F+Fp)
        yguess=[z for z in rawdict if P.eval(z)%q==A.eval(z)%q==0]
        assert y in yguess and len(yguess)<=2
        out.append(dict(kappa=kap,s=s,early_five=[u,v,r,X,U],private_free_tail=y,
                        q=q,actual_anchor=E,real_tail_candidates=sorted(yguess)))
        break
    else:raise AssertionError("no honest raw-injective witness")
print(out)
