"""Exact local regression for the pure homogeneous raw-quadric exclusion."""
import sympy as s

x, y, z, w, u, r, a, C, R = s.symbols("x y z w u r a C R")
P, A, T, B = (x+y)/2, (x-y)/2, (z+w)/2, (z-w)/2
raw = (x,y,z,w)
F = x**3-y**3-z**3+w**3
models = {
    "node": (P**2-T**2+A**2+B**2, (12,4,10,8),4),
    "cusp": ((P-T)**2+T*A+B**2, (24,26,30,20),4),
    "vertex": ((P-T)**2+A**2-B**2, (27,19,25,15),3),
}
Yn = 1-a*u**3/3-a**2*u**6/9
Wn = 1-(a-C)*(u*r)**3/3-(a-C)**2*(u*r)**6/9
for label,(Q,fixture,rank) in models.items():
    point = dict(zip(raw,fixture))
    assert Q.subs(point)==0 and F.subs(point)!=0 and len(set(fixture))==4
    assert s.hessian(Q,raw).rank()==rank
    assert s.rem(s.expand(Q.subs({z:0,w:0,x:1})), y**3-1,y)!=0
    assert s.gcd(Q.subs({z:0,w:0,x:1}),y**3-1)==1
    assert s.gcd(Q.subs({x:0,y:0,z:1}),w**3-1)==1
    J=s.Poly(s.expand(Q.subs({x:r,y:r*Yn,z:1,w:Wn},simultaneous=True)),u)
    leading = s.factor(J.nth(0))
    if label=="node":
        assert leading== (r-1)*(r+1)
    else:
        assert leading== (r-1)**2
        assert J.nth(1)==J.nth(2)==0
        if label=="cusp":
            assert s.factor(J.nth(3).subs(r,1))==a/6
        else:
            assert J.nth(3).subs(r,1)==0
            jet=s.Poly(s.expand(sum(J.nth(i)*u**i for i in (0,3,6)).subs(r,1+u**3*R)),u).nth(6)
            assert s.factor(s.discriminant(jet,R))==-C*(-C+2*a)/9
    print(label, fixture, "level", F.subs(point))
for k in (0,1,2):
    g=1+(-18+(6-k)*6)//2
    assert g==10-3*k
for d1,d2 in ((3,6),(6,6)):
    assert 1+d1*d2 in (19,37)
assert 37-3>20 and 37-3-3+1>20
print("all pure homogeneous quadric native-boundary checks passed")
