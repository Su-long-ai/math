"""Exact regressions for the A01 first-prime Type-II dictionary."""
from itertools import permutations

def Pval(coef, x):
    a,b,c,d = coef
    return ((a*x+b)*x+c)*x+d

def cofactor(coef, u, v):
    a,b,c,_ = coef
    assert u != v
    return a*(u*u+u*v+v*v)+b*(u+v)+c

tests = 0
cubics = [(1,0,0,0),(1,-2,5,7),(-3,5,1,-2)]
primes = [11,13,17,19,23,29,31]

for coef in cubics:
    a,b,c,d = coef
    for p in primes:
        if (6*a) % p == 0:
            continue
        # Greedy subset with P-values injective mod p.
        used=set()
        A=[]
        for x in range(1, min(2*p,35)):
            r=Pval(coef,x)%p
            if r not in used:
                used.add(r); A.append(x)
        # Keep enumeration finite.
        A=A[:10]
        for x,y,z,w in permutations(A,4):
            j=x-y
            jp=z-w
            q=cofactor(coef,x,y)
            qp=cofactor(coef,z,w)
            t=Pval(coef,x)-Pval(coef,y)-Pval(coef,z)+Pval(coef,w)
            h=j-jp
            Delta=j*qp-jp*q
            assert t == j*q-jp*qp
            lhs=j*jp*Delta
            assert lhs == h*(j+jp)*(j*q)-j*j*t
            assert lhs == h*(j+jp)*(jp*qp)-jp*jp*t

            if t % p == 0:
                # Injectivity plus four distinct roots makes both pair scores units.
                assert (j*q) % p != 0
                assert (jp*qp) % p != 0
                g=(j*q)%p
                assert (j*jp*Delta-h*(j+jp)*g) % p == 0
                assert (Delta % p == 0) == ((h*(j+jp)) % p == 0)

                if h % p == 0:
                    s=(x+w)%p
                    # Exact factorization on the equal-sum residue.
                    assert t % p == ((x-y)*(3*a*s+2*b)*(x-z)) % p
                    assert (3*a*s+2*b) % p == 0
            tests += 1

print(f"PASS: {tests} A01 Type-II / determinant / exceptional-row checks")
