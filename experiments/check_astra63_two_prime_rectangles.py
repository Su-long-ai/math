"""Finite CRT axis and true cubic factor checks; not an asymptotic supply test."""
from itertools import product
from random import Random

p, q, s = 23, 31, 17
D = p*q
A, B, C, E = 7, -11, 13, 21
rng = Random(89867)


def f(x):
    return ((A*x+B)*x+C)*x+E


def fd(x):
    return (3*A*x+2*B)*x+C


def delta(v):
    return v[0]-v[1]-v[2]+v[3]


axis_cells, known_factors, defects = set(), {}, 0
while defects < 750:
    r = rng.randrange(D)
    if any((3*A*r+B) % z == 0 for z in (p,q)):
        continue
    t0 = rng.randrange(-9000, 9000)
    h = q*s*rng.choice([-6,-3,-1,1,2,3,4,6])
    k = p*s*rng.choice([-6,-3,-1,1,2,3,4,6])
    tt = [t0,t0+h,t0+k,t0+h+k]
    xx = [r+D*t for t in tt]
    u = [(t%p,t%q) for t in tt]
    assert len({x%s for x in xx}) == 1
    assert len(set(u)) == 4 and u[0][0] == u[2][0] and u[0][1] == u[1][1]
    assert u[1][0] == u[3][0] and u[2][1] == u[3][1]
    assert delta(tt) == 0 and delta([t*t for t in tt]) % D == 0
    lag = delta(list(map(f,xx)))
    assert lag % (D**3*s*s) == 0
    gap = lag // (D**3*s*s)
    factor1, factor2 = h//(q*s), k//(p*s)
    linear = 3*A*(2*xx[0]+D*h+D*k)+2*B
    assert gap == factor1*factor2*linear != 0
    assert (gap//(factor1*factor2)-3*A*D*(h+k)-2*B)//(6*A) == xx[0]
    axis_cells.add((r,xx[0]%s))
    known_factors.setdefault(gap,set()).add((factor1,factor2,xx[0]))
    defects += 1
assert len(axis_cells)>650
for gap, representations in known_factors.items():
    assert all(gap%(h*k)==0 for h,k,_ in representations)

# Preserve both modular tests while altering the true top carry. The inactive
# CRT factor must divide the *actual* quotient; its free row choices cost a factor.
cases = {"unit":0,"p":0,"q":0}
for idx, (case, divisor) in enumerate([("unit",1),("p",p),("q",q)]):
    for _ in range(180):
        r = rng.randrange(D)
        t0 = rng.randrange(-400,400)
        h = q*s*rng.randrange(1,15)
        k = p*s*rng.randrange(1,15)
        J = divisor*s*rng.randrange(1,15)
        tt = [t0,t0+h,t0+k,t0+h+k+D*J]
        xx = [r+D*t for t in tt]
        lag = delta(list(map(f,xx)))
        assert delta(tt) == D*J and delta([t*t for t in tt]) % D == 0
        assert lag % (D*D) == 0
        z = lag//(D*D)
        av = xx[0]%s
        assert all(x%s==av for x in xx)
        assert (z-fd(r)*J)%D == (z-fd(av)*J)%(s*s) == 0
        assert z%divisor==0
        candidate_count = sum((fd(rv)*J-z)%D==0 for rv in range(D))
        assert 1<=candidate_count<=4*divisor
        cases[case]+=1
print(f"{defects} true nonzero CRT-axis defects in {len(axis_cells)} genuine cells")
print(f"{sum(cases.values())} genuine top shifts, including both inactive prime tests: {cases}")
