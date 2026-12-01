"""Exact illustrative algebra for the integral pencil cut, not a theorem verifier."""
from fractions import Fraction
from itertools import combinations
from math import prod

def determinant(rows):
    # Bareiss exact elimination
    a = [r[:] for r in rows]
    sign, prev = 1, 1
    for k in range(len(a) - 1):
        m = next((i for i in range(k, len(a)) if a[i][k]), None)
        if m is None:
            return 0
        if m != k:
            a[k], a[m] = a[m], a[k]
            sign = -sign
        p = a[k][k]
        for i in range(k+1, len(a)):
            for j in range(k+1, len(a)):
                num = a[i][j]*p-a[i][k]*a[k][j]
                assert num % prev == 0
                a[i][j] = num//prev
        prev = p
    return sign*a[-1][-1]

detchecks=0
for d in (2, 3, 4, 5):
    for p in (7, 11):
        for a in (-12, 0, 7):
            for t in (2, 3):
                h=d*t
                ws=[1+i*p for i in range(h)]
                rows=[[(w**d+a)**i * w**j for i in range(t) for j in range(d)] for w in ws]
                det=determinant(rows)
                assert det == prod(w1-w0 for w0,w1 in combinations(ws,2))
                assert det%(p**(h*(h-1)//2))==0
                detchecks+=1

# Synthetic cover [x:y:z], z=y+x v^3.  v need not be integral:
# the new ordinate W=xv is integral whenever z is integral.
liftchecks=rational_lifts=0
by_score={}
for x in range(1,19):
    for y in range(-4,5):
        for den in range(1,9):
            for num in range(-12,13):
                v=Fraction(num,den)
                z=y+x*v**3
                if z.denominator != 1:
                    continue
                w=x*v
                assert w.denominator==1 and w**3==x*x*(z-y)
                if v.denominator>1:
                    rational_lifts+=1
                liftchecks+=1
                by_score.setdefault(int(z),set()).add((x,y,int(w)))

# Two-anchor primitive equation for W=w1+w2:
# ((W^3-A-B)^3-27ABW^3)=0, A=x1^2(z-y1), B=x2^2(z-y2).
# Different finite branch points y1 != y2 give independent cubeclasses
# over C(z), witnessed separately by their two simple zero valuations.
jointchecks=0
for z,records in by_score.items():
    for (x,y,r),(xx,yy,s) in combinations(sorted(records)[:35],2):
        if y==yy:
            continue
        A,B=x*x*(z-y),xx*xx*(z-yy)
        W=r+s
        assert (W**3-A-B)**3 == 27*A*B*W**3
        jointchecks+=1
assert rational_lifts and jointchecks
assert [Fraction(k,9)+Fraction(1,3**k) for k in (1,2,3)] == [
    Fraction(4,9),Fraction(1,3),Fraction(10,27)]
print(f"PASS: {detchecks} exact determinants, {liftchecks} rational-sheet specializations "
      f"({rational_lifts} nonintegral before scaling), {jointchecks} joint degree-nine equations; "
      "thresholds 4/9, 1/3, 10/27.")
