"""Exact reciprocal own-recut Laurent certificate plus finite sign gate."""
from itertools import product
import sympy as S


def infinity_certificate():
    beta = S.symbols("beta")
    dr = S.sqrt(-3)
    K = S.QQ.algebraic_field(dr)
    tau = dr/6
    E=(20,4,13,7)
    x,y,u,v=E
    Es=(v,u,y,x)
    z=S.Rational(x-y,u-v)
    signs=list(product([1,-1],repeat=2))

    def coeff(E,ell,sig):
        x,y,u,v=E
        m,n=[s*tau for s in sig]
        q=S.Rational(2,3)*(n*ell**3-m)
        aa=[m+S.Rational(1,2),m-S.Rational(1,2)]
        bb=[n+S.Rational(1,2),n-S.Rational(1,2)]
        a=[A-ell*B for A,B in zip(aa,bb)]
        b=[A+ell*B for A,B in zip(aa,bb)]
        d=[x-u,y-v]
        s=[x+u,y+v]
        R0=sum(B/A for A,B in zip(a,b))/2
        R1=sum(B*D/A**2-L/A for A,B,D,L in zip(a,b,d,s))/2
        R2=sum(B*D**2/A**3-L*D/A**2 for A,B,D,L in zip(a,b,d,s))/2
        return [S.simplify(q*T) for T in (R0,R1,R2)]

    vals={(r,sig):[coeff(T,r,sig) for T in (E,Es)]
          for r in (z,1/z) for sig in signs}
    need_second=0
    for a,c in product(signs,repeat=2):
        (L1,P1,Q1),(_,Pp1,Qp1)=vals[z,a]
        (L2,P2,Q2),(_,Pp2,Qp2)=vals[1/z,c]
        D1=P1-Pp1
        D2=P2-Pp2
        B1=Q1-Qp1
        B2=Q2-Qp2
        f=S.Poly(L1+L2*beta**3,beta,domain=K)
        g=S.Poly(D1+D2*beta**2,beta,domain=K)
        h=S.Poly(3*L2*beta*B1+3*L2*beta**2*B2-2*D2*(P1+P2*beta**2),beta,domain=K)
        assert S.gcd(f,g+h).degree()==0
        if S.gcd(f,g).degree():
            need_second+=1
    assert need_second==4
    return 16,need_second


def sign_gate(p):
    squares={}
    for a,b in product(range(1,p),repeat=2):
        if (a*a-b*b)%p==0:
            continue
        vals=frozenset(((a+b)%p,(a-b)%p,(-a+b)%p,(-a-b)%p))
        assert len(vals)==4
        squares[vals]=1
    tests=0
    for S0,T0,half_rho in product(squares,squares,range(p)):
        assert any(all((eps*D-diff+sg*half_rho)%p!=0
                       for eps,sg in product((-1,1),repeat=2))
                   for D,diff in product(S0,T0))
        tests+=1
    return tests


if __name__=="__main__":
    print("all branches, needing second relative coefficient",infinity_certificate())
    for p in (7,11,13,17,19):
        print("both live denominator tests",p,sign_gate(p))
