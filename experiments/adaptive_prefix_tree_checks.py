"""Exact verification of the genuine composite-prefix counterexample."""
from collections import defaultdict

checks=0
p,q,D=31,5,155
for r in range(1,4):
    M=p**(2*r)
    As=[p**r*y for y in range(1,p**r+1) if y%q]
    assert len(As)*5>=4*p**r and all(1<=x<=M for x in As)
    Bs=[x**3 for x in As]
    power=1
    depth=0
    while power<=max(Bs):
        buckets=defaultdict(set)
        for z in Bs:
            buckets[z%power].add(z//power%D)
        assert max(map(len,buckets.values()))<=q
        if depth>=3*r:
            assert all(len(kids)==1 for kids in buckets.values())
            assert len(buckets)==len(Bs)
        power*=D; depth+=1; checks+=1
print(f"PASS: {checks} real composite cubic-prefix levels")
