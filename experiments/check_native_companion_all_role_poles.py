"""Exact polynomial checks for the complementary/identical native ports."""
import sympy as s

a, v, x, y1, y2, k, r, J, D, G, A, e = s.symbols(
    "a v x y1 y2 k r J D G A e")
Q = lambda u, w: u*u+u*w+w*w+k
P = lambda u: u**3+k*u
C = lambda y: (a-x)*Q(v,y)-(v-y)*Q(a,x)
deg2 = lambda f: sum(c*a**i*v**j for (i,j),c in s.Poly(f,a,v).terms() if i+j==2)
deg3 = lambda f: sum(c*a**i*v**j for (i,j),c in s.Poly(f,a,v).terms() if i+j==3)
assert s.expand(deg3(C(y1))-a*v*(v-a)) == 0
assert s.expand(deg2(C(y2)-C(y1))-(y2-y1)*a*(a+v)) == 0
assert s.expand(C(y1).subs(a,x)+(v-y1)*(3*x*x+k)) == 0
assert s.expand(C(y1).subs(v,y1)-(a-x)*(3*y1*y1+k)) == 0

yi = y1
ji = x-yi
Ai = Q(x,yi)/ji
g = ji*Q(x,yi)
rest = (ji*ji*Q(a,v)-g*(a-v)).subs(a,x)
assert s.cancel(rest-ji**2*(v-yi)*(v+x+yi+Ai)) == 0
assert s.cancel(x+yi+Ai-(2*x*x+x*yi+k)/(x-yi)) == 0
assert s.cancel(s.diff(x+yi+Ai,yi)-(3*x*x+k)/(x-yi)**2) == 0
assert s.factor(Q(x,y1)-Q(x,y2)) == (y1-y2)*(x+y1+y2)

raw = (a-v)*(G-P(a)+P(v))/(J-(a-v))
corr = s.limit((raw-P(a))/a**2,a,s.oo)
assert corr == J
assert s.cancel(r*(G-D)/(J-r) - (D-G)*(1+J/(r-J))) == 0
next_term = s.cancel((A*r*r+e*r-G)*J/(r-J)-J*A*r)
assert s.degree(s.fraction(next_term)[0],r) <= s.degree(s.fraction(next_term)[1],r)

w = s.symbols("w")
mod = w*w+w+1
red = lambda f: s.rem(s.expand(f),mod,w)
assert red((1-w)**2+3*w) == 0
assert red((1-w)**6+27) == 0
for w1,w2,sgn in [(w,w,-1),(w,w*w,1),(w*w,w,1),(w*w,w*w,-1)]:
    ell = -w2*w1*w1
    assert red(ell**3+1) == 0
    assert red(ell**2*w2-w1) == 0
    assert red(ell*(1-w2)-sgn*(1-w1)) == 0
print("native ports: cubic/quadratic coefficients, both unary specializations, common-chord ratio, and four primitive resonance orientations OK")
