import sympy as sp

t = sp.symbols("t")

def P(x):
    return x**3

def Q2(u, v):
    return u*u + u*v + v*v

def phi(c, d):
    x, y = [sp.sympify(v) for v in c]
    z, w = [sp.sympify(v) for v in d]
    num = ((x-y)*Q2(z,w) - (z-w)*Q2(x,y)) * (P(z)-P(x))
    den = (z-x)*Q2(w,y) - (w-y)*Q2(z,x)
    assert sp.cancel(den.subs(t, 0) if den.has(t) else den) != 0
    return sp.cancel(num/den)

# Genuine hollow-C4 fixture.
edge = {
    "01": (-45, -5),
    "23": (-40, 30),
    "02": (-27, -3),
    "13": (-24, 18),
    "12": (-14, -42),
    "03": (-36, 40),
}

def score(pair):
    x, y = pair
    return sp.expand(P(y)-P(x))

d = {k: score(v) for k, v in edge.items()}

F1 = d["02"] - d["01"] - d["12"]
F2 = d["03"] - d["01"] - d["13"]
F3 = d["23"] - d["13"] + d["12"]
assert (F1, F2, F3) == (0, 0, 0)

delta1 = d["23"] - d["01"]
assert delta1 == 0

c02 = (edge["01"][0], edge["23"][0])
c13 = (edge["01"][1], edge["23"][1])
e02 = edge["02"]
e13 = edge["13"]

H0 = sp.cancel(
    phi(c02, e02) * phi(c13, e13)
    / (phi(c02, c13) * phi(e02, e13))
)
assert H0 == -sp.Rational(1036507437, 796843840)
assert H0 != 1

# Tangent T_int: vary only edge 02 internally while preserving its score to first order.
e02_t = (sp.Integer(-27) + t, sp.Integer(-3) + 81*t)

d02_t = score(e02_t)
assert sp.diff(d02_t, t).subs(t, 0) == 0

H_t = sp.cancel(
    phi(c02, e02_t) * phi(c13, e13)
    / (phi(c02, c13) * phi(e02_t, e13))
)
dH_int = sp.factor(sp.diff(H_t, t).subs(t, 0))
assert dH_int == -sp.Rational(24102628528351, 5855208536320)
assert dH_int != 0

# Since only d02 moves and its derivative is zero, all three K4 score constraints
# and delta1 have derivative zero on T_int.
assert sp.diff(d02_t - d["01"] - d["12"], t).subs(t, 0) == 0

# Tangent T_tr: change d23,d13,d03 at unit speed.
# At a chord score y^3-x^3, varying y by 1/(3*y^2) gives unit score derivative.
dy23 = sp.Rational(1, 3*30**2)
dy13 = sp.Rational(1, 3*18**2)
dy03 = sp.Rational(1, 3*40**2)

d23_t = score((edge["23"][0], sp.Integer(edge["23"][1]) + dy23*t))
d13_t = score((edge["13"][0], sp.Integer(edge["13"][1]) + dy13*t))
d03_t = score((edge["03"][0], sp.Integer(edge["03"][1]) + dy03*t))

assert sp.diff(d23_t, t).subs(t, 0) == 1
assert sp.diff(d13_t, t).subs(t, 0) == 1
assert sp.diff(d03_t, t).subs(t, 0) == 1

# K4 score constraints remain tangent.
assert sp.diff(d["02"] - d["01"] - d["12"], t).subs(t, 0) == 0
assert sp.diff(d03_t - d["01"] - d13_t, t).subs(t, 0) == 0
assert sp.diff(d23_t - d13_t + d["12"], t).subs(t, 0) == 0

ddelta_tr = sp.diff(d23_t - d["01"], t).subs(t, 0)
assert ddelta_tr == 1

print("H0 =", H0)
print("T_int: dDelta =", 0, "dH =", dH_int)
print("T_tr:  dDelta =", ddelta_tr)
print("PASS: rank d(Delta1,H_B09) = 2 on the hollow-C4 tangent space")
