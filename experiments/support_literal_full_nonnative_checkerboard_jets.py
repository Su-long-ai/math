import sympy as S
X=S.symbols("X")
A,C,z,j,r,K,d,U,V=S.symbols("A C z j r K d U V",nonzero=True)
k=1/X
At=A-j
Ct=C-r
w=z-k
def Q(x,y):return x*x+x*y+y*y+K
def f(x):return x**3+K*x
def bq(c1,c2):
    a,b=c1;x,y=c2
    return S.expand((x-a)*Q(y,b)-(y-b)*Q(x,a)), S.expand((a-b)*Q(x,y)-(x-y)*Q(a,b))
def coeff(expr,p):
    return S.expand(expr).coeff(X,p).factor()
def check(expr,n,c0,c1):
    assert all(coeff(expr,p)==0 for p in range(-20,n)),(expr,n)
    assert S.factor(coeff(expr,n)-c0)==0,(coeff(expr,n),c0)
    assert S.factor(coeff(expr,n+1)-c1)==0,(coeff(expr,n+1),c1)
ab=(A,At),(z,w)
B0,D0=bq(*ab)
check(B0,-2,z-A,-(z-A)*(2*z+At)+Q(z,A))
check(D0,-2,j,-3*j*z-Q(A,At))
C_b=S.cancel((coeff(D0,-1)/j)-(coeff(B0,-1)/(z-A)))
assert S.cancel(C_b-(A-z-j-Q(A,At)/j-Q(z,A)/(z-A)))==0

s=r*j*X
u=U/X**2+V/X
v=u-s
Bb,Db=bq((z,w),(u,v))
Bc,Dc=bq((C,Ct),(u,v))
check(Bb,-5,-2*U**2*1, U-4*U*V)
check(Bc,-4,-2*r*U**2,-r*j*U**2-4*r*U*V)
check(Db,-5,3*U**2,6*U*V)
check(Dc,-4,3*r*U**2,6*r*U*V)
assert S.cancel((coeff(Db,-4)/coeff(Db,-5)-coeff(Bb,-4)/coeff(Bb,-5))-
                (coeff(Dc,-3)/coeff(Dc,-4)-coeff(Bc,-3)/coeff(Bc,-4))-
                (j/2+1/(2*U)))==0

J=d*(3*z-j-r)
alpha2=-2*d/3
beta2=d/3
beta3=2*z*d/3
alpha3=beta3-J
a=alpha2*X**2+alpha3*X**3
b=beta2*X**2+beta3*X**3
Bb0,Db0=bq((z,w),(z+a,w+b))
check(Db0,0,d,-2*d*(j+r))
assert coeff(Bb0,0)==-2*d
check(S.expand(f(z+a)-f(w+b)-f(z)+f(w)),0,-d,0)
Bb,Db=bq((z,w),(-w-b,-z-a))
check(Db,0,d,-2*d*(j+r))
check(Bb,0,-d,2*d*(j+r-2*z))
assert S.cancel(coeff(Db,1)/coeff(Db,0)-coeff(Bb,1)/coeff(Bb,0)+4*z)==0
check(S.expand(f(-w-b)-f(z)),-3,1,-3*z)
Bc,Dc=bq((C,Ct),(-w-b,-z-a))
check(Bc,-2,z+Ct,(z+Ct)*(C-2*z)+Q(-z,Ct))
check(Dc,-2,r,-3*z*r-Q(C,Ct))
assert S.cancel(-7*z-(-3*z+coeff(Dc,-1)/coeff(Dc,-2)-coeff(Bc,-1)/coeff(Bc,-2))-
                (C-3*z+Q(C,Ct)/r+Q(-z,Ct)/(z+Ct)))==0


# Independent real old-marked fixture; raw four-edge reductions require all
# literal four kernels to be live, not just the cancelled quotient.
from fractions import Fraction
from math import isqrt
AA=(17,24)
CC=(101,111)
zz=16
target=(83,61,172,178)
pivots=[(311,14,85,98),(107,96,37,108),(179,99,87,125),(139,323,367,437)]
raw=AA+CC+(zz,)
F=lambda x:x**3
q0=lambda x,y:x*x+x*y+y*y
def g(e):
    return e[0]-e[1]
def D(e):
    return F(e[0])-F(e[1])
def Z(e,h,which):
    return Fraction((D(e)-D(h))*(g(h) if which==1 else h[0]-e[0]),g(e)-g(h))
def PHI(e,h):
    a,b=e
    u,v=h
    return Fraction((F(u)-F(a))*(g(e)*q0(u,v)-g(h)*q0(a,b)),
                    (u-a)*q0(v,b)-(v-b)*q0(u,a))
def red(x,p):
    x=Fraction(x)
    return x.numerator*pow(x.denominator,-1,p)%p
def good(rs,p):
    return len(rs)==len(set(rs))==len({min(x%p,-x%p) for x in rs})==len({
        min(F(x)%p,-F(x)%p) for x in rs})
def elt(atom):
    p,w,u,v=atom
    assert all(p%d for d in range(2,isqrt(p)+1))
    B=(zz,w); DD=(u,v)
    t=D(AA)-D(B)
    assert t!=0 and t%p==0 and D(CC)-D(DD)==t and good(raw+atom[1:],p)
    return B,DD,t
