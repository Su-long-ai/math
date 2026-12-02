from fractions import Fraction as F
from itertools import combinations
from math import lcm

import sympy as sy


# Two independent primary numerical checks on Fermat-torsion reduction.
for p in (7,13):
    affine=sum((x**3+y**3+1)%p==0 for x in range(p) for y in range(p))
    infinity=sum((x**3+1)%p==0 for x in range(p))
    assert affine+infinity==9
Z,t=sy.symbols('Z t')
omega=(-1+sy.I*sy.sqrt(3))/2
for i in range(3):
    i1,i2=[j for j in range(3) if j!=i]
    v,w=sy.zeros(3,1),sy.zeros(3,1)
    v[i1]=w[i1]=1
    v[i2]=-omega
    w[i2]=-omega**2
    cross=v.cross(w).applyfunc(sy.simplify)
    assert cross[i] != 0 and cross[i1] == 0 and cross[i2] == 0
print("Fermat residue checks: nine points at 7 and 13; three conjugate flex lines are coordinate lines")

# The singular one-place identity and forced centre shift.
r,b,a,c=sy.symbols('r b a c', nonzero=True)
g=lambda x:x**3-3*r*r*x
Y=-2*r-3*b*t*t
z=-b/2-3*r*t-3*b*t**3
assert sy.expand(g(Y)+3*b*(z+b/2)**2-g(r))==0
assert sy.Poly(sy.expand(z.subs(t,a*t+c)),t).coeff_monomial(t*t)==-9*a*a*b*c
print("singular cubic: exact parametrization and zero-translation coefficient")

# Mixed-degree non-pure chart, with an actual retained smooth projected
# first cubic and renewed exact second endpoints via group multiplication.
kap=50505
def f(x):
    return x**3+kap*x
def df(x):
    return 3*x*x+kap
def add(A,B):
    if A is None:
        return B
    if B is None:
        return A
    if A==B[::-1]:
        return None
    x,y=A
    if A==B:
        dx,dy,old=df(y),-df(x),0
    else:
        dx,dy,old=B[0]-x,B[1]-y,1
    lead=dx**3+dy**3
    if lead==0:
        return None
    third=-3*(x*dx*dx+y*dy*dy)/lead-old
    return y+third*dy,x+third*dx

P=(16*t,-9*t)
x,y=P
dx,dy=df(y),-df(x)
lam=-3*(x*dx*dx+y*dy*dy)/(dx**3+dy**3)
assert sy.limit(t*lam,t,0)==sy.Rational(1,75)
double=(y+lam*dy,x+lam*dx)
assert tuple(sy.limit(t*x,t,0) for x in double)==(-sy.Rational(kap,75),sy.Rational(kap,75))
U=3367*t**3+353535*t
k1,k2=-105826538,-83274372
assert sy.expand(f(x)+f(y))==U
G=f(Z)+k2-U
assert list(sy.groebner([G,sy.diff(G,Z),sy.diff(G,t)],Z,t,domain=sy.QQ))==[1]
assert sy.discriminant((Z**3-3367*t**3).subs(t,1),Z)!=0
assert all((f(s)+k)%p for p,k in ((11,k1),(17,k2)) for s in range(p))
print("doubling: exact 1/t principal part, retained smooth common genus-one first projection")

triples=((25,493,(379,275)),(29,530,(439,283)))
top=((507,408),(495,512),(482,470))
rows=[]
for j,z,chord1 in triples:
    base=(F(16*j),F(-9*j))
    R=base
    for _ in range(9):
        R=add(R,base)
    assert R[0]>0>R[1] and f(R[0])+f(R[1])==f(z)+k2
    assert f(chord1[0])-f(chord1[1])==f(z)+k1
    rows.append(((z,234),chord1,(R[0],-R[1])))
ch=lambda p:f(p[0])-f(p[1])
p,q=tuple(map(ch,top)),[tuple(map(ch,row)) for row in rows]
us=(-52684522,-83607050)
for i,rowv in enumerate(q):
    assert tuple(x-y for x,y in zip(p,rowv))==(us[i],)*3
lev=(p[0]-p[1],p[0]-p[2],p[1]-p[2],*us)
assert lev==(81195464,58643298,-22552166,-52684522,-83607050)
primes=(263,599,197,1097,1051)
multiset=tuple(F(x) for chord in top+rows[0]+rows[1] for x in chord)
assert multiset.count(234)==2 and len(set(multiset))==17
N=lcm(*(x.denominator for x in multiset))
assert N.bit_length()==2048
scale=lambda r:int(N*r)
K2=N*N*kap
F2=lambda x:x**3+K2*x
roots={scale(x) for x in multiset}
assert len(roots)==17 and min(roots)>0
assert all(F2(scale(x))==N**3*f(x) for x in multiset)
assert all(value!=0 for value in lev)
scored=tuple(N**3*s for s in lev)
for i,p in enumerate(primes):
    assert sy.isprime(p) and N%p
    assert scored[i]%p==0 and scored[i]%(p*p)!=0
    assert all(x%p for j,x in enumerate(scored) if j!=i)
    for feature in (lambda x:x,F2,lambda x:3*x*x+K2):
        assert len({feature(x)%p for x in roots})==17
equal=0
for row in rows:
    for i,j in combinations(range(3),2):
        x0,y0=top[i]
        x1,y1=top[j]
        a,b=row[i]
        c,d=row[j]
        P,N0=(x0,y1,b,c),(y0,x1,a,d)
        assert sum(map(f,P))==sum(map(f,N0))
        assert sum(P)!=sum(N0)
        for feature in (lambda x:x,lambda x:x*x,f):
            assert not ({feature(x)+feature(y) for x,y in combinations(P,2)}
                        & {feature(x)+feature(y) for x,y in combinations(N0,2)})
        equal+=1
print("actual mixed 3x3 marked strip:",equal,"true faces;",len(roots),"private magnitudes; denominator bits",N.bit_length())
