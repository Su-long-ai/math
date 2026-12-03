#!/usr/bin/env python3
"""Literal partition signs and finite exact orthogonality checks."""

from itertools import combinations, permutations
from math import prod


def chi(a,p):
    if not a%p:
        return 0
    return 1 if pow(a%p,(p-1)//2,p)==1 else -1


def R(X,Y):
    return prod(x-y for x in X for y in Y)


# Use actual distinct roots from the B04 real p=43 cycle and the same two-prime
# old cell; both p≡3 and p≡1 modulo four.
checked=0
for p,roots in (
  (43,(6,10,12,15,19,26,28,29,31,32,34,36)),
  (101,(52589,5359,5159,52591,25959,2696,25961,2496,
        130709,13171,130711,12971,7410,73099,73101,7210))):
    for four in combinations(roots,4):
        assert len({x%p for x in four})==4
        for x,u,a,w in permutations(four):
            S1,S2,S3=map(lambda r:chi(r,p),
                (R((x,u),(a,w)),R((x,a),(u,w)),R((x,w),(u,a))))
            assert S1*S2*S3==chi(-1,p)
            gauge=chi((x-u)*(a-w),p)
            assert S2==chi(-1,p)*gauge*chi((x-w)*(u-a),p)
            assert S3==gauge*chi((x-a)*(u-w),p)
            checked+=1

# Abstract table only: two distinct residue types contribute opposite
# prescribed phases to the same old output label; one type has two lifts.
# The CRT fingerprint orthogonality restores the sum of type squares.
q=7
A=(1,2,3,4); B=(2,3,4,5); C=(3,5,4,2)
entries=[(A,(1,0),2,1),(A,(1,0),3,1),
         (B,(1,0),5,-1),(C,(1,1),7,-1)]
without=sum(sum(w*z for i,l,w,z in entries if l==L)**2
            for L in {(1,0),(1,1)})
averaged=0
for U,l,a,ea in entries:
    for V,l2,b,eb in entries:
        if l!=l2:
            continue
        # Exact sum of psi(d*x) over F_q is q if d=0, zero otherwise.
        on_pair=prod(q if (u-v)%q==0 else 0 for u,v in zip(U,V))
        averaged+=on_pair*a*b*ea*eb
assert without==49
assert averaged==q**4*(25+25+49)
print({"literal_ordered_partition_checks":checked,
       "raw_fingerprint_norm":averaged//q**4,"unmodulated_norm":without})
