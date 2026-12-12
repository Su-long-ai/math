"""Exact finite check of positive-word Hessian and two-slot kernel identities."""
from fractions import Fraction
from itertools import product
from math import isclose

S = (1, 8)
PLUS = (0, 1, 2, 3)
MINUS = (4, 5, 6, 7)
SIGNS = (1, 1, 1, 1, -1, -1, -1, -1)
FACE = (0, 1, 4, 5)
WORDS = tuple(word for word in product(range(2), repeat=8)
              if sum(SIGNS[i]*S[word[i]] for i in range(8)) == 0)


def values(word):
    return tuple(1-2*x for x in word)


def Hess(word):
    b = values(word)
    real = sum(b[i]*b[j] for i,j in product(range(8), repeat=2) if i != j)
    imaginary = -sum(SIGNS[i]*SIGNS[j]*b[i]*b[j]
                     for i,j in product(range(8), repeat=2) if i != j)
    return real, imaginary


def opposite_same(words, coeffs):
    mass = sum(coeffs)
    cross = sum(c*values(w)[0]*values(w)[4] for w,c in zip(words,coeffs))
    same = sum(c*values(w)[0]*values(w)[1] for w,c in zip(words,coeffs))
    return Fraction(cross,mass), Fraction(same,mass)


def floor_derivative():
    w = (0.13, 0.29, 0.71)
    p,q,lam = 8/5, 19/10, 1.7
    b = [0.35-0.4j, -1.1+0.2j, 0.6+0.8j]
    R = [(r,c,sum(x**r for x in w),[x**r for x in w])
         for r,c in ((p,1),(q,lam))]
    den = sum(c*s**(8/r) for r,c,s,_ in R)
    pi = [sum(c*s**(8/r-1)*ws[i] for r,c,s,ws in R)/den
          for i in range(len(w))]
    mean = sum(px*b for px,b in zip(pi,b))
    b = [v-mean for v in b]
    want = 0.0
    for r,c,s,ws in R:
        l2 = sum(m*abs(v)**2 for m,v in zip(ws,b))/s
        m = sum(m*v for m,v in zip(ws,b))/s
        want += 8*c*s**(8/r)*(r*l2+(8-r)*abs(m)**2)

    def D(t,z):
        return sum(c*sum(abs(x*(1+t*z*v))**r
                         for x,v in zip(w,b))**(8/r)
                   for r,c,*_ in R)

    eps = 1e-4
    got = sum((D(eps,z)+D(-eps,z)-2*D(0,z))/eps**2 for z in (1,1j))
    assert isclose(got,want,rel_tol=1e-7)
    print("centered mixed floor Hessian",round(got,7))


def main():
    floor_derivative()
    T = len(WORDS)
    assert T == 70
    Km,Kp = opposite_same(WORDS, [1]*T)
    assert (Km,Kp) == (Fraction(1,7),-Fraction(1,7))
    real,imag = (sum(Hess(w)[j] for w in WORDS) for j in range(2))
    assert Fraction(real,T)==32*Km+24*Kp
    assert Fraction(imag,T)==32*Km-24*Kp
    assert real+imag == 64*T*Km and imag==8*T
    assert Km<=Fraction(1,5)
    assert 4*Km-3*Kp==1 # Any centered function on these two scores is affine.
    assert sum(values(w)[0] for w in WORDS)==0
    mixed={}
    for w in WORDS:
        lag=sum(SIGNS[i]*S[w[i]] for i in FACE)
        weight=sum(p for p in (7,11) if lag%p==0)
        if weight:
            mixed[w]=weight
    J=sum(mixed.values())
    assert J==886
    A=sum(c*values(w)[0]*values(w)[4] for w,c in mixed.items())
    B=sum(c*values(w)[0]*values(w)[6] for w,c in mixed.items())
    d2=sum(c*sum(Hess(w)) for w,c in mixed.items())
    assert d2==32*(A+B) and (A,B)==(202,70)
    assert Fraction(A+B,2*J)==Fraction(68,443)
    # Same fixture checks that the two normalized kernels have equal row marginals.
    for tag in range(8):
        assert sum(c for w,c in mixed.items() if w[tag]==0)==J//2
    print("ordinary true words",T,"opposite",Km,"same",Kp,
          "mixed true weight",J,"native covariance",Fraction(A+B,2*J))


if __name__ == "__main__":
    main()