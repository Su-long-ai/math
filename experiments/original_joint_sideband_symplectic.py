"""Finite exact checks for the collective auxiliary symplectic receiver."""
from collections import Counter, defaultdict
from cmath import exp
from itertools import product
from math import tau

def symp(x,y,q):
    return sum(x[i+1]*y[i]-x[i]*y[i+1] for i in range(0,len(x),2))%q

def e(a,q):
    return exp(1j*tau*(a%q)/q)

def collide(counter):
    return sum(v*v for v in counter.values())

def convolution(a,b):
    c=Counter()
    for x,m in a.items():
        for y,n in b.items():
            c[x+y]+=m*n
    return c

def reversal(a):
    return Counter({-x:v for x,v in a.items()})

cases=0
for q,s in ((3,1),(5,1),(3,2),(5,2)):
    dim=2*s
    all_y=tuple(product(range(q),repeat=dim))
    proportional=lambda x,j:tuple(j*a%q for a in x)
    a=all_y[1]
    vectors=tuple(all_y[1:8])+tuple(proportional(a,j) for j in range(1,q))
    for c in (0,1,q-1):
        K={x:tuple(q*(symp(x,y,q)==c)-1 for y in all_y) for x in vectors}
        for x in vectors:
            block={proportional(x,j) for j in range(1,q)}
            for y in vectors:
                inner=sum(u*v for u,v in zip(K[x],K[y]))
                expect=(q**(dim+1)-q**dim if x==y or (c==0 and y in block)
                        else -q**dim if y in block else 0)
                assert inner==expect,(q,s,c,x,y,inner,expect)
                cases+=1

A=(1,2,3,4,5,6,7,12,17)
f=lambda x:x**3-2*x
for q,p in ((3,11),(5,13)):
    rq=Counter(f(x)-f(y) for x,y in product(A,repeat=2) if x%q==y%q)
    bq=Counter(f(x)+f(y) for x,y in product(A,repeat=2) if x%q==y%q)
    b=Counter(f(x)+f(y) for x,y in product(A,repeat=2))
    cc=convolution(rq,rq)
    cpq=convolution(bq,reversal(bq))
    cp=convolution(b,reversal(b))
    full=Counter()
    part=Counter()
    sing=Counter()
    cells=defaultdict(list)
    for x in product(A,repeat=4):
        a=f(x[0])+f(x[1])
        h=a-f(x[2])-f(x[3])
        k=(h,a%p)
        v=tuple(z%q for z in x)
        full[(k,v)]+=1
        part[(k,v[2:])]+=1
        if v[0]==v[1]:
            sing[(k,v[2:])]+=1
        cells[k].append(x)
    assert collide(full)==sum(v*v for h,v in cc.items() if h%p==0)
    assert collide(part)==sum(v*cp[h] for h,v in cc.items() if h%p==0)
    assert collide(sing)==sum(v*cpq[h] for h,v in cc.items() if h%p==0)
    testcells=sorted(cells.values(),key=len,reverse=True)[:10]
    for owners in testcells:
        for a in range(q):
            lhs=0j
            rhs=0j
            for (x1,x2,x3,x4),(y1,y2,y3,y4) in product(owners,repeat=2):
                dx=((x1-x2)*(y1-y2)*(x1+x2-y1-y2)+(x3-x4)*(y3-y4)*(x3+x4-y3-y4))%q
                w=e(f(x2)-f(x4)-f(y2)+f(y4),101)
                lhs+=w*sum(e(j*(dx+a),q) for j in range(1,q))
                rhs+=w*(q*((dx+a)%q==0)-1)
            assert abs(lhs-rhs)<1e-7*max(1,abs(rhs))
            cases+=1
print("PASS: symplectic proportional Gram, literal lift budgets and signed layer",cases)
