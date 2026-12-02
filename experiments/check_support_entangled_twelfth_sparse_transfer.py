"""Reproduce elementary identities in support-entangled-twelfth-sparse-transfer.md.
No numerical test is treated as a proof of the unrestricted moment."""
from collections import Counter, defaultdict
from itertools import combinations, product
from math import gcd
def rows(A,P):
    R=defaultdict(list)
    for w in product(A,repeat=4):
        v=sum(s*P(x) for s,x in zip((1,1,-1,-1),w))
        R[v].append(w)
    return R
def singleton_rule(v):
    needed=v-6
    for a,b,c in product(range(5),repeat=3):
        if a+b+c>=2*v-12:
            assert sum(sorted((min(2,a),min(2,b),min(2,c)))[-2:])>=needed
def moment_vector(w):
    a,b,c,d=w
    s,q,t=[a**i+b**i-c**i-d**i for i in (1,2,3)]
    if s:
        C=(s*s-q)//2
        assert 3*s*c*d+3*C*(c+d)==s**3-3*C*s-t
        assert 3*(s*c+C)*(s*d+C)==s*(s**3-3*C*s-t)+3*C*C
        if (s*c+C)*(s*d+C)==0:assert {a,b}&{c,d}
    elif q:
        assert 2*t==3*q*(c+d)
        assert (a-b)**2-(c-d)**2==2*q
def main():
    for v in range(7,11):singleton_rule(v)
    ntest=0
    for A in ([1,2,4,7],[0,1,3,5,7], [1,3,4,6,10,12]):
        for w in product(A,repeat=4):moment_vector(w)
        for P in (lambda x:x**3,lambda x:2*x**3+3*x**2-x+4):
            hist=Counter({k:len(v) for k,v in rows(A,P).items()}); T=sum(z**3 for z in hist.values())
            assert sum(z*z for z in hist.values())**2<=T*len(A)**4
            for a,b,c in ((1,1,-1),(2,3,-5),(-5,-6,1),(1009,1013,-1019)):
                assert abs(gcd(gcd(a,b),c))==1
                total=sum(hist[u]*hist[(u//a)*b]*hist[(u//a)*c] for u in hist if u%a==0)
                assert total<=T
                ntest+=1
    # Finite hypergeometric check on genuinely disjoint twelve-vertex records.
    # A record supported on twelve fixed distinct roots occurs iff all are included.
    U=range(14); S=set(range(12))
    c=sum(S<=set(A) for A in combinations(U,13))
    assert c==2
    print("singleton patterns v=7..10 passed; scalar, polar and vector identities passed;",ntest,"direction tests; hypergeometric fixture",c)
if __name__=="__main__":main()
