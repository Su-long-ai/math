"""Exact finite check of positive-word Hessian and two-slot kernel identities."""
from fractions import Fraction
from itertools import product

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


def main():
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