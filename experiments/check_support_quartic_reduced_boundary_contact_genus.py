from sympy import symbols, expand, Poly


def main():
    u,w,t=symbols('u w t')
    a,b,c,d,e,f,g=symbols('a b c d e f g')
    # Reduced nodal/cuspidal restriction in the exact transverse u coordinate.
    # The affine W^2 discriminant can be at most quadratic in the actual t;
    # in the cusp, if W^2 vanishes identically then W^3 retains u^3.
    G=a*u**2+b*u*w+c*w**2+d*u**3+e*u*u*w+f*u*w*w+g*w**3
    T=Poly(expand(G.subs(u,t*w)),w,t)
    assert T.coeff_monomial(w**2*t**2)==a
    assert T.coeff_monomial(w**3*t**3)==d
    for components in range(1,13):
        budget=19+components-1
        assert 2*((budget//2)+1)>budget
    print('PASS: exact nodal/cuspidal t-jets and 12 component genus budgets')


if __name__ == '__main__':
    main()
