"""Exact polynomial certificate for all 36 re-splits of a primitive collision."""

from itertools import combinations, product
from math import gcd, prod

from primitive_horizontal_witness import evaluate, multiply, resultant


# Linear polynomials, descending coefficient order, in the family parameter x.
POS=((12,1),(1,-8),(1,8),(12,-1))
NEG=((9,2),(9,-2),(10,2),(10,-2))


def comp(indices):
    return tuple(i for i in range(4) if i not in indices)


def block(I,J):
    p=[POS[i] for i in I]
    q=[NEG[j] for j in J]
    h=tuple(sum(a[t] for a in p)-sum(b[t] for b in q) for t in range(2))
    R=[1]
    for a,b in product(p,q):
        R=multiply(R,[a[0]-b[0],a[1]-b[1]])
    return h,R


def main():
    bounds,leading = [],[]
    for I,J in product(tuple(combinations(range(4),2)),repeat=2):
        h,R=block(I,J)
        hp,Rp=block(comp(I),comp(J))
        assert h[0] and hp[0]
        # Reverse the second block: its level now agrees, h'=-hp, R unchanged.
        C,Cp=resultant(h,R),resultant(hp,Rp)
        assert C and Cp
        bounds.append(max(abs(C),abs(Cp)))
        num=[a+b for a,b in zip(multiply(R,hp),multiply(Rp,h))]
        assert len(num)==6 and num[0]
        leading.append(abs(num[0]))
        for x in (121,961,10201):
            hh,rr,hq,rq = (evaluate(f,x) for f in (h,R,hp,Rp))
            assert C%gcd(hh,rr)==Cp%gcd(hq,rq)==0
            assert evaluate(num,x)==rr*hq+rq*hh
    print(f"36/36 splits: nonzero gcd certificates, all separation numerators degree 5; "
          f"max gcd certificate {max(bounds)}, min leading abs {min(leading)}")


if __name__ == "__main__":
    main()
