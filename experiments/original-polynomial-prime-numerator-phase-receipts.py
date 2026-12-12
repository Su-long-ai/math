"""Exact local identities for polynomial numerator graphs and reciprocal jets."""
from collections import Counter
from fractions import Fraction as F
from itertools import product
from math import factorial, lcm, prod


def mul(a, b):
    c = [F(0) for _ in range(len(a)+len(b)-1)]
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            c[i+j] += x*y
    return c


def lagrange(xs, ys):
    c = [F(0) for _ in xs]
    for i, (x,y) in enumerate(zip(xs,ys)):
        term = [F(y)]
        for j, z in enumerate(xs):
            if i != j:
                term = mul(term, [-F(z,x-z), F(1,x-z)])
        c = [a+b for a,b in zip(c,term)]
    return c


def det(a):
    a = [list(map(F,row)) for row in a]
    out = F(1)
    for j in range(len(a)):
        i = next(i for i in range(j,len(a)) if a[i][j])
        if j != i:
            a[j],a[i] = a[i],a[j]
            out = -out
        q = a[j][j]
        out *= q
        a[j] = [v/q for v in a[j]]
        for i in range(j+1,len(a)):
            q = a[i][j]
            a[i] = [v-q*w for v,w in zip(a[i],a[j])]
    return out


for h in range(1,6):
    vandermonde = prod(j-i for i in range(1,h+1) for j in range(i+1,h+1))
    for k in (5,9,14):
        for u in (F(1),F(13,11),F(2)):
            M = [[F(factorial(j+m-1),factorial(j-1))*u**(-j-m)
                  for j in range(1,h+1)] for m in range(k,k+h)]
            diag = prod(F(factorial(j+k-1),factorial(j-1))*u**(-j)
                        for j in range(1,h+1))
            assert det(M) == diag*vandermonde*prod(u**(-m) for m in range(k,k+h))

ps = (211,223,227)
ys = tuple((p*p+1)//2 for p in ps)
coeff = lagrange(ps,ys)
D = lcm(*(c.denominator for c in coeff))
span_vandermonde = abs(prod(p-q for j,p in enumerate(ps) for q in ps[:j]))
assert coeff == [F(1,2),F(0),F(1,2)]
assert span_vandermonde % D == 0
assert all(0 <= a < p**3 and a % p for p,a in zip(ps,ys))

# Direct check of the coefficient bookkeeping for true Laurent physical shifts.
p = 11
a = (p*p+1)//2
shift = F(a,p**3) + F(1,7)
assert shift == F(1,7)+F(1,2*p)+F(1,2*p**3)
X = range(-5,6)
values = [x**3+x for x in X]
r = Counter(u+v-w-z for u,v,w,z in product(values,repeat=4))
lags = Counter({t:count**2 for t,count in r.items()})
whole = sum(lags.values())
Z = shift.denominator
direct = Counter()
for t,count in lags.items():
    direct[(t*shift.numerator)%Z] += count
laurent = Counter()
for t,count in lags.items():
    laurent[int(Z*(F(t,7)+F(t,2*p)+F(t,2*p**3))) % Z] += count
assert direct == laurent and sum(direct.values()) == whole
print(f"PASS: fixed-jet determinant across five reciprocal shapes, clustered exact prime interpolation, {len(lags)} true quartic lags")
