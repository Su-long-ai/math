from fractions import Fraction
from collections import defaultdict

def P(x):
    return x**3

def Q(x, y):
    return x*x + x*y + y*y

def phi(c, d):
    x, y = c
    z, w = d
    n1 = (x-y)*Q(z,w) - (z-w)*Q(x,y)
    n2 = P(z) - P(x)
    den = (z-x)*Q(w,y) - (w-y)*Q(z,x)
    assert den != 0
    out = Fraction(n1*n2, den)
    assert out != 0
    return out

C1 = [
    (162, 8),
    (164, 24),
    (168, 42),
    (176, 66),
    (194, 104),
    (202, 118),
]

C2 = [(x+10, y+10) for x, y in C1]

# Joint root privacy.
roots = [u for c in C1+C2 for u in c]
assert len(roots) == 24
assert len(set(roots)) == 24
assert min(roots) > 0

def score(c):
    x, y = c
    return P(x)-P(y)

s1 = [score(c) for c in C1]
s2 = [score(c) for c in C2]

# Constant exact score translation between the reference chains.
translations = [b-a for a, b in zip(s1, s2)]
assert translations == [831600]*6

D1 = [s1[(j+1)%6]-s1[j] for j in range(6)]
D2 = [s2[(j+1)%6]-s2[j] for j in range(6)]
assert D1 == D2
assert all(d != 0 for d in D1)
assert sum(D1) == 0

def holonomy(C):
    h = Fraction(1,1)
    vals = []
    for j in range(len(C)):
        v = phi(C[j], C[(j+1)%len(C)])
        vals.append(v)
        if j % 2 == 0:
            h *= v
        else:
            h /= v
    return h, vals

h1, vals1 = holonomy(C1)
h2, vals2 = holonomy(C2)

assert h1 != h2

print({
    "C1": C1,
    "C2": C2,
    "score_translation": translations[0],
    "increment_word": D1,
    "h1": str(h1),
    "h2": str(h2),
    "ratio": str(h1/h2),
    "holonomies_distinct": True,
})

# Optional modular regression at p=227.
p = 227

def inv(a):
    return pow(a % p, -1, p)

def Pp(x):
    return x**3 % p

def Qp(x,y):
    return (x*x+x*y+y*y) % p

def scorep(c):
    x,y=c
    return (Pp(x)-Pp(y)) % p

def phip(c,d):
    x,y=c
    z,w=d
    j=(x-y)%p
    k=(z-w)%p
    if j == 0 or k == 0:
        return None
    n1=(j*Qp(z,w)-k*Qp(x,y))%p
    n2=(Pp(z)-Pp(x))%p
    den=((z-x)*Qp(w,y)-(w-y)*Qp(z,x))%p
    if den == 0:
        return None
    val=n1*n2%p
    if val == 0:
        return 0
    return val*inv(den)%p

R1=[(x%p,y%p) for x,y in C1]
R2=[(x%p,y%p) for x,y in C2]
assert len(set([u for c in R1+R2 for u in c])) == 24
for R in (R1,R2):
    for j in range(6):
        assert phip(R[j],R[(j+1)%6]) not in (None,0)

# The exact holonomy mismatch already proves properness; modular check:
def hp(R):
    h=1
    for j in range(6):
        v=phip(R[j],R[(j+1)%6])
        h = h*v % p if j%2==0 else h*inv(v)%p
    return h

assert hp(R1) != hp(R2)
print({"p":p, "h1_mod_p":hp(R1), "h2_mod_p":hp(R2), "modular_mismatch":True})
