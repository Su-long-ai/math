import sympy as s
X,B,z,c,k,D,y,U,V,x1,x2,x3=s.symbols('X B z c k D y U V x1 x2 x3')
C=4*c**3+27*k*k
C2=4*c**3+3*k*k
G=B*(B+6)**2-C/c**3
g=X**3-12*c*X**2+36*c*c*X+C
h=z**3+c*z+k
assert s.expand(g+c**3*G.subs(B,-X/c))==0
assert s.expand(s.discriminant(g,X)+3**5*C*C2)==0
assert s.expand(s.discriminant(h,z)+C)==0
u=-3*(X-4*c)
v=27*k
assert s.expand(v*v-u**3+108*c*c*u+540*c**3-27*g)==0
assert s.expand((27*k*k+20*c**3)**2-9*C*C2-256*c**6)==0
assert s.expand((9*k)**2+3*(-C)+12*c**3)==0
assert s.expand((27*k*k+20*c**3)**2+3*(-3*C*C2)-256*c**6)==0
assert s.expand((3*k)**2-3*C2+12*c**3)==0
m=x1-x3
lam=(x1-x2)/m
d12=x1*x1-x2*x2
d13=x1*x1-x3*x3
assert s.cancel((d12-lam*d13)/(lam*(1-lam))-m*m)==0
assert s.cancel((d13+m*m)**2/(4*m*m)-x1*x1)==0
h0=h.subs({c:-9,k:1})
g0=g.subs({c:-9,k:1})
def num_roots(p,f,w):
    return sum(f.subs(w,i)%p == 0 for i in range(p))
for p,n1,n2 in [(5,0,0),(11,1,3),(29,1,0),(13,0,0),(31,1,3)]:
    assert 6*(-9)*(4*(-9)**3+27)*(4*(-9)**3+3)%p
    assert num_roots(p,h0,z)==n1 and num_roots(p,g0,X)==n2
print("twist map, three uniform binary norms, unit-ratio recovery and Frobenius fixtures verified")
