import sympy as s
r,e,z,t,u,c,a,k,H=s.symbols('r e z t u c a k H')
f=lambda v:v**3-3*r*r*v
assert s.expand(f(z)-f(r)-(z+2*r)*(z-r)**2)==0
Z=3*e*t*t/2-2*r
X=e+t*(Z-r)/2
Y=e-t*(Z-r)/2
assert s.expand(f(X)+f(Y)-f(Z)-2*f(e)-2*r**3)==0
assert s.expand(3*(X+Y)*(X-Y)**2-4*(Z+2*r)*(Z-r)**2)==0
for d in s.divisors(38):
    for i in [d,-d]:
        assert i**3-3*i+38 != 0
assert 4*(-3)**3+27*38**2 != 0 and 4*(-3)**3+3*38**2 != 0
assert s.expand(Z.subs({e:3,r:1,t:2*u})-(18*u*u-2))==0
sval=s.Function('S')(z)
h=s.Function('h')(z)
K=s.Function('K')(z)
kap=s.symbols('kap')
L=K*s.diff(sval,z)/sval
N=4*h-sval**3-4*kap*sval
U=3*h*L-s.diff(h,z)*K
V=2*kap*L
assert s.simplify(4*(U-V*sval)-3*N*L+s.diff(N,z)*K)==0
B,W=s.symbols('B W')
C=4*kap**3+27*k**2
G=B*(B+6)**2-C/kap**3
assert s.expand(-kap**3*G.subs(B,-W/kap)-(W**3-12*kap*W**2+36*kap**2*W+C))==0
def f38(v):
    return v**3-3*v
assert all(2*f38(x)==f38(z)+38 for x,z in [(3,1),(3,-2)])
for p,n in [(7,6),(13,13)]:
    assert (4*(-3)**3+27*38**2)*(4*(-3)**3+3*38**2)%p
    affine=sum((2*f38(x)-f38(z)-38)%p==0 for x in range(p) for z in range(p))
    infinity=sum((2-z**3)%p==0 for z in range(p))
    assert affine+infinity==n
print("trace, score-free cut, log derivative, and sharp fixed-score diagonal example verified")
