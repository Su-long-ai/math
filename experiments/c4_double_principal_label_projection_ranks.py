"""Regression extending the genuine double-principal hollow fixture.

It verifies that on the double-principal tangent space:
- both crossed source-mu coordinates retain rank 2;
- both target-horizontal mu coordinates retain rank 2;
- both target connector-inverse coordinates retain rank 2;
- either D-free curved triple (t, ell, ell+) retains rank 3.

Hence principal codimension two does not imply a dimension drop in these
physical label projections.
"""
# Reuse the exact fixture and dual-number implementation from
# c4_double_principal_source_mu_dominance.py, kept self-contained here.
from fractions import Fraction

KAPPA=-1
P_MOD=41
ROOTS=[-8,-6,9,1,15,18,-11,5,-18,-16,-13,-3]
N=len(ROOTS)

class Dual:
    def __init__(self,v,g=None):
        self.v=Fraction(v)
        self.g=[Fraction(0)]*N if g is None else list(g)
    @staticmethod
    def var(v,i):
        g=[Fraction(0)]*N; g[i]=Fraction(1); return Dual(v,g)
    def __add__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return Dual(self.v+o.v,[a+b for a,b in zip(self.g,o.g)])
    __radd__=__add__
    def __neg__(self): return Dual(-self.v,[-a for a in self.g])
    def __sub__(self,o): return self+(-o if isinstance(o,Dual) else -Dual(o))
    def __rsub__(self,o): return Dual(o)-self
    def __mul__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return Dual(self.v*o.v,[self.v*b+o.v*a for a,b in zip(self.g,o.g)])
    __rmul__=__mul__
    def inv(self):
        assert self.v
        return Dual(1/self.v,[-a/(self.v*self.v) for a in self.g])
    def __truediv__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return self*o.inv()
    def __rtruediv__(self,o): return Dual(o)/self
    def __pow__(self,n):
        if n==0:return Dual(1)
        if n<0:return self.inv()**(-n)
        z=Dual(1)
        for _ in range(n): z=z*self
        return z

def fm(x):
    x=Fraction(x)
    return (x.numerator%P_MOD)*pow(x.denominator%P_MOD,-1,P_MOD)%P_MOD

def rank(rows):
    if not rows:return 0
    A=[[fm(x) for x in r] for r in rows]
    rr=0
    for c in range(len(A[0])):
        q=next((i for i in range(rr,len(A)) if A[i][c]),None)
        if q is None: continue
        A[rr],A[q]=A[q],A[rr]
        iv=pow(A[rr][c],-1,P_MOD)
        A[rr]=[x*iv%P_MOD for x in A[rr]]
        for i in range(len(A)):
            if i!=rr and A[i][c]:
                z=A[i][c]
                A[i]=[(x-z*y)%P_MOD for x,y in zip(A[i],A[rr])]
        rr+=1
        if rr==len(A):break
    return rr

def P(x): return x**3+KAPPA*x
def Q(x,y): return x*x+x*y+y*y+KAPPA
def score(c):
    x,y=c; return P(y)-P(x)
def mu(c,d):
    x,y=c; z,w=d
    return ((z-x)*Q(w,y)-(w-y)*Q(z,x))/((z-x)*Q(z,x))
def theta(c,d):
    x,y=c;z,w=d
    j=x-y;k=z-w
    lam=(j*Q(z,w)-k*Q(x,y))/(j*Q(x,y))
    return lam/mu(c,d)
def hol(a,b,ap,bp):
    return theta(a,b)*theta(bp,ap)/(theta(a,ap)*theta(bp,b))
def curved(c):
    x,y=c
    return (x-y)*(x+y)**2
def conn_inv(c,d):
    x,y=c;z,w=d
    return 1/((w-y)*Q(z,x))

v=[Dual.var(x,i) for i,x in enumerate(ROOTS)]
a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12=v
c02=(a0,a2); c13=(a1,a3); c03=(a0,a3); c12=(a1,a2)
e02=(x02,y02); e13=(x13,y13); e03=(x03,y03); e12=(x12,y12)

T02=score(e02)-score(c02)
T13=score(e13)-score(c13)
T03=score(e03)-score(c03)
T12=score(e12)-score(c12)
F=[T13-T02,T03-T02,T12-T02]
H1=hol(c02,e02,c13,e13)
H2=hol(c03,e03,c12,e12)

assert fm(H1.v)==fm(H2.v)==1

M1,M2=mu(c02,c13),mu(c03,c12)
N1,N2=mu(e02,e13),mu(e03,e12)
C1,C2=conn_inv(e02,e13),conn_inv(e03,e12)

triples=[
    [score(c13)-score(c02), curved(c13)-curved(c02), curved(e13)-curved(e02)],
    [score(c12)-score(c03), curved(c12)-curved(c03), curved(e12)-curved(e03)],
]

base=[z.g for z in F]
baseH=base+[H1.g,H2.g]
assert rank(base)==3
assert rank(baseH)==5

def tang_rank(arr):
    return rank(baseH+[z.g for z in arr])-rank(baseH)

assert tang_rank([M1,M2])==2
assert tang_rank([N1,N2])==2
assert tang_rank([C1,C2])==2
assert tang_rank(triples[0])==3
assert tang_rank(triples[1])==3

print("double-principal tangent ranks verified:")
print(" source mu =",tang_rank([M1,M2]))
print(" target mu =",tang_rank([N1,N2]))
print(" connector inverses =",tang_rank([C1,C2]))
print(" D-free triple pairing 1 =",tang_rank(triples[0]))
print(" D-free triple pairing 2 =",tang_rank(triples[1]))
