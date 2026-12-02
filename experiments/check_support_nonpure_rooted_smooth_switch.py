import sympy as s
X,Y,A,B,k,r,b,H,C,D,t=s.symbols('X Y A B k r b H C D t')
aa,bb,cc,dd,U=s.symbols('aa bb cc dd U')
P=aa*U**3+bb*U**2+cc*U+dd
Z=3*aa*U+bb
kap=9*aa*cc-3*bb*bb
assert s.expand(27*aa*aa*P-(Z**3+kap*Z)-27*aa*aa*dd+9*aa*bb*cc-2*bb**3)==0
f=lambda x:x**3+k*x
h=Y-X
Hs=(A-X)-(B-X)-h
Cs=(A-X)**2-(B-X)**2-h*h
Ds=(A-X)**3-(B-X)**3-h**3
Q=A*A-B*B-Y*Y+X*X
T=f(A)-f(B)-f(Y)+f(X)
K=(X-B)*(X-Y)*(A-B)*(A-Y)
SS=9*Q*Q+12*k*Hs*Hs-12*T*Hs
assert s.expand(Q-2*X*Hs-Cs)==0
assert s.expand(T-(3*X*X+k)*Hs-3*X*Cs-Ds)==0
assert s.expand(Ds-3*Cs*h+3*Hs*h*h+(B-Y)**3-(A-Y)**3-(X-Y)**3)==0
assert s.expand(SS+3*(4*Hs*Ds-3*Cs*Cs))==0
assert s.expand(SS-36*K+3*Hs**4)==0
assert s.expand(2*X*Hs-Hs*Hs-Q+2*(A-B)*(A-Y))==0
G=D*r**3+3*b*C*r*r+(3*b*b+k)*H*r-t
a=D-3*C*C/(4*H)
assert s.cancel(G.subs(b,-C*r/(2*H))-(a*r**3+k*H*r-t))==0
assert s.cancel(s.diff(G,r).subs(b,-C*r/(2*H))-(3*a*r*r+k*H))==0
assert s.expand(4*H*(4*k**3*H**3+27*a*t*t)-(16*k**3*H**4+27*(4*H*D-3*C*C)*t*t))==0
for tup in [(1,4,7,2,1),(3,8,5,2,-7),(2,8,3,5,6),(35,32,64,63,1)]:
    subst=dict(zip([X,Y,A,B,k],tup))
    HH,CC,DD,TT,ds,kk=[expr.subs(subst) for expr in (Hs,Cs,Ds,T,SS,k)]
    assert HH and DD and TT and ds and 16*kk**3*HH**4-9*TT*TT*ds
    gb=G.subs({H:HH,C:CC,D:DD,t:TT,k:kk})
    disc=s.Poly(s.discriminant(gb,r),b)
    assert disc.degree()==6
    # At least one non-special factor remains when the available special multiplicities are removed.
    exc=s.Poly(b*(3*b*b+kk)*(b-tup[0])**2,b)
    assert s.gcd(disc,exc).degree()<6
print("true switch normalization, smoothness/primitive product and nonspecial branch fixtures checked")
