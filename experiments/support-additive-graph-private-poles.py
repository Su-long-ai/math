"""Private full denominator valuations on real sixteen-root additive C4 words."""
from fractions import Fraction
from itertools import combinations
from math import prod

CYCLES = (
 (0,126,((109,76,116,89),(178,22,181,67),(96,160,87,157),(44,81,36,79)),
   (97,7,1265,30301), Fraction(-26655014997426474,26026589435)),
 (1,126,((209,222,16,122),(119,182,136,190),(4,76,123,132),(66,68,14,31)),
   (5723,89,5,2257), Fraction(-174546241462420008,5747980895)),
 (-5,126,((176,226,70,186),(118,131,137,147),(87,85,42,31),(9,8,6,5)),
   (1651,221,5,11), Fraction(412823070174,1543685)),
)
EDGES=((0,2),(0,3),(1,2),(1,3))

def factors(v):
    p=2;out={}
    while p*p<=v:
        if v%p==0:
            out[p]=0
            while v%p==0:
                v//=p;out[p]+=1
        p+=1
    if v>1:
        out[v]=1
    return out

def verify(K,t,rows,denoms,W0):
    f=lambda x:x**3+K*x
    assert len(set(sum(rows,())))==16 and min(sum(rows,()))>0
    assert all(f(x)-f(y)-f(u)+f(v)==t for x,y,u,v in rows)
    J=[x-y for x,y,u,v in rows];S=[u-v for x,y,u,v in rows]
    G=[f(x)-f(y) for x,y,u,v in rows]
    def H(i,j):
        assert J[i]!=J[j] and S[i]!=S[j] and G[i]!=G[j]
        return (G[i]-G[j])*(Fraction(J[j],J[i]-J[j])+Fraction(S[i],S[i]-S[j]))
    calc=[H(i,j) for i,j in EDGES]
    assert calc==[H(j,i) for i,j in EDGES]
    assert tuple(h.denominator for h in calc)==denoms
    supports=[factors(b) for b in denoms]
    ps_private=[set(S)-set().union(*(supports[k] for k in range(4) if k!=e))
                for e,S in enumerate(supports)]
    assert all(ps_private)
    for i,Ps in enumerate(ps_private):
        a,b=EDGES[i]
        assert all((J[a]-J[b])*(S[a]-S[b])%p==0 for p in Ps)
    for cs in ((1,-1,-1,1),(2,-3,5,-7)):
        word=sum(c*h for c,h in zip(cs,calc))
        assert word
        if cs==(1,-1,-1,1):
            assert word==W0
            # Arbitrary rational unary calibrations on both graph shores disappear.
            gauge=(Fraction(2,19),Fraction(-7,11),Fraction(9,17),Fraction(-6,5))
            assert sum(c*(h+gauge[i]+gauge[j])
                       for c,h,(i,j) in zip(cs,calc,EDGES))==word
        Wden=factors(word.denominator)
        for i,Ps in enumerate(ps_private):
            for p in Ps:
                if cs[i]%p:
                    assert Wden[p]==supports[i][p]
            missing=prod(p**expo for p,expo in supports[i].items() if p not in Ps)
            saved=prod(p**supports[i][p] for p in Ps)
            assert missing*saved==denoms[i]
    return sum(len(Ps) for Ps in ps_private),any(
        set(a).intersection(b) for a,b in combinations(supports,2))

if __name__=="__main__":
    count=shared=0
    for sample in CYCLES:
        c,d=verify(*sample)
        count+=c;shared+=bool(d)
    assert shared>=1
    print(f"{len(CYCLES)} real sixteen-root C4s; {count} private full valuations; "
          f"{shared} cases with a genuinely shared prime.")
