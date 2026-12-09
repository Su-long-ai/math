"""Exact characteristic-zero D9 r6/index2 result: the entire C0=0 branch.
Run: python3 experiments/check_support_degree_nine_r6_index2_zero_C0.py
"""
import sympy as S

s, p, q, b, h, v, m, z = S.symbols("s p q b h v m z")
def num(a):
    return S.fraction(S.factor(a))[0]
def den(a):
    return S.fraction(S.factor(a))[1]
def eq(a, b):
    assert S.cancel(a-b) == 0, (a,b)

# Scale by Delta=12*d_old+eta. m=1/Delta, v=m**3, h=eta/Delta.
d = (1-h)/12
r = s**3+p*s+q
Z = (-3*r+b)*s-h*r/4
norm = S.Poly(S.resultant(r,z-S.rem(Z,r,s),s),z)
eq(norm.as_expr(), z**3+b**2*p*z+b**3*q)
k, l = norm.nth(1), -norm.nth(0)
W2, rem = S.div(4*(l-Z**3-k*Z)-v*r**3-4*m*k*r,108*r,s)
assert rem == 0 and S.Poly(W2,s).LC() == 1
Q = s**4
for i in range(3,-1,-1):
    Q += S.factor(S.Poly(W2-(s-d)*Q**2,s).nth(5+i)/2)*s**i
F = S.Poly(W2-(s-d)*Q**2,s)
assert F.degree() == 4
eq(F.nth(4).diff(q), S.Rational(1,192))
q0 = S.solve(F.nth(4),q)[0]
g = [S.factor(F.nth(i).subs(q,q0)) for i in range(4)]
assert all(den(a).is_number for a in g)
eq(S.cancel(S.Poly(g[2],b).nth(2)/S.Poly(g[3],b).nth(2)), h/12)
N = S.Poly(S.factor(g[2]-(h/12)*g[3]),b)
L = (1024*h-2304)*v-4*h+3
K = (131072*v**2-7168*v-10)*h+1152*v+9
assert N.degree() == 1
eq(N.nth(1),-h*L/1990656)

# Standard B-pivot. No dropped denominators off hL=0.
b0 = S.cancel(-N.nth(0)/N.nth(1))
gsub = [S.factor(g[i].subs(b,b0)) for i in [3,1,0]]
for A in gsub:
    assert all(S.cancel(f/h).is_number or S.cancel(f/L).is_number
               for f,e in S.factor_list(den(A))[1])
f3,f1,f0 = [num(a) for a in gsub]
assert [S.degree(g,p) for g in [f3,f1,f0]] == [2,3,3]
eq(S.Poly(f3,p).LC()/K**2, S.Poly(f3,p).LC().subs({h:0,v:0})/81)
assert S.Poly(f3,p).LC().subs({h:0,v:0}) != 0
R1 = S.resultant(f3,f1,p)
R = S.cancel(R1/(v*h**4*L**4*K**2))
assert den(R).is_number and S.degree(R,v) == 10
assert S.gcd_list(S.Poly(R,v).all_coeffs()).is_number
R2_special_input = [g.subs(h,2) for g in [f3,f1,f0]]
assert S.degree(R.subs(h,2),v) == 10
assert [S.degree(g,p) for g in R2_special_input] == [2,3,3]
assert S.degree(f0,m) == S.degree(R2_special_input[2],m) == 1
A = S.resultant(R2_special_input[2],m**3-v,m)
assert S.degree(A,p) == 9  # Generic degree <=9: exactly preserved in specialization.
Dspec = S.resultant(R2_special_input[0],A,p)
assert S.gcd(S.Poly(R.subs(h,2),v),S.Poly(Dspec,v)).degree() == 0

# B-pivot active but its induced p slope K vanishes.
Kh, Kc = S.Poly(K,h).nth(1), S.Poly(K,h).nth(0)
assert S.gcd(Kh,Kc) == 1
h0 = -Kc/Kh
a0, a1 = [S.fraction(S.cancel(g.subs(h,h0)))[0] for g in [f3,f1]]
assert [S.degree(a,p) for a in [a0,a1]] == [1,2]
assert S.gcd_list(S.Poly(a0,p).all_coeffs()).is_number
assert S.degree(S.resultant(a0,a1,p),v) == 40

# Actual B-pivot vanishes (h!=0). Each p then finite, and B has fixed
# quadratic leading coefficient nonzero on every admitted h.
L_v,L_c = S.Poly(L,v).nth(1),S.Poly(L,v).nth(0)
assert S.gcd(L_v,L_c) == 1
v0 = -L_c/L_v
C = S.fraction(S.cancel(N.nth(0).subs(v,v0)))[0]
assert S.degree(C,p) == 1 and S.gcd_list(S.Poly(C,p).all_coeffs()) == 1
C_p = S.Poly(C,p).LC()
p0 = S.solve(C,p)[0]
a0,a1 = [num(S.cancel(g[i].subs(v,v0).subs(p,p0))) for i in [3,1]]
# Content/pivot normalization can differ by rational constants.
assert S.degree(a0,b) == S.degree(a1,b) == 2
lc = S.Poly(a0,b).LC()
assert S.rem((L_v*C_p)**3,lc,h) == 0
assert S.degree(S.resultant(a0,a1,b),h) == 28
print("PASS: D9 index2 C0=0; full-deg10 regular coprime test, K=0 res40, L=0 res28.")
