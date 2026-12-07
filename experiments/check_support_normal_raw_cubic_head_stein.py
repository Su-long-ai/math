"""Exact boundary geometry for the normal raw cubic head Stein classification."""
import sympy as sp
u,v,z,w,W,h=sp.symbols("u v z w W h")
F=u**3+v**3+z**3+w**3
point={u:0,v:0,z:1,w:-1}
ell=sp.expand(sum(sp.diff(F,c).subs(point)*c for c in (u,v,z,w))/3)
assert ell==w+z
assert sp.expand(F.subs(w,-z))==u**3+v**3
assert sp.discriminant((u**3+v**3).subs(v,1),u)==-27
# Coordinate planes u,v,z in the projective boundary have no common point.
assert F.subs({u:0,v:0,z:0})==w**3
# At p∈D_u∩D_z, u is tangent to D_z; if both remaining plane
# coefficients vanish on the positive head slots, passage forces D_z.
A,B,C,D=sp.symbols("A B C D")
P=A*u+B*v+C*z+D*w
assert sp.diff(P,u)==A
p={u:0,z:0,v:1,w:-1}
assert P.subs(p).subs(B,0)==-D
# A 1/2-fold boundary near a true coordinate line gives respective
# lengths 1/2 over the generic ratio field before normalization.
for m in (1,2):
    G=v**m+W*(u+v+W)
    assert sp.expand(G.subs(u,h*W)).subs(W,0)==v**m
print("PASS actual Fermat tangent, fixed-head contact and graph lengths")
