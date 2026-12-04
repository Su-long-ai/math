"""Exact regression: a genuine hollow C4 with both crossed B09 ladders principal,
while the double-principal locus still projects with rank two to the two
crossed source-mu coordinates.

Standard library only.
"""
from fractions import Fraction

KAPPA = -1
P_MOD = 41
ROOTS = [-8,-6,9,1, 15,18, -11,5, -18,-16, -13,-3]
NVAR = len(ROOTS)

def fmod(x,p):
    x=Fraction(x)
    return (x.numerator%p)*pow(x.denominator%p,-1,p)%p

class Dual:
    def __init__(self,val,grad=None):
        self.val=Fraction(val)
        self.grad=[Fraction(0)]*NVAR if grad is None else list(grad)
    @staticmethod
    def var(val,i):
        g=[Fraction(0)]*NVAR; g[i]=Fraction(1)
        return Dual(val,g)
    def __add__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return Dual(self.val+o.val,[a+b for a,b in zip(self.grad,o.grad)])
    __radd__=__add__
    def __neg__(self): return Dual(-self.val,[-a for a in self.grad])
    def __sub__(self,o): return self+(-o if isinstance(o,Dual) else -Dual(o))
    def __rsub__(self,o): return Dual(o)-self
    def __mul__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return Dual(self.val*o.val,[self.val*b+o.val*a for a,b in zip(self.grad,o.grad)])
    __rmul__=__mul__
    def inv(self):
        assert self.val
        return Dual(1/self.val,[-a/(self.val*self.val) for a in self.grad])
    def __truediv__(self,o):
        o=o if isinstance(o,Dual) else Dual(o)
        return self*o.inv()
    def __rtruediv__(self,o): return Dual(o)/self
    def __pow__(self,n):
        out=Dual(1)
        for _ in range(n): out=out*self
        return out

def rank_mod(rows,p):
    A=[[fmod(x,p) for x in r] for r in rows]
    rr=0
    for c in range(len(A[0])):
        piv=next((i for i in range(rr,len(A)) if A[i][c]),None)
        if piv is None: continue
        A[rr],A[piv]=A[piv],A[rr]
        iv=pow(A[rr][c],-1,p)
        A[rr]=[(x*iv)%p for x in A[rr]]
        for i in range(len(A)):
            if i!=rr and A[i][c]:
                z=A[i][c]
                A[i]=[(x-z*y)%p for x,y in zip(A[i],A[rr])]
        rr+=1
        if rr==len(A): break
    return rr

def Q(x,y): return x*x+x*y+y*y+KAPPA
def P(x): return x**3+KAPPA*x
def score(c):
    x,y=c
    return P(y)-P(x)

def mu(c,d):
    x,y=c; z,w=d
    return ((z-x)*Q(w,y)-(w-y)*Q(z,x))/((z-x)*Q(z,x))

def theta(c,d):
    x,y=c; z,w=d
    j=x-y; k=z-w
    lam=(j*Q(z,w)-k*Q(x,y))/(j*Q(x,y))
    return lam/mu(c,d)

def hol(a,b,ap,bp):
    return theta(a,b)*theta(bp,ap)/(theta(a,ap)*theta(bp,b))

def plain_P(x): return x**3+KAPPA*x

def verify_hollow():
    a0,a1,a2,a3=ROOTS[:4]
    tgts=[tuple(ROOTS[i:i+2]) for i in (4,6,8,10)]
    t0=1230
    v=[plain_P(a0),plain_P(a1),plain_P(a2)+t0,plain_P(a3)+t0]
    blocks={(0,1):0,(2,3):t0}
    for (i,j),e in zip([(0,2),(1,3),(0,3),(1,2)],tgts):
        b=v[i]-plain_P(e[0])
        assert v[j]-plain_P(e[1])==b
        blocks[tuple(sorted((i,j)))]=b
    root_scores={plain_P(x) for x in ROOTS}
    assert len(set(ROOTS))==12
    for pair,b in blocks.items():
        for q in range(4):
            z=v[q]-b
            if q in pair:
                assert z in root_scores
            else:
                assert z not in root_scores
    return v,blocks

def main():
    v=[Dual.var(x,i) for i,x in enumerate(ROOTS)]
    a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12=v
    c02=(a0,a2); c13=(a1,a3); c03=(a0,a3); c12=(a1,a2)
    e02=(x02,y02); e13=(x13,y13); e03=(x03,y03); e12=(x12,y12)

    T02=score(e02)-score(c02)
    T13=score(e13)-score(c13)
    T03=score(e03)-score(c03)
    T12=score(e12)-score(c12)
    assert [x.val for x in (T02,T13,T03,T12)]==[1230]*4
    assert 1230%P_MOD==0

    F=[T13-T02,T03-T02,T12-T02]
    H1=hol(c02,e02,c13,e13)
    H2=hol(c03,e03,c12,e12)
    M1=mu(c02,c13)
    M2=mu(c03,c12)

    assert fmod(H1.val,P_MOD)==1
    assert fmod(H2.val,P_MOD)==1

    rF=rank_mod([x.grad for x in F],P_MOD)
    rH=rank_mod([x.grad for x in F]+[H1.grad,H2.grad],P_MOD)
    rM=rank_mod([x.grad for x in F]+[M1.grad,M2.grad],P_MOD)
    rAll=rank_mod([x.grad for x in F]+[M1.grad,M2.grad,H1.grad,H2.grad],P_MOD)

    assert (rF,rH,rM,rAll)==(3,5,5,7)
    verify_hollow()

    print("verified exact common increment 1230, native p=41")
    print("verified full twelve-root hollowness")
    print("verified crossed holonomies = (1,1) mod 41")
    print("ranks: incidence=3, +principal=5, +source-mu=5, +both=7")
    print("source-mu rank on double-principal tangent =",rAll-rH)

if __name__=="__main__":
    main()
