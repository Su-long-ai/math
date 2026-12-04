#!/usr/bin/env python3
"""Exact infinity-intercept regression on an actual signed-isolated cubic level."""

from sympy import symbols,resultant,Poly,isprime
x,z=165,177
p=6529;t=-3101275
rows=(((165,127),(177,6)),((3,78),(145,75)),((65,158),(15,83)),((129,55),(172,19)))
A=sum((sum(E,()) for E in rows),())
assert len(set(A))==16 and t%p==0 and isprime(p)
assert len({s*f%p for s in(-1,1) for f in A})==32
assert len({s*f**3%p for s in(-1,1) for f in A})==32
assert all(e[0]**3-e[1]**3-i[0]**3+i[1]**3==t for e,i in rows)
X,Y,j,k,Z=symbols("X Y j k Z")
R=resultant(k*k-(Y+3*z)*k+3*z*z,X*j*j-Y*k*k,k)
F=resultant(j*j-(X+3*x)*j+3*x*x,R,j)
F=Poly(F,X,Y,modulus=p).as_expr()
assert F!=0
W=[w for w in range(p) if pow(w,3,p)==1]
assert len(W)==3
allowed=[]
for w in W:
 H=Poly(F.subs(Y,w*X+Z),X,Z,modulus=p)
 d=H.degree(X)
 C=Poly(sum(coef*Z**exp[1] for exp,coef in H.terms() if exp[0]==d),Z,modulus=p)
 sol=[u for u in range(p) if C.eval(u)==0]
 assert 2*(w*x-z)%p in sol
 allowed.append((w,sol))
pairs=[(u,v) for u in A for v in A if all(2*(w*u-v)%p in ss for w,ss in allowed)]
assert pairs==[(x,z)],pairs
def pkt(E):
 c=[]
 for u,v in E:
  J=u-v
  g=u**3-v**3
  c.append(g*pow(J*J,-1,p)%p)
 return c
K0=pkt(rows[0])
assert Poly(F,X,Y,modulus=p).eval({X:K0[0],Y:K0[1]})==0
print('actual p,t, native K(e),K(i)',p,t,pkt(rows[0]))
print('three distinct infinity slope/intercept menus',allowed,'unique physical heads',pairs)
