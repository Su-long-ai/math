"""Exact algebra for the one-place rational ternary sextic fringe.

This is a finite diagnostic, never a certificate for a scalar moment bound.
The output labelling explicitly distinguishes characteristic-zero and modular
Groebner calculations. No numerical zero tolerance is used.
"""

import argparse
import sympy as s


def build():
    x, p, q, a0, b0, beta, gamma, delta, kappa, level = s.symbols(
        "x p q a0 b0 beta gamma delta kappa level"
    )
    a, b = -3 * x + a0, beta * x + b0
    cc = 6 * x**2 + gamma * x + delta
    k = beta**2 * x / 4

    # t^3 = p*t + x + q and R+k = a*(t^2-2*p/3)+b*t.
    mult = s.Matrix([[0, 0, x+q], [1, 0, p], [0, 1, 0]])
    mr = a * (mult**2 - 2*p*s.eye(3)/3) + b * mult
    e2 = -p**2 * a**2 / 3 - 3 * (x+q) * a*b - p*b**2
    e3 = a**3 * ((x+q)**2 - 2*p**3/27) + p*(x+q)*a*a*b + 2*p*p*a*b*b/3 + (x+q)*b**3
    assert s.expand(s.trace(mr)) == 0
    assert s.expand(-s.trace(mr**2)/2 - e2) == 0
    assert s.expand(s.trace(mr**3)/3 - e3) == 0

    # R^3+kappa*R + (x^3+3*x*(cc+beta*R)^2)/4 + kappa*x = level.
    old_lin = kappa + s.Rational(3, 2) * x * beta * cc
    old_const = x**3/4 + 3*x*cc**2/4 + kappa*x - level
    want_e2 = old_lin - 3*k**2
    want_e3 = -(old_const - k*old_lin + 2*k**3)
    pp = s.Poly(s.expand(e2-want_e2), x)
    qq = s.Poly(s.expand(e3-want_e3), x)
    assert pp.degree() <= 2
    assert qq.degree() <= 4
    gs = s.solve(qq.nth(4), gamma)
    assert len(gs) == 1
    ds = s.solve(qq.nth(3).subs(gamma, gs[0]), delta)
    assert len(ds) == 1
    sub = {gamma: gs[0], delta: ds[0]}
    kap = s.solve(pp.nth(0), kappa)
    kval = s.solve(qq.nth(0), level)
    assert len(kap) == len(kval) == 1
    eqs = [pp.nth(j) for j in (1, 2)] + [qq.nth(j) for j in (1, 2)]
    eqs = [s.factor(f.subs(sub).subs(kappa, kap[0])) for f in eqs]
    names = p, q, a0, b0, beta
    print("TRACE-NORM identities checked exactly.", flush=True)
    for name, expr in (("gamma", gs[0]), ("delta", ds[0]), ("kappa", kap[0]), ("K", kval[0])):
        print(name, "=", s.factor(expr), flush=True)
    for num, f in enumerate(eqs, 1):
        print("eq", num, "=", f, flush=True)
    return names, eqs, kap[0], kval[0]


def groebner_report(fs, vs, modulus=None, method="f5b", label=""):
    fs = [s.Poly(f, *vs).clear_denoms()[1].as_expr() for f in fs]
    kw = {"modulus": modulus} if modulus else {"domain": s.QQ}
    G = s.groebner(fs, *vs, order="grevlex", method=method, **kw)
    print(label, "basis", len(G.polys), "dimension-zero:", G.is_zero_dimensional, flush=True)
    if len(G.polys) == 1 and G.polys[0].as_expr() == 1:
        print(label, "UNIT IDEAL", flush=True)
        return
    if G.is_zero_dimensional:
        G = G.fglm(order="lex")
        for g in list(G.polys)[:20]:
            expr = g.as_expr()
            print(label, "LEX", s.factor(expr) if modulus is None else expr, flush=True)
    else:
        for g in list(G.polys)[:20]:
            print(label, "BASIS", g.as_expr(), flush=True)


