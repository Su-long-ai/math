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


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--mod", type=int, default=None)
    ap.add_argument("--branch", choices=["zero", "unit", "all", "general", "reduced", "reduced-general"], default="all")
    ap.add_argument("--method", choices=["f5b", "buchberger"], default="f5b")
    args = ap.parse_args()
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
