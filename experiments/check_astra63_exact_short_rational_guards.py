"""Finite exact no-alias short guard and disjoint CRT product transfer."""
from collections import Counter
from fractions import Fraction
from itertools import product
from math import isclose, prod, tau
import cmath


def e(x):
    return cmath.exp(1j*tau*float(x % 1))


def guard_check():
    X = (2, 3, 5, 10, 11, 16, 17, 19, 28, 30)
    R = 8
    f = lambda x: x**3+2*x
    c = Counter(f(x)-f(y) for x, y in product(X,repeat=2)
                if x != y and x//R == y//R)
    assert c and 0 not in c and all(c[d] == c[-d] for d in c)
    candidates = (101,103,107,109,113,127,131,137,139,149,151,
                  157,163,167,173,179,181,191,193,197,199)
    p = next(p for p in candidates if len({d%p for d in c}) == len(c))

    def V(t):
        v = sum(m*e(t*d) for d,m in c.items())
        assert abs(v.imag)<1e-8
        return v.real

    want = p*sum(m*m for m in c.values())
    for b in (Fraction(0), Fraction(1,997), Fraction(17,1219)):
        values = [V(b+Fraction(a,p)) for a in range(p)]
        assert isclose(sum(v*v for v in values),want,rel_tol=1e-12)
    a = max(range(1,p),key=lambda u: V(Fraction(u,p)))
    base = Fraction(a,p)
    Lipschitz=tau*sum(abs(d)*m for d,m in c.items())
    delta=Fraction(1,10**10)
    assert V(base)>0 and V(base+delta)>V(base)*0.99
    assert abs(V(base+delta)-V(base))<=Lipschitz*delta
    A = tuple(sorted(range(p),key=lambda a:V(Fraction(1,997)+Fraction(a,p)))[-9:])
    general = sum(V(Fraction(1,997)+Fraction(a,p)) for a in A)/len(A)
    diff = sum(V(Fraction(a-b,p)) for a,b in product(A,repeat=2))/len(A)**2
    assert general>0 and diff+1e-9 >= general**2/sum(c.values())
    print("true short guard", p, len(c), "p*Parseval", want,
          "retained numerator", a, "angular difference lower", round(diff,6))


def crt_product():
    ps=(7,11,13,17)
    H=prod(ps)
    R=[(H//p)*pow(H//p,-1,p) for p in ps]
    A=lambda i: 3*i % ps[3]
    B=lambda j: 2*j % ps[3]
    C=lambda k: 5*k % ps[3]
    c=3
    g=lambda i,j,k:(A(i)+B(j)+C(k)+c)%ps[3]
    parts=Counter((A(i)+C(k)+c)%ps[3] for i,k in product(range(ps[0]),range(ps[2])))
    u=max(parts,key=parts.__getitem__)
    first={(i,k) for i,k in product(range(ps[0]),range(ps[2]))
           if (A(i)+C(k)+c)%ps[3]==u}
    second={(j,(u+B(j))%ps[3]) for j in range(ps[1])}
    actual=set()
    for (i,k),(j,l) in product(first,second):
        assert g(i,j,k)==l
        k1=(i*R[0]+k*R[2])%H
        k2=(j*R[1]+l*R[3])%H
        assert not k1%(ps[1]*ps[3]) and not k2%(ps[0]*ps[2])
        out=(k1+k2)%H
        assert tuple(out%p for p in ps)==(i,j,k,l)
        actual.add(out)
    assert len(actual)==len(first)*len(second)
    for z,v in ((first,(ps[0],ps[2])),(second,(ps[1],ps[3]))):
        for one in range(v[1]):
            s=sum(abs(sum(e(Fraction(i*a,v[0])+Fraction(j*one,v[1]))
                          for i,j in z))**2 for a in range(v[0]))
            assert s<=v[0]*len(z)+1e-7
    print("disjoint CRT product", ps, "first", len(first), "second", len(second),
          "actual labels", len(actual))


if __name__ == "__main__":
    guard_check()
    crt_product()