def reduced_branch(vs, eqs, kap, kz, modulus=None, method="f5b", pure=True):
    p, q, a0, b0, beta = vs
    d, inv, kinv = s.symbols("d inv kinv")
    psub = p, (beta**2-d)/12
    bsol = s.solve(eqs[1], b0)
    assert len(bsol) == 1
    ep = [s.factor(f.subs(b0, bsol[0]).subs(*psub)) for f in eqs+[kap,kz]]
    print("reduced b0 =", s.factor(bsol[0].subs(*psub)), flush=True)
    qp = s.Poly(ep[0], q)
    assert qp.degree() == 1
    assert s.expand(qp.nth(1)-d**2/48) == 0
    qsol = s.factor(-qp.nth(0)/qp.nth(1))
    print("reduced q for d!=0 =", qsol, flush=True)
    # The exceptional d=0 branch needs its original q and no denominators in d.
    special = [s.factor(f.subs(d, 0)) for f in (ep[:4] + ([ep[4]] if pure else []))]
    for i, f in enumerate(special, 1):
        print("d=0 eq", i, f, flush=True)
    tag = "QQ" if modulus is None else f"FINITE F_{modulus}"
    groebner_report(special, (q,a0,beta), modulus, method, tag + (" pure" if pure else " general") + " d=0")
    ff = [s.Poly(s.fraction(s.factor(f.subs(q, qsol)))[0], a0,d,beta).as_expr()
          for f in (ep[2:4] + ([ep[4]] if pure else []))]
    for i, f in enumerate(ff, 1):
        print("d!=0 eq", i, s.factor(f), flush=True)
    G = [s.prod(g for g, j in s.factor_list(f)[1] if g != d) for f in ff] + [d*inv-1]
    groebner_report(G, (inv,a0,d,beta), modulus, method, tag + (" pure" if pure else " general") + " d!=0")


def scaled_pure():
    """For real nonzero beta, xi=beta^(-6)>0 after x=beta^3 X."""
    X, p, q, a0, b0, gam, delt, xi = s.symbols("X p q a0 b0 gam delt xi")
    aa, bb, cc = -3*X+a0, X+b0, 6*X**2+gam*X+delt
    E2 = -p*p*aa*aa/3 - 3*(X+q)*aa*bb - p*bb*bb
    E3 = aa**3*((X+q)**2-2*p**3/27) + p*(X+q)*aa**2*bb + 2*p*p*aa*bb**2/3 + (X+q)*bb**3
    # For the scaled identity R^3+(3X/4)*(cc+R)^2+xi*X^3/4=K.
    kk = X/4
    P = s.Poly(s.expand(E2-3*X*cc/2+3*kk**2), X)
    Q = s.Poly(s.expand(E3+xi*X**3/4+3*X*cc**2/4-kk*3*X*cc/2+2*kk**3), X)
    g = s.solve(Q.nth(4), gam)[0]
    d = s.solve(Q.nth(3).subs(gam, g), delt)[0]
    h = s.solve(P.nth(2).subs(gam, g), b0)[0]
    n = s.solve(P.nth(1).subs(delt, d).subs(b0, h), xi)[0]
    d = s.factor(d.subs(b0, h).subs(xi, n))
    print("scaled beta=1, xi rational and positive. h=", h, "g=", g, "d=", d, "xi=", s.factor(n), flush=True)
    knum = s.factor(P.nth(0).subs(b0,h))
    R = [s.factor(Q.nth(j).subs(gam,g).subs(delt,d).subs(b0,h).subs(xi,n)) for j in (1,2)]
    Kmod = s.factor(Q.nth(0).subs(b0,h))
    print("scaled kappa zero numerator", knum, "scaled level =",Kmod, flush=True)
    for label, sub in (("a0=0", {a0:0,p:0}), ("b0=0",{a0:s.Rational(1,72),p:0})):
        rr = [s.Poly(s.fraction(s.factor(f.subs(sub)))[0],q,domain=s.QQ) for f in R]
        gp = s.gcd(*rr)
        print(label, "gcd", s.factor(gp.as_expr()), "rational roots", s.polys.polytools.ground_roots(gp), flush=True)
        assert gp.degree() == 0
    zq = s.solve(knum,q)[0]
    rr = [s.Poly(s.fraction(s.factor(f.subs(q,zq)))[0],p,a0,domain=s.QQ) for f in R]
    print("scaled q =", s.factor(zq), flush=True)
    guard = a0*h*(1-12*p)
    for i, f in enumerate(rr):
        print("scaled reduced raw", i, s.factor(f.as_expr()), flush=True)
    clean = []
    for f in rr:
        factors = s.factor_list(f.as_expr())[1]
        clean.append(s.prod(g for g,j in factors if not s.gcd(g,guard).has(p,a0)))
    res = s.Poly(s.resultant(*clean, a0),p,domain=s.QQ)
    print("exact resultant factors (scaled, saturated elementary guards)", s.factor_list(res.as_expr()), flush=True)
    if res.is_zero:
        print("positive-dimensional resultant check unresolved", flush=True)
        return
    rrats = s.polys.polytools.ground_roots(res)
    assert set(rrats) == {0, s.Rational(1,12)}
    for factor, multiplicity in s.factor_list(res.as_expr())[1]:
        fp = s.Poly(factor,p,domain=s.ZZ)
        if fp.degree() <= 1:
            continue
        for ell in s.primerange(5,512):
            ell=int(ell)
            if int(fp.LC()) % ell and all(int(fp.eval(j)) % ell for j in range(ell)):
                print("NO RATIONAL ROOT certificate", fp.degree(), "mod", ell, "unit leading coefficient, no finite residue root", flush=True)
                break
    found = []
    for pr in rrats:
        if pr == s.Rational(1,12):
            continue
        aeq = s.gcd(*(s.Poly(f.subs(p,pr),a0,domain=s.QQ) for f in clean))
        for ar in s.polys.polytools.ground_roots(aeq):
            if guard.subs({p:pr,a0:ar}) == 0:
                continue
            qr = s.factor(zq.subs({p:pr,a0:ar}))
            xr = s.factor(n.subs({p:pr,a0:ar,q:qr}))
            kr = s.factor(Kmod.subs({p:pr,a0:ar,q:qr}))
            print("RATIONAL scaled candidate",pr,ar,qr,xr,kr,flush=True)
            found.append((pr,ar,qr,xr,kr))
    assert found == [(0,s.Rational(1,36),0,0,0)]
    print("Pure d!=0 rational obstruction: unique guard-surviving candidate has xi=0 and K=0.",flush=True)


