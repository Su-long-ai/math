"""Exact central CM nonic coefficient and deformation check (standard library)."""
from fractions import Fraction as Q
from itertools import permutations

def add(*P):
    return [sum(p[i] if i < len(p) else 0 for p in P) for i in range(max(map(len, P)))]

def mul(p, q):
    c = [0] * (len(p) + len(q) - 1)
    for i, a in enumerate(p):
        for j, b in enumerate(q):
            c[i+j] += a*b
    return c

def power(p, n):
    z = [1]
    for _ in range(n):
        z = mul(z, p)
    return z

def coeffs(a, c, e, B, h3=0):
    p = [a, 36]
    return add(power(p, 3), mul([0,3],mul(p,power([c,1],2))),
               mul([-4*B,4],power([e,-3],3)), [-4*h3])

def jac_at(v):
    # Each partial has degree at most 2 in its own input after derivative.
    # Use symmetric 4th-order exact derivative stencil for polynomials <=4.
    cols=[]
    for j in range(4):
        shift = lambda k: coeffs(*(x+(k if i==j else 0) for i,x in enumerate(v)))
        vals=[shift(k) for k in (2,1,-1,-2)]
        cols.append([Q(-a+8*b-8*c+d,12) for a,b,c,d in zip(*vals)])
    return [[col[i] for col in cols] for i in (3,2,1,0)]

def det(M):
    acc=0
    for p in permutations(range(len(M))):
        term=(-1)**sum(p[i]>p[j] for i in range(len(p)) for j in range(i+1,len(p)))
        for i,j in enumerate(p):
            term*=M[i][j]
        acc+=term
    return acc

def main():
    v=(-576,-144,-144,16)
    assert coeffs(*v)==[0,0,0,0,0]
    J=jac_at(v)
    assert det(J)==-10517860061584293888
    w=(Q(1,663552),Q(1,10616832),Q(-7,21233664),Q(19,191102976))
    assert [sum(a*b for a,b in zip(row,w)) for row in J]==[0,0,0,4]
    # the degree-three isogeny's map in coordinate U=u^3: (V=u^3+B); cleared Y^2=X^3−27B.
    B=16
    assert add(mul([B,1],power([-8*B,1],2)),
               mul([-1],power([4*B,1],3)), [0,0,27*B])==[0,0,0,0]
    print("PASS central identity, isogeny identity, nonsingular Jacobian, first exact deformation")
    print("det J =",det(J),"   first coefficients =",w)
if __name__=="__main__":
    main()

def check_global():
    # Degree <= a fixed bound after denominator clearing; verify also at a point
    # using exact fractions. The all-r coefficient cancellation is derived above.
    for r in map(Q,(-8,-6,-5,-4,-3,-2,2,3,4,5,6,7,8)):
        D=r*r+2*r+3
        d=1296*(1-r*r)/(r*r*D)
        E=-2592/(r*D); A=E-d; C=E-r*d
        B=-432*(r**4-4*r**3+6*r+3)/(r*r*D)
        L=27*d**3*432*(r-3)*(r-1)/D
        assert coeffs(-36*A,-C,3*E,B,L)==[0]*5
        if r==-2:
            u=12; v=18; V=v*v
            assert V==u**3+B
            S=36*(V-A); T=v*(V-C); Z=-3*u*(V-E)
            X,Y=(S+T)/2,(S-T)/2
            assert (X,Y,Z)==(-2916,-12636,3888)
            assert X**3+Y**3+Z**3==L==-2160*972**3
    print("PASS exact rational family probes and primitive (−3,−13,4) score")
if __name__=="__main__":
    check_global()
