#!/usr/bin/env python3
"""Exact calibration and affine-span tests at a degree-nine branch."""

import sympy as S


def check():
    u,y=S.symbols('u y')
    Sv=u**3+2*u+1
    Zv=u**4-u+3
    Wv=u**3+2*u+1
    Vv=u*u*(u-1)
    V=lambda f: 2*y*f.diff(u)+Wv.diff(u)*f.diff(y)
    for f in (Sv,Zv):
        assert S.expand(V(f)-2*y*f.diff(u))==0
    t=Vv*y
    assert S.expand(S.expand(V(t)).subs(y**2,Wv)-(2*Wv*Vv.diff(u)+Vv*Wv.diff(u)))==0
    at0=lambda Y:S.Matrix([V(f).subs({u:0,y:Y}) for f in (Sv,Zv,t)])
    vplus,vminus=at0(1),at0(-1)
    assert vplus and vminus and vplus+vminus==S.zeros(3,1)

    # At a common V,W zero there is only one branch and all derivatives vanish.
    Vv=u*(u-1)*(u+2)
    Wv=u*(u-3)*(u+1)
    t=Vv*y
    assert all(V(f).subs({u:0,y:0})==0 for f in (Sv,Zv,t))

    # For an affine span containing zero, the common log value must be zero.
    x,y,z,w,c=S.symbols('x y z w c')
    V0=S.Matrix([x,y])
    vel1=S.Matrix([z,w])
    vel2=-vel1
    value=lambda v:S.det(S.Matrix.hstack(V0,v))
    assert S.expand((value(vel1)+value(vel2))/2)==0
    # An ordinary transverse node can instead share a nonzero log value.
    V0=S.Matrix([1,-1])
    assert value(S.Matrix([1,0]))==value(S.Matrix([0,1]))==1
    print('calibrated affine velocities, common-root ramification and transverse control: PASS')


if __name__=='__main__':
    check()