def scaled_nonpure_data():
    X,p,q,a0,b0,gam,delt,xi = s.symbols("X p q a0 b0 gam delt xi")
    aa,bb,cc=-3*X+a0,X+b0,6*X**2+gam*X+delt
    E2=-p*p*aa*aa/3-3*(X+q)*aa*bb-p*bb*bb
    E3=aa**3*((X+q)**2-2*p**3/27)+p*(X+q)*aa**2*bb+2*p*p*aa*bb**2/3+(X+q)*bb**3
    kk=X/4
    P=s.Poly(s.expand(E2-3*X*cc/2+3*kk**2),X)
    Q=s.Poly(s.expand(E3+xi*X**3/4+3*X*cc**2/4-kk*3*X*cc/2+2*kk**3),X)
    g=s.solve(Q.nth(4),gam)[0]
    dl=s.solve(Q.nth(3).subs(gam,g),delt)[0]
    b=s.solve(P.nth(2).subs(gam,g),b0)[0]
    xx=s.solve(P.nth(1).subs(delt,dl).subs(b0,b),xi)[0]
    dl=s.factor(dl.subs(b0,b).subs(xi,xx))
    kr=s.factor(P.nth(0).subs(b0,b))
    kx=s.factor(kr/4-Q.nth(1).subs(gam,g).subs(delt,dl).subs(b0,b).subs(xi,xx))
    eq=s.factor(Q.nth(2).subs(gam,g).subs(delt,dl).subs(b0,b).subs(xi,xx))
    ll=s.factor(Q.nth(0).subs(b0,b))
    return p,q,a0,b,xx,kr,kx,eq,ll


def scaled_nonpure_specials():
    p,q,a0,b,xx,kr,kx,eq,ll=scaled_nonpure_data()
    cases=[
        ("d=0",{p:s.Rational(1,12)},a0),
        ("a0=0",{a0:0},p),
        ("b0=0",{a0:(1-12*p)**2/72},p),
    ]
    for tag,sub,v in cases:
        rr=[s.Poly(s.fraction(s.factor(f.subs(sub)))[0],v,q,domain=s.QQ).as_expr() for f in (eq,kx**3-xx*kr**3)]
        k_guard=s.factor(kr.subs(sub))
        # Removing any factor of k_R is allowed only for the nonpure branch.
        rr=[s.prod(x for x,m in s.factor_list(f)[1] if not s.gcd(x,k_guard).has(v,q)) for f in rr]
        Pq=s.Poly(s.resultant(*rr,q),v,domain=s.QQ)
        print("NONSINGULAR SCALED SPECIAL",tag,"resultant factorization",s.factor_list(Pq.as_expr()),flush=True)
        if Pq.is_zero:
            print("degenerate resultant: manually separate factor",flush=True)
            continue
        for vr in s.polys.polytools.ground_roots(Pq):
            qg=s.gcd(*(s.Poly(f.subs(v,vr),q,domain=s.QQ) for f in rr))
            for qr in s.polys.polytools.ground_roots(qg):
                rules={v:vr,q:qr}
                KR=s.factor(k_guard.subs(rules))
                if not KR:
                    continue
                U=s.factor(kx.subs(sub).subs(rules)/KR)
                XIR=s.factor(xx.subs(sub).subs(rules))
                K0=s.factor(ll.subs(sub).subs(rules))
                print(tag,"RATIONAL SPECIAL",vr,qr,"kr",KR,"kx/kr",U,"xi",XIR,"K*",K0,flush=True)


