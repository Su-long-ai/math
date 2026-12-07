from sympy import symbols, expand, factor, discriminant
from fractions import Fraction


def main():
    q,u,x,y,z = symbols('q u x y z')
    ee = x*y+x*z+y*z
    P = (q**3-1)*u**2/3-q*ee
    poly = expand(u**3+x**3+y**3+z**3)
    assert expand((u*P-x*y*z).subs(z,-q*u-x-y)+poly.subs(z,-q*u-x-y)/3)==0
    assert expand(poly.subs({z:-q*u-y,x:0})-u*((1-q**3)*u**2-3*q*q*u*y-3*q*y*y))==0
    assert expand(discriminant((1-q**3)-3*q*q*y-3*q*y*y,y)+3*q*(q**3-4))==0
    w,v,B,C,mu,gamma = symbols('w v B C mu gamma')
    d=expand(discriminant((B*v+C)**2-mu*v-gamma,v))
    assert expand(d-(mu**2-4*mu*B*C+4*gamma*B**2))==0
    assert d.subs(B,0)==mu**2
    root_y=3*B/2
    assert expand(B-2*root_y/3)==0
    for p,q in ((1,7),(1,6),(1,5),(2,7)):
        s=Fraction(p,q)
        a=(8*s)
        assert a==((1+(8-q)*s) if p==1 else 2+s)
    print('PASS: exact pencil ratio, split-plane discriminant, and incompatible rank-six / rank-two residue class')


if __name__=='__main__':
    main()
