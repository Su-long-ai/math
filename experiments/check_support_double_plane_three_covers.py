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
