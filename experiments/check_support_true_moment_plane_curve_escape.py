import sympy as sp
from math import gcd
T=sp.symbols("T")
cases=[(1,0,0,2,6,1,9),(1,-36,0,1,21,3,27),(1,-51,0,1,34,7,20),(-2,7,6,8,4,11,5)]
def run(A,B,C,a,b,c,d):
 s,q,t=(a**i+b**i-c**i-d**i for i in (1,2,3));u=A*t+B*q+C*s; H=(s*s+q)//2
 K=(a-c)*(a-d)*(b-c)*(b-d);L=2*s*a-s*s-q
 assert u!=0 and K!=0 and L==-2*(b-c)*(b-d)
 assert (s*a-H)*(s*b-H)==K and (2*u)%gcd(s,q)==0
 Q0=2*a*T-T*T;P=lambda x:A*x**3+B*x**2+C*x
 J=sp.Poly(A*T**4+3*A*Q0**2-4*T*(u-B*Q0-C*T),T,domain='ZZ')
 assert J==sp.Poly(4*T*(P(a)-P(a-T)-u),T) and J.nth(1)==-4*u
 Fpolys=[q*T-s*Q0, (q*T-s*Q0)*(T-s+2), Q0-q, T-s, (Q0-2*a*T+T*T+L)]
 stats=[]
 for f in Fpolys:
  F=sp.Poly(f,T,domain='ZZ');assert F.eval(s)%L==0 and J.eval(s)%L==0
  G=sp.gcd(F,J).monic()
  if G.degree()>1 or (G.degree()==1 and G.as_expr()!=T):
   stats.append('exception');continue
  div=sp.Poly(T if G.degree() else 1,T,domain='ZZ')
  ff,jj=F.exquo(div),J.exquo(div)
  R=sp.resultant(ff,jj,T)
  assert R!=0 and (2*u*R)%L==0
  stats.append(G.degree())
 print("u",u,"(s,q,L)",(s,q,L),"one-var gcd degrees",stats)
for x in cases:run(*x)
