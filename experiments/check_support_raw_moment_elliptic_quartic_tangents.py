#!/usr/bin/env python3
"""The mixed primitive infinity tangents force a contradiction on a quartic."""
import sympy as S
al,h=S.symbols('alpha h', nonzero=True)
the=S.sqrt(-3)/3
j,m,n,w=S.symbols('j m n w')
a0, a1,a2,a3=S.symbols('a0 a1 a2 a3')
Q=3*m*m+j*j+w*(a1*j+a2*m+a3*n)+a0*w*w
eq=[]
for t in (the,-the):
   eq.append(S.expand(Q.subs({j:1,m:t,n:t-t*h*w})).coeff(w,1))
   eq.append(S.expand(Q.subs({j:1,m:t+4*al*w/3,n:-t+(t*h-4*al/3)*w})).coeff(w,1))
co=S.solve(eq,(a1,a2,a3),dict=True)
assert co==[{a1:0,a2:-4*al,a3:4*al}]
kap,be=S.symbols('kappa beta')
G=j*(3*m*m+j*j+4*kap)/4
u=j*(m-n)+h*n
assert S.expand(G-al*u-be -j*Q.subs(co[0]).subs(w,1)/4 -(j*(kap-a0/4)-al*h*n-be))==0
print('four primitive tangent conditions and exact planar contradiction pass')
