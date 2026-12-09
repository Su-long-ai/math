"""Exercise whole old rectangles, common offset, and nonproper padding."""
from collections import Counter
import cmath
from itertools import product
from math import pi, sin, prod

def e(t):
    return cmath.exp(2j*pi*t)

def pad(L):
    # Coefficients of 1_[-2L,2L] * (1_[-1,1]/3)^4.
    kernel = Counter({0:1})
    for _ in range(4):
        nxt = Counter()
        for t,v in kernel.items():
            for step in (-1,0,1):
                nxt[t+step] += v
        kernel = nxt
    a = {z:sum(v for t,v in kernel.items() if abs(z-t)<=2*L)/81
         for z in range(-2*L-4,2*L+5)}
    assert all(a[z] == 1 for z in range(L))
    assert all(0 < x <= 1 for x in a.values())
    return a

def test(Q, ds, L, js):
    centers = [(sum(z*d for z,d in zip(zz,ds))%Q)
               for zz in product(*(range(w) for w in L))]
    assert len(set(centers)) == len(centers)
    pads = [pad(w) for w in L]
    density = Counter()
    for zz in product(*(a.keys() for a in pads)):
        density[sum(z*d for z,d in zip(zz,ds))%Q] += prod(a[z] for a,z in zip(pads,zz))
    assert max(density.values()) <= 10**len(ds)
    assert all(density[z] >= 1 for z in centers)
    width, beta = .8/Q, 3/(29*Q)
    roots = (1,2,3,4,5,6,8,10)
    ks = [x**3-7*x for x in roots]
    ws = [(.3+.08*i)*e(i/17) for i in range(len(roots))]
    cells = [tuple(((k*d)%Q)*j//Q for d,j in zip(ds,js)) for k in ks]
    def near(a,b):
        return all(min((x-y)%j,(y-x)%j)<=2 for x,y,j in zip(a,b,js))
    def coef(t):
        lin = 1 if not t else sin(pi*t*width)/(pi*t*width)
        return width*lin*sum(w*e(t*(z/Q+beta+width/2)) for z,w in density.items())
    K = {(a,b):0j for a,b in product(set(cells),repeat=2)}
    for i,j in product(range(len(roots)),repeat=2):
        term = ws[i]*ws[j].conjugate()*coef(ks[i]-ks[j])
        K[cells[i],cells[j]] += term
    orig = sum(K.values())
    actual_near = sum(v for (a,b),v in K.items() if near(a,b))
    actual_far = sum(v for (a,b),v in K.items() if not near(a,b))
    diag = sum(K[a,a] for a in set(cells))
    assert all(abs(x.imag)<1e-10 for x in (orig,actual_near,actual_far,diag))
    assert abs(orig-actual_near-actual_far)<1e-10 and actual_far
    assert abs(K[next(iter(set(cells))),next(iter(set(cells)))].imag)<1e-10
    assert orig.real <= 5**len(ds)*diag.real + abs(actual_far) + 1e-10
    # Independent numerical integrals on the same offset arcs.
    value = 0
    for z,w in density.items():
        for j in range(256):
            t = z/Q+beta+width*(j+.5)/256
            value += w*width*abs(sum(c*e(k*t) for c,k in zip(ws,ks)))**2/256
    assert abs(orig.real-value)<.001*abs(orig.real)+1e-8
    return len(centers), max(density.values())

a = test(2401, (3*49,5), (7,7), (9,9))
b = test(101, (1,5), (4,4), (8,8))
assert b[1]>1  # Padding truly collides, although the original box is proper.
print("PASS: exact-coefficient whole rectangles on independent-unit and padded-collision phase decks")
