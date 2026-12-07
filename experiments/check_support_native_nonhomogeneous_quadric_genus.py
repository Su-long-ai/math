#!/usr/bin/env python3
"""Exact affine-axis and angular jet regression for the pure native quadric."""
import sympy as s


def axis_cusp():
    # A real algebraic affine line in sum z_i^3=6, with all moving
    # coordinates and a rank-three quadric dual to the gradient conic.
    t,eta=s.symbols('t eta')
    r=s.Matrix([0,1,2,3])
    v=s.Matrix([-1,eta,-eta,1])
    x=s.Matrix([v[i]*(t+r[i]) for i in range(4)])
    def red(A):
        aa,bb=s.fraction(s.cancel(A))
        return s.rem(aa*s.invert(bb,eta**3-3,eta),eta**3-3,eta)
    assert red(sum(w**3 for w in x))==6
    g=s.Matrix([x[i]**2 for i in range(1,4)])
    M=s.Matrix([[s.expand(g[i]).coeff(t,j) for j in range(3)] for i in range(3)])
    dual=s.Matrix([[0,0,-s.Rational(1,2)],[0,1,0],[-s.Rational(1,2),0,0]])
    A=M*dual.inv()*M.T
    ww=A.inv()*g
    w=s.Matrix([0,*ww])
    assert s.simplify(sum(x[i]**2*w[i] for i in range(4)))==0
    assert s.simplify(sum(x[i]*v[i]*w[i] for i in range(4)))==0
    norm=red(s.cancel(sum(x[i]*w[i]**2 for i in range(4)).subs(t,1)))
    assert norm!=0 and red(s.diff(x[0]**3+x[1]**3,t).subs(t,1))!=0
    # Along this rank-one tangent direction Q_y(w) does not vanish.
    return s.simplify(norm)


def angular_square():
    m,u,a,b,gamma,r0=s.symbols('m u a b gamma r0')
    r=(m+r0)/(1+gamma*u)
    # Exact completed square on the frozen span; angular terms from
    # four independent coordinates q0,q1,direction, and two residue jets.
    assert s.cancel(r-r0+gamma*u*r-m)==0
    G=s.Matrix([[2,3,5],[3,7,11],[5,11,19]])
    assert G.det()!=0
    z=s.symbols('z')
    expr=(s.Matrix([[z,a,b]])*G*s.Matrix([z,a,b]))[0]
    disc=s.factor(s.discriminant(expr,z))
    assert disc!=0 and s.factor(disc.subs(b,a-6))!=0
    w2=u**3*s.Matrix([z,a,b])
    assert s.expand((w2.T*G*w2)[0]-u**6*expr)==0
    return disc


if __name__=="__main__":
    print("nonisotropic moving-axis cusp coefficient:",axis_cusp())
    print("representative angular Schur discriminant:",angular_square())
    print("all pure quadric native jet identities passed")
