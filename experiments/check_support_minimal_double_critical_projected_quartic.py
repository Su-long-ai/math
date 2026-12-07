from sympy import symbols, expand, factor, Poly, Rational, diff


def main():
    a,c,A,B,t = symbols('a c A B t')
    b=1+(c**3-a**3)/3
    s=a+b-c-1
    q=a*a+b*b-c*c-1
    R=(a*a+a*c+c*c)*(b*b+b+1)-12*(a-1)*(b-c)*(A*s*s+B*q)
    p=Poly(expand(R.subs({a:t*a,c:t*c})),t)
    quad=3*(a*a+a*c+c*c)+12*(A*(a-c)**2+B*(a*a-c*c))
    cubic=8*B*(c**3-a**3)-12*(a+c)*(A*(a-c)**2+B*(a*a-c*c))
    assert expand(p.nth(2)-quad)==0 and expand(p.nth(3)-cubic)==0
    gate=4*(3+12*(A+B))*(3+12*(A-B))-(3-24*A)**2
    AA=4*B**2/3-Rational(1,16)
    assert factor(gate.subs(A,AA))==0
    m=(8*B+3)/(8*B-3)
    assert factor(cubic.subs({a:1,c:m,A:AA})-288*B*(64*B**2+3)/(8*B-3)**3)==0
    assert cubic.subs({a:0,c:1,A:Rational(1,8),B:Rational(3,8)})==6
    assert cubic.subs({a:1,c:0,A:Rational(1,8),B:-Rational(3,8)})==6
    assert cubic.subs({a:0,c:1,A:-Rational(1,4),B:0})==3
    b=symbols('b')
    F=b**3-c**3-1
    Q=4*c*c*(b*b+b+1)-3*(b-c)*(b-c-1)**2
    J=diff(F,b)*diff(Q,c)-diff(F,c)*diff(Q,b)
    at={b:4,c:2}
    assert F.subs(at)%5==Q.subs(at)%5==0 and J.subs(at)%5==1
    print('PASS: actual rational-contact Taylor terms, all tangent exceptions, odd mod-5 contact')


if __name__=='__main__':
    main()
