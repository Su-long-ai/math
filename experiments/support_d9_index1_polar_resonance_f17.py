"""Exact true D9 polar local degree 5/6/9 residue receipts."""
from itertools import product
def add(a,b,p):
 c=[0]*max(len(a),len(b))
 for i,x in enumerate(a):c[i]=x
 for i,x in enumerate(b):c[i]=(c[i]+x)%p
 return c
def scale(a,x,p):return [(u*x)%p for u in a]
def mul(a,b,p):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]=(c[i+j]+x*y)%p
 return c
def div(a,b,p):
 c=list(a); r=[0]*(len(a)-len(b)+1)
 iv=pow(b[-1],-1,p)
 for k in range(len(r)-1,-1,-1):
  r[k]=c[k+len(b)-1]*iv%p
  for j in range(len(b)):c[k+j]=(c[k+j]-r[k]*b[j])%p
 return r,c
import sympy as S
t,a,b,c,d,B,C,D,E,p,q,u,L=S.symbols('t a b c d B C D E p q u L')
r=t**3+p*t+q
def check_pivots(Z,W,table):
 F=S.Poly(4*Z**3+3*r*W**2+r**3,t)
 old={}
 for i,v,x in table:
  expr=S.factor(F.nth(i).subs(old))
  assert S.degree(expr,v)==1 and S.diff(expr,v).free_symbols<={u}
  assert S.factor(expr.subs(v,x))==0,(i,expr)
  old[v]=x
 return F,old
Z6=(-3*r+B)*(t*t+2*p/3)+(C*r+D)*t-a*a*r/4
W6=6*r*r+a*Z6+b*r+c
B6=5*a**3/108+a*p/3-b/3-2*q
D6=-7*a**4/1296+a*b/18+a*q/3+p*p/3
c6=11*a**6/23328-7*a**4*p/1296-5*a**3*b/648+5*a**3*q/54+a*b*p/18+4*a*p*q/3+b*b/36-2*b*q/3+5*p**3/9-5*q*q-S.Rational(1,36)
check_pivots(Z6,W6,[(14,C,a),(12,B,B6),(11,D,D6),(9,c,c6)])
Z9=(-3*u*u*r*r+B*r+C)*t+(D*r+E)*(t*t+2*p/3)-a*a*r/4
W9=6*u**3*r**3+a*Z9+b*r*r+c*r+d
D9=a*u-p*u*u
B9=-(b+3*q*u**3)/(3*u)
E9=(a*b+12*a*q*u**3-2*b*p*u-24*p*q*u**4)/(18*u*u)
C9=(5*a**3*u**3-12*a*p*p*u**5+b*b-12*b*q*u**3-36*c*u**3+16*p**3*u**6-72*q*q*u**6)/(108*u**4)
d9=(-15*a**3*b*u**3+90*a**3*q*u**6-36*a*b*p*p*u**5-1080*a*p*p*q*u**8-4*b**3+18*b*b*q*u**3+108*b*c*u**3+96*b*p**3*u**6-432*b*q*q*u**6-648*c*q*u**6+2016*p**3*q*u**9-3024*q**3*u**9)/(1944*u**6)
F,prev=check_pivots(Z9,W9,[(19,D,D9),(18,B,B9),(16,E,E9),(15,C,C9),(12,d,d9)])
pivot=(72*a*u**3-144*p*u**4)*c-7*a**4*u**3+20*a**3*p*u**4-4*a*b*b+48*a*b*q*u**3-80*a*p**3*u**6+720*a*q*q*u**6+4*b*b*p*u-192*b*p*q*u**4+112*p**4*u**7-2016*p*q*q*u**7
assert S.factor(F.nth(13).subs(prev)+pivot/(12*u))==0
g=S.Poly(S.resultant(r,L-D*t-E*(t*t+2*p/3),t),L)
assert g.nth(2)==0
assert S.factor(g.nth(1)-(p*D*D+3*q*D*E-p*p*E*E/3))==0
assert S.factor(-g.nth(0)-(-D**3*q+2*D*D*E*p*p/3+D*E*E*p*q+2*E**3*p**3/27+E**3*q*q))==0
# Check that the original degree-three coefficient vectors are genuine residue sections.
for n,k,vec in [
 (5,6,(-24,-180,312,36,36,384,0,0,0)),
 (7,9,(-36,-432,1440,1728,0,3072,0,0,0)),
]:
 R=(t-1)**3*(t+1)**3
 Z=-3*(t-1)*(t+1)**n*(t*t if n==5 else 1)
 W=6*(t+1)**k*(t**3 if n==5 else 1)
 seq=[Z*W,Z*Z,R*W,R*Z,R*R,W,Z,R,1]
 assert S.expand(W*W-36*R**3-sum(v*j for v,j in zip(vec,seq)))==0
print("PASS: exact local pivots and original degree-three section coefficients")

for p in (11,17):
 out=[];cnt=[0,0,0]
 for a,b,c,E,H in product(range(p),range(p),range(p),range(p),range(p)):
  if (3*E*E-a*H*H)*H%p:continue
  l=(E**3-3*a*E*H*H)%p
  if not l:continue
  idx=0 if not a else (1 if not H else 2)
  cnt[idx]+=1
  r=[a,0,1]
  Z=add(mul(r,[c,b,-3],p),[E,H],p)
  N=add(add([4*l],scale(mul(Z,mul(Z,Z,p),p),-4,p),p),scale(mul(r,mul(r,r,p),p),-1,p),p)
  F,R=div(N,scale(r,108,p),p)
  assert not any(R)
  Q=[0,0,0,0,0,1]
  for j in (4,3,2,1,0):
   Q[j]=(F[5+j]-mul(Q,Q,p)[5+j])*pow(2,-1,p)%p
  if F==mul(Q,Q,p):
   out.append((idx,a,b,c,E,H,l,Q))
 if p==11:
  assert cnt==[1210,12100,12100] and len(out)==4 and {e[0] for e in out}=={2}
 else:
  assert cnt==[4624,73984,73984] and not out
