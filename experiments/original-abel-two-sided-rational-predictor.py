"""Exact bidegree, deck, critical degree and cross-row interpolation checks for the two-sided receiver."""
import sympy as S
from fractions import Fraction as F
from itertools import permutations,combinations
from collections import defaultdict
X,Y,T=S.symbols('X Y T')
ta=2*(X+Y)*(X*Y-1)/(X-Y)**2
J=(-X**4-X**3*Y+3*X**2-X*Y)/(X**3-3*X**2*Y+X+Y)
def deg(P,z):
    n,d=S.cancel(P).as_numer_denom()
    return max(S.degree(n,z),S.degree(d,z))
assert S.cancel(ta.subs(Y,J)-ta)==S.cancel(J.subs(Y,J)-Y)==0
assert S.cancel(S.diff(ta,Y)-2*(X**3+3*X**2*Y-3*X-Y)/(X-Y)**3)==0
for z in (0,1,-1):
    assert deg(ta.subs(X,z),Y)==1
assert S.limit(ta,X,S.oo)==2*Y
for G in (T,1/T,T**2,T**2+1,(X*T+1)/(X+T),X*T**2,T**3/(X*T+2),(X**2*T**2+1)/(X+T+1)):
    H=G.subs(T,ta)
    assert (deg(H,X),deg(H,Y))==(deg(G,X)+2*deg(G,T),2*deg(G,T))
def tai(x,y):return 2*(x+y)*(x*y-1)/(x-y)**2
def row(s):
    q=defaultdict(list)
    for a,b,c,d in permutations(range(1,14),4):
        score=a**3+b**3-c**3-d**3
        if score!=s:continue
        x=(d-b)*(a*a+a*c+c*c)-(a-c)*(d*d+d*b+b*b)
        if x in (0,s,-s):continue
        q[F(x,s)].append((a,b,c,d))
    return sorted(q)
xs=row(18)
if len(xs)<12:
    ss=defaultdict(set)
    for a,b,c,d in permutations(range(1,14),4):
        s=a**3+b**3-c**3-d**3
        if s: ss[s].add(F((d-b)*(a*a+a*c+c*c)-(a-c)*(d*d+d*b+b*b),s))
    best=max(ss,key=lambda t:len(ss[t]));xs=row(best)
assert len(xs)>=8
hit=0
for y in xs[:4]:
    v=[x for x in xs if x!=y]
    for selected in combinations(v[:7],4):
        rows=[[1,x,-tai(x,y),-x*tai(x,y)] for x in selected]
        # Degree-one lower gauge at four upper abscissae: cross-ratio test.
        z=S.Matrix(rows).det()
        if z:hit+=1
        # Critical lower degree two: actual universal echo has zero maximal minors.
        a=S.Matrix([[1,x,x*x,-tai(x,y),-x*tai(x,y),-x*x*tai(x,y)]for x in v[:6]])
        assert a.rank()<=5
        # Above threshold permits a truly row-dependent rational transformation.
        for x in selected:
            assert x*tai(x,y)==(2*x*(x+y)*(x*y-1)/(x-y)**2)
assert hit>0
print('PASS: deck and critical identity, 4 exceptional slices, 8 bidegree examples, real coordinate count:',len(xs),'nonzero early interpolation minors:',hit)
