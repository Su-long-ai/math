"""Exact terminal residue checks for the 11-adic pure D9 cusp cut."""
import sympy as S
s,d,p,q,B,C,h=S.symbols('s d p q B C h')
X=S.symbols('X')
def eq(a,b): assert S.cancel(a-b)==0,(a,b)
def residual(h,C):
    r=s**3+p*s+q
    z=(-3*r+B)*s+C*(s*s+S.Rational(2,3)*p)-h*r/4
    Z0=S.rem(z,r,s)
    cp=S.Poly(S.resultant(r,X-Z0,s),X)
    assert cp.nth(2)==0
    k,l=cp.nth(1),-cp.nth(0)
    W2,rem=S.div(4*(l-z**3-k*z)-r**3-4*k*r,108*r,s)
    assert rem==0 and S.Poly(W2,s).LC()==1
    Q=s**4
    for i in range(3,-1,-1):
        Q+=S.factor(S.Poly(W2-(s-d)*Q*Q,s).nth(5+i)/2)*s**i
    F=S.Poly(W2-(s-d)*Q*Q,s)
    assert F.degree()==4
    return F,k,l
F,k,l=residual(h,C)
eq(S.Poly(F.nth(4),q).nth(1),(12*d+h)**2/192)
assert S.degree(F.nth(4),q)==1
F,k,l=residual(-12*d,C)
assert F.nth(4).diff(p)!=0 and F.nth(4).diff(p).is_number
p0=S.solve(F.nth(4),p)[0]
F3=F.nth(3).subs(p,p0)
assert F3.diff(q)!=0 and F3.diff(q).is_number
q0=S.solve(F3,q)[0]
f=[S.fraction(S.factor(F.nth(i).subs(p,p0).subs(q,q0)))[0] for i in range(3)]
assert [S.degree(a,B) for a in f]==[4,3,2]
eq(S.Poly(f[0],B).LC(),-15116544)

kp=S.Poly(S.fraction(S.factor(k.subs(p,p0).subs(q,q0)))[0],B,C,d).primitive()[1].as_expr()

def unit(x):
 a,b=S.fraction(S.cancel(x))
 return int(a)%11!=0 and int(b)%11!=0
assert unit(F.nth(4).diff(p)) and unit(F3.diff(q))
for form in [p0,q0]:
 assert all(int(x.q)%11 for x in S.Poly(form,B,C,d,domain=S.QQ).coeffs())
J4=15116544*B**4-933120*B**3+38880*B**2+432*B+1
G=S.groebner([*f,kp],B,C,d,modulus=11,order='grevlex')
assert list(G)==[B**4-4*B**3+2*B**2+B+4,C,d]
assert all(J4.subs(B,i)%11 for i in range(11))
print("PASS: singular-scale pure residue over F11 excluded")
# In the regular chart we may recover the top four coefficients and F4 without l:
# its contribution to the division by the monic r only changes the remainder.
r=s**3+p*s+q
Z=(-3*r+B)*s+C*(s*s+2*p/3)-h*r/4
v=S.Symbol('v')
d=(1-h)/12
U,_=S.div(-4*Z**3-v*r**3,108*r,s)
Q=s**4
for i in range(3,-1,-1):
 Q+=S.factor(S.Poly(U-(s-d)*Q**2,s).nth(5+i)/2)*s**i
F4=S.Poly(U-(s-d)*Q**2,s).nth(4)
qexpr=(
 -1769472*B*C-36864*B*h+27648*B+73728*C*C*h-36864*C*C
 +3072*C*h*h-4608*C*h+294912*C*p+49152*C*v+1920*C+32*h**3
 +2048*h*h*v-80*h*h+4608*h*p-1024*h*v+70*h+98304*p*v
 -3840*p+256*v-21)/55296
