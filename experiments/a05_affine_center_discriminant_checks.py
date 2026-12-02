"""Regression for the affine-center discriminant obstruction polynomial."""

from itertools import product


def source_coords(x, y, z, w):
    S = x+y+z+w
    h = x-y-z+w
    T = x*x+y*y+z*z+w*w
    q = x*x-y*y-z*z+w*w
    t = x**3-y**3-z**3+w**3
    return S,h,T,q,t


def obstruction_coeffs(S,h,T,q):
    E=3*S*S-6*T+h*h
    # P(u)=c2*u^2+c1*u+c0
    return 88*q, 3*h*E+80*S*q, 2*S*h*E+8*q*(2*S*S-3*T)


def run():
    # q != 0: leading coefficient is nonzero.
    for roots in product(range(1,9), repeat=4):
        if len(set(roots))<4:
            continue
        S,h,T,q,t=source_coords(*roots)
        c2,c1,c0=obstruction_coeffs(S,h,T,q)
        if q:
            assert c2 != 0
        else:
            # q=0, genuine four-distinctness forces h != 0 and E > 0.
            E=3*S*S-6*T+h*h
            assert h != 0
            assert E > 0
            assert c1 == 3*h*E
            assert c0 == 2*S*h*E
            assert (c2,c1,c0) != (0,0,0)
    print("A05 affine-center discriminant obstruction PASS")

if __name__ == "__main__":
    run()
