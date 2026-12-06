#!/usr/bin/env python3
"""Exact finite audit of relative-trace conic geometry and the quartic obstruction."""
from collections import Counter, defaultdict
from itertools import product
from sympy import Matrix, Poly, discriminant, gcd, symbols


def det(E):
    a,b,B,A=E
    return a*A-b*B


def trace(E,F):
    a,b,B,A=E
    h,k,K,H=F
    return a*H+A*h-b*K-B*k


def encode(r,kap=0):
    x,y,u,v=r
    return x-y,u-v,u*u+u*v+v*v+kap,x*x+x*y+y*y+kap


def small_geometry():
    rows=defaultdict(Counter)
    for kap in (-2,0,5):
        rows.clear()
        for r in product(range(-3,4),repeat=4):
            E=encode(r,kap)
            h,k,K,H=E
            s=det(E)
            if not s or not h*k*H*K:
                continue
            if 4*s==h**3-k**3+4*kap*(h-k):
                continue
            rows[s][E]+=1
        pairs=Counter()
        histogram=0
        for s,book in rows.items():
            assert max(book.values())<=4
            # Pick a different exact maximizing trace unit for EVERY full E.
            levels={E:Counter(trace(E,F) for F in book).most_common(1)[0][0]
                    for E in book}
            neigh={E:{F for F in book if trace(E,F)==levels[E]} for E in book}
            histogram+=sum(map(len,neigh.values()))
            # Exact polar Gram vs affine direction determinant, with signs not
            # silently identified across matrices.
            keys=list(book)
            for j,E in enumerate(keys):
                for F in keys[j+1:]:
                    a,b,B,A=E;h,k,K,H=F
                    normal=Matrix([[A,-B,-b,a],[H,-K,-k,h]])
                    basis=normal.nullspace()
                    if len(basis)==3:
                        assert E==F or E==tuple(-x for x in F)
                        pairs['proportional']+=1
                        continue
                    u,v=[tuple(q) for q in basis]
                    d=4*det(u)*det(v)-trace(u,v)**2
                    exceptional=trace(E,F)**2==4*s*s
                    assert (d==0)==exceptional
                    pairs['tangent' if exceptional else 'proper']+=1
                    # Joint projection is made on the same targets; no change
                    # of sign or level when reporting a true common neighbor.
                    for Z in neigh[E]&neigh[F]:
                        assert det(Z)==s and trace(E,Z)==levels[E] and trace(F,Z)==levels[F]
        print(kap,dict(pairs),histogram)


def obstruct():
    h,x,z=symbols('h x z')
    E=encode((3,25,50,52))
    F=encode((49,47,24,2))
    a,b,B,A=E
    assert len(set((3,25,50,52,49,47,24,2)))==8
    assert det(E)==det(F)==10 and trace(E,F)==-321100
    s=det(E); lam=trace(E,F)
    H=h*h-3*x*h+3*x*x
    quartic=(a*H+A*h-lam)**2-4*b*B*(h*H-s)
    D=quartic.subs(x,49)
    assert D.subs(h,2)==(B*F[1]-b*F[2])**2
    aa,bb,cc,dd,ee=Poly(D,h).all_coeffs()
    resolvent=z**3-cc*z**2+(bb*dd-4*aa*ee)*z+4*aa*cc*ee-aa*dd**2-bb**2*ee
    assert Poly(resolvent,z,modulus=29).as_expr()==z**3-10*z**2-9*z-7
    assert Poly(resolvent,z,modulus=29).is_irreducible
    DX=Poly(discriminant(quartic,h),x,modulus=13)
    assert DX.degree()==8 and gcd(DX,DX.diff()).degree()==0
    Q=16*((a*h*h/4+A*h-lam)**2-4*b*B*(h**3/4-s))
    Q=Poly(Q,h)
    assert all(c.q==1 for c in Q.all_coeffs())
    Q=Poly(Q.as_expr(),h,modulus=13)
    assert Q.degree()==4 and gcd(Q,Q.diff()).degree()==0
    print('genuine nonsingular actual quartic with no rational nonzero 2-torsion verified')


if __name__=='__main__':
    small_geometry()
    obstruct()
    R=(-8,0,-3,8); S=(4,-4,5,-6)
    E,F=encode(R,-40),encode(S,-40)
    assert len(set(R+S))==8 and det(E)==det(F)==-93
    assert F==tuple(-x for x in E) and trace(E,F)==-2*det(E)
    print('physical eight-distinct opposite normals remain proportional')
