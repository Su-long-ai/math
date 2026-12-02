from itertools import combinations, product
from math import gcd

import sympy as sy


def val(a, p):
    assert a
    a, v = abs(int(a)), 0
    while not a % p:
        a //= p
        v += 1
    return v


def pairing_for_line(u, b, p):
    for ((i,j),(k,l)) in (((0,1),(2,3)), ((0,2),(1,3)), ((0,3),(1,2))):
        if all((u[i]**3 + u[j]**3) % p == 0
               and (u[i]**2*b[i] + u[j]**2*b[j]) % p == 0
               and (u[i]*b[i]**2 + u[j]*b[j]**2) % p == 0
               and (b[i]**3 + b[j]**3) % p == 0
               for i,j in ((i,j),(k,l))):
            return (i,j),(k,l)
    raise AssertionError((p,u,b))


def affine_local(u, b, p):
    old = b
    T = sum(v**3 for v in b)
    assert p != 3 and val(T,p) % 3
    assert sum(v**3 for v in u) == 0
    assert sum(v*v*w for v,w in zip(u,b)) == 0
    assert sum(v*w*w for v,w in zip(u,b)) == 0
    i = next(i for i,v in enumerate(u) if v % p)
    j = 0
    while True:
        assert sum(v**3 for v in b) % p == 0
        a = b[i]*pow(u[i],-1,p) % p
        c = tuple(w - a*v for v,w in zip(u,b))
        if not all(w % p == 0 for w in c):
            break
        b = tuple(w//p for w in c)
        j += 1
    pairs = pairing_for_line(u,b,p)
    for t in [0,1,2,23,87]:
        orig = [v*t+w for v,w in zip(u,old)]
        assert all((orig[i]**3+orig[k]**3) % p == 0 for i,k in pairs)
    return j


seen = ray_steps = 0
for A,B in combinations(range(1,15),2):
    g = gcd(A,B)
    u = (B//g,-B//g,-A//g,A//g)
    b = (A*A,A*A,-B*B,-B*B)
    for p,e in sy.factorint(abs(sum(w**3 for w in b))).items():
        if p != 3 and e % 3:
            for j in (0,1,2):
                assert affine_local(u,tuple(w*p**j for w in b),p) >= j
                seen += 1
                ray_steps += j
assert seen > 300 and ray_steps > 300
print('affine exact ray-rescaling and residue tests',seen,'rescaling steps',ray_steps)

Z,t,W = sy.symbols('Z t W')
l1,l2,l3,l4 = (-35*t+7*Z,-7*t-175*Z,-30*t+48*Z,-24*t-75*Z)
z = 441*Z
B1 = sy.expand(l1**3+l2**3-z**3)
B2 = sy.expand(l3**3+l4**3-z**3)
q = {t:-3,Z:1}
v1,v2 = [int((A**3+B**3).subs(q)) for A,B in ((l1,l2),(l3,l4))]
k1,k2 = [int(B.subs(q)) for B in (B1,B2)]
roots = tuple(int(L.subs(q)) for L in (z,l1,l2,l3,l4))
assert roots == (441,112,-154,138,-3)
assert len(set(map(abs,roots))) == 5 and roots[1]*roots[2]<0 and roots[3]*roots[4]<0
assert k1 == -88013457 and k2 == -83138076 and sy.expand(k2*B1-k1*B2) == 0
assert sy.discriminant(B1.subs(Z,1),t) and B1.subs({Z:0,t:1})
assert k1*k2*(v1-v2) != 0
assert sy.Matrix([[L.coeff(t),L.coeff(Z)] for L in (z,l1,l2)]).rank()==2
assert sy.Matrix([[L.coeff(t),L.coeff(Z)] for L in (z,l3,l4)]).rank()==2
D = abs(6*v1*v2*(v1-v2)*sy.prod(roots[1:]))
for k in (k1,k2):
    assert all(D % p == 0 or e % 2 == 0 for p,e in sy.factorint(abs(k)).items())
print('true smooth homogeneous chart: signed roots',roots,'offsets',(k1,k2))

# A genuine even-valuation branch modulo 5^3, retaining four target and
# both v-score units and a saturated first-free-direction basis.
p = 5
a1,a3,a4 = 2,2,2
a2 = next(a for a in range(p**3) if (a**3 + a1**3 - 1 - p*p*(a3**3+a4**3-1)) % (p**3) == 0)
beta2 = -a1*a1*pow(a2,-2,p*p) % (p*p)
C1 = sy.expand((a1*Z+p*t)**3+(a2*Z+p*beta2*t)**3-Z**3)
C2 = sy.expand((a3*Z+t)**3+(a4*Z-t)**3-Z**3)
assert all(int(v) % (p**3) == 0 for v in sy.Poly(C1-p*p*C2,t,Z).coeffs())
assert all(x % p for x in (a1,a2,a3,a4,a3**3+a4**3,beta2))
assert val(p*p,p)==2 and val(p*beta2,p)==1

# Residual linear/quadratic eliminations ruling out lower or higher
# valuation, exhaustively over small good primes.
checks = 0
for p in [5,7,11,13,17,19]:
    for a,b,u,v in product(range(1,p),range(1,p),range(p),range(p)):
        if (u or v) and (a*a*u+b*b*v)%p==0 and (a*u*u+b*v*v)%p==0:
            assert (a**3+b**3)%p==0
        if (u or v) and (u**3+v**3)%p==0 and (a*u*u+b*v*v)%p==0:
            assert (a**3+b**3)%p==0
        checks += 1
print('homogeneous local elimination tests',checks,'and explicit even depth-2 fixture')

# Distinct projected slopes: W^1 cancellation is exactly a translation.
U = tuple(Z+j*t for j in range(5))
coeff = sy.Matrix([[sy.Poly(a**3,Z,t).coeff_monomial(Z**(3-i)*t**i) for a in U] for i in range(4)]).nullspace()[0]
assert all(coeff)
M = sy.Matrix([[coeff[j]*sy.Poly(U[j]**2,Z,t).coeff_monomial(Z**(2-i)*t**i) for j in range(5)] for i in range(3)])
B = sy.Matrix([[a.coeff(Z),a.coeff(t)] for a in U])
assert M.rank()==3 and B.rank()==2 and M*B==sy.zeros(3,2)
print('nonpure W-linear translation kernel verified')

# Exact non-pure c=1 boundary: true full 3x2 strip and simultaneous marks.
K=50505
f=lambda u:u**3+K*u
l=(15*t+4,-2*t-225,16*t,-9*t)
U=3367*t**3+353535*t
assert sy.expand(f(l[0])+f(l[1])-U)==-22552166
assert sy.expand(f(l[2])+f(l[3])-U)==0
top=((75,129),(124,241),(128,72))
row=((1,92),(109,239),(112,63))
assert tuple(int(L.subs(t,7)) for L in l)==(109,-239,112,-63)
assert tuple(int(L.subs(t,8)) for L in l)==(124,-241,128,-72)
ch=lambda xy:f(xy[0])-f(xy[1])
tp,bt=tuple(map(ch,top)),tuple(map(ch,row))
u=922558
assert tuple(x-y for x,y in zip(tp,bt))==(u,u,u)
k1,k2=bt[1]-f(1),bt[2]-f(1)
assert (k1,k2)==(-18973046,3579120)
assert all((f(x)+k)%p for p,k in ((11,k1),(17,k2)) for x in range(p))
G=f(Z)+k2-U
assert list(sy.groebner([G,sy.diff(G,Z),sy.diff(G,t)],t,Z,domain=sy.QQ))==[1]
# At infinity Z^3−3367t^3 has no repeated root, and never Z=0.
assert sy.discriminant((Z**3-3367*t**3).subs(t,1),Z)!=0
assert (Z**3-3367*t**3).subs({Z:0,t:1})!=0
levels=(tp[0]-tp[1],tp[0]-tp[2],tp[1]-tp[2],u)
primes=(919,853,197,137)
allroots=tuple(x for chord in top+row for x in chord)
assert len(set(allroots))==12 and min(allroots)>0
for j,p in enumerate(primes):
    assert sy.isprime(p) and levels[j]%p==0 and levels[j]%(p*p)!=0
    assert all(L%p for i,L in enumerate(levels) if i!=j)
    for feature in (lambda x:x,f,lambda x:3*x*x+K):
        assert len({feature(x)%p for x in allroots})==12
defs=[]
maxg=0
for i,j in combinations(range(3),2):
    x0,y0=top[i]
    x1,y1=top[j]
    a,b=row[i]
    c,d=row[j]
    P,N=(x0,y1,b,c),(y0,x1,a,d)
    assert sum(map(f,P))==sum(map(f,N))
    defs.append(sum(P)-sum(N))
    for feature in (lambda x:x,lambda x:x*x,f):
        assert not ({feature(x)+feature(y) for x,y in combinations(P,2)}
                    & {feature(x)+feature(y) for x,y in combinations(N,2)})
    pairs=[(x,y,f(x)-f(y)) for x in P for y in N]
    maxg=max(maxg,max(gcd(z,w) for (x,y,z),(a,b,w) in combinations(pairs,2)
                       if x!=a and y!=b))
assert defs==[24,30,6] and maxg==74074
print('nonpure c=1 genuine marked 3x2 strip',primes,'crossed-score gcd max',maxg)

# The split, zero directional-sum subcase: exact signed roots and
# constant physical pair sums, with several possible drifts.
split=0
for A,B in combinations(range(1,10),2):
    for K0 in (-101,-5,0,7,83):
        ff=lambda u:u**3+K0*u
        Ls=(B*t+A*A,-B*t+A*A,-A*t-B*B,A*t-B*B)
        s1,s2=2*A*A,-2*B*B
        d1,d2=2*B*t,-2*A*t
        assert sy.expand(s1*d1*d1+s2*d2*d2)==0
        score=sy.expand(sum(map(ff,Ls)))
        assert 4*score==(s1+s2)*(s1*s1-s1*s2+s2*s2+4*K0)
        split+=1
D1,D2,D3=sy.symbols('D1 D2 D3')
D4=-(D1+4*D2+9*D3)/16
Q2=sy.expand(D1**2+2*D2**2+3*D3**2+4*D4**2)
C3=sy.expand(D1**3+D2**3+D3**3+D4**3)
rem=sy.div(C3,Q2,D1,D2,D3)[1]
assert sy.Poly(rem,D1,D2,D3).coeff_monomial(D1*D2**2)==-sy.Rational(4599,2080)
assert sy.hessian(Q2,(D1,D2,D3)).det()!=0
print('nonpure zero-direction split tests',split,'and nondegenerate six-lines-through-point tag')