def nonpure_curve(modulus=None):
    p,q,a,b,xi,kr,kx,eq,K=scaled_nonpure_data()
    F=s.Poly(eq,q,p,a,domain=s.QQ).clear_denoms()[1].as_expr()
    V=s.Poly(kx**3-xi*kr**3,q,p,a,domain=s.QQ).clear_denoms()[1].as_expr()
    print("NONPURE curve input tridegrees", [s.Poly(z,q,p,a).degree_list() for z in (F,V)],flush=True)
    if modulus is None:
        field=s.QQ.frac_field(p,a)
    else:
        field=s.GF(modulus).frac_field(p,a)
    FF=s.Poly(F,q,domain=field)
    VV=s.Poly(V,q,domain=field)
    W=VV.rem(FF)
    print("remainder degree in q",W.degree(),flush=True)
    assert FF.degree()==2 and W.degree()==1
    nums=[s.Poly(W.nth(j),q,domain=field).nth(0) for j in range(2)]
    _,G=s.fraction(s.together(W.nth(0)))
    # Use the primitive pair after clearing a common denominator.
    n0,d0=s.fraction(s.together(W.nth(0)))
    n1,d1=s.fraction(s.together(W.nth(1)))
    LL=s.Poly(n1*d0,p,a,modulus=modulus) if modulus else s.Poly(n1*d0,p,a,domain=s.QQ)
    MM=s.Poly(n0*d1,p,a,modulus=modulus) if modulus else s.Poly(n0*d1,p,a,domain=s.QQ)
    gg=s.gcd(LL,MM)
    L,M=LL.exquo(gg),MM.exquo(gg)
    print("cleared L,M bidegrees",[z.degree_list() for z in (L,M)],flush=True)
    fp=lambda f:s.Poly(f,p,a,modulus=modulus) if modulus else s.Poly(f,p,a,domain=s.QQ)
    RR=fp(FF.nth(2))*M*M-fp(FF.nth(1))*M*L+fp(FF.nth(0))*L*L
    for guard in (fp(1-12*p),fp(p),fp(a),fp(432*b)):
        while not RR.is_zero and RR.rem(guard)==0:
            RR=RR.exquo(guard)
    print("nonpure projected net degree",RR.degree_list(),RR.total_degree(),flush=True)
    if modulus is None:
        fs=RR.factor_list()[1]
        print("nonpure projected factors",[(z.degree_list(),z.total_degree(),e) for z,e in fs],flush=True)
        for z,e in fs:
            print("nonpure projected factor",z.as_expr(),e,flush=True)
    else:
        print("projected p-section degrees",[(k,fp(RR.as_expr().subs(p,k)).degree(a)) for k in range(5)],flush=True)


def full_curve_factors():
    p,q,a,b,xi,kr,kx,eq,K=scaled_nonpure_data()
    integer=lambda f: s.Poly(f,q,p,a,domain=s.QQ).clear_denoms()[1].as_expr()
    F=integer(eq)
    V=integer(kx**3-xi*kr**3)
    res=s.Poly(s.resultant(F,V,q),p,a,domain=s.QQ)
    fac=res.factor_list()[1]
    print("FULL unpruned projection factors",[(z.degree_list(),z.total_degree(),e) for z,e in fac],flush=True)
    for z,e in fac:
        if z.total_degree()<12:
            print("FULL small factor",z.as_expr(),e,flush=True)
    print("F leading q coefficient",s.factor(s.Poly(F,q).LC()),flush=True)
    return fac


