"""Literal nonpure cubic (4,6) split fibre arithmetic, SymPy only."""
import sympy as sp

a,b,k,j,m,s=sp.symbols("a b k j m s")
J,Lp,Ln,mu,C,E,D,rho,M0=sp.symbols("J Lp Ln mu C E D rho M0")
L=mu*(j*j+3*m*m)/4+j*C+m*D+E
lhs=sp.expand(mu*(a-k*j)-mu*J*(j*j+3*m*m)/4+(j-J)*(j*C+m*D+E))
rhs=sp.expand(rho*(m+M0+Lp*(j-J))*(m-M0+Ln*(j-J)))
p=sp.Poly(lhs-rhs,j,m)
assert sp.expand((p.coeff_monomial(m*m))-(-3*J*mu/4-rho))==0
assert sp.expand((p.coeff_monomial(j*m))-(D-rho*(Lp+Ln)))==0
assert sp.expand((p.coeff_monomial(j*j))-(C-J*mu/4-rho*Lp*Ln))==0
assert sp.expand((p.coeff_monomial(j))-(E-J*C-k*mu+2*J*rho*Lp*Ln+M0*rho*(Lp-Ln)))==0

c,eta,Lprod=sp.symbols("c eta Lprod")
r=-c*c*J
assert sp.cancel(r*r*((2*c*eta/r)**2-4*Lprod/r)-4*c*c*(eta**2+J*Lprod))==0

j0,k0,t,h=sp.symbols("j0 k0 t h")
G=lambda q,A:(4*A-q**3-4*k*q)/(3*q)
assert sp.simplify(G(j0,a).subs(a,(j0**3+4*k*j0)/4))==0
assert sp.diff(G(j0,a),a)==4/(3*j0)
assert sp.simplify(G(k0,a-h).subs(a,h+(k0**3+4*k*k0)/4))==0

# YR discriminant after multiplication by the actual gap.
T,R,S,d,p0,l,H,r,e,f,g=sp.symbols("T R S d p0 l H r e f g", nonzero=True)
lambda0=r/e
varpi=e*S**2+f*S*k0+g*k0**2
Cn=p0*S+(lambda0*varpi-r*S**2)/k0
q=k0*(T*T+p0*(T-S)+Cn+d)+r*(T-S)**2+l*(T-S)+H
qtarget=(k0+r)*T*T+(p0*k0-2*r*S+l)*T+d*k0-l*S+H+lambda0*varpi
assert sp.cancel(q-qtarget)==0
Disc=sp.expand(sp.discriminant(qtarget,T))
assert sp.Poly(Disc,S).coeff_monomial(S*S)==-4*r*k0

# In a degree-(2,3) fibre product, each shared simple upper branch
# loses one genus, and at most one lower ramification can lie over it.
for j1 in (2,3):
    assert (2*j1-2-j1+sp.gcd(2,j1))/2==1
assert 1+2*3-3==4
print("PASS (4,6) split cubic coefficient identities, branch loci, and genus budget")
