"""Exact closure, quadratic residual and genuinely paired product slope."""

from fractions import Fraction as F

p, q, k = 5, 11, -1529004964
first = (65854, 65784, 64853, 64893)
other = (42414, 42179, 41413, 41508)
f = lambda x: x**3 + k*x
fprime = lambda x: 3*x*x + k
assert len(set(first+other)) == 8
assert min(first+other) > 0
assert min(map(f,first+other)) > 0
assert min(map(fprime,first+other)) > 0


def square(L):
    a,b,c,d = L
    assert a % p == b % p == 4 and c % p == d % p == 3
    assert all(z % p == 0 and z % p**2 != 0 for z in (b-a,d-c))
    assert all(z % q == 0 and z % q**2 != 0 for z in (a-c,d-b))
    assert len({0, fprime(a) % p, fprime(c) % p}) == 3
    h1,h2 = a-c,d-b
    S1,S2 = a+c,d+b
    P1,P2 = a*c,d*b
    v1,v2 = f(a)-f(c),f(d)-f(b)
    H,D = h1+h2,v1+v2
    assert H % (p*q) == D % (p*q) == 0
    assert q % p != 0 and (P1-P2) % q != 0
    t = F(P1-P2,H)
    assert t.denominator % q == 0
    assert (t.denominator * D) % H == 0
    assert D == H*(h1*h1-h1*h2+h2*h2+3*P2+3*h1*t+k)
    assert 3*S2*S2 + 9*h2*h2-12*(H+t)*h2 == 4*(F(D,H)-H*H-3*H*t-k)
    assert 3*S2*S2 + (3*h2-2*(H+t))**2 > 0
    assert (c-t)*(a+t) == (b+t)*(d-t)
    R=(b-a)*(c-a)*(d-c)*(d-b)
    return H,D,t,R,(fprime(a) % q,fprime(b) % q),a*a+d*d-b*b-c*c


X,Y = square(first),square(other)
assert X[:4] == (110,1246579851000,F(190835,11),-2497294800)
assert Y[:4] == (330,X[1],X[2],-14995055075)
assert len(set((0,)+X[4]+Y[4])) == 5
assert X[5] != Y[5]

# Quadratic forecast fixed for this fixture. It is nonconstant and the
# exceptional residual -zeta has a genuine nonzero definite norm.
a,b,c,d = first
h,S,v = a-c,a+c,f(a)-f(c)
alpha,zeta = F(2,7), F(5,7)
gamma = F(v,h)-alpha*h
psi = lambda z: alpha*z*z+gamma*z+zeta
r=v-psi(h)
assert r == -zeta
assert (h-2*alpha)**2+3*S*S == 4*(gamma-k)+4*alpha**2 > 0

# Compare two actual same-role chords: the cleared residual sees both
# native and own CRT pitches even for a nonunit coefficient denominator.
for B in (7, p, q, p*q):
    pol = lambda z: 3*z*z + 2*z + 1
    vals=[B*(f(L[0])-f(L[2]))-pol(L[0]-L[2]) for L in (first,other)]
    assert (vals[0]-vals[1]) % (p*q) == 0
    assert all(v0 != -pol(0) for v0 in vals)
    for L,rv in zip((first,other),vals):
        assert (rv+pol(0)) % (L[0]-L[2]) == 0
t=other[0]
assert v-(f(t+h)-f(t)) == 3*h*(c-t)*(a+t) != 0

# A nonlinear stripe through two *different* literal closures and the
# same true score: phi(w)=w^2 and w values of opposite sign.
u1=(4394,4599,2788,3103)
u2=(4964,4734,3468,3128)
f2=lambda x: x**3+42512006*x
def folded(L):
    a,b,c,d=L
    w=a+d-b-c
    D=f2(a)+f2(d)-f2(b)-f2(c)
    r=D-w*w
    h1,h2=a-c,d-b
    v1,v2=f2(a)-f2(c),f2(d)-f2(b)
    A,B=r-v1+h1*h1,r-v2+h2*h2
    assert A % h2 == B % h1 == 0
    return w,D,r
assert folded(u1) == (110,446387700,446375600)
assert folded(u2) == (-110,446387700,446375600)

print("PASS: exact true CRT residuals, nonlinear square strip, and shared product slope")
