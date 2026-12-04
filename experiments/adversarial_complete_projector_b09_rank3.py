from fractions import Fraction as Q
import sympy as sp

tau = sp.symbols("tau")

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
    "x": sp.Rational(-8), "y": sp.Rational(-6),
    "X": sp.Rational(5), "Y": sp.Rational(8),
    "z": sp.Rational(-7), "w": sp.Rational(-4),
    "Z": sp.Rational(-3), "W": sp.Rational(7),
}

def obs(vals):
    x,y,X,Y,z,w,Z,W = [vals[k] for k in ("x","y","X","Y","z","w","Z","W")]
    mE = (X-Y) - (x-y)
    QE = (X**2-Y**2) - (x**2-y**2)
    mF = (Z-W) - (z-w)
    QF = (Z**2-W**2) - (z**2-w**2)
    rhoE = sp.cancel(QE/mE)
    rhoF = sp.cancel(QF/mF)
    s = sp.cancel((rhoE-rhoF)/(mE-mF))
    C1 = sp.expand(mE*mF*(mE-mF))
    H = sp.cancel(phi((x,y),(X,Y))*phi((z,w),(Z,W)) /
                  (phi((x,y),(z,w))*phi((X,Y),(Z,W))))
    DE = (X**3-Y**3) - (x**3-y**3)
    DF = (Z**3-W**3) - (z**3-w**3)
    return C1, s, H, DE, DF

def tangent(changes):
    vals = dict(base)
    for k,v in changes.items():
        vals[k] = vals[k] + v*tau
    C1,s,H,DE,DF = obs(vals)
    assert sp.diff(DE,tau).subs(tau,0) == 0
    assert sp.diff(DF,tau).subs(tau,0) == 0
    return [
        sp.cancel(sp.diff(C1,tau).subs(tau,0)),
        sp.cancel(sp.diff(s,tau).subs(tau,0)),
        sp.cancel(sp.diff(H,tau).subs(tau,0)),
    ]

C1,s,H,DE,DF = obs(base)
assert C1 == 42
assert s == sp.Rational(66,7)
assert H == -sp.Rational(3720031,19570)
assert DE == DF == -91

T1 = tangent({"x": sp.Rational(1), "X": sp.Rational(64,25)})
T2 = tangent({"z": sp.Rational(1), "Z": sp.Rational(49,9)})
T3 = tangent({"y": sp.Rational(1), "X": -sp.Rational(36,25)})

M = sp.Matrix.hstack(sp.Matrix(T1), sp.Matrix(T2), sp.Matrix(T3))
det = sp.factor(M.det())

expected = sp.Rational(
    578870439544646830697,
    1837547793382392,
)
assert det == expected
assert det != 0

print("C1 =", C1)
print("s =", s)
print("H =", H)
print("T1 =", T1)
print("T2 =", T2)
print("T3 =", T3)
print("det =", det)
print("PASS: rank d(C1,s,H_B09) = 3 on the clean fixed-level fixture")
