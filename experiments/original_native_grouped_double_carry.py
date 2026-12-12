#!/usr/bin/env python3
"""Check the original one-row double-carry contraction using integer counts."""
from collections import Counter
from itertools import product


def ledger(xs, p, coeff, K=None):
    a,b,c,e = coeff
    f = {x: ((a*x+b)*x+c)*x+e for x in xs}
    cell = lambda x: (x // (p*K) if K else 0, x % p)
    rows = {r: [x for x in xs if cell(x) == r] for r in {cell(x) for x in xs}}
    v = Counter(f[x]+f[y]-f[z]-f[w] for x,y,z,w in product(xs, repeat=4))
    q = Counter()
    zero_raw = proper = 0
    for row in rows.values():
        for x,y,z,w in product(row, repeat=4):
            D = x+y-z-w
            if D % (p*p) == 0:
                d = f[x]+f[y]-f[z]-f[w]
                assert d % (p*p) == 0
                if K:
                    center = x // (p*K) * p*K
                    assert abs(D) < 2*p*K
                    L0 = (3*a*center + 2*b)*center + c
                    maxx = max(abs(x),abs(y),abs(z),abs(w),abs(center))
                    assert abs(d-L0*D) <= 4*(3*abs(a)*maxx+abs(b))*(p*K)**2
                q[d] += 1
                zero_raw += D == 0 and d != 0
                proper += D != 0 and d != 0 and len({x,y,z,w}) == 4
                if D == 0:
                    assert d == -(3*a*(x+y)+2*b)*(x-z)*(y-z)
    contraction = sum(q[d]*v[-d] for d in q)
    moment = sum(t*t for t in v.values())
    assert moment <= len(rows)**3*p*contraction
    assert q[0] <= sum(
        sum(t*t for t in Counter(f[x]+f[y] for x,y in product(row, repeat=2)).values())
        for row in rows.values()
    )
    return moment, contraction, zero_raw, proper


def main():
    fixtures = 0
    prop = zraw = 0
    for p in (3,5,7,11):
        for a,b,c,e in ((1,0,0,0),(3,-11,5,4),(-2,7,12,-8)):
            xs = sorted(set(p*j for j in range(1,12)) | {p*2+1,p*4+2,p*10+1,p*7+2,3})
            _,_,z,pr = ledger(xs,p,(a,b,c,e))
            fixtures += 1
            ledger(xs,p,(a,b,c,e),K=5)
            prop += pr
            zraw += z
        plus,minus = (1,12,3,36),(9,10,27,30)
        assert sum(x**3 for x in plus) == sum(x**3 for x in minus)
        assert len(set(plus+minus)) == 8
        guarded = tuple(p*p*x for x in plus[:2]+minus[2:])
        D = sum(guarded[:2])-sum(guarded[2:])
        d = sum(x**3 for x in guarded[:2])-sum(x**3 for x in guarded[2:])
        assert D and d and D % (p*p) == d % (p*p) == 0
        ledger(sorted(p*p*x for x in plus+minus),p,(1,0,0,0))
    print(f"original grouped second digit: {fixtures} integer ledgers, {prop} proper marked quartets, {zraw} nonzero equal-raw counts, 4 proper true octet witnesses")


if __name__ == "__main__":
    main()
