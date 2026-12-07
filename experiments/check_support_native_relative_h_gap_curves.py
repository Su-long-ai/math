#!/usr/bin/env python3
"""Old native H' relative infinity coefficients on the same actual score."""
from collections import Counter
from itertools import product
import sympy as sp


def horizontal_symbolic():
    lam, z=sp.symbols('lam z')
    A=(1+z)/2
    B=(z-1)/2
    aa=(A+lam*B)**2
    bb=(B+lam*A)**2
    det=sp.factor(aa**2-bb**2)
    reduced=sp.factor(sp.rem(det,3*z*z+1,z))
    assert sp.simplify(reduced + z*(lam-1)*(lam+1)*(lam*lam-4*lam+1)/3)==0
    assert sp.rem(A*A-B*B-z,3*z*z+1,z)==0
    return reduced


def vertical_symbolic():
    p=109
    lam=5
    assert pow(lam,6,p)!=1
    roots=[w for w in range(1,p) if w**3%p==1]
    equations=[]
    for w,m in product(roots,repeat=2):
        if w==m:continue
        K=(lam-w)*pow(lam-m,-1,p)%p
        assert (K**3-1)%p and (K-1)%p
        assert (m*K-w-lam*(K-1))%p==0
        equations.append([(lam-w)%p,m*(lam-w)%p*pow(lam,-2,p)%p,
                          (m-lam)%p,w*(m-lam)%p*pow(lam,-2,p)%p])
    A=sp.GF(p)
    Z=sp.polys.matrices.DomainMatrix.from_list(equations,A)
    assert Z.rank()==3
    assert all(sum(a*b for a,b in zip(row,(1,-lam,1,-lam)))%p==0
               for row in equations)
    return len(equations),Z.rank()


def f(x,kap):
    return x**3+kap*x


def score(E,kap):
    return f(E[0],kap)-f(E[1],kap)


def Hp(E,F,kap,p):
    x,y,X,Y=E
    u,v,U,V=F
    A,B,D,Z=x-u,y-v,X-U,Y-V
    den=(A-D)*(B-Z)%p
    if not den:return None
    cp=f(x,kap)-f(X,kap)-f(u,kap)+f(U,kap)
    return cp*(A*B-D*Z)*pow(den,-1,p)%p


def physical(kap,p,E,E2):
    assert score(E,kap)-score(E[2:],kap)==score(E2,kap)-score(E2[2:],kap)
    a,d=score(E,kap)%p,score(E[2:],kap)%p
    assert score(E2,kap)%p==a and score(E2[2:],kap)%p==d
    assert ((E[0]-E[2])*(E2[1]-E2[3])-(E2[0]-E2[2])*(E[1]-E[3]))%p
    ca=[(u,v) for u in range(p) for v in range(p) if (f(u,kap)-f(v,kap)-a)%p==0]
    cd=[(U,V) for U in range(p) for V in range(p) if (f(U,kap)-f(V,kap)-d)%p==0]
    ch,cv=Counter(),Counter()
    for A,B in product(ca,cd):
        u,v=A
        U,V=B
        if not (u-v)%p or not (u-U)%p:continue
        h1,h2=Hp(E,A+B,kap,p),Hp(E2,A+B,kap,p)
        if h1 is None or h2 is None:continue
        lh=(U-V)*pow((u-v)%p,-1,p)%p
        lv=(v-V)*pow((u-U)%p,-1,p)%p
        if (lh and pow(lh,6,p)!=1 and (lh*lh-4*lh+1)%p
            and (kap!=0 or (d-a*lh**3)%p)):
            ch[lh,(h1-h2)%p]+=1
        if lv and pow(lv,6,p)!=1:
            cv[lv,(h1-h2)%p]+=1
    assert ch and cv and max(ch.values())<=63 and max(cv.values())<=63
    return len(ch),max(ch.values()),len(cv),max(cv.values())


if __name__=='__main__':
    print('horizontal sign determinant factors:',horizontal_symbolic())
    print('vertical six branches and rank:',vertical_symbolic())
    print('pure true C:',physical(0,41,(6590,6488,6040,5918),(2030090,2028088,2020040,2018018)))
    print('nonpure true C:',physical(-111,41,(813,793,408,308),(15197,15097,7600,7180)))
