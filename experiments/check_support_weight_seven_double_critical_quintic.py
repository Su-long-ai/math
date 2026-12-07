from sympy import symbols, expand, Poly, factor


def main():
    a,c,A,B,H,U,t=symbols('a c A B H U t')
    b=1+(c**3-a**3)/3
    s=a+b-c-1
    q=a*a+b*b-c*c-1
    G=a**3-c**3
    R=U*s*(a*a+a*c+c*c)*(b*b+b+1)-12*(a-1)*(b-c)*(A*s**3+B*s*q+H*G)
    T=[Poly(expand(R.subs(o)),t) for o in ({a:0,c:t},{a:t,c:0})]
    assert factor(T[0].nth(3)+3*(4*A-4*B+4*H+U))==0
    assert factor(T[1].nth(3)-3*(4*A+4*B+4*H+U))==0
    C={B:0,U:-4*(A+H)}
    assert factor(T[0].nth(4).subs(C)-12*(A+H))==0
    assert factor(T[1].nth(4).subs(C)+12*(A+H))==0
    assert factor(T[0].nth(5).subs({B:0,U:0,H:-A})-12*A)==0
    assert factor(T[1].nth(5).subs({B:0,U:0,H:-A})+12*A)==0
    r=symbols('r')
    cyc=Poly(r*r+r+1,r)
    assert Poly((r-1)**3-3*(2*r+1),r).rem(cyc).is_zero
    assert Poly((r-1)*(r*r-1)-3,r).rem(cyc).is_zero
    print('PASS: all exact contact jets through degree five and no-coordinate primitive tests')


if __name__=='__main__':
    main()
