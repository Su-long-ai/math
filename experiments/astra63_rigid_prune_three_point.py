"""Check true asymmetric curves, prime-varying symmetric exceptions, and the four-place surface."""
from fractions import Fraction as Q
from itertools import product
from collections import Counter


def poly(A,B,C,E):
    return lambda x:A*x**3+B*x*x+C*x+E


def asymmetric():
    count=0
    for (A,B,C,E),p,r,(a,b) in product(
            ((1,0,4,9),(3,-2,6,7),(-2,7,-1,1)),
            (17,31),(0,3,5),((1,2),(2,3),(4,5),(3,1))):
        if (3*A*r+B)%p==0:
            continue
        f=poly(A,B,C,E)
        s=a+b
        alpha=Q(3*A*a*b,s)
        gamma=Q(3*A*A*a*b*(a-b),s*s)
        kap=3*A*C-B*B
        for h,j in product(range(-4,6),range(-2,4)):
            v0=h
            v2=(-a*h*pow(b,-1,p))%p+p*j
            if (v2-v0)%p==0:
                continue
            z=r+20*p*p
            x0,x2=z+p*v0,z+p*v2
            D=a*x0+b*x2-s*z
            F=a*f(x0)+b*f(x2)-s*f(z)
            assert D%(p*p)==F%(p*p)==0
            c,k=D//(p*p),F//(p*p)
            Y=3*A*(z+Q(D,s))+B
            w=v2-v0
            left=(c*Y*Y+(alpha*w*w-Q(3*A*p*p*c*c,s))*Y+
                  gamma*p*w**3+c*kap+Q(3*A*A*p**4*c**3,s*s)-3*A*k)
            assert left==0
            if c:
                t1=-gamma*p/alpha
                t0=-c*t1*t1/alpha
                assert t1 and 2*c*t0 != Q(3*A*p*p*c*c,s)
            else:
                assert w*w*(alpha*Y+gamma*p*w)==3*A*k and k
            count+=1
    return count


def symmetric_exceptions():
    count=0
    for p,j in product((17,31,43,59,71,101),range(1,7)):
        f=poly(1,0,-2,3)
        kap=-6
        h=3*p+j
        z=h*h
        x0,x2=z-p*p-p*h,z-p*p+p*h
        assert min(x0,z,x2)>0 and len({x0,z,x2})==3
        assert (x0-z)%p==(z-x2)%p==0 and ((x2-x0)//p)%p
        D=x0+x2-2*z
        F=f(x0)+f(x2)-2*f(z)
        W=x2-x0
        Y=6*z+3*D
        assert 12*F-4*kap*D-3*D**3==Y*(3*W*W+6*z*D)==0
        c=D//(p*p)
        assert 12*F==4*kap*c*p*p+3*c**3*p**6
        # Scaling the true Cayley discriminator, including J=c/4.
        J=Q(c,4)
        k=F//(p*p)
        assert 3*J*k-4*J*J*kap-48*p**4*J**4==0
        count+=1
    return count


def four_place():
    count=0
    signs=list(product((-1,1),repeat=2))
    for (A,B,C,E),p,r,a1,a2,J in product(
            ((1,3,6,1),(3,-7,8,1)),(17,31),(0,3,5),
            (-3,-1,1,4),(-5,-2,2,7),(-3,-1,0,2)):
        X=25*p*p+r
        f=poly(A,B,C,E)
        xx={(a,b):X+p*a1*a+p*a2*b+p*p*J*a*b for a,b in signs}
        assert all((x-r)%p==0 for x in xx.values())
        F=sum(a*b*f(xx[a,b]) for a,b in signs)
        D=sum(a*b*xx[a,b] for a,b in signs)
        assert F%(p*p)==0 and D==4*p*p*J
        k=F//(p*p)
        Y=3*A*X+B
        kap=3*A*C-B*B
        assert k==4*J*(3*A*X*X+2*B*X+C)+8*Y*a1*a2+12*A*p*p*J*(a1*a1+a2*a2)+4*A*p**4*J**3
        chi=3*A*J*k-4*J*J*kap-48*A*A*p**4*J**4
        assert (2*J*Y+6*A*a1*a2)**2==36*A*A*(a1*a1-p*p*J*J)*(a2*a2-p*p*J*J)+chi
        if J and (3*A*r+B)%p:
            ss=Q(sum(xx.values()),2)+Q(2*B,3*A)
            d1=xx[1,1]-xx[-1,-1]
            d2=xx[1,-1]-xx[-1,1]
            X0=2*ss/D
            Y0=Q(d1+d2,D)
            Z0=Q(d1-d2,D)
            mu=Q(16*F,3*A*D**3)-Q(1,3)-Q(16*kap,9*A*A*D*D)
            assert X0*X0+Y0*Y0+Z0*Z0+2*X0*Y0*Z0==mu
            assert (mu==1)==(chi==0)
            assert (mu==0)==(48*A*F==16*kap*D+3*A*A*D**3)
            def vp(k):
                k=abs(k)
                j=0
                while k%p==0:
                    j+=1
                    k//=p
                return j
            assert tuple(vp(v.numerator)-vp(v.denominator) for v in (X0,Y0,Z0))==(-2,-1,-1)
        count+=1
    return count


def mixed_c_division():
    checked=0
    for A,kap,c,v,h,j in product((1,-3),(-9,21),(-4,-3,1,2),(101,107,119),
                                 (-3,-1,2),(-4,-2,1,3)):
        g=lambda t:4*kap*c*t*t+3*A*A*c**3*t**6
        d=g(v+h+j)-g(v+h)-g(v+j)+g(v)
        assert d and d%(c*h*j)==0
        assert (d>0)==(c*h*j>0)
        checked+=1
    return checked


def even_positive():
    def moment16(roots):
        s=Counter({0:1})
        for _ in range(8):
            c=Counter()
            for a,m in s.items():
                for b in roots:
                    c[a+b]+=m
            s=c
        return sum(m*m for m in s.values())
    g=lambda p:-24*p**6+48*p*p
    full=[g(p) for p in range(11,18)]
    restricted=[g(p) for p in [11,13,17]]
    assert moment16(restricted)<=moment16(full)
    return 1


if __name__=="__main__":
    print("asymmetric cubics, true symmetric exceptions, four-place surfaces, mixed-c division, moment positivity:",
          asymmetric(),symmetric_exceptions(),four_place(),mixed_c_division(),even_positive())
