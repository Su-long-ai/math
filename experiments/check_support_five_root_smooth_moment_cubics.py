"""Exact smooth moment-cubic fixtures over one true original five-prefix."""
import sympy as z
s,q,w=z.symbols('s q w')
a,b,c,d,k=1,4,2,3,0
f=lambda x:x**3+k*x
C=f(a)+f(b)-f(c)-f(d)
s0=a+b-c-d
q0=a*a+b*b-c*c-d*d
B=2*(C-f(a)-f(s-a))
P=2*a*s-s*s
D=q-P
assert B.subs(s,s0)==3*(c+d)*D.subs({s:s0,q:q0})
assert z.Poly(B,s).is_irreducible
def adjust(H):
    F=H-z.rem(z.Poly(H.subs(q,P),s),z.Poly(B,s)).as_expr()
    return z.expand(F-F.subs({s:s0,q:q0})*D/D.subs({s:s0,q:q0}))
fixtures=[
    (0,q**3+s**3,0,12,None),
    (1,s*(q*q+s*s),0,9,None),
    (2,s*s*q,1,6,1),
    (2,s*s*q,2,6,2),
    (3,s**3,1,6,None),
]
for m,top,v,raw_degree,want_k in fixtures:
    F=z.Poly(adjust(top)+v*adjust(q*q),s,q).clear_denoms()[1].as_expr()
    FH=z.Poly(F,s,q).homogenize(w).as_expr()
    for i,others in ((s,(q,w)),(q,(s,w)),(w,(s,q))):
        grad=[z.diff(FH,x).subs(i,1) for x in (s,q,w)]
        GB=z.groebner(grad,*others,domain=z.QQ)
        assert len(GB.polys)==1 and GB.polys[0].as_expr()==1
    assert F.subs({s:s0,q:q0})==0
    common=z.gcd(z.Poly(F.subs(q,P),s),z.Poly(B,s))
    assert common.degree()==3
    at_inf=z.Poly(FH.subs({q:1,w:0}),s)
    assert min(j[0] for j,_ in at_inf.terms())==m
    if m==2:
        # After q=1 projectively, solve a smooth formal w(s).
        Wloc=0
        Fchart=FH.subs(q,1)
        for j in range(1,5):
            c_j=z.symbols('c_j')
            c=z.expand(Fchart.subs(w,Wloc+c_j*s**j)).coeff(s,j)
            Wloc+=z.solve(c,c_j)[0]*s**j
        Dnum=z.expand(s*s-2*a*s*Wloc+Wloc)
        k_actual=4-min(j[0] for j,_ in z.Poly(Dnum,s).terms())
        assert k_actual==want_k
    print(f"smooth m={m}, common cubic, predicted raw degree {raw_degree}"
          + (f", actual k={want_k}" if want_k else ""))
