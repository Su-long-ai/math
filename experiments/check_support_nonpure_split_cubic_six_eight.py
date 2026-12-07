"""Exact jet and delta budgets for split nonpure (6,8) directions."""
import sympy as s
p,q0,r0,h,b,k,S,T,u,v,L,l=s.symbols('p q₀ r₀ h b k S T u v L l')
Q=s.expand((v+r0*u)*(p*v+q0*u)+L*u*u)
assert s.expand(s.discriminant(Q,v)-u*u*((q0-r0*p)**2-4*p*L))==0
# Exact R=T-S and rational-corner discriminant compensation.
U,V,d=s.symbols("U V d")
q=(k+p)*T*T+U*T+L*b/k+V-l*S+h
A=q.coeff(T,2); B=q.coeff(T,1); C=q.coeff(T,0)
assert s.simplify(-S-B/(2*A)+(2*S*k+2*S*p+U)/(2*(k+p)))==0
DD=s.expand(s.discriminant(q,T))
assert s.expand(DD-(U*U-4*p*L*b/k-4*L*b-4*(k+p)*(V-l*S+h)))==0
# δ bound for all local products of actual upper degree <=3, lower <=4.
for a in [1,2,3]:
 for c in [1,2,3,4]:
  delta=s.Rational(a*c-a-c+s.gcd(a,c),2)
  assert delta<=s.Rational(3,2)*(c-1)
assert 1+3*4-3==10 and s.Rational(3,2)*(8-3)<10
print("rational corner square, exact quadratic discriminant and shared-branch delta bound PASS")
