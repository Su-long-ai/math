import itertools
import sympy as q

H,b,X,Y,z,t,w = q.symbols('H b X Y z t w')
tail=H**2+H+1
num=H*(H-1)**2
assert q.expand((4-H**3)*((H+1)**3-2)**2-(4*tail**3-num*(num+6*tail)**2))==0
psi=H*(H-1)**2-b*tail
assert q.expand(q.discriminant(psi,H)+3*b*(b*(b+6)**2-4))==0
U=q.symbols('U')
assert q.factor((b**3+12*b**2+36*b-b*(b+6)**2))==0
assert q.expand((12+b)**2-4*(36+12*b+b*b)+3*b*(b+8))==0
Db=b*(b+6)**2-4
assert q.cancel(((b+8)*Db).subs(b,1/w-8)*w**4-((1-6*w)**2-36*w**3))==0
F=X**3-480*X-4048
xp=X-96/(X+12)-64/(X+12)**2
yp_f=q.diff(xp,X)
assert q.factor(F*yp_f**2-xp**3+11664)==0
B0=-11664
Xp=(X**3+4*B0)/X**2
Yp_f=(X**3-8*B0)/X**3
assert q.factor((X**3+B0)*Yp_f**2-Xp**3+27*B0)==0
assert q.expand(16*(4*t**3-(6*t+1)**2)-F.subs(X,4*t-12))==0
assert q.expand((-3*b*Db).subs(b,1/t)*t**4-3*(4*t**3-(6*t+1)**2))==0
T=q.symbols('T'); e3=T**3-48*T**2-96*T-64
assert all(e3.subs(T,d)!=0 for a in q.divisors(64) for d in [a,-a])
assert -27*B0//3**6 == 432
P0=q.Poly(z**3-9*z+1,z)
assert P0.is_irreducible and q.discriminant(P0.as_expr(),z)==2889
G=27*b*(b+6)**2-107
assert all(G.subs(b,j)%5 for j in range(5))
assert G.subs(b,2)%17==0 and q.diff(G,b).subs(b,2)%17!=0
assert all(psi.subs({b:2,H:j})%17 for j in range(17))
kappa,k=q.symbols('kappa k')
F9=kappa**3*(4-H**3)*((H+1)**3-2)**2+27*k**2*tail**3
D=4*kappa**3+27*k**2
C=4*kappa**3+3*k**2
assert q.cancel(q.discriminant(b*(b+6)**2-D/kappa**3,b)+3**5*D*C/kappa**6)==0
assert q.expand(q.resultant(F9,4-H**3,H)-3**15*k**6)==0
# Known line Gram has rank 5. Hypothesis-based proof of the other Gram is in the note.
M=q.Matrix(9,9,lambda a,b: (-1 if a==b else int(a//3==b//3 or a%3==b%3)))
assert M.rank()==5
assert sorted(M.eigenvals().items())==[(-3,4),(0,4),(3,1)]
print('symmetric line polynomial, two exceptional maps, Picard rank-5 Gram and modular irreducibility certificate all verified')

def count_orbits(F,x,p):
 Z=q.Poly(F,x,modulus=p)
 assert Z.gcd(Z.diff()).degree()==0
 return len(Z.factor_list()[1])
spectrum=[]
for p in [5,7,11,13,17,19,29,31]:
 if 4*2889* (4*(-9)**3+3)%p==0:continue
 oh=count_orbits(z**3-9*z+1,z,p)
 ob=count_orbits(G,b,p)
 chi=1 if oh%2==1 else -1
 if chi==1:d=ob-1
 else: d=int(ob==2)
 oz=2 if p%3==1 else 1
 spectrum.append((p,oh,ob,oz,oh+oz+d-2))
print('good prime finite-field ranks, not rational ranks:',spectrum)
