"""Exact pair-face polynomials for nonzero-edge and one-zero-edge fixtures."""
from collections import defaultdict
from fractions import Fraction as F


def plus(P,Q,sgn=1):
    R = defaultdict(F)
    for k,v in P.items():
        R[k] += v
    for k,v in Q.items():
        R[k] += sgn*v
    return {k:v for k,v in R.items() if v}


def mul(P,Q):
    R = defaultdict(F)
    for (i,j),x in P.items():
        for (m,n),y in Q.items():
            R[i+m,j+n] += x*y
    return {k:v for k,v in R.items() if v}


def scale(P,x):
    return {key:x*v for key,v in P.items() if x*v}


def coeff_A(P,d):
    return {(0,j):v for (i,j),v in P.items() if i==d}


def face(p, mu, A, c, v, i, j):
    out = {}
    for ei,ej in ((0,0),(1,0),(0,1),(1,1)):
        t = 7+A[i]*ei+A[j]*ej+p*c[i,j]*ei*ej
        linear = {(0,0):F(t),(1,0):F(1),(0,1):F(p*(v[i]*ei+v[j]*ej))}
        drifted = plus(mul(mul(linear,linear),linear),scale(mul(linear,linear),mu))
        ordinary = {(0,0):F(t**3)+mu*t*t}
        out = plus(out,plus(drifted,ordinary,-1),1 if ei==ej else -1)
    return out


p, a, Br = 97, 1, 1
S = -3*a*pow(Br,-1,p) % p
mu = F(Br,a*p)
edges = []
for have_zero in (False,True):
    xs = next((x,y,z) for x in range(p) for y in range(p)
              for z in ((S-x-y)%p,)
              if (x*x+y*y+z*z-2*S*S)%p == 0
              and sum(t==0 for t in (x,y,z)) == int(have_zero)
              and (not have_zero or x==0))
    if have_zero:
        A = (2,3,5)
        v = tuple(A[i]*xs[i]%p for i in range(3))
    else:
        A = tuple(pow(t,-1,p) for t in xs)
        v = (1,1,1)  # forces the second-leading comparison in the all-edge case
    c = {(0,1):A[0]*A[1]*xs[2]%p,
         (0,2):A[0]*A[2]*xs[1]%p,
         (1,2):A[1]*A[2]*xs[0]%p}
    eq = {ij:face(p,mu,A,c,v,*ij) for ij in c}
    for i,j in c:
        P = eq[i,j]
        assert all(a+k<=3 for a,k in P)
        assert coeff_A(P,2) == ({(0,0):3*p*c[i,j]} if c[i,j] else {})
        assert P.get((1,2),0) == 6*p*p*v[i]*v[j]
        assert P.get((0,3),0) == 3*p**3*v[i]*v[j]*(v[i]+v[j])
    if have_zero:
        eliminated = eq[1,2]
    else:
        i,j = next((i,j) for i in c for j in c if i<j
                   and v[i[0]]*v[i[1]]*c[j] != v[j[0]]*v[j[1]]*c[i])
        eliminated = plus(scale(eq[i],F(1,c[i])),scale(eq[j],F(1,c[j])),-1)
    assert not coeff_A(eliminated,2)
    den = coeff_A(eliminated,1)
    num = scale(coeff_A(eliminated,0),-1)
    assert den.get((0,2),0)
    residues = []
    for equation in eq.values():
        num2 = mul(num,num)
        den2 = mul(den,den)
        prod_cross = mul(num,den)
        tested = plus(plus(mul(coeff_A(equation,2),num2),
                           mul(coeff_A(equation,1),prod_cross)),mul(coeff_A(equation,0),den2))
        assert all(i==0 and j<=7 for i,j in tested)
        residues.append(tested)
    assert any(residues)
    print(f"PASS: {'one zero edge' if have_zero else 'all edges, equal extension slopes'}; exact elimination enforces a bounded continuation list")
