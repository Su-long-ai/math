"""Exact two-stage resultants on 2q=(k+1)(l+1)."""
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
q0=(k+1)*(l+1)/2
G,C3,C2,C1,C0=[s.cancel(num(z.subs(b,b0)).subs(q,q0)) for z in [g]+Y[1:]]
D=s.cancel(C2/(-3*(k-1)**2/16))
assert s.degree(D,h)==0 and s.Poly(D,a).LC()==32

# A factor check also verifies no extra exceptional components are discarded.
def select(F,variables,degrees,legal):
    FS=s.factor_list(F)[1]
    out=[f for f,e in FS if tuple(s.degree(f,x) for x in variables)==degrees]
    assert len(out)==1 and next(e for f,e in FS if f==out[0])==1
    for f,e in FS:
        if f!=out[0]:
            assert any(s.expand(f-z)==0 or s.expand(f+z)==0 for z in legal)
    return out[0]

def check(A,B,expected):
    assert s.gcd_list(s.Poly(A,k).all_coeffs())==s.gcd_list(s.Poly(B,k).all_coeffs())==1
    ap,bp=[s.Poly(p.subs(l,3),k,modulus=101) for p in [A,B]]
    assert (ap.degree(),bp.degree())==(s.degree(A,k),s.degree(B,k))
    assert ap.resultant(bp)==expected

# a = l^2-1.
z=l*l-1
bs=s.cancel(b0.subs({a:z,q:q0},simultaneous=True))
assert s.degree(bs,h)==0
hs=s.solve(G.subs(a,z),h)[0]
S=select(C2.subs(a,z),(k,l),(3,4),[k-1,l-1])
A=select(num(C3.subs(a,z).subs(h,hs)),(k,l),(7,9),[k-1,l-1])
check(A,S,34)

# a != l^2-1.
A=select(s.resultant(G,C3,h),(a,k,l),(8,9,18),[k-1,l,a-z])
B=select(s.resultant(G,C1,h),(a,k,l),(9,11,20),[k-1,l,a-z])
RA=select(s.resultant(D,A,a),(k,l),(29,38),[k-1,l,l-1])
RB=select(s.resultant(D,B,a),(k,l),(35,50),[k-1,l,l-1])
check(RA,RB,36)
print("Mixed affine reciprocal q-denominator certificate passed")
