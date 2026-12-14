"""Verify a projective good locus by a split finite-field witness.
All coordinates below belong to F_p; no point counts are extrapolated.
"""

from itertools import combinations, product
from collections import Counter, defaultdict
from fractions import Fraction as Fr
from math import gcd


def scan(X, c, p, sq, roots):
    L = [(x*x+c)%p for x in X]
    if not L[3] or not sum(l*l*pow(x,-1,p) for l,x in zip(L,X))%p:
        return
    if any(not (L[i]*r + L[j])%p for i,j in combinations(range(4),2) for r in roots):
        return
    a,b,d = [-l*pow(L[3],-1,p)%p for l in L[:3]]
    A=(X[2]+X[3]*d*d)%p
    if not A:
        return
    sites=[]
    inv=pow(A,-1,p)
    for y in range(p):
        s=(a+b*y)%p
        B=(X[3]*s*d)%p
        C=(X[0]+X[1]*y*y+X[3]*s*s)%p
        for r in sq[(B*B-A*C)%p]:
            z=(r-B)*inv%p
            t=(s+d*z)%p
            if (1+y**3+z**3+t**3)%p==0:
                sites.append((1,y,z,t))
                if len(sites)>6: return
    if len(sites)!=6:
        return
    for U in sites:
        assert not sum(l*z for l,z in zip(L,U))%p
        assert not sum(x*z*z for x,z in zip(X,U))%p
        assert not sum(z**3 for z in U)%p
    for U,V in combinations(sites,2):
        for i,j,k,l in [(0,1,2,3),(0,2,1,3),(0,3,1,2)]:
            for r,s in product(roots,repeat=2):
                if not ((U[i]-r*U[j])*(V[k]-s*V[l])-(V[i]-r*V[j])*(U[k]-s*U[l]))%p:
                    return
    return sites



def witness(c, p, X):
    roots = [r for r in range(p) if (r**3+1) % p == 0]
    assert len(roots)==3
    sq = [[] for _ in range(p)]
    for j in range(p):
        sq[j*j % p].append(j)
    sites = scan(X, c, p, sq, roots)
    assert sites and len(sites) == 6
    print("PASS split certificate", c, p, X, sites, flush=True)


def marked(p, X, c):
    roots = [r for r in range(p) if (r**3+1) % p == 0]
    assert len(roots)==3
    def g(x):
        return x**3+3*c*x
    # Restriction at infinity per pair.
    def coeff(x,y,r):
        return ((x*x+c+r*(y*y+c)) % p, (x+r*r*y) % p)
    def good(z):
        for r,s in product(roots, repeat=2):
            l,q = coeff(z[0],z[1],r)
            t,u = coeff(z[2],z[3],s)
            if not (q*t*t+u*l*l)%p:
                return False
        return True
    def values(z,y):
        A = sum((3*x*x+3*c)*(t-x) for x,t in zip(z,y))
        B = sum((t-x)**3 for x,t in zip(z,y))
        return (A%p,B%p)
    # Test *all* modular targets for each sampled modular source,
    # independently of its exact total.
    pairs = defaultdict(list)
    for x,y in product(range(p),repeat=2):
        pairs[(g(x)+g(y))%p].append((x,y))
    maxfib = tested = 0
    for z in product(range(p), repeat=4):
        if not good(z):
            continue
        t,s = (g(z[0])+g(z[1]))%p, (g(z[2])+g(z[3]))%p
        counter = Counter(values(z,a+b) for a,b in product(pairs[t],pairs[s]))
        assert max(counter.values()) <= 18
        maxfib = max(maxfib,max(counter.values()))
        tested += 1
        if tested == 512:
            break
    assert tested > 0
    real = defaultdict(list)
    for z in product(X,repeat=4):
        real[sum(g(x) for x in z),(g(z[0])+g(z[1]))%p].append(z)
    Z = sum(v*v for v in Counter(x%p for x in X).values())
    E, W, bad, D, squares = 0, 0, 0, Fr(0), 0
    for members in real.values():
        n = len(members)
        E += n*n
        nu = Counter(tuple(x%p for x in y) for y in members)
        sq = sum(v*v for v in nu.values())
        squares += sq
        for z in members:
            freq = Counter(values(z,y) for y in members)
            dsq = sum(v*v for v in freq.values())
            D += Fr(dsq,n)
            W += max(freq.values())
            if good(z):
                assert dsq <= 18*sq
            else:
                bad += n
    assert squares <= Z**4
    assert D <= 18*Z**4 + bad and W*W <= E*D
    print("PASS marked",p,len(X),c,"tested,max",tested,maxfib,
          "Z,E,W,bad,D",Z,E,W,bad,round(float(D),2),flush=True)


