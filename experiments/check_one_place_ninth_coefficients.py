"""Degree-nine one-place r=7 trace/norm coefficient diagnostic.

This branch is distinct from r=8 and from positive-genus ternary fibres.
An algebraic dimension calculation is not claimed if the solver times out.
"""

import argparse
import sympy as S


def system(beta_in, do_special=False, scaled=False):
    x,p,q,b0,b1,beta,xi,aa0,gam,delt,eta=S.symbols(
        "x p q b0 b1 beta xi aa0 gam delt eta"
    )
    if beta_in is not None:
        beta=S.Integer(beta_in)
    if not scaled:
        xi=S.Integer(1)
    a=(p+beta)*x+aa0
    b=-3*x*x+b1*x+b0
    k=beta*beta*x/4
    C=6*x**3+gam*x*x+delt*x+eta
    W=x+q
    E2=-p*p*a*a/3-3*W*a*b-p*b*b
    E3=a**3*(W*W-2*p**3/27)+p*W*a*a*b+2*p*p*a*b*b/3+W*b**3
    P=S.Poly(S.expand(E2-3*x*beta*C/2+3*k*k),x)
    Q=S.Poly(S.expand(E3+xi*x**3/4+3*x*C*C/4-k*3*x*beta*C/2+2*k**3),x)
    assert P.degree()<=3 and Q.degree()<=6
    G=S.solve(Q.nth(6),gam)[0]
    A0=S.solve(P.nth(3).subs(gam,G),aa0)[0]
    assert S.expand(A0 + (2*p+beta)*(b1+3*q)/6)==0
    D=S.solve(Q.nth(5).subs(gam,G).subs(aa0,A0),delt)[0]
    PP=[S.factor(P.nth(j).subs(gam,G).subs(aa0,A0).subs(delt,D)) for j in (0,1,2)]
    QQ=[S.factor(Q.nth(j).subs(gam,G).subs(aa0,A0).subs(delt,D)) for j in range(5)]
    dag=2*p+beta
    if do_special:
        pd= -beta/2
        PP=[S.factor(f.subs(p,pd)) for f in PP]
        QQ=[S.factor(f.subs(p,pd)) for f in QQ]
        pvar=(b0,q,b1)
        if beta_in is None:
            pvar+=(beta,)
        if scaled:
            pvar+=(xi,)
        guard=xi if scaled else S.Integer(1)
        constraints=[PP[2]]
    else:
        B=S.solve(PP[2],b0)[0]
        print("b0 guard denominator",S.factor(S.denom(S.factor(B))),flush=True)
        PP=[S.factor(f.subs(b0,B)) for f in PP]
        QQ=[S.factor(f.subs(b0,B)) for f in QQ]
        pvar=(p,q,b1)+((beta,) if beta_in is None else ())+((xi,) if scaled else ())
        guard=dag*xi if scaled else dag
        constraints=[]
    T=S.solve(QQ[4],eta)[0]
    QQ=[S.factor(f.subs(eta,T)) for f in QQ]
    PP=[S.factor(f.subs(eta,T)) for f in PP]
    kr=PP[0]
    kx=S.factor(kr*k.diff(x)-QQ[1])
    constraints.extend((PP[1],QQ[2],QQ[3],kx**3-xi*kr**3 if scaled else kx-kr))
    if scaled:
        xi_read=S.solve(QQ[3],xi)[0]
        constraints=[S.factor(f.subs(xi,xi_read)) for f in constraints]
        guard=S.fraction(S.factor(guard.subs(xi,xi_read)))[0]
        pvar=tuple(v for v in pvar if v!=xi)
        QQ=[S.factor(f.subs(xi,xi_read)) for f in QQ]
        kr=S.factor(kr.subs(xi,xi_read))
    return pvar,guard,constraints,kr,QQ[0]


