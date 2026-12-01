"""Exact degree, integral elimination, Frobenius and odd-discriminant checks.
Dependency: sympy. No random choices or floating point."""
import sympy as S
r,v,k,h=S.symbols("r v k h")
D=r*r+2*r+3
A=(r*r-2*r-1)/(r*r*D); C=(r*r-3)/(r*D); E=-2/(r*D)
B=-(r**4-4*r**3+6*r+3)/(3*r*r*D)
F=S.cancel(v*(v**2-C)-k*(v**2-A)).as_numer_denom()[0]
G=S.cancel(3*(v*v-B)*(v*v-E)**3+4*h*(v*v-A)**3).as_numer_denom()[0]
assert S.degree(F,v)==3 and S.degree(G,v)==8
fixed=S.Poly((r+1)**6*(r-1)**8*r**16*D**8,r)
def resultant_at(i,j):
    # g's leading coefficient in v is nonzero and independent of h;
    # likewise f's cubic leading coefficient is independent of k.
    return S.Poly(S.resultant(F.subs(k,i),G.subs(h,j),v),r)
def reduced_at(i,j):
    q,z=resultant_at(i,j).div(fixed)
    assert z.is_zero and q.degree()<=16
    return q.as_expr()
def lag(x,i,n):
    return S.prod((x-a)/S.Integer(i-a) for a in range(n) if a!=i).expand()
grid=[[reduced_at(i,j) for j in range(4)] for i in range(9)]
full=S.Poly(sum(lag(h,j,4)*lag(k,i,9)*grid[i][j] for i in range(9) for j in range(4)),r,k,h)
content,Q=full.primitive();Q=Q.as_expr()
assert full.degree_list()==(16,8,3)
for i,j in ((2,27),(-3,8),(17,-11)):
    assert S.expand(content*Q.subs({k:i,h:j}) - reduced_at(i,j))==0
assert Q.subs({k:-S.Rational(5,8),h:-S.Rational(1,64),r:-2})==0
sign=S.sign(S.Poly(Q,h).LC().subs(r,0))
# One consistent normalization produces a negative h^3 coefficient at r=0.
Q=Q if sign==-1 else -Q
if S.expand(S.rem(Q,D,r)+2592*(2*r+3))!=0:
    Q=-Q
assert S.expand(S.rem(Q,D,r)+2592*(2*r+3))==0
assert S.expand(S.Poly(Q,h).LC()+64*(r-1)**4*(r*r-2*r-1)**3*D**3)==0
assert max(j+3*l for (i,j,l),coef in S.Poly(Q,r,k,h).terms())==9
assert S.rem((2*r+3)*(-2*r-1),D,r)==9
print("PASS complete CM anchor: denominator norm divides 23328*(x+y)^9")
q0=Q.subs({k:2,h:27})
for p,expected in ((179,[16]),(31,[1,2,2,11]),(43,[1,2,13])):
    g=S.Poly(q0,r,modulus=p)
    assert g.degree()==16
    fs=g.factor_list()[1]
    assert all(m==1 for f,m in fs)
    got=sorted(f.degree() for f,m in fs);assert got==expected
    print("Frobenius",p,got)
dis=S.Poly(S.discriminant(Q.subs(k,2),r),h)
line=S.Poly(h+3,h); e=0
while dis.rem(line).is_zero:
    dis=dis.exquo(line);e+=1
assert e==3
print("PASS multidegree (16,8,3); exact 36-grid polynomial + 3 off-grid tests; v_(h+3)(disc)=3")
