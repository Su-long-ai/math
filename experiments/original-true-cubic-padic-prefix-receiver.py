"""Actual integer regular/critical branch and prefix checks, run on Actions."""
from collections import defaultdict
p=11
cases=[
    (lambda x:x*x*x-3*x, lambda x:3*x*x-3, 2, None),
    (lambda x:x*x*x+2*x, lambda x:3*x*x+2, 2, None),
    (lambda x:(x-2)**3+5, lambda x:3*(x-2)**2, 3, 2),
]
def valuation(z):
    j=0
    if z==0:
        return 100
    while z%p==0:
        z//=p
        j+=1
    return j

number_regular=0
number_critical=0
for f,derivative,l,multiple in cases:
    critical={}
    for b in range(p):
        if derivative(b)%p:
            continue
        if multiple is not None:
            critical[b]=multiple
        else:
            d=b
            for j in range(1,9):
                d=next(d+t*p**j for t in range(p) if derivative(d+t*p**j)%p**(j+1)==0)
            critical[b]=d
    regular=defaultdict(set)
    singular=defaultdict(set)
    for x in range(-1300,1301):
        value=f(x)
        if x%p not in critical:
            for k in [1,2,3]:
                regular[k,value%p**k].add(x%p**k)
            continue
        root=critical[x%p]
        s=valuation(x-root)
        if s>3:
            continue
        for k in [1,2,3]:
            assert (value-f(root))%p**(l*s)==0
            singular[x%p,s,k,value%p**(l*s+k)].add(x%p**(s+k))
    for a in regular.values():
        assert len(a)<=3
    for a in singular.values():
        assert len(a)<=l
    number_regular+=len(regular)
    number_critical+=len(singular)
print("true regular fibers:",number_regular,"; true critical-prefix fibers:",number_critical)