print('PASS: exhaustive actual F17 degree-five residue obstruction and F11 control')

for P in (11,17,23):
 inv=lambda q:pow(q%P,-1,P)
 pP=P
 out=[]
 for a,b,p,q in product(range(P),repeat=4):
  BB=(5*a**3*inv(108)+a*p*inv(3)-b*inv(3)-2*q)%P
  DD=(-7*a**4*inv(1296)+a*b*inv(18)+a*q*inv(3)+p*p*inv(3))%P
  cc=(11*a**6*inv(23328)-7*a**4*p*inv(1296)-5*a**3*b*inv(648)+5*a**3*q*inv(54)+a*b*p*inv(18)+4*a*p*q*inv(3)+b*b*inv(36)-2*b*q*inv(3)+5*p**3*inv(9)-5*q*q-inv(36))%P
  k=(p*DD*DD+3*q*DD*BB-p*p*BB*BB*inv(3))%P
  if k:continue
  l=(-DD**3*q+2*DD*DD*BB*p*p*inv(3)+DD*BB*BB*p*q+2*BB**3*p**3*inv(27)+BB**3*q*q)%P
  if not l:continue
  rr=[q,p,0,1]
  Z=add(mul(add(scale(rr,-3,P),[BB],P),[2*p*inv(3),0,1],P),add(mul(add(scale(rr,a,P),[DD],P),[0,1],P),scale(rr,-a*a*inv(4),P),P),P)
  W=add(add(scale(mul(rr,rr,P),6,P),scale(Z,a,P),P),add(scale(rr,b,P),[cc],P),P)
  V=add(add(scale(mul(Z,mul(Z,Z,P),P),4,P),scale(mul(rr,mul(W,W,P),P),3,P),P),add(mul(rr,mul(rr,rr,P),P),[-4*l],P),P)
  if all(x%P==0 for x in V):out.append((a,b,p,q,l,BB,DD,cc))
 assert len(out)==(2 if P==23 else 0)
print('PASS: true degree-six local section, F17 empty with F23 control')

for P in [11,17,23]:
 inv=lambda q:pow(q%P,-1,P)
 nonsq=next(q for q in range(1,P) if pow(q,(P-1)//2,P)==P-1)
 ou=[]
 for u in (1,nonsq):
  U=[pow(u,j,P) for j in range(16)]
  cnt=[0,0]
  out=[]
  for a,b,p,q in product(range(P),repeat=4):
   S0=(72*a*U[3]-144*p*U[4])%P
   F0=(-7*a**4*U[3]+20*a**3*p*U[4]-4*a*b*b+48*a*b*q*U[3]
       -80*a*p**3*U[6]+720*a*q*q*U[6]+4*b*b*p*u-192*b*p*q*U[4]
       +112*p**4*U[7]-2016*p*q*q*U[7])%P
   if S0: cs=[-F0*inv(S0)%P]
   else: cs=range(P) if not F0 else []
   D=(a*u-p*U[2])%P
   B=-(b+3*q*U[3])*inv(3*u)%P
   E=(a*b+12*a*q*U[3]-2*b*p*u-24*p*q*U[4])*inv(18*U[2])%P
   for c in cs:
    cnt[0]+=1
    C=(5*a**3*U[3]-12*a*p*p*U[5]+b*b-12*b*q*U[3]-36*c*U[3]
       +16*p**3*U[6]-72*q*q*U[6])*inv(108*U[4])%P
    k=(p*C*C+3*q*C*E-p*p*E*E*inv(3))%P
    if k:continue
    l=(-C**3*q+2*C*C*E*p*p*inv(3)+C*E*E*p*q+2*E**3*p**3*inv(27)+E**3*q*q)%P
    if not l:continue
    cnt[1]+=1
    d=(-15*a**3*b*U[3]+90*a**3*q*U[6]-36*a*b*p*p*U[5]-1080*a*p*p*q*U[8]
       -4*b**3+18*b*b*q*U[3]+108*b*c*U[3]+96*b*p**3*U[6]-432*b*q*q*U[6]
       -648*c*q*U[6]+2016*p**3*q*U[9]-3024*q**3*U[9])*inv(1944*U[6])%P
    r=[q,p,0,1];r2=mul(r,r,P);r3=mul(r2,r,P)
    Z=add(add(mul(add(add(scale(r2,-3*U[2],P),scale(r,B,P),P),[C],P),[0,1],P),
              mul(add(scale(r,D,P),[E],P),[2*p*inv(3),0,1],P),P),scale(r,-a*a*inv(4),P),P)
    W=add(add(add(scale(r3,6*U[3],P),scale(Z,a,P),P),scale(r2,b,P),P),add(scale(r,c,P),[d],P),P)
    V=add(add(scale(mul(Z,mul(Z,Z,P),P),4,P),scale(mul(r,mul(W,W,P),P),3,P),P),add(r3,[-4*l],P),P)
    if not any(x%P for x in V):out.append((a,b,c,p,q,l,B,C,D,E,d))
  assert not out
  if P==17:assert cnt==[88145,8544]
print('PASS: both actual degree-nine local gauges empty over F17')