def rational_ratio(beta):
    from flint import fmpz_mpoly_ctx, fmpz_poly

    vs,guard,fs,kr,K=system(beta,False,True)
    p,q,b1=vs
    v,u=S.symbols("v u")
    assert len(fs)==4 and fs[2]==0
    ctx=fmpz_mpoly_ctx.get(("v","p"),"lex")
    vv,pp=ctx.gens()
    polys=(fs[0],fs[1],fs[3],guard,K)
    def as_intpoly(expr, gens, ctx):
        return ctx.from_dict({m:int(c) for m,c in
            S.Poly(S.fraction(S.factor(expr))[0],*gens,domain=S.QQ)
             .clear_denoms()[1].terms() if c})
    def pull(expr):
        num=S.fraction(S.factor(expr))[0]
        f=S.Poly(num.subs(b1,v*q),q,p,v,domain=S.QQ).clear_denoms()[1]
        terms=f.terms()
        parity=terms[0][0][0]%2
        assert all(e[0]%2==parity for e,c in terms)
        d=max((e[0]-parity)//2 for e,c in terms)
        coeff=[{} for _ in range(d+1)]
        for (j,h,k),c in terms:
            coeff[(j-parity)//2][(k,h)] = int(c)
        return [ctx.from_dict(cc) for cc in coeff]
    eq=list(map(pull,polys))
    print("ratio degrees", [len(f)-1 for f in eq],flush=True)
    A,B=eq[0]
    gg=A.gcd(B)
    print("A,B gcd before guards",gg,flush=True)
    def homog(cs):
        d=len(cs)-1
        return sum(c*(-A)**j*B**(d-j) for j,c in enumerate(cs))
    eq2,eq3,guard2,kg=map(homog,eq[1:])
    good=(2*pp+beta)*A*B*guard2*kg
    def strip(f,g):
        assert f and g
        while True:
            d=f.gcd(g)
            if d.is_constant():
                return f
            f=f//d
    f,g=strip(eq2,good),strip(eq3,good)
    com=f.gcd(g)
    print("ratio pruned degrees",f.total_degree(),g.total_degree(),"gcd",com,flush=True)
    if com.is_constant() and not f.is_constant() and not g.is_constant():
        rr=f.resultant(g,"v")
        assert not rr.is_zero()
        ipp=fmpz_poly([int(rr.to_dict().get((0,k),0)) for k in range(rr.total_degree()+1)])
        print("p resultant factors",[(str(h) if h.degree()<=2 else ("degree",h.degree()),e)
                                    for h,e in ipp.factor()[1]],flush=True)
    if gg.is_constant():
        ra=A.resultant(B,"v")
        aa=fmpz_poly([int(ra.to_dict().get((0,k),0)) for k in range(ra.total_degree()+1)])
        print("A=B exceptional p factors",[(str(h) if h.degree()<=2 else ("degree",h.degree()),e)
                                           for h,e in aa.factor()[1]],flush=True)
        for coefficient in eq[1]:
            raw=A.resultant(coefficient,"v")
            if raw:
                ap=fmpz_poly([int(raw.to_dict().get((0,k),0)) for k in range(raw.total_degree()+1)])
                aa=aa.gcd(ap)
        print("A=B with all coefficients of next equation vanishing, p guard",aa,flush=True)
    assert S.factor(K.subs({q:0,b1:0}))==0
    for pp0 in (S.Rational(beta,2),S.Rational(beta,14)):
        fth=[S.fraction(S.factor(f0.subs(p,pp0)))[0] for f0 in (fs[0],fs[1],fs[3])]
        gt=S.fraction(S.factor((guard*K).subs(p,pp0)))[0]
        if gt==0:
            print("fixed p",pp0,"all covered by guard",flush=True)
            continue
        aa2=S.Poly(S.prod(S.factor_list(gt)[1][j][0] for j in range(len(S.factor_list(gt)[1]))),q,b1,domain=S.QQ)
        fits=[]
        for ff in fth:
            if ff==0:
                continue
            r=S.Poly(ff,q,b1,domain=S.QQ)
            while True:
                dd=r.gcd(aa2)
                if dd.total_degree()<=0:
                    break
                r=r.exquo(dd)
            fits.append(r)
        assert fits
        gg2=fits[0]
        for h in fits[1:]:
            gg2=gg2.gcd(h)
        print("fixed p",pp0,"pruned common dimension guard",S.factor(gg2.as_expr()),
              "pruned", [S.factor(f0.as_expr()) for f0 in fits],flush=True)
    def to_sym(f):
        return sum(S.Integer(int(k))*v**m[0]*p**m[1] for m,k in f.terms())
    for root in (S.Rational(beta,14), S.Rational(beta,2)):
        xx=[S.Poly(to_sym(f0).subs(p,root),v,domain=S.QQ) for f0 in (f,g)]
        dx=xx[0].gcd(xx[1])
        print("candidate p",root,"v factors",S.factor(dx.as_expr()),
              "ground roots",S.polys.polytools.ground_roots(dx.as_expr(),v),flush=True)
    lists=[as_intpoly(f.subs(q,0),(b1,p),ctx) for f in polys]
    sideguard=lists[3]*lists[4]*vv*(2*pp+beta)
    clean=[strip(f,sideguard) for f in lists[:3] if f]
    common=clean[0]
    for c in clean[1:]:
        common=common.gcd(c)
    print("q=0,b1!=0 common polynomial",common,flush=True)
    if len(clean)>1 and common.is_constant():
        sr=clean[0].resultant(clean[1],"v")
        print("q=0 first pair resultant factors",S.factor(to_sym(sr)),flush=True)
        if sr:
            for rt in S.polys.polytools.ground_roots(to_sym(sr),p):
                xfs=[S.Poly(to_sym(f0).subs(p,rt),v,domain=S.QQ) for f0 in clean]
                gx=xfs[0]
                for h in xfs[1:]:
                    gx=gx.gcd(h)
                print("q=0 p",rt,"b1 gcd",S.factor(gx.as_expr()),flush=True)


def unmixed_r8(modulus=None):
    x,t,p,q,a,b0,c,origin=S.symbols("x t p q a b0 c origin")
    b=-3*x+b0
    kk=c*x/4
    W=x+q
    E2=-p*p*a*a/3-3*W*a*b-p*b*b
    E3=a**3*(W*W-2*p**3/27)+p*W*a*a*b+2*p*p*a*b*b/3+W*b**3
    PE=S.Poly(S.expand(E2+3*kk**2),x)
    d=S.Rational(4,3)*PE.nth(2)
    f=S.Rational(4,3)*PE.nth(1)
    kap=PE.nth(0)
    Q0=S.Poly(S.expand(E3+27*x**4+x**3/4+kap*x-kk*(kap+3*x*(d*x+f)/4)+2*kk**3),x)
    assert Q0.degree()<=3
    e,g,h=[-S.Rational(4,3)*Q0.nth(j) for j in (3,2,1)]
    level=Q0.nth(0)
    A=t**3-p*t-q
    R=a*(t*t-2*p/3)+b.subs(x,A)*t-kk.subs(x,A)
    val=S.Poly(S.expand(36*A**3+c*R*R+(d*A+f)*R+e*A*A+g*A+h),t)
    assert val.degree()==9 and val.LC()==36
    # Normalized parameter s=t_origin + a square; U is odd before passing down.
    P=6*t**4
    for exponent in (3,2,1,0):
        cc=S.Poly((t-origin)*P*P,t).nth(exponent+5)
        P += S.factor((val.nth(exponent+5)-cc)/12)*t**exponent
    Q=S.Poly(S.expand(val.as_expr()-(t-origin)*P*P),t)
    assert Q.degree()<=4
    for k in range(5):
        print("R8 low coefficient",k,S.factor(Q.nth(k)),flush=True)
    print("R8 normalized kappa",S.factor(kap),"K",S.factor(level),flush=True)
    pv=(p,q,a,b0,c,origin)
    fs=[S.Poly(Q.nth(k),*pv).clear_denoms()[1].as_expr() for k in range(5)]
    opts={"modulus":modulus} if modulus else {"domain":S.QQ}
    G=S.groebner(fs,*pv,order="grevlex",method="f5b",**opts)
    print("R8 unmixed diagnostic basis",len(G.polys),"zero dimensional",G.is_zero_dimensional,flush=True)


def main():
    p=S.Symbol("inv")
    cmd=argparse.ArgumentParser()
    cmd.add_argument("--branch",choices=["raw","pos","neg","zero","ratio-pos","ratio-neg","unmixed-r8"],required=True)
    cmd.add_argument("--special",action="store_true")
    cmd.add_argument("--mod",type=int)
    args=cmd.parse_args()
    if args.branch=="unmixed-r8":
        unmixed_r8(args.mod)
        return
    if args.branch.startswith("ratio-"):
        rational_ratio(1 if args.branch.endswith("pos") else -1)
        return
    beta={"raw":None,"pos":1,"neg":-1,"zero":0}[args.branch]
    variables,guard,fs,kr,K=system(beta,args.special,args.branch in ("pos","neg"))
    print("variables",variables,"guard",guard,flush=True)
    for expr in fs:
        print("equation factors",S.factor(expr),flush=True)
    if guard!=1:
        variables=(p,)+variables
        fs=fs+[p*guard-1]
    assert not (set().union(*(f.free_symbols for f in fs))-set(variables))
    fs=[S.Poly(S.fraction(S.factor(f))[0],*variables).clear_denoms()[1].as_expr() for f in fs if f!=0]
    opts={"modulus":args.mod} if args.mod else {"domain":S.QQ}
    G=S.groebner(fs,*variables,order="grevlex",method="f5b",**opts)
    print("normal form size",len(G.polys),"dimension zero",G.is_zero_dimensional,
          "unit ideal",len(G.polys)==1 and G.polys[0].as_expr()==1,flush=True)
    if G.is_zero_dimensional and len(G.polys)<30:
        gl=G.fglm(order="lex")
        print("lex projection degrees",[g.total_degree() for g in gl.polys],flush=True)
        if not args.mod:
            last=gl.polys[-1].as_expr()
            print("univariate last factor",S.factor(last),"rational roots",S.polys.polytools.ground_roots(last),flush=True)

if __name__=="__main__":
    main()
