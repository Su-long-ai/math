"""A real same-level sixteen-root graph with two distinct live pole axes."""
from cmath import exp,pi
from fractions import Fraction
from itertools import combinations
from math import sqrt

P,Q=23,11
ROWS=((99,302,54,299),(447,489,145,313),(289,170,268,29),(461,227,463,235))
EDGES=tuple(combinations(range(4),2))

def factors(E,F):
    x,y=E;a,b=F
    D=lambda x,y:x*x+x*y+y*y
    return (a**3-x**3,(x-y)*D(a,b)-(a-b)*D(x,y),
            (a-x)*D(b,y)-(b-y)*D(a,x))

def chi(x,p):
    z=x.numerator*pow(x.denominator,-1,p)%p if isinstance(x,Fraction) else x%p
    return 0 if not z else (1 if pow(z,(p-1)//2,p)==1 else -1)

def level(E):
    x,y,u,v=E
    return x**3-y**3-u**3+v**3

def verify(E,F):
    x,y,u,v=E;a,b,c,d=F
    assert len(set(E+F))==8 and level(E)==level(F)==126
    j,k,r,s=x-y,u-v,a-b,c-d
    D=x**3-y**3-a**3+b**3
    H=D*(Fraction(j,j-r)+Fraction(k,k-s)-1)
    HT=126*(Fraction(j+k,j-k)+Fraction(r+s,r-s))/2
    assert HT==Fraction(126*(j*r-k*s),(j-k)*(r-s))
    X=factors(E[:2],F[:2])
    Y=factors(E[2:],F[2:])
    VE=factors(E[:2],E[2:])
    VF=factors(F[:2],F[2:])
    expected=[]
    for p,selected,w,z in ((P,X,j-r,k-s),(Q,Y,k-s,j-r)):
        assert w%p==H.denominator%p==0 and z%p
        assert all(n%p for n in (j,k,r,s,j-k,r-s,D,126))
        assert HT.numerator*HT.denominator%p
        assert all(v%p for f in (X,Y,VE,VF) for v in f)
        assert (selected[1]+D)%p==0 and (selected[2]-D)%p==0
        val=Fraction(selected[0]*selected[1],selected[2])
        assert chi(val,p)==chi(-selected[0],p)
        expected.append((chi(HT,p),chi(val,p)))
    return tuple(expected)

def complete_tensor():
    test=0
    a=[chi(x,P) for x in range(P)]
    b=[chi(x,Q) for x in range(Q)]
    for j in range(P):
        for k in range(Q):
            v=sum(a[x]*b[y]*exp(-2j*pi*(j*x/P+k*y/Q))
                       for x in range(P) for y in range(Q))
            assert abs(abs(v)-(sqrt(P*Q) if j and k else 0))<1e-9
            test+=1
    return test

if __name__=="__main__":
    assert len(set(sum(ROWS,())))==16
    signs=[]
    for i,j in EDGES:
        V=verify(ROWS[i],ROWS[j]);W=verify(ROWS[j],ROWS[i])
        assert all(a==c and b==-d for (a,b),(c,d) in zip(V,W))
        signs.append(V)
    curl=[1,1]
    for i in (1,2,3,4): # edges (0,2),(0,3),(1,2),(1,3)
        for p in (0,1):
            curl[p]*=signs[i][p][0]
    print(f"One true K4, 12 simultaneously live edge/prime incidences, angle curls {curl}; "
          f"{complete_tensor()} exact tensor Fourier modes.")
