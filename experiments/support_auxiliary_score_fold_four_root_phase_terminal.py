#!/usr/bin/env python3
"""Verify the four-visible-root fold terminal, including all infinity sheets."""
import sympy as S
from fractions import Fraction

z,R,g,h,K=S.symbols("z R g h K")
pi=z*z+z+1
def red(a):
    n,d=S.fraction(S.cancel(a))
    m=S.rem(d,pi,z).factor()
    if m.has(z):
        return S.factor(S.rem(n*S.invert(m,pi,z),pi,z))
    return S.factor(S.rem(n,pi,z)/m)
A=red(1/(1-z))
B=A-1
DD=red(3*(2*A-1))
Q=lambda X,Y:X*X+X*Y+Y*Y+K
F=lambda X:X**3+K*X
def bd(x,y,u,v):
    return (u-x)*Q(v,y)-(v-y)*Q(u,x)
for typ,L in (("s1",z),("s2",z*z),("opp",-1)):
    Ap=A if typ.startswith("s") else 1-A
    Dp=red(3*(2*Ap-1))
    x=A*R+red(-K/DD)/R+red(g/DD)/R**2
    y=x-R
    u=red(Ap*L)*R+red(-K/(L*Dp))/R+red(h/(L*L*Dp))/R**2
    v=u-L*R
    Bf=S.expand(bd(x,y,u,v))
    Ff=S.expand(F(u)-F(x))
    assert all(red(Bf.coeff(R,i))==0 for i in (3,2))
    assert all(red(Ff.coeff(R,i))==0 for i in (3,2))
    if typ.startswith("s"):
        assert red(Bf.coeff(R,1)-K*(L-1))==0
    else:
        assert red(Bf.coeff(R,1))==0 and red(Bf.coeff(R,0)-(h-g))==0
# Generic leading coefficients: normalize the first target head coefficient to 1.
lam=S.symbols("lam")
assert red(bd(1,z,lam,z*lam).subs(K,0)-
           (lam-1)*(z*z-z)*(lam*lam+lam+1))==0
assert red(bd(1,z,-lam*z,-lam).subs(K,0)+(lam-1)*(lam+1)**2*(2*z+1))==0

# Genuine old positive p-divisor row and distinct composite auxiliary contact.
a,b,c,d=(49,19),(86,67),(4,56),(47,38)
roots=a+b+c+d
p=227
qs=(113,181)
QQ=qs[0]*qs[1]
f=lambda x:x**3
qf=lambda x,y:x*x+x*y+y*y
gap=lambda e:e[0]-e[1]
score=lambda e:f(e[0])-f(e[1])
def signed_live(ys,prime,transform):
    return (len({min(transform(x)%prime,-transform(x)%prime) for x in ys})==len(ys)
            and all(transform(x)%prime for x in ys))
assert all(signed_live(roots,prime,fn) for prime in (p,*qs) for fn in (f,lambda x:x))
t=score(a)-score(b)
Delta=score(a)-score(c)
assert t==score(c)-score(d)==-224503 and t%p==0
assert Delta==score(b)-score(d)==286342 and Delta%QQ==0
assert Delta%p and all(t%q for q in qs)
j,k=gap(a),gap(b)
gg,hh=score(a),score(b)
zeta=lambda e,w:Fraction(gap(w)*(score(e)-score(w)),gap(e)-gap(w))
zeta2=lambda e,w:Fraction((w[0]-e[0])*(score(e)-score(w)),gap(e)-gap(w))
def phi0(e,w,prime):
    x,y=e
    X,Y=w
    N=(f(X)-f(x))*(gap(e)*qf(X,Y)-gap(w)*qf(x,y))
    D=(X-x)*qf(Y,y)-(Y-y)*qf(X,x)
    if D%prime==0 or N%prime==0:
        return None
    return N*pow(D,-1,prime)%prime
def redmod(x,prime):
    x=Fraction(x)
    return x.numerator*pow(x.denominator,-1,prime)%prime

choices={}
witness={}
for q in qs:
    H1=redmod(zeta(a,c)+zeta(d,b)-zeta(a,b)-zeta(d,c),q)
    H2=redmod(zeta2(a,c)+zeta2(d,b)-zeta2(a,b)-zeta2(d,c),q)
    A0,B0,C0,D0=[phi0(e,w,q) for e,w in ((a,c),(b,d),(a,b),(c,d))]
    nu=A0*B0*pow(C0*D0,-1,q)%q
    rs=(H1*pow(t,-1,q)-k*pow(k-j,-1,q))%q
    lda=(1+pow(rs,-1,q))%q
    assert lda not in (0,1)
    assert gap(d)%q==lda*gap(c)%q
    sr={}
    for v in range(q):
        sr.setdefault(v*v%q,[]).append(v)
    out=[]
    out2=[]
    for r in range(1,q):
        s=lda*r%q
        UC=((4*gg-r**3)*pow(3*r,-1,q))%q
        VD=((4*hh-s**3)*pow(3*s,-1,q))%q
        for C in sr.get(UC,[]):
            C=(C+r)*pow(2,-1,q)%q
            cc=(C,(C-r)%q)
            for U in sr.get(VD,[]):
                U=(U+s)*pow(2,-1,q)%q
                dd=(U,(U-s)%q)
                cand=cc+dd
                if len(set(cand))<4:
                    continue
                B2=t*((b[0]-a[0])*pow(k-j,-1,q)+(C-U)*pow(s-r,-1,q))%q
                if B2==H2:
                    out2.append(cand)
                aa,bb,zz=[phi0(e,w,q) for e,w in ((a,cc),(b,dd),(cc,dd))]
                if None not in (aa,bb,zz) and aa*bb%q==nu*C0*zz%q:
                    out.append(cand)
    true=tuple(z%q for z in c+d)
    assert true in out and true in out2
    assert len(out)<=40 and len(out2)<=12
    choices[q]=out
    witness[q]=(H1,H2,nu,len(out),len(out2))
physical=set(a+b+c+d)
candidate_all=[]
for q1 in choices[qs[0]]:
    for q2 in choices[qs[1]]:
        vals=tuple(next((i for i in physical if i%qs[0]==x and i%qs[1]==y),None)
                   for x,y in zip(q1,q2))
        if None not in vals and score(vals[:2])-score(vals[2:])==t:
            candidate_all.append(vals)
assert candidate_all==[c+d]
print("Auxiliary full-phase and two-additive field receiver:",witness)
print("Composite Q from old visible score difference:",QQ,"; exact recipient",candidate_all[0])
