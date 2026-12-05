"""Symbolic gates for the fixed-cubic literal denominator rescue."""
import itertools
import sympy as s

a,b,c,d,w,z,k,r=s.symbols("a b c d w z k r")
Q=lambda x,y:x*x+x*y+y*y+k
N=(c-d)*Q(a,w)-(a-w)*Q(c,d)
D=(a-c)*Q(w,d)-(w-d)*Q(a,c)
core=a*a*(c-d)-a*(2*c*d+d*d+k)+2*c**3+c*d*d+(2*c-d)*k
assert s.expand(s.resultant(N,D,w)-3*(a-c)*(a-d)**2*(a+d)*(c-d)*core)==0
q=a*a+a*z+z*z+k
red=lambda p:s.Poly(p,a).rem(s.Poly(q,a)).as_expr().expand()
G=s.Poly(red(core),a)
assert s.expand(G.nth(1)+2*c*d+c*z+d*d-d*z+k)==0
assert s.expand(G.nth(0)-(2*c**3+c*d*d+c*k+z*z*(d-c)))==0
bad=3*r*r*(3*z+2*r)**2*(3*z*z+4*k)-16*k*(3*z*z+3*r*z+r*r+k)**2
assert s.Poly(bad,z).nth(4)==81*r*r-144*k
assert s.expand(bad.subs(k,9*r*r/16)).coeff(z,3)==-54*r**3

# Check the actual two-root rescue polynomials in the completed variable a.
NV=(a-b)*Q(c,d)-(c-d)*Q(a,b)
DV=(c-a)*Q(d,b)-(d-b)*Q(c,a)
assert s.expand(DV.subs(a,c)+(d-b)*(3*c*c+k))==0
assert s.Poly(DV,d).nth(2)==c-a
res=s.factor(s.resultant(NV,DV,a))
fac=[p for p,m in s.factor_list(res)[1] if s.degree(p,d)==3]
assert len(fac)==1 and s.Poly(fac[0],d).nth(3) in (-2,2)
rho,AA,BB=s.symbols("rho AA BB")
norm=-DV/(d-b)
assert s.cancel(norm.subs(Q(d,b),rho*(d-b)) -
 (a*a+(c+rho)*a+c*c+k-c*rho))==0
assert s.expand((2*c*c-AA*c+k-BB).subs({AA:c+rho,BB:c*c+k-c*rho}))==0

# Sample an actual pure/nonpure physical source and test the blocked-primitive
# rescue on a nonpure genuine octet. P is a deliberately blocked coefficient,
# not an assertion about the unspecified lissity certificate of the proof.
EE=(17,25,33,38); FF=(47,15,125,123)
f=lambda X:X**3+X
level=lambda X:sum(v*f(x) for x,v in zip(X,(1,-1,-1,1)))
assert level(EE)==level(FF)==8220
par={k:1,b:FF[1],c:FF[2],d:FF[3]}
P=s.Poly((a*a+a*c+c*c+k).subs(par),a)
n1=s.Poly(NV.subs(par),a)
d1=s.Poly(DV.subs(par),a)
u1=s.Poly((c**3+k*c-(a**3+k*a)).subs(par),a)
assert s.gcd(P,u1).degree()==2
assert d1.discriminant() and s.gcd(d1,P).degree()==0
assert s.gcd(d1,n1).degree()==s.gcd(d1,u1).degree()==0

# Verify all lower branch degeneracy certificates in exact Q[a]/Q(a,z)
# on representative positive integer tails with both signs of kappa.
cert=[
 s.discriminant(N,w),s.discriminant(D,w),core,N.subs(w,a),D.subs(w,a),
 s.resultant(N,3*w*w+k,w),s.resultant(D,3*w*w+k,w)
]
compiled=[]
for P0 in cert:
    G=s.Poly(red(P0),a)
    compiled.append((s.lambdify((z,c,d,k),G.nth(0),"math"),
                     s.lambdify((z,c,d,k),G.nth(1),"math")))
count=0
for K,Z,C,E in itertools.product((-49,-7,0,1,16,49),range(38,50),range(40,49),range(43,52)):
    if C==E: continue
    assert -3*Z*Z-4*K<0
    for v,u in compiled:
        assert v(Z,C,E,K) or u(Z,C,E,K)
    count+=1
assert count==5400
print("fixed-cubic lower exact gates, coefficient reconstruction, physical denominator rescue:",count)
