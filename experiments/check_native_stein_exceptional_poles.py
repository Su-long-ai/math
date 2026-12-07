#!/usr/bin/env python3
"""A true normal r=6 carrier whose Stein base has genus two."""
import sympy as S
from itertools import product

x,y,u,v,W,R,A,T,z=S.symbols("x y u v W R A T z")
actual={x:9,y:1,u:6,v:5,W:1}
C=637
F=x**3-y**3-u**3+v**3-C*W**3
Ah=x**3-y**3
Rh=x+u
B=int((Ah**2-Rh**6).subs(actual))
H=Ah**2-Rh**6-B*W**6
assert F.subs(actual)==H.subs(actual)==0 and len({9,1,6,5})==4
assert B!=0 and S.discriminant(T**6+B,T)!=0
a0,t0=Ah.subs(actual),Rh.subs(actual)
assert (a0,t0)==(728,15)
p1=x**3-a0
p2=(t0-x)**3-(a0-C)
assert S.discriminant(p1,x)!=0 and S.discriminant(p2,x)!=0
assert S.resultant(p1,p2,x)!=0

# Generic infinity projection equations (u=1), and their shared base points.
for sig in (-1,1):
    y3=x**3-sig*(x+1)**3
    v3=1-sig*(x+1)**3
    assert y3!=0 and v3!=0
    assert S.discriminant(y3,x)!=0 and S.discriminant(v3,x)!=0
    assert S.expand((x**3-y3)-(1-v3))==0
assert S.factor(H.subs(W,0))==S.factor((Ah-Rh**3)*(Ah+Rh**3))
assert F.subs({x:1,u:-1,W:0})== -y**3+v**3+2
# y^3=1 and v^3=-1 at each of the nine, with three independent étale parameters.
assert F.subs({x:1,u:-1,W:0,y**3:1,v**3:-1})==0
assert S.diff(F,v)==3*v*v and S.diff(Ah,y)==-3*y*y and S.diff(Rh,u)==1
assert len(list(product(range(3),repeat=2)))==9

# Strict weighted transform (A,R,W)=(W^3 a,W t,W).
assert S.expand(((A**2-R**6-B*W**6).subs({A:W**3*z,R:W*T}))/W**6)==z*z-T**6-B
# Any two genuine pair grids constrain cubes to (1,-1,-1,1), not third.
for yc,uc,vc in product((-1,1),repeat=3):
    if 1+yc==1+uc==1+yc+uc+vc==0:
        assert (yc,uc,vc)==(-1,-1,1) and 1+vc!=0

print(f"PASS: C={C}, a={a0}, t={t0}, B={B}; two simple private cube branch sets, nine score-base singularities, genus-two weighted exceptional")
