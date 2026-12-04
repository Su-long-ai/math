#!/usr/bin/env python3
"""
Exact characteristic-zero regression for the heavy-strip fixed-score-row
projector/B09 rank-3 obstruction.

Two records E,F have the SAME first constituent cubic chord score (-91)
and the SAME second constituent cubic chord score (-152), hence the same
exact record level (-61).  All eight roots are distinct.

We differentiate (C1, secant s, literal B09 checkerboard H) along the four
independent tangent directions which keep EACH constituent chord score
fixed.  Every 3x3 minor is nonzero.
"""

import sympy as sp

t = sp.symbols("t")

def P(x):
    return x**3

def Q2(u, v):
    return u*u + u*v + v*v

def phi(c1, c2):
    x, y = c1
    z, w = c2
    num = ((x-y)*Q2(z,w) - (z-w)*Q2(x,y)) * (P(z)-P(x))
    den = (z-x)*Q2(w,y) - (w-y)*Q2(z,x)
    return sp.cancel(num/den)

base = {
    "x": sp.Rational(-6), "y": sp.Rational(-5),
    "X": sp.Rational(-3), "Y": sp.Rational(5),
    "z": sp.Rational(-4), "w": sp.Rational(3),
    "Z": sp.Rational(4),  "W": sp.Rational(6),
}

def observables(vals):
    x,y,X,Y,z,w,Z,W = [vals[k] for k in ("x","y","X","Y","z","w","Z","W")]

    score_E0 = P(x)-P(y)
    score_E1 = P(X)-P(Y)
    score_F0 = P(z)-P(w)
    score_F1 = P(Z)-P(W)

    mE = (X-Y) - (x-y)
    QE = (X**2-Y**2) - (x**2-y**2)
    mF = (Z-W) - (z-w)
    QF = (Z**2-W**2) - (z**2-w**2)

    rhoE = sp.cancel(QE/mE)
    rhoF = sp.cancel(QF/mF)
    s = sp.cancel((rhoE-rhoF)/(mE-mF))
    C1 = sp.expand(mE*mF*(mE-mF))

    H = sp.cancel(
        phi((x,y),(X,Y))*phi((z,w),(Z,W))
        /
        (phi((x,y),(z,w))*phi((X,Y),(Z,W)))
    )

    return C1, s, H, (score_E0, score_E1, score_F0, score_F1)

def tangent(changes):
    vals = dict(base)
    for k, v in changes.items():
        vals[k] += v*t

    C1, s, H, scores = observables(vals)

    # Each constituent chord score is fixed to first order.
    for score in scores:
        assert sp.diff(score, t).subs(t, 0) == 0

    return sp.Matrix([
        sp.cancel(sp.diff(C1,t).subs(t,0)),
        sp.cancel(sp.diff(s,t).subs(t,0)),
        sp.cancel(sp.diff(H,t).subs(t,0)),
    ])

C1, s, H, scores = observables(base)

assert scores == (-91, -152, -91, -152)
assert scores[1]-scores[0] == scores[3]-scores[2] == -61
assert len(set(base.values())) == 8
assert C1 == 420
assert s == -sp.Rational(27,35)
assert H == sp.Rational(2152524,868205)

# One tangent for each of the four constituent chords.
# For a cubic difference a^3-b^3, score preservation is
# a^2 da = b^2 db.
Txy = tangent({"x": 1, "y": sp.Rational(36,25)})
TXY = tangent({"X": 1, "Y": sp.Rational(9,25)})
Tzw = tangent({"z": 1, "w": sp.Rational(16,9)})
TZW = tangent({"Z": 1, "W": sp.Rational(4,9)})

M = sp.Matrix.hstack(Txy, TXY, Tzw, TZW)

minors = []
for cols in ((0,1,2),(0,1,3),(0,2,3),(1,2,3)):
    det = sp.factor(M[:, cols].det())
    minors.append(det)
    assert det != 0

expected = [
    sp.Rational(59930763953173,10540551328125),
    sp.Rational(2231359732493,2951354371875),
    -sp.Rational(4244790222941,2059924888125),
    -sp.Rational(106249147979756,10299624440625),
]
assert minors == expected

# Explicit live B09 denominator checks at the base point.
def phi_num_den(c1, c2):
    x,y = c1
    z,w = c2
    num = sp.expand(((x-y)*Q2(z,w) - (z-w)*Q2(x,y)) * (P(z)-P(x)))
    den = sp.expand((z-x)*Q2(w,y) - (w-y)*Q2(z,x))
    return num, den

for c1,c2 in [
    ((-6,-5),(-3,5)),
    ((-4,3),(4,6)),
    ((-6,-5),(-4,3)),
    ((-3,5),(4,6)),
]:
    num, den = phi_num_den(c1,c2)
    assert num != 0
    assert den != 0

print("scores =", scores)
print("level =", scores[1]-scores[0])
print("C1 =", C1)
print("s =", s)
print("H =", H)
print("Txy =", list(Txy))
print("TXY =", list(TXY))
print("Tzw =", list(Tzw))
print("TZW =", list(TZW))
print("minors =", minors)
print("PASS: rank d(C1,s,H_B09)=3 even with all four constituent chord scores fixed")
