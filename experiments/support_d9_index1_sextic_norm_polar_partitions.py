"""Exact arithmetic checks for the D9 index-one sextic and polar partitions."""
import sympy as S
r,z,k,l,a,b,c,B,C,D,E,F,G=S.symbols("r z k l a b c B C D E F G")
N=4*(z**3+k*z-l)+r**3+4*k*r
L=a*z+b*r+c
Q=36*r**3+B*z**2+C*r*z+D*r*r+E*z+F*r+G
P=N+3*r*Q
Phi=S.Poly((P**2+3*r*L**2*N)/16,z)
assert Phi.degree()==6 and Phi.LC()==1
assert S.expand(Phi.as_expr().subs(r,0)-(z**3+k*z-l)**2)==0
A,B0,w0,w1,L0,Q0,t=S.symbols("A B0 w0 w1 L0 Q0 t")
trace=2*w0-A*w1
d0=w0*w0-A*w0*w1+B0*w1*w1
assert S.expand(trace**2-4*d0-w1**2*(A*A-4*B0))==0
def parts(n,high):
 if n==0:
  yield ()
 for a in range(min(n,high),1-1,-1):
  for tail in parts(n-a,a):yield (a,)+tail
minB={a:next(b for b in range(1,9) if 3*b>=a and (3*b-a)%2==0 and (a,b) not in [(1,1),(2,2)]) for a in range(1,7)}
assert tuple(minB.values())==(3,4,1,2,3,2)
ok=[P for P in parts(6,6) if sum(minB[a] for a in P)<=8]
assert ok==[(6,),(5,1),(4,2),(4,1,1),(3,3),(3,2,1)]
R=(t-b)*(t-c)
SS=(t-a)**2
U=(t-a)*(t-b)*(t-c)
rr,zz,ww=R*SS**2,-3*R*U**2,S.cancel(6*R*U**3/SS)
assert S.expand(4*zz**3+3*rr*ww**2)==0
print("PASS: native sextic, quadratic norm, candidate polar partitions")
