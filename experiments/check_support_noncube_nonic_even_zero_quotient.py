#!/usr/bin/env python3
import sympy as s
w,p,q,r,a,c,d=s.symbols('w p q r a c d')
U=w**3+p*w**2+q*w+r
e=(p*d-(p*p-2*q)*c)/3
A=(w+a)*U+c*w*w+d*w+e
Z=s.Poly(c*w*w+d*w+e,w)
# Use the multiplication matrix on Q[w]/(U).
M=s.Matrix.hstack(*(s.Matrix([s.Poly(s.rem(Z.as_expr()*w**i,U,w),w).nth(j) for j in range(3)]) for i in range(3)))
assert s.simplify(s.trace(M))==0
K=s.expand(M.det());kap=s.expand(-s.trace(M*M)/2)
V2=s.Poly(s.cancel((4*K-4*(A**3+kap*A)-U**3-4*kap*U)/U),w)
assert V2.degree()==9
S=-V2.as_expr()/4
H0=w**4
for i in range(3,-1,-1):
 diff=s.Poly(S-w*H0**2,w)
 v=s.factor(diff.nth(i+5)/2)
 H0+=v*w**i
D=s.Poly(S-w*H0**2,w)

F={i:s.factor(D.nth(i).subs(a,0)) for i in range(5)}
qpoly=s.Poly(F[4],q)
assert qpoly.degree()==1 and not qpoly.LC().free_symbols and qpoly.LC()!=0
q0=s.solve(F[4],q)[0]
rpoly=s.Poly(s.factor(F[3].subs(q,q0)),r)
assert rpoly.degree()==1 and not rpoly.LC().free_symbols and rpoly.LC()!=0
r0=s.factor(s.solve(rpoly.as_expr(),r)[0])
assert q0==3*c*(2*c*p-4*d+1)/2
assert s.factor(r0+(48*c**4*p-96*c**3*d+16*c**3+16*c**2*p**2-64*c*d*p+48*d**2-24*d-1)/16)==0
pols=[s.factor(s.fraction(s.factor(F[i].subs(q,q0).subs(r,r0)))[0]) for i in [2,1,0]]

for f in pols:
 print("shape",s.degree(f,d),s.degree(f,c),s.degree(f,p),flush=True)
F,G,H=pols
print('start exact',flush=True)
R=s.factor(s.resultant(F,G,d))
print('R',[(s.degree(t,c),s.degree(t,p),e) for t,e in s.factor_list(R)[1]],flush=True)
S=s.factor(s.resultant(F,H,d))
print('S',[(s.degree(t,c),s.degree(t,p),e) for t,e in s.factor_list(S)[1]],flush=True)
assert s.total_degree(s.gcd(R,S))==0
print('coprime exact resultants',s.total_degree(R),s.total_degree(S))

assert s.Poly(H,d).LC()==6912
