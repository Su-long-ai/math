#!/usr/bin/env python3
import sympy as S
from fractions import Fraction as Q

def phi(c,d,k=0):
    x,y=c; a,b=d; j=x-y; r=a-b
    q=lambda x,y:x*x+x*y+y*y+k
    u=a**3-x**3+k*(a-x)
    return Q(u*(j*q(a,b)-r*q(x,y)),(a-x)*q(b,y)-(b-y)*q(a,x))
def score(c,k=0):
    a,b=c
    return a**3-b**3+k*(a-b)
def ports(row):
    x,w,y,z=row
    return (x,y),(x,z)
def fact(c,d):
    j=c[0]-c[1]; r=d[0]-d[1]
    return Q(r,j-r)
def vt(c,d,k=0):
    return (score(c,k)-score(d,k))*fact(c,d)
def lev(e):
    x,w,y,z=e
    return x**3+w**3-y**3-z**3
def upper_diff(e):
    return e[0]**3-e[1]**3
def mod(q,p):
    q=Q(q)
    return q.numerator*pow(q.denominator,-1,p)%p

# Real level, shared-head ports, genuinely nonzero imbalance.
e=(43,57,65,24); d=(1,15,5,30)
assert lev(e)==lev(d)==-23749
cL,cR=ports(e); dL,dR=ports(d)
lamL,lamR=fact(cL,dL),fact(cR,dR)
B=upper_diff(e)-upper_diff(d)
assert B and vt(cR,dR)+lamR/lamL*vt(cL,dL) == B*lamR
assert mod(B,17)

# CP94 native rank-witness roles: exact integer representatives need not have
# the same exact level, so verify the live congruence and the term it omitted.
q=107
e0,e1=(74,5,55,103),(64,77,2,13)
d0,d1=(81,25,88,67),(34,40,69,16)
corr=[]
for e in (e0,e1):
    row=[]
    for d in (d0,d1):
        assert (lev(e)-lev(d))%q==0
        cL,cR=ports(e); dL,dR=ports(d)
        lamL,lamR=fact(cL,dL),fact(cR,dR)
        B=upper_diff(e)-upper_diff(d)
        lhs=vt(cR,dR)+lamR/lamL*vt(cL,dL)
        assert mod(lhs,q)==mod(B*lamR,q)
        row.append(mod(B*lamR,q))
    corr.append(row)
assert any(v for sub in corr for v in sub)
assert (corr[1][1]-corr[0][1]-corr[1][0]+corr[0][0])%q != 0

# Secant denominator jets. rho^2=-1/3 symbolically avoids floating roots.
r,j,X,w,K,rho=S.symbols("r j X w K rho",nonzero=True)
x,y=(X+j)/2,(X-j)/2
a,b=(w+r)/2,(w-r)/2
quad=lambda u,v:u*u+u*v+v*v+K
N=S.expand((a**3-x**3+K*(a-x))*(j*quad(a,b)-r*quad(x,y)))
B=S.expand((a-x)*quad(b,y)-(b-y)*quad(a,x))
red=lambda U:S.factor(S.rem(S.expand(U),3*rho*rho+1,rho))
T=S.expand(B.subs(w,rho*r))
assert red(T.coeff(r,3))==S.Rational(1,3)
assert red(T.coeff(r,2)-X*rho/2+j*rho*rho/2)==0
assert red(T.coeff(r,1)-(X*X-rho*X*j)/2-K)==0
b0=S.factor(B.subs(r,-2*j).coeff(w,0))
b1=S.factor(B.subs(r,-2*j).coeff(w,1))
assert S.cancel(b0/b1-(X*X+3*j*j+4*K)/(2*X))==0
assert S.diff(N.coeff(w,3),X)==-3*r*X/16
# In split-equal-cofactor chart, compare after first jet matches j_-=j_+/2.
beta1plus=3*red(T.coeff(r,2).subs(X,rho*j))
beta1minus=3*red(T.coeff(r,2).subs(X,-rho*j))
assert beta1plus==0 and S.simplify(beta1minus-j)==0
beta2plus=3*red(T.coeff(r,1).subs(X,rho*j))
beta2minus=3*red(T.coeff(r,1).subs(X,-rho*j))
secondplus=S.simplify(beta1plus**2-beta2plus+j*beta1plus)
secondminus=S.simplify(beta1minus**2-beta2minus+j*beta1minus)
assert S.simplify(secondminus.subs(j,j/2)-secondplus-3*j*j/4)==0
print("shared role correction q107",corr,"; physical h=-23749; relative-voltage jets checked")
