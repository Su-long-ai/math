import sympy as S
from itertools import combinations
from itertools import combinations
from math import isqrt
r=S.symbols("r")
HH=S.Integer(64)
AA=S.Integer(8)
j,k=HH*r,HH*(r-1)
X=HH*(AA*r-(3*AA**2+1)/(4*AA))
Y=HH*(AA*r-(AA**2-1)/(4*AA))
XP=((2*j-HH)*X+2*k*Y)/HH
YP=(2*j*X+(2*j-HH)*Y)/HH
rowq=tuple(S.expand(a/2) for a in (XP+j,XP-j,YP+k,YP-k))
t0=S.expand(rowq[0]**3-rowq[1]**3-rowq[2]**3+rowq[3]**3)
assert int(t0)==827584 and int(t0)%193==0

def rowmod(i,p):return tuple(int(c.subs(r,i))%p for c in rowq)
def signed(rows,p,fc):
    P=[min(fc(x)%p,-fc(x)%p) for e in rows for x in e]
    return len(set(P))==len(P) and min(P)>0
def sh(e):return e[0]**3-e[1]**3
def lines(e,p):
    x,y=e
    return ((1,0,x%p),(0,1,y%p),(1,-1,(y-x)%p),(1,1,(x+y)%p))
def intersect(A,B,p):
    a,b,c=A;d,e,f=B
    D=(a*e-b*d)%p
    if not D:return None
    return ((c*e-b*f)*pow(D,-1,p)%p,(a*f-c*d)*pow(D,-1,p)%p)
def generic(a,p):
    x,y=a
    j=(x-y)%p;X=(x+y)%p
    g=sh(a)%p
    if not x*y*j*g%p:return False
    if (-4*(3*X*X)**3-27*(4*g)**2)%p==0:return False
    # With r=-j the midpoint score quadratic has right side (-4g-j^3)/3j.
    if (4*g+j**3)%p==0:return False
    L=lines(a,p)
    for i in (0,1):
        if sh(intersect(L[i],L[2],p))%p==g:return False
    return True
def pairgeneric(a,b,p):
    g=sh(a)%p
    if sh(b)%p!=g:return False
    for l1 in lines(a,p):
        for l2 in lines(b,p):
            if l1==l2:return False
            P=intersect(l1,l2,p)
            if P is not None and sh(P)%p==g:return False
    return True
def ph(a,b,p):
    x,y=a;u,v=b
    j=x-y;k=u-v
    Q=lambda a,b:a*a+a*b+b*b
    N=(u**3-x**3)*(j*Q(u,v)-k*Q(x,y))
    D=(u-x)*Q(v,y)-(v-y)*Q(u,x)
    return N*pow(D,-1,p)%p if N%p and D%p else None
def pairlive(e,ff,p):
    aa,bb=e[:2],e[2:]
    cc,dd=ff[:2],ff[2:]
    return all(ph(x,y,p) is not None and (x[0]-x[1]-y[0]+y[1])%p
               for x,y in ((aa,bb),(cc,dd),(aa,cc),(bb,dd)))

qp=257
p=193
params=(34769276,34767233,34737969,34758334)
actual=tuple(tuple(int(e.subs(r,i)) for e in rowq) for i in params)
trueq=tuple(tuple(x%qp for x in E) for E in actual)
assert all(min(flat)>0 and max(flat)<2*min(flat)
           for flat in (sum(actual,()),))
assert all(sh(E[:2])-sh(E[2:])==t0 for E in actual)
assert t0%p==0 and t0%qp
for prime in (p,qp):
    assert signed(actual,prime,lambda x:x)
    assert signed(actual,prime,lambda x:x**3)
refs=trueq[:3]
F=trueq[3]
G,H=map(lambda a:sh(a)%qp,(F[:2],F[2:]))
assert all(sh(E[:2])%qp==G and sh(E[2:])%qp==H for E in trueq)
assert all(generic(a,qp) for E in refs for a in (E[:2],E[2:]))
assert all(pairgeneric(a[:2],b[:2],qp) and pairgeneric(a[2:],b[2:],qp)
           for a,b in combinations(refs,2))
assert all(pairlive(E,F,qp) for E in refs)
assert all(pairlive(E,F,p) for E in actual[:3])
def relative(e,ff,q):
    c,d=ff[:2],ff[2:]
    a,b=e[:2],e[2:]
    x,y=refs[0][:2],refs[0][2:]
    fa,fb,f0,g0=[ph(f,g,q) for f,g in ((a,c),(b,d),(x,c),(y,d))]
    rr=ph(a,b,q)
    rr0=ph(x,y,q)
    if None in (fa,fb,f0,g0,rr,rr0):return None
    return fa*fb*rr0*pow(f0*g0*rr,-1,q)%q

values=tuple(relative(e,F,qp) for e in refs[1:])
# Enumerate via separate ratio tables on each of the two directed score curves.
def table(lefts,known,q):
    O={}
    for a in range(q):
        for b in range(q):
            if a==b or (a**3-b**3)%q!=known:continue
            xx=[ph(rr,(a,b),q) for rr in lefts]
            if None in xx:continue
            O[(a,b)]=tuple(z*pow(xx[0],-1,q)%q for z in xx[1:])
    return O
U=table([E[:2] for E in refs],G,qp)
V=table([E[2:] for E in refs],H,qp)
units=[ph(refs[0][:2],refs[0][2:],qp)*pow(ph(E[:2],E[2:],qp),-1,qp)%qp for E in refs[1:]]
solutions=[]
for cc,uc in U.items():
    for dd,vc in V.items():
        if all(a*b*c%qp==d for a,b,c,d in zip(uc,vc,units,values)) and ph(cc,dd,qp):
            solutions.append(cc+dd)
assert F in solutions and len(solutions)<=400
print("Fold field target scores:",G,H,"true relative readings",values,"field lifts",solutions)
