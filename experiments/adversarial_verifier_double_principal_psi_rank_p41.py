# Tangent-rank stress for repaired-curved Psi on main's genuine hollow p=41 fixture.
from fractions import Fraction

KAPPA=-1
P_MOD=41
ROOTS=[-8,-6,9,1,15,18,-11,5,-18,-16,-13,-3]
N=len(ROOTS)

def fmod(x,p):
    x=Fraction(x)
    return (x.numerator%p)*pow(x.denominator%p,-1,p)%p

class D:
    def __init__(self,v,g=None):
        self.v=Fraction(v)
        self.g=[Fraction(0)]*N if g is None else list(g)
    @staticmethod
    def var(v,i):
        g=[Fraction(0)]*N; g[i]=1
        return D(v,g)
    def co(self,o): return o if isinstance(o,D) else D(o)
    def __add__(self,o):
        o=self.co(o); return D(self.v+o.v,[a+b for a,b in zip(self.g,o.g)])
    __radd__=__add__
    def __neg__(self): return D(-self.v,[-a for a in self.g])
    def __sub__(self,o): return self+(-self.co(o))
    def __rsub__(self,o): return self.co(o)-self
    def __mul__(self,o):
        o=self.co(o)
        return D(self.v*o.v,[self.v*b+o.v*a for a,b in zip(self.g,o.g)])
    __rmul__=__mul__
    def inv(self):
        assert self.v
        return D(1/self.v,[-a/(self.v*self.v) for a in self.g])
    def __truediv__(self,o): return self*self.co(o).inv()
    def __rtruediv__(self,o): return self.co(o)*self.inv()
    def __pow__(self,n):
        z=D(1)
        for _ in range(n): z=z*self
        return z

def rank(rows,p):
    A=[[fmod(x,p) for x in r] for r in rows]
    rr=0
    for c in range(len(A[0])):
        q=next((i for i in range(rr,len(A)) if A[i][c]),None)
        if q is None: continue
        A[rr],A[q]=A[q],A[rr]
        iv=pow(A[rr][c],-1,p)
        A[rr]=[(x*iv)%p for x in A[rr]]
        for i in range(len(A)):
            if i!=rr and A[i][c]:
                z=A[i][c]
                A[i]=[(x-z*y)%p for x,y in zip(A[i],A[rr])]
        rr+=1
    return rr

def P(x): return x**3+KAPPA*x
def Q(x,y): return x*x+x*y+y*y+KAPPA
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
def L(u,v):
    return (u-v)*(u+v)**2
def psi(c,d):
    a0,a1=c; x0,x1=d
    C=L(x0,x1)-L(a0,a1)
    Ct=L(a1,x1)-L(a0,x0)
    return Ct-C

v=[D.var(x,i) for i,x in enumerate(ROOTS)]
a0,a1,a2,a3,x02,y02,x13,y13,x03,y03,x12,y12=v
c02=(a0,a2); c13=(a1,a3); c03=(a0,a3); c12=(a1,a2)
e02=(x02,y02); e13=(x13,y13); e03=(x03,y03); e12=(x12,y12)

T02=score(e02)-score(c02)
T13=score(e13)-score(c13)
T03=score(e03)-score(c03)
T12=score(e12)-score(c12)
F=[T13-T02,T03-T02,T12-T02]
H=[hol(c02,e02,c13,e13),hol(c03,e03,c12,e12)]
PS=[psi(c02,e02),psi(c13,e13),psi(c03,e03),psi(c12,e12)]

r0=rank([x.g for x in F+H],P_MOD)
assert r0==5
assert rank([x.g for x in F+H+[PS[0],PS[1]]],P_MOD)==7
assert rank([x.g for x in F+H+[PS[2],PS[3]]],P_MOD)==7
assert rank([x.g for x in F+H+PS],P_MOD)==9

XI=[PS[1]-PS[0],PS[3]-PS[2]]
assert rank([x.g for x in F+H+[XI[0]]],P_MOD)==6
assert rank([x.g for x in F+H+[XI[1]]],P_MOD)==6
assert rank([x.g for x in F+H+XI],P_MOD)==7

print({
    "p":P_MOD,
    "principal_tangent_base_rank":r0,
    "psi_pair_1_rank":2,
    "psi_pair_2_rank":2,
    "four_psi_added_rank":4,
    "two_xi_added_rank":2,
    "psi_values_mod_p":[fmod(x.v,P_MOD) for x in PS],
    "xi_values_mod_p":[fmod(x.v,P_MOD) for x in XI],
})
