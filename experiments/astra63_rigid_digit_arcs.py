"""Exact finite checks for inverse short arcs; not a global cubic estimate."""
from fractions import Fraction as Q
from functools import reduce
from itertools import product
from math import gcd, lcm, isqrt


def mul(a,b):
    c=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            c[i+j]+=x*y
    return c


def root_polynomial(roots):
    c=[Q(1)]
    for r in roots:
        c=mul(c,[-r,1])
    d=lcm(*(x.denominator for x in c))
    z=[int(x*d) for x in c]
    g=reduce(gcd,z)
    return [x//g for x in z]


def residues(a,p):
    return a.numerator*pow(a.denominator,-1,p)%p


def sliding(coeff,seq):
    return [sum(c*x for c,x in zip(coeff,seq[j:j+len(coeff)]))
            for j in range(len(seq)-len(coeff)+1)]


def rational_recurrence():
    cases=0
    for h in range(1,5):
        n=6*h+1
        for q in [Q(2),Q(-3),Q(3,2),Q(2,3)]:
            p=next(p for p in range(1009,3000) if prime(p)
                   if len({residues(q**i,p) for i in range(n)})==n)
            c=root_polynomial([q**i for i in range(2*h+1)])
            assert sum(c)==0
            # Denominator clearing on this finite block preserves both the
            # polynomial degree mod p and integrality of genuine t.
            seq=[5+3*q**(h*j)+p*(q**(2*h*j)+q**j+1) for j in range(n)]
            d=lcm(*(x.denominator for x in seq))
            t=[int(x*d) for x in seq]
            f=lambda x:2*x**3+7*x*x-3*x+11
            score=[f(19+p*x) for x in t]
            u=[x%p for x in t]
            assert set(sliding(c,t))=={0}
            assert all(x%p==0 for x in sliding(c,u))
            assert all(x%p==0 for x in sliding(c,[x*x for x in u]))
            assert any(sliding(c,score))
            cases+=1
    return cases


def prime(p):
    return all(p%d for d in range(2,isqrt(p)+1))


def reciprocal_quadratic_unit():
    # q satisfies q²−3q+1=0; traces of q^k are integers.
    def trace(k):
        a,b=2,3
        for _ in range(k):
            a,b=b,3*b-a
        return a
    cases=0
    for h in [1,2,3]:
        p,r=next((p,r) for p in range(1009,3000) if prime(p)
                 for r in range(1,p) if (r*r-3*r+1)%p==0
                 if len({pow(r,i,p) for i in range(12*h+1)})==12*h+1)
        c=[-1,1]
        for i in range(1,2*h+1):
            c=mul(c,[1,-trace(i),1])
        assert sum(c)==0 and all(isinstance(x,int) for x in c)
        lam=pow(r,-1,p)
        t=[trace(h*j+1)-lam*trace(h*j)+p*trace(2*h*j)
           for j in range(12*h+1)]
        u=[x%p for x in t]
        assert all(x==(r-lam)*pow(r,h*j,p)%p for j,x in enumerate(u))
        assert set(sliding(c,t))=={0}
        assert all(x%p==0 for x in sliding(c,[x*x for x in u]))
        score=[(17+p*x)**3-2*(17+p*x)+9 for x in t]
        assert any(sliding(c,score))
        cases+=1
    return cases


def mixed_arcs():
    def cube(vs):
        m=len(vs)
        return [(13+sum(e*x for e,(x,_) in zip(es,vs)),
                 -2+sum(e*y for e,(_,y) in zip(es,vs)),
                 (-1)**(m-sum(es))) for es in product([0,1],repeat=m)]
    cases=0
    for p,r,d,u0 in product((1009,1237),(3,7,11,15),(-5,1,3),(0,14,625)):
        aa,bb,cc,ee=5,-8,6,9
        x0=r+p*u0
        br=3*aa*r+bb
        b0=3*aa*x0+bb
        ff=lambda x:aa*x**3+bb*x*x+cc*x+ee
        # Each scenario makes the first surviving higher stage different.
        families=[
            (3,[(1,0),(2,0),(4,0)]),
            (4,[(1,0),(2,0),(0,3)]),
            (4,[(0,1),(0,2)]),
            (5,[(1,0),(0,2),(0,3)]),
            (6,[(0,1),(0,2),(0,4)]),
            (None,[(1,0),(0,2),(2,1),(3,2)]),
        ]
        for stage,vs in families:
            triples=cube(vs)
            moment=lambda a,b:sum(s*j**a*v**b for j,v,s in triples)
            assert moment(0,0)==moment(1,0)==moment(2,0)==moment(0,1)==0
            delta=sum(s*ff(x0+p*(d*j+p*v)) for j,v,s in triples)
            first=d*(2*b0*moment(1,1)+aa*d*d*moment(3,0))
            second=b0*moment(0,2)+3*aa*d*d*moment(2,1)
            third=3*aa*d*moment(1,2)
            last=aa*moment(0,3)
            assert delta==p**3*first+p**4*second+p**5*third+p**6*last
            assert (delta//p**3-d*(2*br*moment(1,1)+aa*d*d*moment(3,0)))%p==0
            if stage:
                assert delta%p**stage==0 and delta%p**(stage+1)!=0
            else:
                assert first==second==third==last==delta==0
            cases+=1
    return cases


if __name__=="__main__":
    print("rational chips, reciprocal quadratic unit chips, and raw mixed carries:",
          rational_recurrence(),reciprocal_quadratic_unit(),mixed_arcs())
