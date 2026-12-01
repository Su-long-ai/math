"""Exact full-order line proof formulas, for all role partitions of a Tarry–Escott seed."""
from fractions import Fraction as Q
from itertools import combinations, product

def power(role,e):
    return sum(s*v**e for s,v in role)

def central(role):
    m=power(role,0); h,k,l=(power(role,e) for e in (1,2,3))
    mu=Q(h,m)
    return mu, k-Q(h*h,m), l-3*mu*k+2*m*mu**3

def by_sides():
    roles=[(1,a) for a in (0,7,9,16)]+[(-1,a) for a in (1,4,12,15)]
    for take in product((0,1),repeat=8):
        I=[r for r,t in zip(roles,take) if t]
        J=[r for r,t in zip(roles,take) if not t]
        m=power(I,0)
        if m<=0:continue
        mi,ki,li=central(I);mj,kj,lj=central(J)
        assert mi==mj and ki+kj==li+lj==0
        yield I,J,m,(ki,li,kj,lj)

def verify():
    counts=[0,0,0]
    for I,J,m,(ki,li,kj,lj) in by_sides():
        for x in [a for s,a in I if s==1]:
            for y in [a for s,a in J if s==-1]:
                i=I.copy();j=J.copy();i.remove((1,x));j.remove((-1,y))
                if m>=2:
                    x0=Q(power(i,1),m-1);y0=Q(power(j,1),1-m)
                    u=x-x0;v=y-y0
                    ii=[(s,z-x0) for s,z in i];jj=[(s,z-y0) for s,z in j]
                    A,U=power(ii,2),power(ii,3); B,V=power(jj,2),power(jj,3)
                    c=Q((m-1)*(m-2),m*m)
                    assert (ki,li,kj,lj)==(A+Q(m-1,m)*u*u,U-Q(3,m)*A*u+c*u**3,
                                           B-Q(m-1,m)*v*v,V-Q(3,m)*B*v-c*v**3)
                    if u*u==v*v:
                        assert v==-u and u!=0
                        if m==2:assert A!=0 or U+V!=0
                    counts[0]+=1
                elif min(len(I),len(J))==1:
                    Z=J if len(J)==7 else [(-s,a) for s,a in I]
                    w=-power(Z,1)
                    assert w==(x if len(I)==1 else y)
                    pos=[(s,a) for s,a in Z if s==1]; neg=[(s,a) for s,a in Z if s==-1]
                    for nn in combinations(neg,2):
                        p=pos+list(nn);A,B,C=(power(p,e) for e in (1,2,3))
                        assert 3*(B-A*A)*w==2*C-3*B*A+A**3
                        assert B!=A*A
                    counts[2]+=1
                else:
                    A,B=power(i,1),power(j,1);P,Q_=power(i,2),power(j,2)
                    U,V=power(i,3),power(j,3)
                    assert 2*A*x+2*B*y==P+Q_-A*A+B*B
                    assert li==U-3*A*P+2*A**3+(-3*P+6*A*A)*x+3*A*x*x
                    assert lj==V+3*B*Q_+2*B**3+(-3*Q_-6*B*B)*y+3*B*y*y
                    assert A or B
                    assert A+B==y-x!=0
                    if not A: assert P
                    if not B: assert Q_
                    counts[1]+=1
    assert min(counts)>0
    print("PASS six-pin full-order line cases (m>=2, 3+5, 1+7):",counts)
if __name__=="__main__":
    verify()
