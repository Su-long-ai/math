#!/usr/bin/env python3
"""Exact alternate-anchor rooted trackers for B04's six C4 closing curves.

Requires SymPy. All polynomial operations are exact over QQ; the final
non-divisibility checks are certified by reductions modulo 101.
"""
import sympy as sp

alpha,L,z=sp.symbols("alpha L z")
ap,lp=sp.symbols("ap lp")
J,R,y,Z=sp.symbols("J R y Z")
QQ=sp.QQ
P=lambda x:x**3+x
edges=((12,32,6,15),(12,36,26,19),(28,36,31,34),(28,32,10,29))

def primitive(expr,gens):
    _,out=sp.Poly(sp.expand(expr),*gens,domain=QQ).clear_denoms(convert=True)
    return out

def qdata(edge):
    D,C,A,B=edge
    aa=sp.Rational(A-B,C-D); ell=sp.Rational(B-D,C-D)
    A1=2*aa*ell+aa**2-1
    A2=3*aa*ell**2+3*aa**2*ell+aa**3-1
    return A1,A2,-2*A2+3*A1,A2-3*A1+3*(aa-1)

def monic_q(dat):
    A1,A2,Bq,Cq=dat
    return sp.Poly(z**2+Bq/A2*z+Cq/A2,z,domain=QQ)

def pair_product(qi,qj):
    ci,cj=qi.all_coeffs(),qj.all_coeffs()
    Si,Pi=-ci[1],ci[2]; Sj,Pj=-cj[1],cj[2]
    return sp.Poly(sp.expand(z**4-Si*Sj*z**3+
        (Pj*Si**2+Pi*Sj**2-2*Pi*Pj)*z**2-Pi*Pj*Si*Sj*z+
        Pi**2*Pj**2),z,domain=QQ)

def to_C(F):
    d=sp.Poly(F,alpha,L,domain=QQ).total_degree()
    return sp.Poly(sp.expand(ap**d*F.subs(
        {alpha:1/ap,L:-lp/ap},simultaneous=True)),ap,lp,domain=QQ),d

def main():
    data=[qdata(e) for e in edges]
    q1,q2,q3=[monic_q(data[i]) for i in (0,1,2)]
    pi13=pair_product(q1,q3)
    A1=2*alpha*L+alpha**2-1
    A2=3*alpha*L**2+3*alpha**2*L+alpha**3-1
    Bq=-2*A2+3*A1; Cq=A2-3*A1+3*(alpha-1)
    q4=sp.Poly(A2*z**2+Bq*z+Cq,z)
    c2=q2.all_coeffs(); S2,P2=-c2[1],c2[2]
    pi24=sp.Poly(sp.expand(P2**2*Cq**2+P2*S2*Bq*Cq*z+
        (Cq*A2*S2**2+P2*Bq**2-2*P2*Cq*A2)*z**2+
        S2*Bq*A2*z**3+A2**2*z**4),z)
    raw={
      "Res(q1,q4)":sp.resultant(q1.as_expr(),q4.as_expr(),z),
      "Res(q3,q4)":sp.resultant(q3.as_expr(),q4.as_expr(),z),
      "Res(Pi13,q4)":sp.resultant(pi13.as_expr(),q4.as_expr(),z),
      "Res(q1,Pi24)":sp.resultant(q1.as_expr(),pi24.as_expr(),z),
      "Res(q3,Pi24)":sp.resultant(q3.as_expr(),pi24.as_expr(),z),
      "Res(Pi13,Pi24)":sp.resultant(pi13.as_expr(),pi24.as_expr(),z),
    }
    xroot,troot=32,34228
    G=sp.expand(P(xroot)-P(xroot-J)-troot)
    Gp=sp.Poly(G,J,domain=sp.ZZ)
    assert G==J**3-96*J**2+3073*J-34228
    assert sp.gcd(Gp,sp.Poly(sp.diff(G,J),J,domain=sp.ZZ)).degree()==0
    g29=sp.factor_list(G,modulus=29)[1]
    assert len(g29)==1 and sp.degree(g29[0][0],J)==3
    expected={
      "Res(q1,q4)":[99,80,66],"Res(q3,q4)":[95,38,97],
      "Res(Pi13,q4)":[40,96,27],"Res(q1,Pi24)":[25,60,80],
      "Res(q3,Pi24)":[68,42,56],"Res(Pi13,Pi24)":[13,77,66],
    }
    field=QQ.frac_field(J,R)
    for name,rexpr in raw.items():
        F=primitive(rexpr,(alpha,L))
        FC,d=to_C(F.as_expr())
        assert d in (6,12,24)
        assert FC.eval({ap:sp.Rational(-4,19),lp:sp.Rational(1,19)})!=0
        aa,bb,cc=3*R,3*R**2,R*(R**2+1)-G
        E=sp.Poly(aa*y**2+bb*y+cc,y,domain=field)
        Kexpr=sp.expand(R**d*FC.as_expr().subs(
            {ap:J/R,lp:(xroot-J-y)/R},simultaneous=True))
        K=sp.Poly(Kexpr,y,domain=field)
        Kzero=sp.Poly(sp.expand(Kexpr.subs(R,0)),y,J,domain=QQ)
        assert Kzero.degree(y)==0 and Kzero.degree(J)==d
        m=K.degree()
        rem=K.rem(E)
        u=rem.coeff_monomial(y); v=rem.coeff_monomial(1)
        Hrat=sp.cancel(aa**(m-1)*(aa*v**2-bb*u*v+cc*u**2))
        H=primitive(sp.fraction(Hrat)[0],(J,R))
        rcontent=min(mon[1] for mon,c in H.terms() if c)
        Hprim=primitive(H.as_expr()/R**rcontent,(J,R))
        assert m==2*d//3 and rcontent==m
        assert Hprim.total_degree()==2*d and Hprim.degree(J)==2*d
        _,factors=Hprim.factor_list()
        assert len(factors)==1 and factors[0][1]==1

        K0=0
        for (u0,v0),coef in FC.terms():
            k=2*(d-u0-v0)
            if 0<=k<=v0:
                K0+=coef*J**u0*sp.binomial(v0,k)*(xroot-J)**(v0-k)*(-y)**k
        K0=sp.Poly(sp.expand(K0),y,J,domain=QQ)
        Qexpr=0
        for (ypow,jpow),coef in K0.terms():
            assert ypow%2==0
            Qexpr+=coef*J**jpow*Z**(ypow//2)
        q=primitive(sp.expand(Qexpr.subs(Z,G/3)),(J,))
        H0=sp.Poly(Hprim.as_expr().subs(R,0),J,domain=sp.ZZ)
        assert q.degree()==d and sp.cancel(H0.as_expr()/q.as_expr()**2)==3**m
        assert not q.rem(Gp).is_zero
        qmod=sp.Poly(q.as_expr(),J,modulus=101)
        rem101=qmod.rem(sp.Poly(G,J,modulus=101))
        vec=[int(rem101.nth(i))%101 for i in range(3)]
        assert vec==expected[name] and any(vec)
        print(name,"d=",d,"R-content=",m,"tracker-degree=",Hprim.total_degree(),
              "K(J,0,y)-degree=",Kzero.degree(y),"remainder101=",vec)
    print("PASS: all six alternate-anchor closing curves are rooted trackers.")

if __name__=="__main__":
    main()
