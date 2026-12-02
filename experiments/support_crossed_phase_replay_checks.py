#!/usr/bin/env python3
"""Check the rank-four resultant norm for true crossed Jacobi phase replay."""
from itertools import permutations, product


def native_score(P, a):
    return P(a[0])-P(a[1])


def phases(P,Q,p,W):
    x,y,z,w = W
    g = (P(x)-P(y)) % p
    h = (P(z)-P(w)) % p
    j,jp = (x-y)%p,(z-w)%p
    k,kp = (z-x)%p,(w-y)%p
    r = (P(z)-P(x))%p
    rp = (P(w)-P(y))%p
    if not all([g,h,j,jp,k,kp,r,rp]):
        return None
    lam = (j*Q(z,w)-jp*Q(x,y))*pow(g,-1,p)%p
    mu = (k*Q(w,y)-kp*Q(z,x))*pow(r,-1,p)%p
    assert lam == (j*h*pow(jp*g,-1,p)-jp*pow(j,-1,p))%p
    assert mu == (k*rp*pow(kp*r,-1,p)-kp*pow(k,-1,p))%p
    return lam,mu


def quotient_norm(p, coeff, d, g, ell, target):
    a,b,c = coeff
    U,V = d
    S = (U-V)%p
    P=lambda x: ((a*x+b)*x+c)*x
    h=(P(U)-P(V))%p
    aa,bb=(-S*ell)%p,(S*S*g*pow(h,-1,p))%p
    inv3a=pow(3*a,-1,p)
    assert S*h*g%p and bb
    # Algebra of J, followed by the algebra of Y; J^2=aa*J+bb.
    J=(0,1)
    zero=(0,0)
    norm=lambda A: tuple(x%p for x in A)
    add=lambda A,B: norm((A[0]+B[0],A[1]+B[1]))
    scale=lambda A,k: norm((k*A[0],k*A[1]))
    def mul(A,B):
        return norm((A[0]*B[0]+A[1]*B[1]*bb,
                     A[0]*B[1]+A[1]*B[0]+A[1]*B[1]*aa))
    invJ=scale((-aa,1),pow(bb,-1,p))
    Y1=add(J,(2*b*inv3a,0))
    Y0=add(add(scale(mul(J,J),pow(3,-1,p)),scale(J,b*inv3a)),
           add((c*inv3a,0),scale(invJ,-g*inv3a)))
    def amul(A,B):
        h2=mul(A[1],B[1])
        return (add(mul(A[0],B[0]),scale(mul(h2,Y0),-1)),
                add(add(mul(A[0],B[1]),mul(A[1],B[0])),
                    scale(mul(h2,Y1),-1)))
    ad=lambda A,B: (add(A[0],B[0]),add(A[1],B[1]))
    asc=lambda A,k: (scale(A[0],k),scale(A[1],k))
    con=lambda k: ((k%p,0),zero)
    Y=(zero,(1,0))
    X=(J,(1,0))
    k=ad(X,con(-U))
    kp=ad(Y,con(-V))
    def Qa(A,z):
        return ad(ad(asc(amul(A,A),a),asc(A,a*z+b)),con(a*z*z+b*z+c))
    # The cleared companion equation is
    # k Q(Y,V) - (kp + target*k) Q(X,U) = 0.
    C=ad(amul(k,Qa(Y,V)),asc(amul(ad(kp,asc(k,target)),Qa(X,U)),-1))
    basis=(con(1),(J,zero),Y,(zero,J))
    cols=[]
    for r in basis:
        A=amul(C,r)
        cols.append(A[0]+A[1])
    det=0
    for perm in permutations(range(4)):
        term=1
        for j in range(4):
            term*=cols[j][perm[j]]
        parity=sum(perm[i]>perm[j] for i in range(4) for j in range(i+1,4))
        det+=(-1)**parity*term
    return det%p


