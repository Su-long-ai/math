from sympy import Symbol, symbols, expand, Poly, diff


def jet_identity():
    W, t, a0, a2 = symbols("W t a0 a2")
    X1, X2, X3, X4 = symbols("X1 X2 X3 X4")
    v0, v10, v11, z1 = symbols("v0 v10 v11 z1")
    slots = [X1, X2, X3, X4, W]
    C = symbols("c0:15")
    mons = [x*y for i,x in enumerate(slots) for y in slots[i:]]
    D = sum(c*m for c,m in zip(C, mons))
    pullback = expand(D.subs({X1: W*(v0+(v10+v11*t)*W), X2:a0+a2*W**2,
                              X3:t*W, X4:1})-z1**2*W**2)
    p = Poly(pullback,W,t)
    exact_t2 = Poly(D,X3).nth(2)
    assert expand(p.coeff_monomial(W**2*t**2)-exact_t2)==0
    exact_t1 = diff(D,X3).subs({X1:0,X2:a0,X3:0,X4:1,W:0})
    assert expand(p.coeff_monomial(W*t)-exact_t1)==0
    assert p.coeff_monomial(W*t**2)==0


def triads_and_model():
    xs, ys, us, ws = symbols("x y u w")
    p=31
    triad = [a for a in range(p) if pow(a,3,p)==p-1]
    assert len(triad)==3
    quadratics = 0
    for a in range(p):
        for b in range(p):
            for c in range(p):
                if all((a*r*r+b*r+c)%p==0 for r in triad):
                    assert a==b==c==0
                quadratics += 1
    l1,l2,l3,l4,c,lam,gamma,z = symbols("l1 l2 l3 l4 c lam gamma z")
    L = l1*xs+l2*ys+l3*us+l4
    Za = 2*xs*ys+L
    D = c*xs*ys+(c/2)*(l1*xs+l2*ys+l4)+(c*l3/2+lam)*us+gamma
    assert expand(D-(c/2)*Za-lam*us-gamma)==0
    assert expand((Za**2-D).subs(us,((z**2-c*z/2-gamma)/lam))
                  -(Za**2-z**2-c*(Za-z)/2).subs(us,((z**2-c*z/2-gamma)/lam)))==0
    return quadratics


if __name__ == '__main__':
    jet_identity()
    print(f'PASS: exact square-completion top jets, {triads_and_model()} split-triad quadratics and true affine model')
