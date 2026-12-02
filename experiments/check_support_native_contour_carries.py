from fractions import Fraction as F
from itertools import product
from collections import defaultdict

import sympy as sy

def residue(x,mod):
    x=F(x)
    return x.numerator*pow(x.denominator,-1,mod)%mod

p,t=131,8253
assert t%p==0 and t%(p*p)!=0
stored=((2,11,26,20),(7,11,56,55),(7,32,35,13),(2,32,69,66))
orient=tuple((e if i%2==0 else (e[1],e[0],e[3],e[2])) for i,e in enumerate(stored))
assert len({x for e in stored for x in e[2:]}|{2,11,7,32})==12
X0=orient[0][0]
M=p*p
Gamma=1
prefix=0
voltage=0
H=[]
T,Y=sy.symbols('T Y')
for i,(W,V,A,B) in enumerate(orient):
    eps=1 if i%2==0 else -1
    assert V==orient[(i+1)%4][0] and A**3-B**3-V**3+W**3==eps*t
    h=V-W
    alpha,L=F(A-B,h),F(B-W,h)
    A1=(alpha+L)**2-L**2-1
    A2=(alpha+L)**3-L**3-1
    Q=A*A-B*B-V*V+W*W
    H0=lambda x,y:(A2*(y-x)**3+3*A1*x*(y-x)**2+3*(alpha-1)*x*x*(y-x))
    G=lambda z:H0(1,z)
    Gp=lambda z:3*A2*(z-1)**2+6*A1*(z-1)+3*(alpha-1)
    HV=3*A2*h*h+6*A1*W*h+3*(alpha-1)*W*W
    assert HV==F(3*(eps*t-W*Q),h)
    assert G(F(V,W))==F(eps*t,W**3)
    r=residue(F(V,W),p)
    assert r not in (0,1) and residue(G(r),p)==0
    deri=residue(Gp(r),p)
    assert deri
    g=(r-p*(residue(G(r),M)//p)*pow(deri,-1,p))%M
    assert residue(G(g),M)==0
    base=Gamma%p
    assert base==residue(F(W,X0),p)
    eta=eps*(t//p)*pow(r*deri*pow(base,3,p)%p,-1,p)%p
    voltage=(voltage+eps*h*pow(W*V*Q%p,-1,p))%p
    prefix=(prefix+eta)%p
    Gamma=Gamma*g%M
    assert residue(F(V,X0),M)==Gamma*(1+p*(prefix*pow(X0**3,-1,p)%p))%M
    H.append((A2,A1,alpha,eps))
assert prefix and voltage==94
assert prefix==(-X0**3*(t//p)*pow(3,-1,p)*voltage)%p
assert Gamma%p==1
assert ((Gamma-1)//p+prefix*pow(X0**3,-1,p))%p==0
print('actual pure C4 native carry: p,t,nonzero terminal derivative',p,t,prefix)

# A nonzero exact-return eliminant specialization (away from its own p).
# Work mod 101 after specializing U=1. This detects nonzero as a
# polynomial in U, not a heuristic irreducibility certificate.
ell=101
R=sy.GF(ell).poly_ring(Y)
P=T-1
for A2,A1,a,sgn in H:
    inv=pow(residue(A2,ell),-1,ell)
    Q=(Y-T)**3 + ((3*residue(A1,ell)*inv)%ell)*T*(Y-T)**2
    Q+=((3*residue(a-1,ell)*inv)%ell)*T*T*(Y-T)-(sgn*inv%ell)
    F1=sy.Poly(P,T,domain=R)
    F2=sy.Poly(Q,T,domain=R)
    P=F1.resultant(F2).subs(Y,T)
assert sy.Poly(P,T,modulus=ell).degree()==81
special=int(P.subs(T,1))%ell
assert special!=0
print('exact monic normalized return at U=1 mod 101',special)

# Exact finite paired ENDPOINT banks: these tests do not add a
# companion edge or a second primitive-excess cycle by fiat.
p,q,M=131,137,130
seen=0;maxr=0;matched_edge=None
for u,v in ((2,1),(3,2),(-1,1),(9,7),(-5,3)):
    lam=u*pow(v,-1,p)%p
    B=defaultdict(list)
    for x in range(1,M+1):
        xp=lam*x%p
        if xp==x or not xp<=M:continue
        c=(v*xp-u*x)//p
        assert v*xp-u*x==p*c
        s=(xp**3-x**3)%q
        assert s
        B[s].append((x,xp,c))
        R0=(u**3-v**3)*x**3 + 3*u*u*p*c*x*x + 3*u*p*p*c*c*x + p**3*c**3-v**3*s
        assert R0%q==0
    for s,L in B.items():
        count=defaultdict(int)
        for x,xp,c in L:
            count[c]+=1
        assert max(count.values())<=3
        seen+=len(L);maxr=max(maxr,len(L))
        if len(L)>1 and not matched_edge:
            (x,xp,c),(y,yp,d)=L[:2]
            if len({x,xp,y,yp})==4:
                assert (x**3-y**3-xp**3+yp**3)%q==0
                matched_edge=(x,y,xp,yp)
assert seen>300 and matched_edge
print('actual p/q matched endpoint regressions',seen,'max bank',maxr,'tied endpoints',matched_edge)
