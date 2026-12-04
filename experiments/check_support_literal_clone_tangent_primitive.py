#!/usr/bin/env python3
"""Exact cubic clone-digit chart and checks of its homogeneous literal symbol.

This standard-library regression is not a proof of the square-root sheaf bound.
"""
from cmath import exp, pi
from fractions import Fraction
from itertools import combinations, product
from math import lcm

q = 17
q2 = q*q
P, Q = (1,-3,6,-4), (1,-3,-4,6)
base = (16,15,6,0)
t = 126


def chart(args, modulus=None):
    def div(a, b):
        return Fraction(a, b) if modulus is None else a*pow(b % modulus,-1,modulus) % modulus

    def third(p, u, v):
        d = (u,v,1,div(-sum(p[i]**2*k for i,k in enumerate((u,v,1))),p[3]**2))
        scale = div(-3*sum(x*y*y for x,y in zip(p,d)),sum(x**3 for x in d))
        return tuple(x+scale*y for x,y in zip(p,d))

    a, b = third(P,*args[:2]), third(Q,*args[2:])
    d = tuple(y-x for x,y in zip(a,b))
    scale = div(3*sum(x*x*y for x,y in zip(a,d)),sum(x**3 for x in d))
    out = tuple(x+scale*y for x,y in zip(a,d))
    return out if modulus is None else tuple(x % modulus for x in out)


