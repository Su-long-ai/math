"""Exact regression of the shifted binary-resultant warning, not asymptotic evidence."""
from itertools import combinations
import sympy as sy
u,s=sy.symbols('u s')
X=(u+s,u-s,12*u+12*s,12*u-12*s)
Y=(9*u+11*s,9*u-11*s,10*u+8*s,10*u-8*s)
V={(i,j):x**3-y**3 for i,x in enumerate(X) for j,y in enumerate(Y)}
pairs=0
for a,b in combinations(V,2):
    if a[0]==b[0] or a[1]==b[1]:continue
    pairs+=1
    f,g=V[a],V[b]
    R=sy.resultant(f.subs(s,1),g.subs(s,1),u)
    assert R
    for dx,dy in ((0,0),(1,-2)):
        d=sy.Poly(sy.resultant(f-dx,g-dy,u),s)
        assert d.degree()==9 and d.LC()==R
        # Also test the arithmetic certificate on both u- and s-dependent shifts.
        for uu,ss in ((7,1),(23,2),(121,9)):
            v,w=(int(y.subs({u:uu,s:ss})) for y in [f-dx,g-dy])
            h=sy.gcd(v,w)
            assert h and d.eval(ss)%h==0
print('disjoint_pairs',pairs,'shifted_resultants',2*pairs,'integer_certificates',6*pairs)
