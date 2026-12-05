"""True transpose, local Hilbert parity and genuine raw-carry secant checks."""
from cmath import exp, pi
from fractions import Fraction
from itertools import combinations
from math import sqrt

ROWS = ((10,76,153,159),(312,403,95,330),(241,171,208,12),(152,59,199,166))
CARRY=(
  (0,(146,180,77,147),(83,159,75,157),5),
  (1,(89,36,122,105),(67,110,156,169),11),
  (-5,(121,82,115,67),(86,90,22,47),5),
)
EVEN=(1,(307,287,176,54),(41,359,279,408),13)

def score(K,E):
    x,y,u,v=E
    return x**3-y**3-u**3+v**3+K*(x-y-u+v)

def physical(K,E,F):
    f=lambda z:z**3+K*z
    x,y,u,v=E;a,b,c,d=F
    t=score(K,E)
    assert t==score(K,F)!=0
    J,L=x-y,u-v
    R,S=a-b,c-d
    D=f(x)-f(y)-f(a)+f(b)
    H=D*(Fraction(J,J-R)+Fraction(L,L-S)-1)
    assert score(K,(x,y,a,b))==D==score(K,(u,v,c,d))
    HT=t*(Fraction(J,J-L)+Fraction(R,R-S)-1)
    assert HT==Fraction(t*(J*R-L*S),(J-L)*(R-S))
    assert HT==t*(Fraction(J+L,J-L)+Fraction(R+S,R-S))/2
    return H,HT,J,L,R,S,D,t

def mod(A,p):
    return A.numerator*pow(A.denominator,-1,p)%p

def padic_ord(z,p):
    e=0
    while z%p==0:
        z//=p;e+=1
    return e

def hilbert(x,y,p):
    a=padic_ord(x.numerator,p)-padic_ord(x.denominator,p)
    b=padic_ord(y.numerator,p)-padic_ord(y.denominator,p)
    xu=mod(x*Fraction(p)**(-a),p)
    yu=mod(y*Fraction(p)**(-b),p)
    u=pow(xu,b%2,p)*pow(yu,a%2,p)%p
    sign=-1 if (((p-1)//2)*a*b)%2 else 1
    return sign*(1 if pow(u,(p-1)//2,p)==1 else -1)

def check_local():
    K,E,F,p=EVEN
    H,HT,J,L,R,S,D,t=physical(K,E,F)
    e=padic_ord(J-R,p)
    assert e==2 and all(x%p for x in (L-S,J,D,t,J-L,R-S))
    assert mod(p**e*H,p)==D*J*pow((J-R)//p**e,-1,p)%p
    assert mod(HT,p)==7 and hilbert(H,HT,p)==1
    assert hilbert(p**(e-1)*H,HT,p)==-1
    for K,E,F,p in CARRY:
        H,HT,J,L,R,S,D,t=physical(K,E,F)
        assert (J-L-R+S)%p==0 and (J-L-R+S)!=0
        assert all(x%p for x in (J-R,L-S,J-L,R-S,D,t))
        assert mod(HT/H,p)==mod(Fraction(t*(J-R),(J-L)*D),p)
    assert len(set(sum(ROWS,())))==16
    A={(i,j):physical(0,ROWS[i],ROWS[j])[1] for i,j in combinations(range(4),2)}
    assert A[0,2]-A[0,3]-A[1,2]+A[1,3]==0

def check_generic_simple_derivatives():
    # These coefficients are algebraic formula checks, not real probability tests.
    for j,k,t,r in [(3,4,126,9),(2,5,-7,3),(-3,8,11,-4)]:
        s=Fraction(j*r,k)
        assert s and r-s and j-k
        assert j*r-k*s==0
        # D-divisor transverse curve: leading coefficient for s -> s+h.
        def hts(a):return Fraction(t)*(j*r-k*a)/((j-k)*(r-a))
        for h in (Fraction(1,17), Fraction(-1,31)):
            assert hts(s+h)*((j-k)*(r-s-h))/h==-t*k
        # Theta-divisor transverse curve: s=jk/r, now r -> k+h.
        for h in (Fraction(1,29), Fraction(-1,37)):
            a=k+h
            u=Fraction(t*j)*(a*a-k*k)/((j-k)*(a*a-j*k))
            assert u*((j-k)*(a*a-j*k))/h==t*j*(2*k+h)

def test_fourier():
    for p in (7,13,19,29,47):
        C=[0]+[1 if pow(a,(p-1)//2,p)==1 else -1 for a in range(1,p)]
        for u in range(p):
            a=sum(C[v]*exp(-2j*pi*u*v/p) for v in range(p))
            assert abs(abs(a)-(sqrt(p) if u else 0))<1e-9

if __name__=="__main__":
    check_local();check_generic_simple_derivatives();test_fourier()
    print("True transposed C4, 3 modular raw-carry secants, real p² even-Hilbert mismatch, "
          "6 simple-zero expansions and 115 Paley eigenvalues verified.")
