#!/usr/bin/env python3
"""Checking exact divisibility, complete p-adic AP covers, and cubic resultant heads."""
import itertools,random,math
import sympy as s
from collections import Counter
rng=random.Random(42709)
def pord(x,p):
    if not x:return 100000
    e=0
    while x%p==0:e+=1;x//=p
    return e
def root_ball_checks():
    n=0;counts=Counter()
    for p in (2,3,5,7):
        for e in range(1,6 if p<=3 else 4):
            q=p**e
            for D in range(1,7):
                for _ in range(20):
                    f=[rng.randint(-10,10) for j in range(D)]+[rng.choice([-3,-2,-1,1,2,3])]
                    if rng.randrange(2):
                        ff=s.Poly(1,s.Symbol('x'))
                        for j in range(D):ff*=s.Poly(s.Symbol('x')-rng.randint(-q,q),s.Symbol('x'))
                        f=list(map(int,reversed(ff.all_coeffs())))
                    hits={x for x in range(q) if sum(a*x**i for i,a in enumerate(f))%q==0}
                    nn=len(hits)
                    def cover(a,mod):
                        k=q//mod
                        if all(y in hits for y in range(a,q,mod)):return [(a,mod)]
                        if mod==q:return []
                        return sum((cover(a+b*mod,mod*p) for b in range(p)),[])
                    cc=cover(0,1)
                    assert len(cc)<=D and sum(q//b for _,b in cc)==nn
                    counts[len(cc)]+=1;n+=1
    print('exact prime-power complete-ball covers:',n,'distribution',dict(sorted(counts.items())))
def detchecks():
    cases=0; nonzero=0
    for W in (5,7,8):
        basis=[(i,h,k)for i in range(W+1)for h in range(W//3+1)for k in range(2) if i+3*(h+k)<=W]
        N=len(basis)
        def dim(z):return sum(1 for i,h,k in basis if i+3*(h+k)<=z)
        E=sum(dim(W-3*h) for h in range(1,W//3+1))
        for p,e in ((2,2),(3,1),(5,1),(3,2)):
            q=p**e
            # Q=j-x^2-k^2; Y=j-x^3-k, Q does not have Y as factor mod p.
            pts=[(x,x*x+k*k,k)for x in range(37)for k in range(37) if (x*x+k*k-x**3-k)%q==0]
            T=s.Matrix([[x**i*j**h*k**a for i,h,a in basis] for x,j,k in rng.sample(pts,N)])
            val=int(T.det(method='domain-ge'))
            assert val%(p**(e*E))==0
            cases+=1;nonzero+=bool(val)
    assert nonzero>5
    print('secondary curve-lattice determinant divisibility:',cases,'nonzero',nonzero)
def resultant_checks():
    x,t=s.symbols('x t');cnt=0;large=0
    for _ in range(160):
        a=rng.choice([-3,-2,-1,1,2,3]);P=a*x**3+sum(rng.randrange(-10,10)*x**i for i in range(3))
        D=rng.choice([0,3,9,6,10,25,7,-4]);A=rng.choice([-3,-1,1,2])
        c=rng.choice([-5,-1,1,2,7]);f=A*x**2+(rng.randrange(-12,12)*t+rng.randrange(-4,4))*x+c*t**3+sum(rng.randrange(-6,7)*t**i for i in range(3))
        R=s.Poly(s.resultant(P-D*t,f,x),t)
        assert R.degree()==9 and R.LC()==a*a*c**3
        if D:
            for p in (2,3,5,7):
                if a%p:
                    assert pord(int(R.content()),p)<=11*pord(D,p)
        cnt+=1
    # Include samples where a genuine p factor is lost in content.
    for p in (2,3,5,7):
        R=s.Poly(s.resultant(x**3-p*t, x*x+p*t**3,x),t)
        assert int(R.content())%p==0
        large+=1
    print('exact Weierstrass resultant leading coefficients and small-g content:',cnt,'additional nontrivial content examples',large)
if __name__=='__main__':root_ball_checks();detchecks();resultant_checks()
