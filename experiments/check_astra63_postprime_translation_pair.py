"""Check true p^2 support, square completion and the split zero exception."""
from collections import Counter
from itertools import product
from math import isqrt

p = 7
X = list(range(-32,42))
f = lambda x: 2*x**3+3*x**2-5*x+1
def hcoeff(h):
    return 6*h, 6*h*h+6*h, 2*h**3+3*h*h-5*h
def square_completion(h1,h2,x,y):
    A,B,C=hcoeff(h1)
    a,b,c=hcoeff(h2)
    v=f(x+h1)-f(x)+f(y+h2)-f(y)
    u=a*(2*A*x+B)
    w=2*a*y+b
    D=-A*a
    R=a*(4*A*a*(v-C-c)+a*B*B+A*b*b)
    assert (v% (p*p))==0 and u*u-D*w*w == R
    return v,D,R
for h1,h2 in [(p*p,-p*p),(p*p,-3*p*p),(2*p*p,5*p*p)]:
    fibres=Counter()
    excepted=Counter()
    for x,y in product(X,repeat=2):
        val,D,R=square_completion(h1,h2,x,y)
        fibres[val]+=1
        if R==0:
            excepted[val]+=1
    assert len(excepted)<=1
    if D<=0 or isqrt(D)**2!=D:
        assert sum(excepted.values())<=1
    for z in [0,p*p,-p*p,3*p*p]:
        elig=sum(w*fibres[v+z] for v,w in list(fibres.items()))
        brute=sum(1 for v,w in product(list(fibres),repeat=2) if w-v==z
                  for _ in range(fibres[v]*fibres[w]))
        assert elig==brute
        comparison_upper=2*len(X)**2*max(w for v,w in fibres.items() if not excepted[v])+sum(excepted.values())**2
        assert elig<=comparison_upper
    print(f'h1,h2={h1,h2}; exact modes {len(fibres)}, one split exception of size {sum(excepted.values())}.')