eq(F4,(q-qexpr)/192)
k0=B*B*p+3*B*C*q-C*C*p*p/3
l0=-B**3*q+2*B*B*C*p*p/3+B*C*C*p*q+2*C**3*p**3/27+C**3*q*q
T=S.Poly(S.resultant(r,X-S.rem(Z,r,s),s),X)
eq(T.nth(2),0);eq(T.nth(1),k0);eq(-T.nth(0),l0)
from itertools import product
def add(a,b,p):
 c=[0]*max(len(a),len(b))
 for i,x in enumerate(a):c[i]=x
 for i,x in enumerate(b):c[i]=(c[i]+x)%p
 return c
def scale(a,x,p):return [(u*x)%p for u in a]
def mul(a,b,p):
 c=[0]*(len(a)+len(b)-1)
 for i,x in enumerate(a):
  for j,y in enumerate(b):c[i+j]=(c[i+j]+x*y)%p
 return c
def div(a,b,p):
 c=list(a); r=[0]*(len(a)-len(b)+1)
 iv=pow(b[-1],-1,p)
 for k in range(len(r)-1,-1,-1):
  r[k]=c[k+len(b)-1]*iv%p
  for j in range(len(b)):c[k+j]=(c[k+j]-r[k]*b[j])%p
 return r,c

P=11
iv=[0]+[pow(i,-1,P) for i in range(1,P)]
def ev(A,d):
 return sum(u*pow(d,i,P) for i,u in enumerate(A))%P
def der(A):
 return [i*A[i]%P for i in range(1,len(A))]
out=[];pre=0
vs=sorted(set(pow(i,3,P) for i in range(1,P)))
for h,v,p,b,c in product(range(P),vs,range(P),range(P),range(P)):
 d=(1-h)*iv[12%P]%P
 q=(-1769472*b*c-36864*b*h+27648*b+73728*c*c*h-36864*c*c
    +3072*c*h*h-4608*c*h+294912*c*p+49152*c*v+1920*c+32*h**3
    +2048*h*h*v-80*h*h+4608*h*p-1024*h*v+70*h+98304*p*v
    -3840*p+256*v-21)*iv[55296%P]%P
 k=(b*b*p+3*b*c*q-c*c*p*p*iv[3])%P
 if k:continue
 l=(-b**3*q+2*b*b*c*p*p*iv[3]+b*c*c*p*q+2*c**3*p**3*iv[27%P]+c**3*q*q)%P
 if not l:continue
 pre+=1
 r=[q,p,0,1]
 Z=add([2*c*p*iv[3],b,c],mul(r,[-h*iv[4%P],-3],P),P)
 U=add(add([4*l],scale(mul(Z,mul(Z,Z,P),P),-4,P),P),scale(mul(r,mul(r,r,P),P),-v,P),P)
 F,R=div(U,scale(r,108,P),P)
 assert not any(R),(P,h,v,p,b,c,q)
 Q=[0,0,0,0,1]
 for i in (3,2,1,0):
  Q[i]=(F[5+i]-mul([-d,1],mul(Q,Q,P),P)[5+i])*iv[2]%P
 if F==mul([-d,1],mul(Q,Q,P),P):
  out.append((p,b,c,q,h,v,l,d,r,Z,Q))
assert pre==11189
assert out==[(3,8,6,4,1,2,10,0,[4,3,0,1],[0,9,8,8,8],[5,0,10,7,1])]
_,_,_,_,_,_,_,d,r,Z,Q=out[0]
assert ev(Q,d)==5
ss=S.Symbol('s')
a=S.Poly(sum(u*ss**i for i,u in enumerate(der(r))),ss,modulus=11)
b=S.Poly(sum(u*ss**i for i,u in enumerate(der(Z))),ss,modulus=11)
assert a.gcd(b).degree()==0
# Explicit 11-units in the finite collision and far-scale Taylor ledgers.
assert all(unit(S.Rational(x)) for x in [
 733835427840,995328,5971968,214990848,3072,5159780352,82556485632,
 47552535724032,851946664988327804928,108,162,25,497664,73728,
 4320,640,27,4,72,288,243,
])
assert [q for q in range(11) if q**3%11==1]==[1]
assert S.resultant((ss+1)**3-2,ss**3-4,ss)==-243
print("PASS: complete regular pure F11 residue is immersive")
