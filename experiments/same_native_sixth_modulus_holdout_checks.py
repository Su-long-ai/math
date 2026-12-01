"""Real exact depth-two roots whose anchored score vanishes only modulo r^6."""

from collections import defaultdict
from fractions import Fraction
from itertools import product


def lift(m1,n1,m2,n2):
    m3=7*m1+8*n1+m2+5*n2
    n3=8*m1+7*n1+5*m2+n2
    assert m3%9==n3%9==0
    return (m1,m2,m3//9), (n1,n2,n3//9)


def test():
    r,p,T=1009,5,216
    A,s=(1,2,3),(5,1,-1)
    assert sum(a*a*b for a,b in zip(A,s))==0
    assert Fraction(1)+Fraction(1,9)**3-Fraction(5,9)**3==Fraction(605,729)
    anchors=defaultdict(list)
    w1=range(T-126,T+127,18)
    w2=range(2*T-126,2*T+127,18)
    for m1,n1,m2,n2 in product(w1,w1,w2,w2):
        m,n=lift(m1,n1,m2,n2)
        if not all(3*T-126<=j<=3*T+126 for j in (m[2],n[2])):
            continue
        assert sum(a*a*(i-j) for a,i,j in zip(A,m,n))==0
        assert sum(a*b*(i+j) for a,b,i,j in zip(A,s,m,n))==0
        P=tuple(a+r*r*(b+r*i) for a,b,i in zip(A,s,m))
        Q=tuple(a+r*r*(-b+r*i) for a,b,i in zip(A,s,n))
        assert len(set(P+Q))==6 and min(P+Q)>0 and max(P+Q)<r**4
        x,c,v=P
        y,u,d=Q
        if not all(h%p==0 and h%(p*p) for h in (x-u,y-v,c-d)):
            continue
        assert all(h%r**2==0 and h%r**3 for h in (x-y,c-u,v-d))
        assert len({3*j*j%r for j in P})==3 and all(j%r for j in P)
        assert sum(P)!=sum(Q)
        D=x**3-u**3
        C=sum(j**3 for j in P)-sum(j**3 for j in Q)
        exact=3*sum(a*(i*i-j*j) for a,i,j in zip(A,m,n))
        exact+=sum((b+r*i)**3-(-b+r*j)**3 for b,i,j in zip(s,m,n))
        assert C==r**6*exact
        V=v**3-d**3
        Xi=4*V//(v-d)
        assert Xi==3*(v+d)**2+(v-d)**2
        assert C==D+c**3+V-y**3
        if C:
            anchors[(x,u)].append(((y,c,v,d),V,Xi,(c-u)//r**2,(y-x)//r**2,C))
    for (x,u),bank in anchors.items():
        for item,item1 in product(bank,repeat=2):
            R,V,Xi,a,b,C=item
            R1,V1,Xi1,a1,b1,C1=item1
            E=a*b1-a1*b
            if (len(set(R+R1))==8 and (V-V1)%r**4 and (Xi-Xi1)%r**4
                    and E%r==0 and E%r**2 and C!=C1):
                print(f"True owner pair {(x,u)}; exact anchor score {x**3-u**3}; nonzero carries {C//r**6}, {C1//r**6}.")
                return
    raise AssertionError("No finite test of simultaneous off-residue conditions")


if __name__=="__main__":
    test()
