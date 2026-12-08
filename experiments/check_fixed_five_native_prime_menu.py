#!/usr/bin/env python3
"""Check a growing true old-p menu after the same five physical cubic roots."""
from itertools import combinations
from random import Random
from math import gcd
from sympy import symbols, Poly, gcd as polynomial_gcd, primerange
from sympy.ntheory.modular import crt

v = symbols("v")
X, Y, Z, W = 22, 56, 234, 235
G = X**3 - Y**3
D = Z**3 - W**3
C = G - D
assert C == 3
a, b, c = 6*v**3 + 1, 6*v**3 - 1, 6*v**2
T = b**3 + G - 1
J, R, K, S = X-Y, Z-W, 1-b, c-a
literal_c = X**3-Z**3-1+c**3
literal_n = (X-1)*(Y-b) - (Z-c)*(W-a)
literal_d1 = X-1-Z+c
literal_d2 = Y-b-W+a
literal_i = C*(J-R)*K*S*(K-S)*(J*K-R*S)
slots = [X,Y,Z,W,1,b,c,a]
gates = slots + [x-y for x,y in combinations(slots,2)] + [x+y for x,y in combinations(slots,2)]
gates += [C,G,D,literal_c,literal_n,literal_d1,literal_d2,literal_i,
          K**3*D-S**3*G,K**3*D**3-S**3*G**3,
          J**3*D-R**3*G,J**3*D**3-R**3*G**3]
assert len(gates) == 76
assert Poly(a**3-b**3-c**3-2,v).is_zero
assert all(polynomial_gcd(Poly(T,v), Poly(z,v)).degree() == 0 for z in gates)
check_prime=1_000_003
test_polynomial=Poly(T,v,modulus=check_prime)
assert test_polynomial.degree()==9
for gate in gates:
    test_gate=Poly(gate,v,modulus=check_prime)
    assert test_gate.degree()==Poly(gate,v).degree()
    assert polynomial_gcd(test_polynomial,test_gate).degree()==0

def roots(u):
    return (X,Y,Z,W,1,6*u**3-1,6*u*u,6*u**3+1)

def lag(u):
    return (6*u**3-1)**3+G-1

def invert(p):
    assert p % 3 == 2 and p > 3
    inv3 = (2*p-1)//3
    native_b = pow(1-G,inv3,p)
    u = pow(((native_b+1)*pow(6,-1,p))%p,inv3,p)
    assert lag(u)%p == 0
    return u

def read(u,p):
    x,y,X,Y,z,w,Z,W = roots(u)
    j,r,k,s=x-y,X-Y,z-w,Z-W
    cprime=x**3-X**3-z**3+Z**3
    num=(x-z)*(y-w)-(X-Z)*(Y-W)
    den=(x-z-X+Z)*(y-w-Y+W)
    i=C*(j-r)*k*s*(k-s)*(j*k-r*s)
    assert (cprime*num*den*i)%p
    d=Z**3-W**3
    assert (k**3*d-s**3*G)*(k**3*d**3-s**3*G**3)%p
    return (cprime*num*pow(den,-1,p)%p,i%p)

m=24
P=100_000
qs=[251,269]
Q=qs[0]*qs[1]
all_p=list(primerange(P,2*P+1))
bank=[p for p in all_p if p%3==2][:m]
location=4*Q*(2*P)**2
rand=Random(20261208)
rows=[]
for p in bank:
    pp=Q*p
    res=int(crt(qs+[p],[invert(q) for q in qs+[p]])[0])
    lo=(location-res+pp-1)//pp
    hi=(2*location-res)//pp
    u=res+pp*rand.randrange(lo,hi+1)
    assert location<=u<=2*location and lag(u)%pp==0
    assert roots(u)[4]**3-roots(u)[5]**3-roots(u)[6]**3+roots(u)[7]**3==C
    assert len(set(roots(u)))==8 and min(roots(u))>0
    assert max(gcd(x,y) for x,y in combinations(roots(u),2))<=235
    rows.append((p,u))
palette=set(roots(rows[0][1])[:5])
for _,u in rows:
    palette.update(roots(u)[5:])
good=[]
old_pair=None
for p,u in rows:
    rr=roots(u)
    assert lag(u)>0
    if lag(u)%(p*p)==0 or [q for q in all_p if lag(u)%q==0]!=[p]:
        continue
    if any(x!=y and (x-y)*(x+y)%p==0 for x in rr for y in palette):
        continue
    if any(x%p==0 for x in rr):
        continue
    assert all(all(int(Poly(z,v).eval(u))%q for z in gates) for q in qs+[p])
    pair=tuple(read(u,q) for q in qs)
    assert old_pair is None or old_pair==pair
    old_pair=pair
    hp,ip=read(u,p)
    good.append((p,u,hp,ip))
assert len(good)>=20 and len({r[0] for r in good})==len(good)
print("polynomial_gcds",len(gates),"native_primes",len(good),"initial_palette",len(palette),
      "Q",Q,"old_H_I",old_pair,"max_raw",max(palette),"first_native",good[0])
