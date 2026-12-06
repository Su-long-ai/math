#!/usr/bin/env python3
"""Exact regressions for the true ordinary two-name/curve result.

Requires only Python 3 and sympy. It does not test an asymptotic prime count
or any unrestricted scalar upper.
"""
from itertools import product
from sympy import Symbol, resultant, isprime, nextprime


def f(x, kappa):
    return x**3 + kappa*x


def row(E, kappa=0):
    a,b,c,d = E   # signs +,-,-,+
    h,k = a-c,b-d # the other actual ordering of the two negative slots
    H,K = a*a+a*c+c*c+kappa, b*b+b*d+d*d+kappa
    s,N = h*H-k*K, k*H-h*K
    assert s == f(a,kappa)-f(b,kappa)-f(c,kappa)+f(d,kappa)
    return s,h,k,N


def mahler(t):
    return 6*t**3+1,6*t**3-1,6*t*t,2


def main():
    z,x = Symbol('z'),Symbol('x')
    fs = z**3-3*x*z**2+(3*x*x-2)*z-5
    curves = (
        lambda h,k: h+2*k-6,
        lambda h,k: k**2+k*h+h**2-7,
        lambda h,k: 2*k*h**2+k+1,  # G(h,0) constant
        lambda h,k: (h-1)*(h-2)+k*(k-2),  # resultant exceptional x allowed
    )
    for G in curves:
        assert resultant(G(z,0),fs,z) != 0
    # Regardless of physical root multiplicities, exact k and h imply the
    # Sylvester divisibility whenever there is a real G contact.
    exact = 0
    for E in product(range(-8,9),repeat=4):
        if not (E[0] or E[1] or E[2] or E[3]):
            continue
        s,h,k,_ = row(E,-2)
        if not s or not k:
            continue
        F = z**3-3*E[0]*z**2+(3*E[0]**2-2)*z-s
        assert F.subs(z,h) % k == 0
        for G in curves:
            if G(h,k)==0:
                assert resultant(G(z,0),F,z) % k == 0
                exact += 1
    assert exact > 100

    # Actual old same-score first row and true common fifth raw root 2.
    E = (3,25,50,52)
    S,he,ke,N = row(E)
    target = [mahler(t) for t in (4,6)]
    dims = []
    for t,F in zip((4,6),target):
        s,h,k,_ = row(F)
        assert s == S == 10
        assert len(set(E+F))==8 and F[-1]==2
        d1,d2 = abs(h-he),abs(k-ke)
        assert d1==6*(t**3-t**2+8) and d2==6*(t**3+4)
        dims += [d1,d2]
    assert len(set(dims))==4
    # A deliberately finite prime fixture, not the quantitative existence proof.
    a = 10**6
    j = 250001
    while not all(isprime(a*d+j) for d in dims):
        j += 2
        assert j < a//2
    p = [a*d+j for d in dims]
    assert all(P>max(E+target[0]+target[1])**2 and P%a==j for P in p)
    for i,F in enumerate(target):
        s,h,k,_ = row(F)
        d1,d2 = [(P-j)//a for P in p[2*i:2*i+2]]
        assert h==he+d1 and k==ke+d2
        diff=d2-d1
        assert p[2*i+1]-p[2*i]==a*diff
        recovered_a=(p[2*i+1]-p[2*i])//diff
        assert p[2*i]-recovered_a*d1==j
        v,w=F[0]+F[2],F[1]+F[3]
        assert 4*s-(h**3-k**3)==3*(h*v*v-k*w*w)
    print(f'{exact} literal Sylvester contacts, four distinct overheight primes {p}, a={a}, j={j}')


if __name__ == '__main__':
    main()
