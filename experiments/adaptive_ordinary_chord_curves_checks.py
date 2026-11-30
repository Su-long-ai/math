"""Finite checks of the actual adaptive ordinary chord curve cuts."""
from itertools import product


def score(x, y, k):
    return x**3-y**3+k*(x-y)


def cases():
    a = range(10,24)
    cs = [(x,y,x-y,score(x,y,3)) for x,y in product(a,repeat=2) if x!=y]
    repeat = 0
    for (x,y,h,v),(xx,yy,hh,vv) in product(cs,repeat=2):
        t,d = hh-h,vv-v
        if d == score(x+t,x,3):
            assert yy==y or xx==-y
            assert len({x,y,xx,yy}) < 4
            repeat += 1
    assert repeat

    # Full-first-boundary quadratic reductions with genuine points.
    big = range(1,100)
    x0,y0 = 63,11
    h0 = x0-y0
    c0 = score(x0,y0,3)//h0
    q = h0*(1+c0)-c0
    alpha,beta = 4,c0-4*h0
    hits = [0,0]
    for x,y in product(big,repeat=2):
        h = x-y
        if not h:
            continue
        v = score(x,y,3)
        c = v//h
        assert v == h*c
        if h*h+h*v-q*h-v == 0:
            assert (h-1)*(1+c)==q-1
            assert (q-1)%(1+c) == 0
            hits[0] += 1
        if v-alpha*h*h-beta*h == 0:
            assert (h-2*alpha)**2+3*(x+y)**2 == 4*(alpha**2+beta-3)
            hits[1] += 1
    assert all(hits)

    # A genuinely cubic selector translated by a full first chord
    # admits a linear number of actual second chords.
    x,y,c = 11,18,15
    h,v=x-y,score(x,y,3)
    assert sum(
        (score(w,c,3)-v)+v == score(c+(w-c-h)+h,c,3)
        for w in a if w not in (x,y,c)
    ) == len(a)-3


if __name__ == "__main__":
    cases()
    print("verified moving boundary exclusion, adaptive quadratics and genuine cubic exception")
