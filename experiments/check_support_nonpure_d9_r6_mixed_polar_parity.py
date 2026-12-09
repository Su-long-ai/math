import sympy as S

t, s = S.symbols("t s")
r, z, w = (t*t-1)**3, -3*(t*t-1)*t**6, 6*t**9
assert S.expand(4*z**3+3*r*w**2)==0
assert S.expand(w*w-(36*r**3+36*z*z+216*r*z+108*r*r-108*z+108*r+36))==0

p = S.symbols("p:2")
u = S.symbols("u:4")
v = S.symbols("v:5")
a, b, c = S.symbols("a b c")
pol = lambda a,x: sum(ci*x**i for i,ci in enumerate(a))
P,U,V = pol(p,s),pol(u,s),pol(v,s)
dr,dz,dw = t*P.subs(s,t*t),t*U.subs(s,t*t),V.subs(s,t*t)
dl = a*z+b*r+c
df = S.expand(12*z*z*dz+3*dr*w*w+6*r*w*dw)
f_s = 3*(s-1)**2*s*s*U+3*s**5*P+(s-1)**3*V
assert S.expand(df-36*t**9*f_s.subs(s,t*t))==0
M = -(72*z+216*r-108)
assert M.subs(t,0)==324
dq = S.expand(2*w*dw-w*dl-(2*36*z+216*r-108)*dz-(108*r*r+216*z+216*r+108)*dr)
A = S.linear_eq_to_matrix(S.Poly(df,t).all_coeffs()+S.Poly(dq,t).all_coeffs(),list(p+u+v+(a,b,c)))[0]
assert A.rank()==14

# The last candidate really differs: one anti-direction on the (4,1,1) residue.
r,z,w=t**4*(t*t-1),-3*t*t*(t*t-1)**3,6*t*(t*t-1)**4
assert S.expand(4*z**3+3*r*w*w)==0
assert S.expand(w*w-(36*r**3-20*z*z+60*r*z+12*z))==0
dl=a*z+b*r+c
df=S.expand(12*z*z*dz+3*dr*w*w+6*r*w*dw)
dq=S.expand(2*w*dw-w*dl-(-40*z+60*r+12)*dz-(108*r*r+60*z)*dr)
A=S.linear_eq_to_matrix(S.Poly(df,t).all_coeffs()+S.Poly(dq,t).all_coeffs(),list(p+u+v+(a,b,c)))[0]
assert A.rank()==13
print("PASS: mixed outer (3,3) anti-tangent vanishes, contrary to final (4,1,1)")
