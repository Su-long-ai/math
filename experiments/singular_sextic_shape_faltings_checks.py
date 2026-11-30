#!/usr/bin/env python3
"""Exact resultant, absolute irreducibility and ramification certificate.

No numerical root estimates or assumed rational-point list enter this test.
The fixed plane polynomial is generated, not read from a cached CAS file.
"""

from sympy import (
    Poly, Rational as F, discriminant, factor, factor_list, fraction, gcd,
    resultant, symbols, total_degree,
)

s, a, R, v, lam, j, t = symbols('s a R v lam j t')
p = F(9, 4)*a-F(3, 2)
r = s+R
P = p*s+v
Q = -F(3, 4)*s*s+lam*s-v*(3*R*R+a*a*v)/(9*a*R)
L = -v*(3*R*R-a*a*v)**3/(81*a*R*R)
J = Poly(-P*r*r-3*a*Q*r-a*a*P*P/3, s)
N = Q*r**3+F(2, 3)*a*P*P*r*r+a*a*P*Q*r+a**3*(Q*Q-F(2, 27)*P**3)
T = s*s+(F(1, 8)+F(2, 3)*J.nth(2))*s+F(2, 3)*J.nth(1)
E = Poly(N+F(3, 4)*s*(T-s/4)**2+(16*j-1)*s**3/64-L, s)


def same_up_to_constant(f, g):
    unit = factor(f/g)
    assert unit.is_Rational and unit != 0


def get_equations():
    lvalue = -(36*R*a-12*R+27*a**4-72*a**3+66*a*a-24*a
               +16*v+3)/(16*(3*a-1))
    assert factor(E.nth(4).subs(lam, lvalue)) == 0
    assert factor(E.nth(3).diff(j)) == F(1,4)
    polys = []
    for k in (2, 1):
        num = fraction(factor(E.nth(k).subs(lam, lvalue).subs(v, R*t)))[0]
        # Removing R=0 factors is justified by the previously proved Gamma cut.
        poly = Poly(num, R)
        remove = min(k[0] for k, co in poly.terms())
        po = Poly(poly.as_expr()/R**remove, R, t, a)
        polys.append(po.primitive()[1].as_expr())
    assert [Poly(f, R).degree() for f in polys] == [3,3]
    same_up_to_constant(
        Poly(polys[0],R).nth(0), a**4*(a-1)**4*(3*a-1)**4)
    return polys


def check_exceptional_factors(F2,F1):
    sa = F2.subs(a,1)
    sb = F1.subs(a,1)
    AA = 6*R*t-36*R+4*t*t+21*t
    BB = 9*R*R*t-108*R*R+12*R*t*t+72*R*t+4*t**3-12*t*t
    same_up_to_constant(sa, R*R*t*AA)
    same_up_to_constant(sb, R*t*BB)
    same_up_to_constant(resultant(AA,BB,R), t*t*(16*t*t-27*t+36))
    assert discriminant(16*t*t-27*t+36, t) < 0

    tval = (9*a*a-12*a+3)/(4*a)
    common = -4*R+3*a**3-4*a*a+a
    L2 = -10*R*a+2*R+3*a**4-3*a**3
    L1 = -11*R*a+3*R+6*a**4-8*a**3+2*a*a
    same_up_to_constant(
        F2.subs(t,tval), (a-1)*(3*a-1)**2*common**2*L2/a)
    same_up_to_constant(
        F1.subs(t,tval), (a-1)*(3*a-1)**2*common**2*L1/a)
    assert factor((3*R*R-a*a*R*tval).subs(R,(3*a**3-4*a*a+a)/4)) == 0
    same_up_to_constant(resultant(L2,L1,R),
                        a*a*(a-1)*(27*a*a-23*a+4))
    assert discriminant(27*a*a-23*a+4, a) == 97


def get_shape(F2,F1):
    res = resultant(F2,F1,R)
    fact = factor_list(res, a, t)[1]
    expected = [(a-1,3),(3*a-1,6),(t,1),(a,11),
                (-9*a*a+4*a*t+12*a-3,4)]
    for f,e in expected:
        matches = [(g,m) for g,m in fact if factor(g/f).is_Rational]
        assert len(matches)==1 and matches[0][1]==e
        fact.remove(matches[0])
    assert len(fact)==1 and fact[0][1]==1
    psi = fact[0][0]
    lc = 524288*a**6*(2*a-1)*(3*a-1)**3*(3*a*a+9*a+4)
    if factor(Poly(psi,t).LC()/lc) == -1:
        psi = -psi
    assert factor(Poly(psi,t).LC()-lc) == 0
    assert total_degree(psi) == 22 and Poly(psi,t).degree()==10
    return psi


def mod_pow(base, e, mod):
    r = Poly(1, t, modulus=211)
    while e:
        if e & 1:
            r = (r*base).rem(mod)
        base = (base*base).rem(mod)
        e >>= 1
    return r


def absolute_irreducibility(psi):
    pp = Poly(psi,a,t,modulus=211)
    assert pp.total_degree()==22
    co = [Poly(c,a,modulus=211) for c in Poly(psi,t).all_coeffs()]
    common = co[0]
    for c in co[1:]:
        common = gcd(common,c)
    assert common.degree()==0  # no vertical factor modulo 211
    mod = Poly(psi.subs(a,3),t,modulus=211).monic()
    expected = t**10+18*t**9+100*t**8-13*t**7-53*t**6-40*t**5 \
               +t**4-9*t**3-16*t*t-26*t-34
    assert mod.as_expr()==expected
    T0 = Poly(t,t,modulus=211)
    x = T0
    for k in range(1,11):
        x = mod_pow(x,211,mod)
        if k in (2,5):
            assert gcd(x-T0,mod).degree()==0
    assert x==T0              # exact Rabin irreducibility test for degree ten
    assert int(psi.subs({a:1,t:3}))%211 == 0
    assert int(psi.diff(a).subs({a:1,t:3}))%211 == 76
    assert int(psi.diff(t).subs({a:1,t:3}))%211 == 187


def ramification(psi):
    D = discriminant(psi,t)
    Dfac = factor_list(D,a)[1]
    assert sorted((Poly(g,a).degree(),m) for g,m in Dfac) \
           == [(1,34),(1,72),(1,72),(32,1),(34,2)]
    B, = [g for g,m in Dfac if Poly(g,a).degree()==32 and m==1]
    assert Poly(gcd(B,B.diff(a)),a).degree()==0
    assert Poly(gcd(B,Poly(psi,t).LC()),a).degree()==0
    assert Poly(gcd(B,Poly(D,a).exquo(Poly(B,a)).as_expr()),a).degree()==0
    return Poly(B,a).degree()


if __name__=='__main__':
    F2,F1 = get_equations()
    check_exceptional_factors(F2,F1)
    psi = get_shape(F2,F1)
    absolute_irreducibility(psi)
    d = ramification(psi)
    assert d==32
    print('degree-22 shape absolute irreducibility, 32 simple finite branches, genus at least 7: PASS')