b,dd,tt=elt(target)
for pE in pivots:
    elt(pE)
    assert good(raw+target[1:]+pE[1:],pE[0]) and tt%pE[0]
j0,r0,k0,s0=map(g,(AA,CC,b,dd))
DEL=D(AA)-D(CC)
h1=sum(Z(e,h,1)*a for e,h,a in [(AA,CC,1),(dd,b,1),(AA,b,-1),(dd,CC,-1)])
h2=sum(Z(e,h,2)*a for e,h,a in [(AA,CC,1),(dd,b,1),(AA,b,-1),(dd,CC,-1)])
h1h=h1-Z(AA,CC,1)
h2h=h2-Z(AA,CC,2)
assert h1h==Fraction(DEL*k0,k0-s0)+tt*(Fraction(k0,k0-j0)+Fraction(r0,s0-r0))
assert h2h==Fraction(DEL*(zz-dd[0]),k0-s0)+tt*(Fraction(zz-AA[0],k0-j0)+Fraction(CC[0]-dd[0],s0-r0))
phases=[PHI(e,h) for e,h in [(AA,CC),(b,dd),(AA,b),(CC,dd)]]
nu=phases[0]*phases[1]/phases[2]/phases[3]
for (p,*_),gold in zip(pivots,[(80,282),(6,76),(30,58),(105,48)]):
    assert all(red(x,p) for x in phases)
    assert (red(h1,p),red(nu,p))==gold
# Both finite exceptional-locus tests exclude this actual prefix.
ba=Fraction(AA[0]-zz-j0)-Fraction(q0(*AA),j0)-Fraction(q0(zz,AA[0]),zz-AA[0])
bc=Fraction(CC[0]-3*zz)+Fraction(q0(*CC),r0)+Fraction(q0(-zz,CC[1]),zz+CC[1])
assert (2*ba-j0)**2!=3*r0*j0 and ba!=bc
print("formal small/aligned/reflected jets and four real nonnative full mixed observations verified")

# An actual local decoder: each cross-measuring prime takes the *full* mixed
# label, while the recipient's own old q is used only through q | t_F.
def abq(e,g0):
    a,b=e
    x,y=g0
    return ((x-a)*q0(y,b)-(y-b)*q0(x,a),
            (F(x)-F(a))*(g(e)*q0(x,y)-g(g0)*q0(a,b)))

field={}
for p,*_ in pivots:
    nonzero=[j0,r0,DEL,zz-AA[0],zz-CC[0],zz+CC[1],AA[0]+CC[1],
             q0(zz,AA[0]),q0(zz,CC[0]),3*AA[0]**2,
             (2*ba-j0)**2-3*r0*j0,ba-bc]
    assert all(red(x,p) for x in nonzero)
    Hq,Nq=red(h1h,p),red(nu,p)
    sqr={}
    for y in range(p):
        sqr.setdefault(y*y%p,[]).append(y)
    candidates=set()
    alternatives=[set(),set(),set()]
    expected_mu,expected_q1,expected_q2=(55,270,18252)
    for k in range(1,p):
        if k in (j0%p,r0%p):
            continue
        w=(zz-k)%p
        t=(F(w)-F(zz)+D(AA))%p
        for s in range(1,p):
            if s in (r0%p,k):
                continue
            if (DEL*k*pow(k-s,-1,p)+t*(k*pow(k-j0,-1,p)+r0*pow(s-r0,-1,p)))%p!=Hq:
                continue
            ds=(D(CC)-t)%p
            xval=((4*ds-s**3)*pow(3*s,-1,p))%p
            for uu in sqr.get(xval,[]):
                u=(uu+s)*pow(2,-1,p)%p
                v=(u-s)%p
                bb=(zz,w)
                d=(u,v)
                raw=[abq(e,gg) for e,gg in [(AA,CC),(bb,d),(AA,bb),(CC,d)]]
                readings=(w+u-v,(zz-w)*(u-v),(zz-u)*(w-v))
                for ii,expected in enumerate((expected_mu,expected_q1,expected_q2)):
                    if (readings[ii]-expected)%p==0:
                        alternatives[ii].add((w,u,v))
                if any(not B%p or not N%p for B,N in raw):
                    continue
                pv=[N*pow(B,-1,p)%p for B,N in raw]
                if (pv[0]*pv[1]-Nq*pv[2]*pv[3])%p==0:
                    candidates.add((w,u,v))
    assert tuple(y%p for y in target[1:]) in candidates
    assert all(tuple(y%p for y in target[1:]) in menu and len(menu)<=36 for menu in alternatives)
    field[p]={x[0] for x in candidates}
assert field=={311:{61,129},107:{38,61},179:{27,52,61,72},139:{61}}
q=target[0]
q_read={w for w in range(q) if (F(w)-F(zz)+D(AA))%q==0}
assert q_read=={61} and DEL%q
support=range(1,438)
assert [w for w in support if w%311 in field[311] and w%q in q_read]==[61]
assert [w for w in support if w%311 in field[311] and w%107 in field[107]]==[61]
assert (b[0]-b[1])*(dd[0]-dd[1])==270 and (b[0]-dd[0])*(b[1]-dd[1])==18252
print("CRT recovered w=61 and exact matching products 270, 18252; no own-q mixed label read")
