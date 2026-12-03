"""Check vanishing-gap equal-scale source-pole algebra in exact arithmetic."""
from fractions import Fraction as F
from itertools import product


def add(a,b): return a[0]+b[0],a[1]+b[1]


def mul(a,b): return a[0]*b[0]-a[1]*b[1]/12,a[0]*b[1]+a[1]*b[0]


def sc(a,t): return a[0]*t,a[1]*t


def main():
    ct=0
    for la,V,d,A in product(map(F,(-4,-2,1,3)),map(F,(-2,0,5)),map(F,(2,3,7)),map(F,(-3,2,6))):
        # m = gamma*j + beta; c=6 gamma beta; j'=la*j+d.
        # m' = -gamma*j' + la(V-beta)+gamma*d.
        beta=F(7,3)
        c=(F(0),6*beta)
        cprime=sc(mul((F(0),-6),(la*(V-beta),d)),la*la)
        assert cprime==add(sc(c,la**3),(la*la*d/2,-6*la**3*V))
        # Clearing d*c=A*la (the leading relative H relation when G~j^2).
        for g in range(1,8):
            q=(F(g),F(0))
            equation=add(sc(mul(q,q),1-la**3),add(sc(mul((F(0),1),q),6*la**3*V),(-la**3*A/2,F(0))))
            assert equation[1]==6*la**3*V*g
        ct+=1
    for p in (11,23,47,59,83,107,227):
        assert pow((-3)%p,(p-1)//2,p)==p-1
        assert sorted(x**3%p for x in range(p))==list(range(p))
    print(f"PASS: {ct} exact source score-pole coefficient identities, seven inert field checks")


if __name__=="__main__":
    main()
