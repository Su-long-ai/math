"""Exact co-N&D coefficients and literal small-native reflection identities."""
import sympy as S
j,k,a,b,L,K,g,C,m=S.symbols('j k a b L K g C m')
B=lambda J,A,L: m/L*(J**2-3*A*J+3*A*A+K)-L*L*J*J/3-4*K/3
ell=a-b
U,V=B(j,a,L),B(k,b,1/L)
W=(L*j-k/L)**2+4*ell*(ell-j+k)
T=S.expand((U+V-W)**2-4*U*V)
F=j*(j*j-3*a*j+3*a*a+K)-g
R=k*(k*k-3*b*k+3*b*b+K)-g
T=S.Poly(S.rem(S.rem(T,F,j),R,k),j,k)
c=lambda i,l:T.coeff_monomial(j**i*k**l)
p22=9*L**3*m**2+6*(L**6+1)*m-32*L**3
p21=-6*L**4*b*m+8*L**3*a+16*L**3*b-24*L*a-9*L*b*m**2+24*L*b+12*a*m-12*b*m
assert S.factor(c(2,2)+2*p22/(9*L**3))==0
assert S.factor(c(2,1)+2*p21/(3*L))==0
n=S.symbols("n",nonzero=True)
assert S.limit(p21.subs(m,n*L**3)/L,L,0)==24*(b-a)
assert S.limit(p21.subs(m,n/L**3)*L**5,L,0)==-9*b*n*n

a,b,y,v,A,B,Z,V=S.symbols("a b y v A B Z V")
f=lambda x:x**3+K*x
scoreC=f(a)-f(y)-f(A)+f(Z)
lag=f(a)+f(v)-f(b)-f(y)
origD=(a-y)*(b-v)-(A-Z)*(B-V)
newD=origD.subs({a:-b,b:-a},simultaneous=True)
assert S.expand(newD-origD-(a+b)*(y+v))==0
assert S.expand(scoreC.subs({a:-b},simultaneous=True)-scoreC+f(a)+f(b))==0
sub={a:-y,y:-a}
assert S.expand(scoreC.subs(sub,simultaneous=True)-scoreC)==0
assert S.expand(lag.subs(sub,simultaneous=True)-lag)==0
assert S.expand(origD.subs(sub,simultaneous=True)-origD)==0
N=(a-b)*(y-v)-(A-B)*(Z-V)
assert S.expand(N.subs(sub,simultaneous=True)-N-(a+y)*(b+v))==0

# The true positive q23 raw-reordering obstruction remains; reflection repairs it.
sx=(6,35,76,67);sy=(4,18,56,8);q=23
t=lambda u:u[0]**3+u[3]**3-u[1]**3-u[2]**3
assert t(sx)==t(sy)==-180872 and t(sx)%q==0
u0,u1,u2,u3=sx;v0,v1,v2,v3=sy
n = origD.subs({a:u0,b:u1,y:u2,v:u3,A:v0,B:v1,Z:v2,V:v3})
assert n%q==0
post=(-u1,-u0,u2,u3)
assert t(post)==t(sx)
p={a:post[0],b:post[1],y:post[2],v:post[3],A:v0,B:v1,Z:v2,V:v3,K:0}
I=scoreC*((a-y)-(A-Z))*(b-v)*(B-V)*((b-v)-(B-V))*origD
H=[f(a)-f(b)-f(A)+f(B),N,a-b-A+B,y-v-Z+V]
assert I.subs(p)%q!=0 and all(x.subs(p)%q!=0 for x in H)
print("PASS: all double-numerator coefficients and true q23 reflection recovery")
