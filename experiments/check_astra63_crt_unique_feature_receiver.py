"""Exact score ledgers and finite true-feature checks for CRT-unique quartets."""
from collections import defaultdict
from cmath import exp
from itertools import product
from math import pi, sqrt, isclose

X = (1, 4, 9, 16, 23, 31, 35)
BANK = (3, 5, 7, 11)
R = len(BANK)
f = lambda x: x**3 + 2*x
good = {(x,p,q): p != q and all(x == y or (x-y) % (p*q) for y in X)
        for x,p,q in product(X,BANK,BANK)}
assert not good[1,3,5] and good[1,3,11]

def feat(x,p):
    return p, x % p

AX = {x:{(feat(x,p),feat(x,q)):sqrt(p*q)/R for p,q in product(BANK,repeat=2)
         if good[x,p,q]} for x in X}

def mm(a,b):
    out = defaultdict(complex)
    for (i,j),u in a.items():
        for (k,l),v in b.items():
            if j==k:
                out[i,l] += u*v
    return out

def inn(a,b):
    return sum(u*b.get(k,0).conjugate() for k,u in a.items())

def combine(form):
    out = defaultdict(complex)
    for a,v in form:
        for k,u in a.items():
            out[k] += u*v
    return out

pair = {(x,y): mm(AX[x],AX[y]) for x,y in product(X,repeat=2)}
support = [k for q in BANK for k in ((q,a) for a in range(q))]
u = {k:1/sqrt(R*k[0]) for k in support}
assert isclose(sum(v*v for v in u.values()),1)
for x in X:
    dot = sum(u[i]*v*u[j] for (i,j),v in AX[x].items())
    wg = sum(good[x,p,q] for p,q in product(BANK,repeat=2))/R**2
    assert isclose(dot,wg)
    xi = defaultdict(float)
    for (i,j),v in AX[x].items():
        xi[i]+=v*u[j]
    assert sum(v*v for v in xi.values()) <= 2*max(BANK)

def direct(a,b,d,c):
    vals = a,b,d,c
    result = 0
    for pp in product(BANK,repeat=4):
        if any((vals[j]-vals[(j+1)%4]) % pp[j] for j in range(4)):
            continue
        if any(not good[vals[j],pp[j-1],pp[j]] for j in range(4)):
            continue
        result += pp[0]*pp[1]*pp[2]*pp[3]/R**4
    return result

assert direct(1,4,9,23) > 0, "true proper CRT-unique cycle is missing"
J = defaultdict(float)
raw = defaultdict(int)
for a,b,c,d in product(X,repeat=4):
    lag = f(a)-f(b)-f(c)+f(d)
    raw[lag]+=1
    if a==b or c==d or a==c or b==d:
        continue
    w = inn(pair[a,b], pair[c,d]).real
    ref = direct(a,b,d,c)
    assert isclose(w,ref,abs_tol=1e-11), (a,b,c,d,w,ref)
    J[lag] += w

E = defaultdict(float)
I = 0
for x in X:
    for y in X:
        if x!=y:
            I += inn(pair[x,y],pair[x,y]).real
    for y,z in product(X,repeat=2):
        if y!=x and z!=x:
            E[f(y)-f(z)] += inn(pair[y,x],pair[z,x]).real
assert isclose(E[0], I, abs_tol=1e-10)

for h in range(23):
    theta = h/299
    z = {x:exp(2j*pi*theta*f(x)) for x in X}
    Lo = combine((pair[x,y],z[x]*z[y].conjugate()) for x,y in product(X,repeat=2) if x!=y)
    ev = sum(v*exp(2j*pi*theta*k) for k,v in E.items()).real
    cv = sum(v*exp(2j*pi*theta*k) for k,v in J.items()).real
    assert isclose(cv,inn(Lo,Lo).real - 2*ev+I,abs_tol=2e-7)
    assert ev >= -1e-8
    fg = sum(z[x]*sum(good[x,p,q] for p,q in product(BANK,repeat=2))/R**2 for x in X)
    L0 = combine((pair[x,x],1) for x in X)
    a = sum(u[i]*v*u[j] for (i,j),v in L0.items()).real
    assert inn(Lo,Lo).real >= max(0,abs(fg)**2-a)**2 - 1e-7

print("true CRT cycle (1,4,9,23)",direct(1,4,9,23),
      "centered Fourier labels",len([v for v in J.values() if v]),
      "repeat constant",round(I,6),"nonzero repeat L2",round(sqrt(sum(v*v for k,v in E.items() if k)),6))
