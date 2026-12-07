from sympy import symbols, expand, Poly, discriminant


def main():
    c,d,A,T,t,V,alpha,beta,ell,m,N,W= symbols('c d A T t V alpha beta ell m N W')
    q=c*A**2*V**2+A*(d*T*t+m)*V+t*T*ell+N
    assert expand(Poly(discriminant(q,V),t).nth(2)-d**2*A**2*T**2)==0
    # Silent d, L=lambda*X_j. Include unrestricted first W derivatives
    # of the actual lower degree forms (affine in t, V at W=0).
    jm0,jm1,jm2,jn0,jn1,jn2 = symbols('jm0 jm1 jm2 jn0 jn1 jn2')
    v0 = -m/(2*c*A)
    qq = (c*A**2*V**2+A*(m+W*(jm0+jm1*t+jm2*V))*V
           +N+W*(jn0+jn1*t+jn2*V)+W*alpha*T*t**2)
    assert expand(Poly(qq.subs(V,v0),W,t).coeff_monomial(W*t**2)-alpha*T)==0
    print('PASS: exact quadratic leading discriminant and silent-jet mixed term')


if __name__ == '__main__':
    main()
