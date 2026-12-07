from sympy import symbols, expand, Poly


def main():
    u,v,s,t = symbols('u v s t')
    li,lj,a,e,rs,rt,bu,c = symbols('li lj a e rs rt bu c')
    Z = 2*u*v+li*u+lj*v
    D = 4*a*u*(rt*s+rs*t)-2*a*lj*s*t+e*u*v+bu*u+e*lj*v/2+2*a*lj*(rt*s+rs*t)+c
    U = u+lj/2
    A = li*lj/2
    B = -4*a*(s-rs)*(t-rt)+(e+4*A)*v+bu+4*a*rs*rt+2*A*li
    G = c-bu*lj/2-A**2
    assert expand(Z**2-(D-4*a*u*s*t) - (U**2*(2*v+li)**2-U*B-G))==0
    # The two true graph charts' affine branch roots and first-order t penalties.
    x, A0, W, V0 = symbols('x A0 W V0')
    d,bv,bt = symbols('d bv bt')
    DD = 4*a*u*(rt*s+rs*t)+d*s*t+e*u*v+W*(bu*u+bv*v+2*a*lj*rt*s+bt*t)+c*W**2
    transient = expand(DD.subs({u: W*V0,v:A0,s:x*W,t:1})-4*a*V0*x*W)
    assert expand(Poly(transient,W,x).coeff_monomial(W*x))==d-4*a*V0
    jet = expand(Poly(transient,W,x).coeff_monomial(W).subs(V0,-lj/2))
    assert expand(jet-(A0*(bv-e*lj/2)+bt-2*a*lj*rs))==0
    print('PASS: literal asymmetric true graph penalties and exact shifted integer divisor identity')


if __name__ == '__main__':
    main()
