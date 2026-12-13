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
    vs,guard,fs,kr,K=system(beta,False,True)
    p,q,b1=vs
    v,u=S.symbols("v u")
    assert len(fs)==4 and fs[2]==0
    def pull(expr):
        f=S.Poly(expr.subs(b1,v*q),q,domain=S.QQ.frac_field(p,v))
        exps=[j[0] for j,c in f.terms()]
        if not exps or (len(exps)==1 and f.is_zero):
            return S.Integer(0)
        parity=exps[0]%2
        assert all(e%2==parity for e in exps)
        return S.factor(sum(c*u**((j[0]-parity)//2) for j,c in f.terms()))
    ds=[pull(f) for f in (fs[0],fs[1],fs[3],guard,K)]
    print("ratio upper degrees in u V", [S.degree(f,u) for f in ds],flush=True)
    E=S.Poly(ds[0],u,domain=S.QQ.frac_field(p,v))
    assert E.degree()==1
    aa,bb=E.nth(0),E.nth(1)
    rhs=S.factor(-aa/bb)
    guard0=S.fraction(S.factor((2*p+beta)*aa*bb))[0]
    guard1=S.fraction(S.factor(ds[3].subs(u,rhs)))[0]
    guardK=S.fraction(S.factor(ds[4].subs(u,rhs)))[0]
    print("ratio exceptional A,B gcd",S.factor(S.gcd(S.fraction(S.factor(aa))[0],S.fraction(S.factor(bb))[0])),flush=True)
    for x in (guard0,guard1,guardK):
        print("ratio guard factors",S.factor(x),flush=True)
    eq=[S.fraction(S.factor(f.subs(u,rhs)))[0] for f in ds[1:3]]
    guardtotal=guard0*guard1*guardK
    fact=[]
    for f in eq:
        ff=S.factor_list(f)[1]
        print("ratio unpruned factors",[(S.Poly(g,p,v).degree_list(),e) for g,e in ff],flush=True)
        fact.append(S.prod(g for g,e in ff if not S.gcd(g,guardtotal).has(p,v)))
    common=S.gcd(*fact)
    print("ratio residual gcd",S.factor(common),flush=True)
    if not common.has(p,v):
        pp=S.Poly(S.resultant(*fact,v),p,domain=S.QQ)
        print("ratio residual exact resultant degree",pp.degree(),"identically zero",pp.is_zero,flush=True)
    subfs=[S.factor(f.subs(q,0)) for f in (fs[0],fs[1],fs[3],guard,K)]
    subfs=[S.Poly(S.fraction(f)[0],b1,p,domain=S.QQ) for f in subfs]
    g0=S.prod(f.as_expr() for f in subfs[3:])*b1*(2*p+beta)
    subf=[S.prod(g for g,e in S.factor_list(f.as_expr())[1] if not S.gcd(g,g0).has(b1,p)) for f in subfs[:3]]
    print("q=0,b1!=0 generic gcd",S.factor(S.gcd(S.gcd(subf[0],subf[1]),subf[2])),flush=True)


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
