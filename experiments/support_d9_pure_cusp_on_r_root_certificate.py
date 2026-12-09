
import sympy as S,time
t,x,W,L,z,O=S.symbols('t x W L z O')
def modO(e):
 return S.rem(S.expand(e),O**2+O+1,O)
R=(t-1)*(t-x)
w=W*x*x*(x-1)
H=3*(x+1)+W*((O-1)-x*x*(-O-2))
K=-3*x+W*(x**3*(-O-2)-(O-1))
U=-3*t*t+H*t+K
Z=w+t*t*U
M=modO(-U*(Z*Z+w*Z+w*w))
D,T=S.div(M,27*R,t)
assert modO(T)==0,modO(T)
v=W**2*L
Q=t**4
F=modO(D-v*t*R**2/108)
for i in (3,2,1,0):
 Q+=S.Poly(modO(F-Q*Q),t).nth(4+i)*t**i/2
Q=modO(Q)
gam=S.Poly(modO(F-Q*Q),t)
forms=[]
for g in gam.all_coeffs():
  P,S0=S.div(g,W*W,W)
  assert S0==0,S0
  forms.append(S.Poly(P,x,W,L,O).clear_denoms()[1].primitive()[1].as_expr())
print('forms',[(S.total_degree(a),S.degree(a,x),S.degree(a,W),S.degree(a,L),len(S.Poly(a,x,W,L,O).terms())) for a in forms],flush=True)

from sympy import QQ
from sympy.polys.rings import ring
Kf=QQ.algebraic_field(S.sqrt(-3))
e=(Kf.from_sympy(S.sqrt(-3))-Kf.one)/2
A,R,Z=ring('L,x',Kf)
Wden=Z**3*(-e-2)-(e-1)
Wnum=3*Z
def ev(g):
 f=A.zero
 poly=S.Poly(g,L,x,W,O)
 ww=poly.degree(W)
 for (i,j,k,l),c in poly.terms():
    f+=Kf.from_sympy(c)*e**l*R**i*Z**j*Wnum**k*Wden**(ww-k)
 for a0 in (Z,Z-1,Wden):
    while 1:
       q0,err=f.div(a0)
       if err:break
       f=q0
 return f
# The zero-order coefficient of Q must vanish too (not just its square).
g=modO(Q.subs(t,0))
R0=[ev(g)]+[ev(f) for f in forms[:3]]

D=R0[0]
assert D.degrees()[0]>0
rr=[D.resultant(e0) for e0 in R0[1:]]
G=rr[0].gcd(rr[1]).gcd(rr[2])
assert S.Poly(G.as_expr()-x*(x**3+(S.sqrt(-3)-1)/2),x,extension=S.sqrt(-3)).is_zero
assert Wden==(e*e-1)*(Z**3+e)
print("PASS: r(d)=0 and Q(d)=0 pure cusp have no geometric solution")