def finite_norm_checks():
    hits=nonzero=tests=0
    for p,coeff in [(11,(1,0,0)),(13,(1,0,1)),(17,(2,-3,2)),(19,(1,0,0))]:
        a,b,c=coeff
        P=lambda x: ((a*x+b)*x+c)*x
        Q=lambda x,y: a*(x*x+x*y+y*y)+b*(x+y)+c
        by={}
        for x,y in product(range(p),repeat=2):
            h=native_score(P,(x,y))%p
            if h:
                by.setdefault(h,[]).append((x,y))
        for h,opp in list(by.items())[:7]:
            for r,d in zip(opp[:3],opp[3:6]):
                if len(set(r+d)) != 4:
                    continue
                for x,y in product(range(p),repeat=2):
                    g=native_score(P,(x,y))%p
                    L=phases(P,Q,p,(x,y)+r)
                    if L is None or not g:
                        continue
                    ell,mu=L
                    targets=[mu,(2*mu+3)%p]
                    for target in targets:
                        value=quotient_norm(p,coeff,d,g,ell,target)
                        nonzero+=bool(value)
                        tests+=1
                        for X,Y in by[g]:
                            if phases(P,Q,p,d+(X,Y)) == (ell,target):
                                hits+=1
                                assert value == 0
    assert hits and nonzero
    print("Finite divided-slot norm implications checked:", tests, "tests", hits, "finite-field phase replays")


def asymptotic_coefficients_numeric():
    # All checks here are in Fp. Every (beta,j) pair for a fixed scale
    # satisfies beta^2 proportional to j. Check exactly that beta times
    # the second phase's next coefficient is independent of j.
    for p in (7,13,19,31,37):
        z=next(z for z in range(2,p) if (z*z+z+1)%p==0)
        a,b,H,U,V=2,3,4,5,1
        Jbeta=(-H*z*pow(a,-1,p))%p
        D=(Jbeta*pow(z,-2,p)-b*(1-pow(z,-2,p))*pow(3*a,-1,p))%p
        E=((1+pow(z,-2,p))*(D-U+z*V)-3*z*Jbeta)%p
        C=(-(3+2*z)*H*pow(a,-1,p)-(1+z)*U-V-b*(2+z)*pow(3*a,-1,p))%p
        assert C==E and (z-pow(z,-1,p))**2%p == (-3)%p
        for beta in range(1,p):
            j=beta**2*Jbeta%p
            q1=(D-U+z*V)*pow(beta,-1,p)%p
            r1=-3*j*pow(beta,-3,p)%p
            assert beta*((1+pow(z,-2,p))*q1+z*r1)%p == C



def exact_eight_root_fixture():
    from itertools import combinations, combinations_with_replacement
    p,q=107,167
    a,b,c,d=(1,37),(5,21),(34,45),(7,22)
    rr=a+b+c+d
    P=lambda x:x**3
    Q=lambda x,y:x*x+x*y+y*y
    values=[native_score(P,r) for r in (a,b,c,d)]
    t=values[0]-values[1]
    u=values[0]-values[2]
    assert t==values[2]-values[3]==-41516
    assert u==values[1]-values[3] and t%p==u%q==0
    assert t%q and u%p and len(set(rr))==8
    for m in (p,q):
        assert len({P(x)%m for x in rr}) == 8
        assert len({3*x*x%m for x in rr}) == 8
    assert phases(P,Q,p,a+c)==phases(P,Q,p,d+b)==(14,51)
    assert quotient_norm(p,(1,0,0),d,values[0]%p,14,51)==0
    for z in (1,2,3):
        for I,J in combinations(list(combinations(range(8),2)),2):
            if not set(I)&set(J):
                assert sum(rr[i]**z for i in I)!=sum(rr[i]**z for i in J)
        signed=[x**z-y**z for x,y in (a,b,c,d)]
        assert (signed[0]-signed[1]-signed[2]+signed[3]==0)==(z==3)
    cubes={P(x) for x in rr}
    assert all(sum(P(x) for x in t) not in cubes for t in combinations_with_replacement(rr,3))
    print("Genuine frozen eight-root replay at (p,q)=(107,167), flags (14,51)")


if __name__ == "__main__":
    exact_eight_root_fixture()
    finite_norm_checks()
    asymptotic_coefficients_numeric()
    print("PASS: actual phase formulas, rank-four norm implication, and leading coefficients")