def resultant(f,g):
    # Coefficients from highest to constant, including possible initial zeros.
    m,n = len(f)-1,len(g)-1
    A = [[Fr(0)]*i + list(map(Fr,f)) + [Fr(0)]*(n-1-i) for i in range(n)]
    A += [[Fr(0)]*i + list(map(Fr,g)) + [Fr(0)]*(m-1-i) for i in range(m)]
    out=Fr(1)
    for j in range(m+n):
        if not A[j][j]:
            i=next((i for i in range(j+1,m+n) if A[i][j]),None)
            if i is None:
                return Fr(0)
            A[i], A[j] = A[j], A[i]
            out = -out
        out *= A[j][j]
        for i in range(j+1,m+n):
            r=A[i][j]/A[j][j]
            if r:
                for k in range(j,m+n):
                    A[i][k] -= r*A[j][k]
    return out


def chow(c, t, alpha, beta):
    # Hyperplane Y3=alpha*Y1+beta*Y2; eliminate Y4 by L.
    x,y,z = 2,3,5
    L=t*t+c
    assert L
    a=-Fr(x*x+c+alpha*(z*z+c),L)
    b=-Fr(y*y+c+beta*(z*z+c),L)
    Q=[x+z*alpha**2+t*a*a,2*(z*alpha*beta+t*a*b),y+z*beta**2+t*b*b]
    F=[1+alpha**3+a**3,3*(alpha*alpha*beta+a*a*b),
       3*(alpha*beta*beta+a*b*b),1+beta**3+b**3]
    val=L**6*resultant(Q,F)
    assert val.denominator==1
    return int(val)


def interpolated(c, pair):
    def poly(t):
        return chow(c,t,*pair)
    levels = list(map(Fr,map(poly,range(1,20))))
    terms = [Fr(0)]*13
    basis = [Fr(1)]
    for r in range(13):
        for j,b in enumerate(basis):
            terms[j] += levels[0]*b
        levels = [y-x for x,y in zip(levels,levels[1:])]
        # multiply by (T-r-1)/(r+1)
        basis = [(x-(r+1)*y)/(r+1) for x,y in zip([Fr(0)]+basis,basis+[Fr(0)])]
    assert not any(levels) and terms[-1]
    assert all(x.denominator==1 for x in terms)
    return list(map(int,terms[::-1]))


def height(c):
    u=(0,0)
    first=interpolated(c,u)
    for v in [(1,1),(1,2),(2,-1),(3,7),(2,3)]:
        second=interpolated(c,v)
        delta=resultant(first,second)
        if delta:
            break
    assert delta and delta.denominator==1
    sample = Counter()
    for t in range(1,75):
        a,b=chow(c,t,*u),chow(c,t,*v)
        assert a == sum(z*t**(12-j) for j,z in enumerate(first))
        assert b == sum(z*t**(12-j) for j,z in enumerate(second))
        G=gcd(a,b)
        assert G and int(delta)%G==0
        sample[G]+=1
    print("PASS Chow projection",c,u,v,"degree",len(first)-1,
          "resultant digits",len(str(abs(int(delta)))),"gcd classes",len(sample),flush=True)


if __name__ == "__main__":
    witness(0,307,[144,300,101,291])
    witness(1,151,[39,72,38,19])
    for c in (0,1):
        height(c)
    marked(13,list(range(1,14)),0)
    marked(13,[1,2,3,4,5,6,7,8,9,14,27,40,53],1)
