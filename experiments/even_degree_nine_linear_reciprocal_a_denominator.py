"""Exact first and modular-witness second elimination on a+k=l^2."""
import sympy as s

x,k,h,a,b,l,q,K,U=s.symbols("x k h a b l q K U")
R,T=x**3-3*k*x-h,a*x*x+b*x-2*a*k
P=s.Poly(((x+l)**3+K)*R**2+3*(x+l)**2*R*T+3*(x+l)*T**2+s.div(T**3,R,x)[0],x)
Q=x*x+q*x+a-2*k+1+(q-l)*q
J0=x**3+l*x*x+(a-2*k+1)*x
J=J0+(P.nth(6)-s.Poly(J0**3-3*Q**2*J0+2*Q**3,x).nth(6))/3
F=s.Poly(P.as_expr()-J**3+3*Q**2*J-2*Q**3,x)
assert F.degree()==5
g=a*a*k*k+a*b*h+b*b*k
num=lambda z:s.cancel(z).as_numer_denom()[0]
X=[s.expand(F.nth(i).subs(K,U-h)) for i in range(5,-1,-1)]
U0=s.solve(X[0],U)[0]
Y=[s.cancel(z.subs(U,U0)) for z in X[1:]]
b0=s.solve(Y[0],b)[0]
a0=l*l-k
assert s.cancel(s.diff(b0.subs(a,a0),h)-1)==0
G,C3,C2,C1,C0=[s.cancel(num(z.subs(b,b0)).subs(a,a0)) for z in [g]+Y[1:]]
assert s.degree(C2,h)==0 and s.degree(C2,q)==4

D=s.Poly(C2,q)
top=D.nth(4)
assert s.expand(top-3*((4*l*l-16*l+9)*k+12*l*l-9))==0
k0=s.solve(top,k)[0]
other=[num(D.nth(j).subs(k,k0)) for j in range(4)]
assert s.Poly(s.gcd_list(other),l).monic().as_expr()==l-1

def select(f,variables,degrees,legal):
    FF=s.factor_list(f)[1]
    aa=[u for u,e in FF if tuple(s.degree(u,x) for x in variables)==degrees]
    assert len(aa)==1 and next(e for f,e in FF if f==aa[0])==1
    for u,e in FF:
        if u!=aa[0]:
            assert any(s.expand(u-v)==0 or s.expand(u+v)==0 for v in legal)
    return aa[0]

A=select(s.resultant(G,C3,h),(q,k,l),(10,11,18),[l,k-1])
E=select(s.resultant(C2/3,A,q),(k,l),(42,84),[l,k-1])
assert s.gcd_list(s.Poly(E,k).all_coeffs())==1

# Raw characteristic-zero comparison is Res_q(C2, Res_h(G,C1)).
# At least C2 keeps full q-degree. If the other q-degree drops,
# the raw specialization gains only a power of lc_q(C2), coprime to E.
sub=lambda t,*vs:s.Poly(t.subs(l,3),*vs,modulus=101)
Ep,Dp,Gp,Cp=sub(E,k),sub(C2,q,k),sub(G,h,q,k),sub(C1,h,q,k)
assert s.degree(G,h)==s.degree(C1,h)==Gp.degree(h)==Cp.degree(h)==2
assert Ep.degree()==42 and Dp.degree(q)==4
dl=s.Poly(s.Poly(Dp.as_expr(),q).LC(),k,modulus=101)
assert Ep.gcd(dl).degree()==0
Hp=Gp.resultant(Cp)
Rp=Dp.resultant(Hp)
assert Hp.degree(q)==11 and Rp.degree()==85
assert Ep.resultant(Rp)==-24
print("Mixed affine reciprocal a-denominator certificate passed")
