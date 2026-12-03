#!/usr/bin/env python3
"""Exact SymPy certificate for C02 three-chart vertical rank-drop reduction.

Optional symbolic audit.  It recomputes in the pure-cube slice:
  * unit-branch coefficients through d17,
  * c2,c5,c8,c11,c14,c17 for a two-edge composite,
  * three 4x4 Jacobian minors,
  * pairwise gcds,
  * top binary resultants in the second shape,
  * the degree-29/37 coprimality,
  * the live E3 sample gcd.

Requires SymPy.
"""
import sympy as sp

B1,L1,B2,L2,z=sp.symbols("B1 L1 B2 L2 z")
V=(B1,L1,B2,L2)

def shape(B,L):
    a=B+1
    A1=2*a*L+a*a-1
    A2=3*a*L*L+3*a*a*L+a**3-1
    return sp.expand(A1),sp.expand(A2)

def edge(B,L):
    A1,A2=shape(B,L)
    return {
        2:1/B,
        5:-A1/B**3,
        8:(6*A1**2-A2*B)/(3*B**5),
        11:-5*A1*(3*A1**2-A2*B)/(3*B**7),
        14:(42*A1**4-21*A1**2*A2*B+A2**2*B**2)/(3*B**9),
        17:-14*A1*(27*A1**4-18*A1**2*A2*B+2*A2**2*B**2)/(9*B**11),
    }

def mul(a,b,N):
    out={}
    for i,ai in a.items():
        for j,bj in b.items():
            if i+j<=N:
                out[i+j]=sp.expand(out.get(i+j,0)+ai*bj)
    return out

def invpow(d,n,N):
    u={k+1:v for k,v in d.items() if k+1<=N}
    out={0:sp.Integer(1)}
    up={0:sp.Integer(1)}
    for m in range(1,N//3+2):
        up=mul(up,u,N)
        cc=sp.binomial(-n,m)
        for e,val in up.items():
            if e+n<=N:
                out[e+n]=sp.expand(out.get(e+n,0)+cc*val)
    return out

def compose(a,b,N=17):
    out=dict(a)
    for n,coef in b.items():
        for e,val in invpow(a,n,N).items():
            out[e]=sp.expand(out.get(e,0)+coef*val)
    return {k:sp.cancel(v) for k,v in out.items() if k<=N}

a=edge(B1,L1); b=edge(B2,L2)
c=compose(a,b)

def detnum(indices):
    M=sp.Matrix([[sp.diff(c[i],v) for v in V] for i in indices])
    num,_=sp.fraction(sp.cancel(M.det(method="domain-ge")))
    return sp.Poly(num,*V).primitive()[1].as_expr()

p11=detnum((2,5,8,11))
p14=detnum((2,5,8,14))
p17=detnum((2,5,8,17))

chart=(B1+1)*(B2+1)
for p,q in ((p11,p14),(p11,p17),(p14,p17)):
    g=sp.factor(sp.gcd(sp.Poly(p,*V),sp.Poly(q,*V)).as_expr())
    assert g==chart

h11=sp.cancel(p11/chart)
h14=sp.cancel(p14/chart)
h17=sp.cancel(p17/chart)

def top_binary(h):
    P=sp.Poly(h,B2,L2,domain=sp.QQ.frac_field(B1,L1))
    d=max(sum(m) for m,_ in P.terms())
    top=sum(cc*B2**m[0]*L2**m[1] for m,cc in P.terms() if sum(m)==d)
    q=sp.cancel(top.subs(L2,z*B2)/B2**d)
    return d,sp.factor(q)

d11,q11=top_binary(h11)
d14,q14=top_binary(h14)
d17,q17=top_binary(h17)
assert (d11,d14,d17)==(8,10,12)
assert (sp.degree(q11,z),sp.degree(q14,z),sp.degree(q17,z))==(4,5,6)

R14=sp.factor(sp.resultant(q11,q14,z))
R17=sp.factor(sp.resultant(q11,q17,z))

E=56*B1**2*L1-3*B1**2+56*B1*L1**2+20*B1*L1+32*L1**2

f14=sp.factor_list(R14)
f17=sp.factor_list(R17)
assert f14[0]==7
assert f17[0]==441

def bydeg(fl,d):
    hits=[f for f,e in fl[1] if sp.Poly(f,B1,L1).total_degree()==d and e==1]
    assert len(hits)==1
    return hits[0]

R29=bydeg(f14,29)
R37=bydeg(f17,37)
assert sp.gcd(sp.Poly(R29,B1,L1),sp.Poly(R37,B1,L1)).total_degree()==0

# Check the displayed low-degree factors.
def mult(fl,f):
    for g,e in fl[1]:
        if sp.rem(sp.Poly(g,B1,L1),sp.Poly(f,B1,L1)).is_zero:
            return e
    return 0

assert sp.rem(sp.Poly(R14,B1,L1),sp.Poly(B1**40*(B1+L1)**2*E,B1,L1)).is_zero
assert sp.rem(sp.Poly(R17,B1,L1),sp.Poly(B1**48*(B1+L1)**2*E,B1,L1)).is_zero

# E3 is not an actual common-component family.
sample={B1:sp.Rational(-7,16),L1:sp.Rational(-7,16)}
assert sp.expand(E.subs(sample))==0
g_sample=sp.gcd(
    sp.Poly(sp.fraction(sp.cancel(h11.subs(sample)))[0],B2,L2,domain=sp.QQ),
    sp.Poly(sp.fraction(sp.cancel(h14.subs(sample)))[0],B2,L2,domain=sp.QQ),
)
assert g_sample.total_degree()==0

print("three_chart_vertical_rankdrop=PASS")
print("minor total degrees:",*[sp.Poly(p,*V).total_degree() for p in (p11,p14,p17)])
print("second-shape top degrees:",d11,d14,d17)
print("residual resultant degrees:",29,37)
print("E3 live sample gcd degree:",g_sample.total_degree())
