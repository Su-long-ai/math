"""Genuine fixed-cubic finite obstruction to lifting the own first digit."""

p, q, k = 5, 11, 488075
i, j = 1, 2
first = (2216, 3006, 2612, 3457)
second = (1376, 1091, 617, 1762)
f = lambda x: x**3+k*x
deriv = lambda x: 3*x*x+k

assert len(set(first+second)) == 8 and min(first+second) > 0
assert len({0, deriv(i)%p, deriv(j)%p}) == 3


def extract(quad):
    a,b,c,d = quad
    assert a%p == b%p == i and c%p == d%p == j
    assert len({0, a%q, b%q}) == 3
    assert all(x%p==0 and x%p**2 for x in (b-a, d-c))
    assert all(x%q==0 and x%q**2 for x in (c-a, d-b))
    assert len({0, deriv(a)%q, deriv(b)%q}) == 3
    A,B = a+d,b+c
    t,s = b-c,d-a
    w = A-B
    E = s*s-t*t+w*B
    D = f(a)+f(d)-f(b)-f(c)
    assert all(x%(p*q)==0 for x in (w,E,D))
    assert 4*D==w*(w*w+3*t*t+4*k)+3*A*E
    omega, eps, dd = w//(p*q), E//(p*q), D//(p*q)
    assert (3*(i+j)*eps + (3*(i-j)**2+4*k)*omega -4*dd)%p == 0
    return D,w,E,a*a+d*d-b*b-c*c,(b-a)*(c-a)*(d-b)*(d-c),(deriv(a)%q,deriv(b)%q)


D,w,E,Q,R,ds = extract(first)
Dp,wp,Ep,Qp,Rp,dsp = extract(second)
assert D == Dp == 7240133670
assert (w,wp,E,Ep) == (55,1430,1693835,2366760)
assert Q != Qp and len(set(ds+dsp)) == 4
assert (R,Rp) == (119221759800,166193732925)
assert wp-w == p**3*q
assert Ep-E == p**2*q*2447 and 2447%p
assert (w//(p*q)-wp//(p*q)) % p == 0
assert (E//(p*q)-Ep//(p*q)) % p == 0

print("PASS: true own-digit lock and genuine failure of the closure-only next lift")
