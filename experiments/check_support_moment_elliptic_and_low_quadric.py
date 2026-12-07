"""Exact raw moment, elliptic and Eckardt-quadric jet identities."""
from itertools import combinations,product
import sympy as S


a,b,c,d,W,kap,C=S.symbols("a b c d W kap C")
raw=(a,b,c,d,W)
s=a+b-c-d
q=a*a+b*b-c*c-d*d
f=lambda x:x**3+kap*x
F=f(a)+f(b)-f(c)-f(d)


def check_moments():
    assert S.expand(3*q*q+s**4+4*kap*s*s-4*F*s-12*(a-c)*(a-d)*(b-c)*(b-d))==0
    D=2*b*s-q-s*s
    assert S.expand(D+2*(a-c)*(a-d))==0
    assert S.expand(2*(f(s-b)+f(b)-F)-3*D*(c+d))==0
    ds=a-c
    assert S.expand(2*ds*a-(q-2*b*s+s*s+(2*b-2*s)*ds+2*ds**2))==0
    assert S.expand((a-c)*(a-d)-((s*s+q)/2-b*s))==0
    delta=S.symbols("delta")
    U,A=S.symbols("u alpha")
    # u=z+t gives t=(u-delta/u)/2. The quartic is literal.
    tx=(U-delta/U)/2
    assert S.cancel(4*U**2*((tx+1)**2+delta)-((U**2+2*U+delta)**2-8*delta*U))==0
    # Weierstrass transition via the second quartic discriminant.
    assert S.expand(A*A*((2-A)**2-4*(delta-2*delta/A))-A*(A-2)*(A*A-2*A-4*delta))==0
    x=S.symbols("x")
    p=x*(x*x+(1+2*delta)*x+delta**2)
    assert S.factor(16*S.discriminant(p,x))==16*delta**4*(4*delta+1)
    assert S.expand(p.subs(x,-delta)-delta**2)==0
    print("literal signed moment, true factor and Weierstrass identities")


def jets():
    pairs=[(0,2),(0,3),(1,2),(1,3)]
    points=[{x:int(k in pair) for k,x in enumerate(raw)} for pair in pairs]
    mon=[x*y for i,x in enumerate(raw) for y in raw[i:]]
    def conditions(i,m):
        P=points[i]
        l,r=pairs[i]
        if m==0:
            return []
        if m==1:
            return [[z.subs(P) for z in mon]]
        return [[(S.diff(z,raw[k])+(S.diff(z,raw[r]) if k==l else 0)).subs(P)
                 for z in mon] for k in range(5) if k!=r]
    def coeff(P):
        poly=S.Poly(P,*raw)
        return S.Matrix([poly.coeff_monomial(x) for x in mon])
    allbases=[s*s,q,W*s,W**2]
    # Any three doubles force all four; representative index choices are
    # not assumed in this check.
    for I in combinations(range(4),3):
        A=S.Matrix(sum((conditions(i,2) for i in I),[]))
        assert A.rank()==11
        assert S.Matrix.hstack(*(coeff(x) for x in allbases)).rank()==4
        assert all(A*coeff(x)==S.zeros(A.rows,1) for x in allbases)
    for I,other in [
        ((0,1),b),
        ((0,3),a-c),
    ]:
        bases=allbases+[s*other,W*other]
        A=S.Matrix(sum((conditions(i,2 if i in I else 1) for i in range(4)),[]))
        assert A.rank()==9
        assert S.Matrix.hstack(*(coeff(x) for x in bases)).rank()==6
        assert all(A*coeff(x)==S.zeros(A.rows,1) for x in bases)
    print("15-coefficient Eckardt jets: all triple ranks 11, both pair ranks 9")


if __name__=="__main__":
    check_moments()
    jets()
