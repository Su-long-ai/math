from itertools import product
from sympy import symbols, expand, Matrix, Rational


def main():
    x,y,z=symbols('x y z')
    for s1,s2,s3 in product((-1,1), repeat=3):
        a,b,c=1,1,1
        alpha,beta,gamma=2*s1,2*s2,2*s3
        H=a*(y*z)**2+b*(x*z)**2+c*(x*y)**2+x*y*z*(alpha*x+beta*y+gamma*z)
        gram=Matrix([[1,s3,s2],[s3,1,s1],[s2,s1,1]])
        assert (gram.rank()==1)==(s1*s2*s3==1)
        tangent=-Rational(gamma,2)
        assert (expand(H.subs({z:1,y:tangent*x})).coeff(x,3)==0)==(s1*s2*s3==1)
    for counts in product(range(4),repeat=3):
        if sum(counts)==9:
            assert counts==(3,3,3)
    print('PASS: exact signed square or cubic cusp, maximal overlap combinatorics')


if __name__=='__main__':
    main()