def digits(a):
    a0 = tuple(x % q for x in a)
    return tuple((x-y)//q % q for x,y in zip(a,a0))


r = chart(base, q2)
assert r == (249,87,120,3) and tuple(x%q for x in r) == (11,2,1,3)
J = []
for i in range(4):
    c = tuple(x+q*(i==j) for j,x in enumerate(base))
    J.append(tuple((x-y)//q % q for x,y in zip(chart(c,q2),r)))
assert J == [(0,2,7,4),(3,1,12,7),(10,7,4,15),(3,3,13,6)]
det = (J[0][0]*(J[1][1]*J[2][2]-J[1][2]*J[2][1])
       -J[1][0]*(J[0][1]*J[2][2]-J[0][2]*J[2][1])
       +J[2][0]*(J[0][1]*J[1][2]-J[0][2]*J[1][1]))
assert det % q == 4 and all(J[1])
all_digits = set()
for d in product(range(q), repeat=3):
    a = tuple(base[i]+q*d[i] if i<3 else base[i] for i in range(4))
    z = chart(a,q2)
    assert sum(x**3 for x in z)%q2 == t
    all_digits.add(digits(z))
assert len(all_digits) == q**3
# Four genuine rational t=126 tuples, verified again after a single UNIT
# clearing denominator. The theorem's chart argument permits all q^3.
rows = [chart(tuple(base[i]+q*h[i] for i in range(4)))
        for h in [(0,0,0,0),(1,0,0,0),(0,1,0,0),(0,0,1,0)]]
D = lcm(*(z.denominator for row in rows for z in row))
assert D%q
phys = [(int(D*a),-int(D*b),-int(D*c),int(D*d)) for a,b,c,d in rows]
assert len(set(z for row in phys for z in row)) == 16
for x,y,z,w in phys:
    assert x**3-y**3-z**3+w**3 == D**3*t
    assert (x-y)-(z-w) == 0 or ((x-y)-(z-w)) % q == 0

x,y,z,w=(11,-2,-1,3)
j=(x-y)%q
assert j==(z-w)%q and len({i%q for i in (x,y,z,w)})==4
params=[(3*x*x%q,3*y*y%q),(3*z*z%q,3*w*w%q)]
for a,b in params:
    S=a+b
    assert all(v%q for v in (a,b,a-b,S,S-j*j,a-j*j))

iv = [0]+[pow(x,-1,q) for x in range(1,q)]
def rr(u,a,b):
    S=(a+b)%q
    dn=(a-b)*u*(S-u)%q
    return (a*(u-b)*(u+j*j-S)*iv[dn])%q if dn else 0

def ec(x):
    return exp(2j*pi*(x%q)/q)

generator = 3
log = {pow(generator,k,q):k for k in range(q-1)}
assert len(log)==q-1
def cc(m,y):
    return exp(2j*pi*(m*log[y])/(q-1)) if y else 0

shapes=[[(u,rr(u,*ab)) for u in range(1,q) if rr(u,*ab)] for ab in params]
assert min(map(len,shapes)) >= q-4
pairs=[(u,v,r,s) for (u,r),(v,s) in product(*shapes)]
def modulo(x):
    r=Fraction(x)
    return r.numerator*pow(r.denominator%q,-1,q)%q

def ff(head,tail):
    return head**3-tail**3

def qq(x,y):
    return x*x+x*y+y*y

def phi(e,c):
    x,y=e; u,v=c
    j1,r1=x-y,u-v
    return Fraction((u**3-x**3)*(j1*qq(u,v)-r1*qq(x,y)),
                    (u-x)*qq(v,y)-(v-y)*qq(u,x))

resolved=0
for row,col in combinations(phys,2):
    e,i=row[:2],row[2:]; c,d=col[:2],col[2:]
    delta=(ff(*c)-ff(*e))//q%q
    gg1=((c[0]-c[1])-(e[0]-e[1]))//q%q
    gg2=((d[0]-d[1])-(i[0]-i[1]))//q%q
    if not(delta*gg1*gg2%q): continue
    jsave=j; j=(e[0]-e[1])%q
    val=rr(delta*iv[gg1]%q,3*e[0]**2,3*e[1]**2)*rr(delta*iv[gg2]%q,3*i[0]**2,3*i[1]**2)%q
    j=jsave
    if not val: continue
    exact=phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d)*(ff(*e)-ff(*c))**2)
    assert modulo(exact)==val*pow(modulo(phi(e,i)*phi(c,d)),-1,q)%q
    resolved+=1
assert resolved>=1

checks=0
primitive_checks=0
best_mean=0.0
for xi,chi,eta,k1,k2 in product([0,1,4],[1,3,6],[0,1,7],[0,2],[0,5]):
    # Fourier symbol directly in native raw difference coordinates and after
    # the invertible (delta,l1,l2)->(delta,u1,u2) change.
    raw = 0j
    primitive_raw=0j
    for delta,l1,l2 in product(range(1,q),repeat=3):
        u,v=delta*iv[l1]%q, delta*iv[l2]%q
        R=rr(u,*params[0])*rr(v,*params[1])%q
        f=ec(xi*j*(u+v)-eta*delta-k1*l1-k2*l2)
        raw += f*cc(chi,R*delta*delta%q)
        primitive_raw += f*cc(chi,R)
    grouped = 0j
    primitive_grouped=0j
    for u,v,r,s in pairs:
        assert r*s%q
        radial=(eta+k1*iv[u]+k2*iv[v])%q
        core=ec(xi*j*(u+v))*cc(chi,r*s%q)
        primitive_grouped += core*(q-1 if radial==0 else -1)
        grouped += core*sum(
            cc(2*chi,d)*ec(-d*(eta+k1*iv[u]+k2*iv[v]))
            for d in range(1,q))
    assert abs(raw-grouped)<1e-8
    if k1==k2==eta==0:
        assert abs(raw)<1e-8
    assert abs(primitive_raw-primitive_grouped)<1e-8
    if k1==k2==eta==0:
        if xi:
            best_mean=max(best_mean,abs(primitive_raw)/q**2)
        mu=(q-1)*sum(ec(xi*j*u)*cc(chi,r) for u,r in shapes[0])*sum(ec(xi*j*u)*cc(chi,r) for u,r in shapes[1])
        assert abs(mu-primitive_raw)<1e-8
    checks+=1
    primitive_checks+=1
assert best_mean>1/2
print(f"clone digits={len(all_digits)}; true cubic tuples={len(phys)}; "
      f"minor={det%q}; literal/primitively normalized Fourier checks={checks}/{primitive_checks}; literal rational quotients={resolved}; example zero digit coefficient/q²={best_mean:.6f}")
