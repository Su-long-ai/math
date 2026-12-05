from fractions import Fraction as Q
from itertools import product, permutations
from collections import Counter
from math import gcd

def f(x): return x**3
def level(e):
    x,y,u,v=e
    return f(x)-f(y)-f(u)+f(v)
def tr(e): return (e[0],e[2],e[1],e[3])
def phi(x,y,u,v):
    q=lambda a,b:a*a+a*b+b*b
    N=(x-y)*q(u,v)-(u-v)*q(x,y)
    D=(u-x)*q(v,y)-(v-y)*q(u,x)
    assert N and D and u!=x
    return Q((f(u)-f(x))*N,D)
def Vword(X,a,b,c):
    def face(a,b,c,h):
        def get(i,j):
            z=[0]*3;z[a]=i;z[b]=j;z[c]=h
            return X[tuple(z)]
        return phi(get(0,0),get(1,0),get(0,1),get(1,1))
    return face(a,c,b,0)*face(a,c,b,1)/(face(a,b,c,0)*face(a,b,c,1))
def compound(E,F):
    X={(i,j,k):row[i+2*j] for k,row in enumerate((E,tr(F)))
       for i,j in product(range(2),repeat=2)}
    V=Q(1)
    for a,b,c in [(0,1,2),(1,2,0),(2,0,1)]:
        V*=Vword(X,a,b,c)
    s=lambda z:f(X[z])
    J=(s((1,1,0))-s((1,0,0)))*(s((1,1,0))-s((0,1,0)))*(s((1,0,1))-s((0,0,1)))*(s((0,1,1))-s((0,0,1)))
    return V/J
def leg(q,p):
    a,b=q.numerator,q.denominator
    assert a and b
    while a%p==0:a//=p
    while b%p==0:b//=p
    v=pow(a*pow(b,-1,p)%p,(p-1)//2,p)
    assert v in (1,p-1)
    return 1 if v==1 else -1
def primes(n):
    n=abs(n); out=set(); i=2
    assert n
    while i*i<=n:
        if n%i==0:
            out.add(i)
            while n%i==0:n//=i
        i+=1
    if n>1:out.add(n)
    return out
def rank(rows):
    rows=[list(map(Q,r)) for r in rows]; j=0
    for i in range(len(rows[0])):
        k=next((k for k in range(j,len(rows)) if rows[k][i]),None)
        if k is None:continue
        rows[j],rows[k]=rows[k],rows[j]
        rows[j]=[x/rows[j][i] for x in rows[j]]
        for k in range(j+1,len(rows)):
            if rows[k][i]:
                c=rows[k][i]
                rows[k]=[x-c*y for x,y in zip(rows[k],rows[j])]
        j+=1
        if j==len(rows):break
    return j

E=(39,22,93,11);F=(28,88,82,77);p=11
t=level(E);d=f(E[0])+f(E[3])-f(F[0])-f(F[3])
assert t==level(F)==-754355 and d==-417835
assert t%p and d%p==0 and len(set(E+F))==8
assert leg(compound(E,F),p)==-1
H=[28,39,82,93]; L=[11,22,77,88]
assert all(x%p in (5,6) and 4*f(x)%p in (5,6) for x in H)
assert all(x%p in (0,1) and 4*f(x)%p in (0,1) for x in L)
groups={}
for row in product(H,L,H,L):
    groups.setdefault(level(row),[]).append(row)
direct=Counter();original_native=0
for t,rr in groups.items():
    for e,g in product(rr,repeat=2):
        x,y,u,v=e;a,c,b,w=g
        d=f(x)+f(v)-f(a)-f(w)
        sign=leg(Q(f(b)-f(y)),p)*leg(Q(f(u)-f(c)),p)
        direct[d]+=sign
        if t%p==0:original_native+=sign
R=Counter(f(x)+f(y) for x,y in product(H,L))
C=Counter()
for x,y in product(H,L):
    C[f(x)-f(y)]+=leg(Q(f(x)-f(y)),p)
def corr(D):
    out=Counter()
    for x,y in product(D,repeat=2):out[x-y]+=D[x]*D[y]
    return out
AR,AC=corr(R),corr(C)
assert all(direct[d]==AR[d]*AC[-d] for d in direct.keys()|AR.keys()|AC.keys())
assert sum(direct.values())==336
assert sum(v for d,v in direct.items() if d%p==0)==576
assert original_native==96

E2=(20,95,58,114);F2=(84,133,141,171);p2=19
assert level(E2)==level(F2)==437057 and level(E2)%p2==0
assert len(set(E2+F2))==8
assert all(9<= (8*x+2)%p2 <12 and 9<=(9*f(x)+1)%p2<12 for x in (20,58,84,141))
assert all((8*x+2)%p2<3 and (9*f(x)+1)%p2<3 for x in (95,114,133,171))
assert leg(compound(E2,F2),p2)==leg(compound(F2,E2),p2)==1

pos=(E[0],E[3],F[1],F[2]);neg=(E[1],E[2],F[0],F[3])
verts=list(product(range(2),repeat=3))
even=[z for z in verts if sum(z)%2==0];odd=[z for z in verts if sum(z)%2]
def flip(X,a=0):
    return {z:X[tuple(1-v if i==a else v for i,v in enumerate(z))] for z in X}
def edge_quotient(X):
    R=Q(1); vals=[0]*16
    for d in (1,2):
        for z in verts:
            if z[d]:continue
            zz=list(z);zz[d]=1;zz=tuple(zz)
            sgn=(1 if z[0] else -1)*(1 if d==2 else -1)
            R*=Q(f(X[zz])-f(X[z]))**sgn
            v,w=X[z],X[zz]
            if v not in pos:v,w=w,v
            vals[4*pos.index(v)+neg.index(w)]+=sgn
    return R,vals
rows=[];support=set()
for pp,nn in product(permutations(pos),permutations(neg)):
    X=dict(zip(even+odd,pp+nn))
    R=Vword(flip(X),0,1,2)/Vword(X,0,1,2)
    want,vec=edge_quotient(X)
    assert R==want
    rows.append(vec)
    support |= primes(R.numerator)|primes(R.denominator)
assert len(rows)==576 and rank(rows)==9
early=set()
for i,x in enumerate(E):
    for y in E[i+1:]:early|=primes(f(x)-f(y))
cross=set()
for x,y in product(pos,neg):cross|=primes(f(x)-f(y))
assert cross-early==support-early
print("Alternative native projection: exact totals 336, 576, 96; original-native negative sign fixture verified.")
print("576 exact full-word reversal identities; rank 9 and all 11 fresh score-support primes recovered.")
