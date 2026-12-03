"""Exact regression for the true two-chord resultant cut and odd-moment test."""
import sympy as s

a,b,v,w,k,D = s.symbols("a b v w k D")
P = lambda z: z**3 + k*z
C = lambda x,h: P(x+h)-P(x)
T = C(a,v)+C(b,w)-D
assert s.Poly(T,b).coeff_monomial(b**2) == 3*w
# The norm reduction used when the two directions are already recovered.
assert s.expand(4*C(a,v)-3*v*(2*a+v)**2-v**3-4*k*v) == 0
assert s.expand(4*C(b,w)-3*w*(2*b+w)**2-w**3-4*k*w) == 0

# Exact true marked octuple from the older hyperbola regression. The
# other shore does not change in any resultant computation.
x=(1725,921,25,648)
y=(1656,1105,163,625)
p,q=83,683
score=lambda z:z**3
t=score(x[0])+score(x[1])-score(x[2])-score(x[3])
J=score(y[0])+score(y[1])-score(x[0])-score(x[1])
assert t==score(y[0])+score(y[1])-score(y[2])-score(y[3]) and t%p==J%q==0
assert len(set((*x,*y)))==8 and t and J
av,bv=x[:2]
vv,wv=y[0]-av,y[1]-bv
# No same-sign assumption on these two physical gaps: the actual shore
# change J is already nonzero. The supplied conic is only a finite check.
f=(v-vv)**2+(w-wv)**2+(v-vv)+(w-wv)
assert f.subs({v:vv,w:wv})==0
R=s.Poly(s.resultant(f.subs(w,0), (D-C(a,v)).subs({k:0,D:J}),v),a)
assert not R.is_zero and R.degree()<=4 and int(R.eval(av))%wv==0
assert T.subs({a:av,b:bv,v:vv,w:wv,k:0,D:J})==0

# The two-root relation among the first three odd directional moments
# factors into literal raw pair-sum relations at four roots.
v1,v2,v3,v4=s.symbols("v1:5")
V=(v1,v2,v3,v4)
S,C3,C5=(sum(z**j for z in V) for j in (1,3,5))
prod=s.prod(V[i]+V[j] for i in range(4) for j in range(i+1,4))
assert s.expand(9*S*C5+S**6-5*S**3*C3-5*C3**2-45*prod)==0

# The standard fixed total-gap identity is also independent of kappa.
A,B,Z=s.symbols("A B Z")
c=a+Z
a2=A+B-c
assert s.expand(P(A)+P(B)-P(a2)-P(c)+3*(A-c)*(B-c)*(A+B))==0
print("true native p,q regression, terminal resultant, and odd-moment identity verified")