def pure_boundary_point():
    p,q,a,b,xi,kr,kx,eq,K=scaled_nonpure_data()
    qs=s.solve(kr,q)[0]
    guard=a*b*(1-12*p)
    pp=[]
    for f in (eq,kx):
        num=s.fraction(s.factor(f.subs(q,qs)))[0]
        pp.append(s.prod(g for g,j in s.factor_list(num)[1] if not s.gcd(g,guard).has(p,a)))
    seq=s.subresultants(*pp,a)
    poly=s.Poly(seq[-1],p,domain=s.QQ)
    high=[g for g,j in poly.factor_list()[1] if g.degree()==20]
    assert len(high)==1
    mod=high[0].monic()
    def norm(x):
        return s.Poly(x,p,domain=s.QQ).rem(mod)
    def mul(x,y):
        return (x*y).rem(mod)
    def ev(f, coords):
        num,den=s.fraction(s.factor(f))
        def part(P):
            h=norm(0)
            for exps,c in s.Poly(P,p,a,q,domain=s.QQ).terms():
                v=norm(c*p**exps[0])
                for z,e in zip(coords,exps[1:]):
                    for i in range(e):
                        v=mul(v,z)
                h+=v
            return h.rem(mod)
        return mul(part(num),part(den).invert(mod))
    tail=None
    for polynomial in seq[::-1]:
        w=s.Poly(polynomial,a)
        reduced={k[0]:norm(c) for k,c in w.terms()}
        reduced={k:c for k,c in reduced.items() if not c.is_zero}
        if reduced:
            tail=reduced
            break
    print("PURE DEGRE20 boundary specialized last subresultant degrees",sorted(tail),flush=True)
    assert sorted(tail)==[0,1]
    aa=mul(-tail[0],tail[1].invert(mod))
    qq=ev(qs,(aa,norm(0)))
    vals={name:ev(expr,(aa,qq)) for name,expr in (
        ("kr",kr),("kx",kx),("eq",eq),("xi",xi),("K",K),("guard",guard),
        ("cubic",(12*p-1)**3-72*a*(12*p-1)-1296*a**2),
    )}
    print("PURE DEGREE20 boundary zero tests",{k:v.is_zero for k,v in vals.items()},flush=True)
    assert all(vals[k].is_zero for k in ("kr","kx","eq"))
    assert all(not vals[k].is_zero for k in ("xi","K","guard","cubic"))
    print("Certified actual irreducible degree20 pure boundary point with xi,K* nonzero.",flush=True)


def cubic_component():
    p,q,a,b,xi,kr,kx,eq,K=scaled_nonpure_data()
    v=s.Symbol("v")
    sub={p:v*v/12,a:(v*v-1)*(v-1)/36}
    FF=s.Poly(s.factor(eq.subs(sub)),q,domain=s.QQ.frac_field(v))
    VV=s.Poly(s.factor((kx**3-xi*kr**3).subs(sub)),q,domain=s.QQ.frac_field(v))
    H=FF.gcd(VV).monic()
    print("CUBIC component q gcd",s.factor(H.as_expr()),flush=True)
    if H.degree()==1:
        Q=s.factor(-H.nth(0))
        vls={name:s.factor(f.subs(sub).subs(q,Q)) for name,f in (("xi",xi),("kr",kr),("kx",kx),("K",K))}
        for name,val in vls.items():
            print("CUBIC component",name,val,flush=True)
        if all(vls.values()):
            Z=s.factor(vls["K"]**2/vls["kr"]**3)
            aa,bb=s.fraction(Z)
            print("CUBIC component rational K²/κ³ degree",max(s.degree(aa,v),s.degree(bb,v)),Z,flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mod", type=int, default=None)
    ap.add_argument("--branch", choices=["zero", "unit", "all", "general", "reduced", "reduced-general", "scaled", "scaled-specials", "nonpure-curve", "full-curve", "pure-boundary", "cubic-component"], default="all")
    ap.add_argument("--method", choices=["f5b", "buchberger"], default="f5b")
    args = ap.parse_args()
    if args.branch == "cubic-component":
        cubic_component()
        return
    if args.branch == "full-curve":
        full_curve_factors()
        return
    if args.branch == "pure-boundary":
        pure_boundary_point()
        return
    if args.branch == "nonpure-curve":
        nonpure_curve(args.mod)
        return
    if args.branch == "scaled-specials":
        scaled_nonpure_specials()
        return
    if args.branch == "scaled":
        scaled_pure()
        return
    vs, eqs, kap, kz = build()
    p, q, a0, b0, beta = vs
    inv = s.Symbol("inv")
    name = "QQ" if args.mod is None else f"FINITE F_{args.mod}"
    if args.branch in ("reduced", "reduced-general"):
        reduced_branch(vs, eqs, kap, kz, args.mod, args.method, pure=args.branch == "reduced")
    elif args.branch == "general":
        groebner_report(eqs, vs, args.mod, args.method, name + " kappa free")
    elif args.branch == "zero":
        groebner_report([f.subs(beta, 0) for f in eqs+[kap]], vs[:-1], args.mod, args.method, name + " pure beta=0")
    elif args.branch == "unit":
        groebner_report(eqs+[kap, beta*inv-1], (inv, p, q, a0, b0, beta), args.mod, args.method, name + " pure beta!=0")
    else:
        groebner_report(eqs+[kap], vs, args.mod, args.method, name + " pure all")


if __name__ == "__main__":
    main()
