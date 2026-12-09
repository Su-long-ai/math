"""Test the literal Fourier support and whole cells of an actual comb pad."""
import cmath
from itertools import product
from math import pi, sin

def e(t):
    return cmath.exp(2j*pi*t)

def test(q, Y):
    intervals = ((.03,.22),(.52,.77))
    def fhat(j):
        if abs(j)>=Y:
            return 0j
        if not j:
            return complex(sum(b-a for a,b in intervals))
        return (1-abs(j)/Y)*sum((e(-j*a)-e(-j*b))/(2j*pi*j) for a,b in intervals)
    def rho(t):
        return sum(fhat(j)*e(j*q*t) for j in range(-Y+1,Y)).real
    for k in range(991):
        assert -1e-12<=rho(k/991)<=1+1e-12
    def coef(t):
        return fhat(t//q) if t % q == 0 else 0j
    physical_roots = tuple(range(1,14))
    scores = [x**3-4*x for x in physical_roots]
    cells = [((t%q),(t//q)//Y) for t in scores]
    direct = 0j
    near = 0j
    diag = 0j
    active_offdiag = 0
    for i,j in product(range(len(scores)),repeat=2):
        v = coef(scores[j]-scores[i])*e((i-j)/13)
        direct += v
        a,b = cells[i],cells[j]
        if a[0] == b[0] and abs(a[1]-b[1])<=1:
            near += v
            active_offdiag += int(i!=j and abs(v)>0)
        else:
            assert v == 0
        if a == b:
            diag += v
    assert abs(near-direct)<1e-12
    assert active_offdiag
    assert direct.real <= 3*diag.real+1e-12
    # Numerical integration with score frequencies safely below the grid size.
    N = 8192
    independent = sum(
        rho(k/N)*abs(sum(e(s*k/N+i/13) for i,s in enumerate(scores)))**2
        for k in range(N)
    )/N
    assert abs(direct.real-independent)<1e-9

test(1,12)
test(7,21)
test(13,17)
print("PASS: true circle pad, strict comb Fourier support, whole physical cells")
