"""Exact finite group counting for the moving-prime positive filter. No floating comparison is used."""
from itertools import product,permutations
from collections import Counter
from fractions import Fraction

def det(x,y,z,p):
    return ((y[0]-x[0])*(z[1]-x[1])-(y[1]-x[1])*(z[0]-x[0]))%p

def rank_ok(m,p):
    return max(m.values())<=4 and all(sum(s for z,s in m.items() if not det(x,y,z,p))<=6 for x in m for y in m if x!=y)

def prefix(m,p,order):
    u,v=order[:2]
    z=next(z for z in order[2:] if det(u,v,z,p))
    greed={u:4,v:2,z:2}
    a=b=0
    for x in order:
        a+=m[x];b+=greed.get(x,0)
        assert b>=a
    assert a==b==8
    return u,v,z

def test(p,points):
    m=Counter(points)
    assert rank_ok(m,p)
    count=0
    for order in permutations(m):
        u,v,w=prefix(m,p,order)
        assert len({(((v[0]-u[0])*i+(v[1]-u[1])*j)%p,((w[0]-u[0])*i+(w[1]-u[1])*j)%p) for i,j in product(range(p),repeat=2)})==p*p
        count+=1
    # Combinatorial check that every (4,2,2) monomial has the same exact even-power integral.
    A=(1,2,3);F=lambda x:x**3
    cnt=Counter()
    signs=(1,1,-1,-1,1,-1,1,-1)
    def zero(x):return sum(s*F(i) for s,i in zip(signs,x))==0
    sol=[x for x in product(A,repeat=8) if zero(x)]
    true=sum((F(x[4])-F(x[5]))%p==0 and (F(x[6])-F(x[7]))%p==0 for x in sol)
    triples=0
    for u,v,w in permutations(m,3):
        if not det(u,v,w,p):continue
        b,c=(v[0]-u[0],v[1]-u[1]),(w[0]-u[0],w[1]-u[1])
        obs=sum(all((b[j]*(F(x[4])-F(x[5]))+c[j]*(F(x[6])-F(x[7])))%p==0 for j in range(2)) for x in sol)
        assert obs==true
        triples+=1
    return count,triples,true

if __name__=='__main__':
    for p,u in [(5,[(0,0)]*4+[(1,0)]*2+[(0,1)]*2),
        (5,[(0,0)]*2+[(1,0)]*2+[(2,0)]*2+[(0,1),(1,1)]),
        (7,[(0,0)]*3+[(1,0)]*2+[(0,2)]*2+[(3,4)])]:
        print(p,test(p,u))
