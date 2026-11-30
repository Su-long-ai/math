#!/usr/bin/env python3
"""Exact symbolic checks for five-anchor conics and the genus-one limit."""
from sympy import Poly, Rational, Symbol, cancel, discriminant, expand, gcd

H, V, Q, U, mu, t, B, C, c, k, d0 = map(
    Symbol, ("H", "V", "Q", "U", "mu", "t", "B", "C", "c", "k", "d0")
)
D = -H**3 - 3*c*H**2 - (3*c*c+k)*H + d0
L = mu*H**2 + 2*c*H


def verify_symbolic():
    g3 = t-mu*(4*c+B)+3*c*mu**2
    P = mu**2*V**2 + (4*t-2*mu*(4*c+B))*V + 4*mu*(mu*(3*c*c+k)-C)
    J = t*V**2 - 2*mu*C*V - 4*mu**2*d0
    E = (mu**2*H+t)*(V+2*H)**2 - 2*mu*(2*L+B*H+C)*(V+2*H) - 4*mu**2*D
    assert expand(E-4*g3*H**2-H*P-J) == 0
    assert expand(E.subs(H,-V/2)+4*mu**2*D.subs(H,-V/2)) == 0
    G = -(mu**2*H+t)*D-L*L-(B*H+C)*L
    assert Poly(G,H).degree() == 3
    assert expand(Poly(G,H).nth(3)-g3) == 0
    t0 = mu*(4*c+B)-3*c*mu**2
    assert Poly(G.subs(t,t0),H).degree() <= 2
    R = 2*D/(3*U)
    F = Q*Q+(B*H+C)*Q+G
    assert cancel(F.subs(Q,L+R)/R-(R+2*L+B*H+C-Rational(3,2)*(mu**2*H+t)*U)) == 0


def verify_actual_genus_one():
    a,b,c0,e = (1,2,3,4)
    score = a**3+b**3-c0**3-e**3
    h = a+b-c0-e
    square = a*a+b*b-c0*c0-e*e
    v = 3*(a+b)-2*h
    assert (score,h,square,v) == (-82,-4,-20,17)
    dd = D.subs({c:c0,k:0,d0:score})
    LL = L.subs({c:c0,mu:1})
    tt = -Rational(20,9)
    F = expand(Q**2-(H+tt)*dd-LL**2)
    assert Poly(dd,H).is_irreducible and F.subs({H:h,Q:square}) == 0
    assert (expand(F.subs(Q,LL)).as_poly(H) % Poly(dd,H)).is_zero
    A = -Rational(188,9)
    P = V**2-Rational(296,9)*V+108
    J = 328-Rational(20,9)*V**2
    assert (A*H**2+P*H+J).subs({H:h,V:v}) == 0
    W = expand(P*P-4*A*J)
    assert Poly(W,V).degree() == 4 and discriminant(W,V) != 0
    assert gcd(Poly(W,V),Poly(W,V).diff()).degree() == 0
    print("real genus-one holdout; quartic discriminant =", discriminant(W,V))


if __name__ == "__main__":
    verify_symbolic()
    verify_actual_genus_one()
