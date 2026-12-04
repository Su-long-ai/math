#!/usr/bin/env python3
"""Exact formulas, native Gram/Plancherel wiring, and a full CRT non-lift fixture."""
from collections import Counter
from itertools import product

import numpy as np
from sympy import symbols, expand

a, x, omega, kappa = symbols("a x omega kappa")
Q0 = lambda u, v: u*u + u*v + v*v
B = (a-x)*(Q0(omega*a,omega*x)+kappa)-(omega*a-omega*x)*(Q0(a,x)+kappa)
assert expand(B-(a-x)*((omega*omega-omega)*Q0(a,x)+kappa*(1-omega))) == 0

# The normalized target curve and analytic weight identity; this is an
# algebraic finite-field regression, not an asymptotic CRT supplier.
q, kap, al, be = 109, 7, 11, 3
def P(z): return (z*z*z+kap*z) % q
def Q(a,c): return (a*a+a*c+c*c+kap) % q
Gamma = [(a,c) for a,c in product(range(q), repeat=2) if
         (P(a)-P(c)-al*(a-c)-be)%q == 0]
def factors(E,d):
    x,y=E
    a,c=d
    j,r=(x-y)%q,(a-c)%q
    return ((P(a)-P(x))%q,(j*Q(a,c)-r*Q(x,y))%q,
            ((a-x)*Q(c,y)-(c-y)*Q(a,x))%q)
def phase(E,d):
    U,N,B=factors(E,d)
    G=(P(E[0])-P(E[1]))%q
    return U*N*pow(B*G,-1,q)%q if U*N*B*G else 0
sources=[]
witness={}
for x in range(q):
    tails=[c for a,c in Gamma if a==x]
    if len(tails)!=3 or (3*x*x+kap)%q == 0:continue
    for y in tails:
        G=(P(x)-P(y))%q
        if G==0:continue
        E=(x,y)
        j=(x-y)%q
        for a,c in Gamma:
            r=(a-c)%q
            assert factors(E,(a,c))[1] == ((j-r)*(al+be*(pow(j,-1,q)+pow(r,-1,q))))%q
        usable=[(x,c) for c in tails if c!=y and
                (3*c*c+kap-al)%q and all(factors(E,(x,c))[1:])]
        assert usable
        witness[E]=usable[0]
        sources.append(E)
        break
assert len(sources)>=12
sources=sources[:12]
assert len({witness[E] for E in sources})==12
Es=[(E,F) for E,F in zip(sources,sources[1:]) if all(factors(F,witness[E]))]
assert len(Es)>=8
def relative(EF,d):
    a,b=(phase(E,d) for E in EF)
    return b*pow(a,-1,q)%q if a and b else 0
primitive=next(g for g in range(2,q) if len({pow(g,i,q) for i in range(q-1)})==q-1)
log={pow(primitive,i,q):i for i in range(q-1)}
chars=np.zeros((q-1,q),dtype=complex)
for r,i in log.items(): chars[:,r]=np.exp(2j*np.pi*np.arange(q-1)*i/(q-1))
roster=Gamma[:18]
v=np.array([1+((13*i+3)%7) for i in range(len(roster))])
# Row-specific centre constants and two independent copies of the leaf vector.
# Exact full label energy equals the normalized old joint Haar.
word=Counter()
mats=[]
for i,EF in enumerate(Es):
    left=[relative(EF,d) for d in roster]
    right=[relative(EF,d) for d in reversed(roster)]
    H,weight=(i*i+3)%q,i%3+1
    for s,u in product(range(len(roster)),repeat=2):
        if left[s] and right[u]:
            word[H,left[s]*right[u]%q]+=weight*int(v[s])*int(v[u])
    L=chars[:,left]@v
    R=chars[:,right]@v
    mats.append(weight*np.exp(2j*np.pi*np.arange(q)*H/q)[:,None]*(L*R)[None,:])
transform=sum(mats)
assert np.isclose(np.sum(abs(transform)**2)/(q*(q-1)),sum(w*w for w in word.values()))
principal_exact=sum(sum(v for (hh,_),v in word.items() if hh==h)**2 for h in range(q))/(q-1)
assert np.isclose(np.sum(abs(transform[:,0])**2)/(q*(q-1)),principal_exact)
for j in (1,2,11,36,54):
    V=np.array([chars[j,[relative(EF,d) for d in Gamma]] for EF in Es])
    gram=V@V.conj().T
    assert np.allclose(gram,gram.conj().T)
    assert np.isclose(np.linalg.norm(V,2)**2,np.linalg.eigvalsh(gram)[-1])

# Genuine q-marked level and simultaneous p-row, coming from signed raw
# and score injection at both primes. Two shared-head actual port profiles
# hold mod q but neither pair of exact affine relations lifts.
p,q,h=71,29,6264
R=[(69,299,182,276),(204,300,128,322),(431,556,263,616)]
X=sum((list(r) for r in R),[])
assert len(set(X))==12
for ell in (p,q):
    assert len({min(z%ell,-z%ell) for z in X})==12 and all(z%ell for z in X)
    assert len({z**3%ell for z in X})==12
S=[a**3+b**3 for a,b,c,d in R]
assert [S[i]-R[i][2]**3-R[i][3]**3 for i in range(3)] == [h]*3
assert h%q==0 and h%p!=0 and {s%p for s in S}=={30} and len({s%q for s in S})==3
for tail,want in ((2,9373020516),(3,-11743328208)):
    triples=[(r[0]-r[tail],r[0]**3-r[tail]**3) for r in R]
    assert len({x%q for x,_ in triples})==3
    (x0,y0),(x1,y1),(x2,y2)=triples
    D=(x1-x0)*(y2-y0)-(x2-x0)*(y1-y0)
    assert D==want and D%q==0 and D%p!=0
    a=(y1-y0)*pow((x1-x0)%q,-1,q)%q
    b=(y0-a*x0)%q
    assert all((y-a*x-b)%q==0 for x,y in triples)
    assert abs(D)<=2*(max(x for x,y in triples)-min(x for x,y in triples))*(max(y for x,y in triples)-min(y for x,y in triples))
q,kap=29,0
for t in (2,3):
    for i,j in product(range(3),repeat=2):
        if i==j: continue
        E,d=(R[i][0],R[i][t]),(R[j][0],R[j][t])
        gap_E,gap_d=(E[0]-E[1])%q,(d[0]-d[1])%q
        G_E,g_d=(P(E[0])-P(E[1]))%q,(P(d[0])-P(d[1]))%q
        assert gap_E-gap_d and G_E-g_d and phase(E,d)
print("simple affine carrier zeros, same-q Haar and two full-private nonlifting CRT profiles pass")
