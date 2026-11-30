#!/usr/bin/env python3
"""Integer regression for the ordered-q-row endpoint channels."""


def f(x, k):
    return x**3 + k*x


def a_channel(h, z, d, k):
    return f(z, k) - f(z-h, k) - d


def b_channel(h, z, d, k):
    return d*d + h*(h*(h*h+3*z*z+4*k)*(h*h+3*h*z+3*z*z+k)
                       -d*(2*h*h+3*h*z-3*z*z-4*k))


def quartic(z, w, k):
    return (z*z-z*w+w*w+k)**2 - 9*(3*z*z+k)*(z*z+z*w+w*w+k)


def main():
    for q in (5, 7, 11, 13):
        for k in range(-4, 5):
            for z in range(q):
                for w in range(q):
                    h = z+w
                    d = f(z, k)+f(w, k)
                    if h % q and d % q:
                        assert (d*d-b_channel(h,z,d,k)-h*h*quartic(z,w,k)) % q == 0
                        assert a_channel(h,z,d,k) % q == 0
    assert b_channel(2,1,-6,-4) == 36 and quartic(1,1,-4) == 0
    for q in (5, 7, 11):
        for k in range(-2, 3):
            for a in range(q):
                for b in range(q):
                    for c in range(q):
                        h, d = c-b, f(c,k)-f(b,k)
                        D = b*b+b*c+c*c
                        own = 4*d-(a-b)**3-(c-a)**3-4*k*h
                        ref = 4*d-(a+c)**3+(a+b)**3-4*k*h
                        assert own == 3*h*(D-a*a+a*(b+c))
                        assert ref == 3*h*(D-a*a-a*(b+c))

    d, q = -17843679, 5
    for x, y, u, v in ((21,42,261,9),(173,47,288,99)):
        h, top, bot, ell = x-y-u+v, x+u, y+v, x-u
        c_minus, c_plus = (x-y)*(u+y), (v-u)*(x+v)
        assert f(x,0)-f(y,0)-f(u,0)+f(v,0) == d
        assert a_channel(h,v,d,0) == -3*ell*c_minus
        assert a_channel(h,-y,d,0) == 3*ell*c_plus
        assert c_minus+c_plus == h*bot
        assert 2*(c_minus-c_plus) == top*top-bot*bot-h*h
        assert (d*d-b_channel(h,v,d,0)) % q == 0
        assert d*d != b_channel(h,v,d,0)
        L1, L2 = x-y, v-u
        C1, C2 = x+v, u+y
        assert 4*d-L1**3-L2**3 == 3*(L1*(x+y)**2+L2*(v+u)**2) != 0
        assert 4*d-C1**3+C2**3 == 3*(C1*(x-v)**2-C2*(u-y)**2) != 0
    print("locked-q endpoint channels: local quartics, real stripped codes, and false numeric lift verified")


if __name__ == "__main__":
    main()
