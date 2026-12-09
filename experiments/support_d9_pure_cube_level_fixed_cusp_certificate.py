import sympy as S
x,B,C,g,H=S.symbols('x B C g H')
r=(x-1)*((x-B)**2+3*C*C)
R0=-B*B-3*C*C
# choose x=B+i sqrt(3) C -> U=-R0*(-1+i sqrt(3))/2
line=R0/2-R0*(x-B)/(2*C)
K=S.factor((-R0-line.subs(x,1))/((1-B)**2+3*C*C))
A0=line+K*((x-B)**2+3*C*C)
A=A0+(1-A0.subs(x,0)/R0)*r
rd=S.Poly(r,x)
D=S.factor(S.diff(A,x).subs(x,0)-2*rd.nth(1))
G=S.factor(3*R0/D)
Q2=S.factor(-3*rd.nth(1)+G*(S.Poly(A,x).nth(2)-2*rd.nth(2)+2*rd.nth(1)**2/R0))

from sympy.polys.rings import ring
T=S.QQ.frac_field(B,C); beta,gamma=T.gens
A,y=ring('x',T)
rr=(y-1)*((y-beta)**2+3*gamma*gamma)
RR0=-beta*beta-3*gamma*gamma
repc=T.from_sympy(G)
aa=A({(n,):T.from_sympy(v) for (n,),v in S.Poly(S.expand(A0+(1-A0.subs(x,0)/R0)*r),x).terms()})
Z=-3*y*rr+repc*aa
l=-repc**3*RR0**3;v=-8*repc**3
F,er=(4*(l-Z**3)-v*rr**3).div(108*rr*y)
assert er==0
Q=y**4
for i in (3,2,1,0):
 Q+=(F-Q**2).get((i+4,),T.zero)*y**i/2
F=F-Q*Q
J=[T.from_sympy(Q2).numer,Q.get((0,),T.zero).numer,*[g0.numer for (i,),g0 in sorted(F.items(),reverse=True)]]
Y=T.field.ring
for z in J: print('raw shape',z.degrees(),len(z),flush=True)
def strip(a0):
 for div in [gamma.numer, RR0.numer, ((beta-1)**2+3*gamma**2).numer,T.from_sympy(D).numer]:
  while True:
   k,er=a0.div(div)
   if er:break
   a0=k
 return a0
J=[strip(z) for z in J]
R=[J[0].resultant(J[i]) for i in (1,2)]
assert [P.degree() for P in R]==[78,92]
g0=R[0].gcd(R[1]).monic()
assert S.Poly(g0.as_expr(),C)==S.Poly((C**31*(12*C**2+1)**6)/12**6,C)
print("PASS: real cube-level fixed pure cusp empty")
