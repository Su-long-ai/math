#!/usr/bin/env python3
"""Linear-family full common-score CRT fixtures; the limiting height uses the note's planar lattice."""
from math import prod, isqrt
from itertools import combinations

A0=(23,94,63,84)
P=(1,2,1,2)
REF=(1,12,9,10)
C=842751
p,q,ordinary=1019,1031,101
ob=(3,19,21,99)
def prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def row(xs):
    x,y,z,w=xs
    return (x+y-z-w,x*x+y*y-z*z-w*w,x**3+y**3-z**3-w**3,
            (x-z)*(x-w)*(y-z)*(y-w),x**3+y**3)
def base(c):
    return tuple(x+c*y for x,y in zip(A0,P))
def good_signed(xs,r):
    xs=[x%r for x in xs]
    return (all(xs) and len({min(x,r-x) for x in xs})==len(xs)
            and len({min(x**3%r,(-x**3)%r) for x in xs})==len(xs))
def point(xs,r):
    L,U,t,K,C=row(xs)
    assert (64*K**3+t**4)%r
    e=3*U;b=-12*L;c=-18*L*L;d=-12*L**3+12*t
    x=(d*d*pow((4*e*e)%r,-1,r)-2*c*pow(3,-1,r))%r
    y=(d**3*pow((8*e**3)%r,-1,r)-c*d*pow((2*e)%r,-1,r)+b*e)%r
    assert (y*y-x**3-432*K*x+432*t*t)%r==0
    return (x,y)
def add(x,y,a,r):
    if x is None:return y
    if y is None:return x
    u,v=x;s,t=y
    if u==s and (v+t)%r==0:return None
    slope=(((3*u*u+a)*pow(2*v%r,-1,r)) if u==s else
           (t-v)*pow((s-u)%r,-1,r))%r
    z=(slope*slope-u-s)%r
    return z,(slope*(u-z)-v)%r
def multiples(z,a,r,n):
    out=[];w=None
    for _ in range(n):
        w=add(w,z,a,r);out.append(w)
    return out
def alt(r):
    sq={j*j%r:j for j in range(r)}
    for S in range(r):
        if (S*S+98*S+24972)%r:continue
        a=(S-30)*pow(2,-1,r)%r;b=(S+30)*pow(2,-1,r)%r
        if not (a and b):continue
        da=(4*C-a**3)*pow(3*a%r,-1,r)%r;db=(4*C-b**3)*pow(3*b%r,-1,r)%r
        if da not in sq or db not in sq:continue
        B=((a+sq[da])*pow(2,-1,r)%r,(a-sq[da])*pow(2,-1,r)%r,
           (b+sq[db])*pow(2,-1,r)%r,(b-sq[db])*pow(2,-1,r)%r)
        if not good_signed(A0+B,r):continue
        assert tuple(x%r for x in row(A0))==tuple(x%r for x in row(B))
        assert point(A0,r)==point(B,r)
        g,h=B[0]-B[2],B[1]-B[3]
        ratio=(-g*pow(h%r,-1,r))%r
        if ratio in sq and None not in multiples(point(A0,r),432*row(A0)[3],r,int(r**0.2)):
            return B,sq[ratio]
    return None

def family(par,V,W):
    a,b,z,w,k=par
    es=(a,b,a,b)
    fs=(z-b*b*k,w+a*a*k,z,w)
    alpha=(sum(e*f*f for e,f in zip(es[:2],fs[:2]))-
           sum(e*f*f for e,f in zip(es[2:],fs[2:])))*3
    beta=row(fs)[2]
    c=alpha*V+beta*W
    return tuple(360*W*x+c*y for x,y in zip(A0,P)),tuple(360*(V*x+W*y) for x,y in zip(es,fs))
def coef(par):
    a,b,z,w,k=par
    e=(a,b,a,b);f=(z-b*b*k,w+a*a*k,z,w)
    return 3*(sum(x*y*y for x,y in zip(e[:2],f[:2]))-sum(x*y*y for x,y in zip(e[2:],f[2:]))),row(f)[2]
def crt(labels):
    n=prod(p for p,a in labels)
    return (sum(a*(n//p)*pow((n//p)%p,-1,p) for p,a in labels)%n,n)
def h(par,v,w):
    A,B=family(par,v,w)
    return row(A)[4]-row(B)[4]
def polyadd(u,v,k):
    return [((u[i] if i<len(u) else 0)+k*(v[i] if i<len(v) else 0)) for i in range(max(len(u),len(v)))]
def polmul(u,v):
    w=[0]*(len(u)+len(v)-1)
    for i,x in enumerate(u):
        for j,y in enumerate(v):w[i+j]+=x*y
    return w
def rem(p,f,r):
    p=[x%r for x in p]
    for i in range(len(p)-1,len(f)-2,-1):
        c=p[i]*pow(f[-1]%r,-1,r)%r
        for j,x in enumerate(f):p[i-len(f)+1+j]=(p[i-len(f)+1+j]-c*x)%r
    return p[:len(f)-1]
fixed37=(9,13,10,35,36)
assert [h(fixed37,v,1)*pow(360**3, -1,37)%37 for v in range(37)]==[(-5*v**3-10*v*v+14*v-16)%37 for v in range(37)]
assert all((-5*v**3-10*v*v+14*v-16)%37 for v in range(37))
p37=( -16,14,-10,-5 )
o37=list(sum((tuple(v) for v in family(fixed37,0,1)),()))
one37=list(sum((tuple(v) for v in family(fixed37,1,1)),()))
lin=[[x,y-x] for x,y in zip(o37,one37)]
cub=[polmul(polmul(x,x),x) for x in lin]
for seq in (lin,cub):
    for i,j in combinations(range(8),2):
        for sign in (-1,1):assert any(rem(polyadd(seq[i],seq[j],sign),p37,37))
for seq in [lin[:4],lin[4:]]:
    x,y,z,w=seq
    K=polmul(polmul(polyadd(x,z,-1),polyadd(x,w,-1)),polmul(polyadd(y,z,-1),polyadd(y,w,-1)))
    t=polyadd(polyadd(polmul(polmul(x,x),x),polmul(polmul(y,y),y),1),polyadd(polmul(polmul(z,z),z),polmul(polmul(w,w),w),1),-1)
    delta=polyadd([64*x for x in polmul(polmul(K,K),K)],polmul(polmul(t,t),polmul(t,t)),1)
    assert any(rem(delta,p37,37))
B101=(22,66,3,82)
def choose101():
    for bb in (82,-82):
        par=(1,bb,3,82,-16)
        A,B=family(par,0,1)
        assert tuple(x*pow(360,-1,101)%101 for x in B)==B101
        assert good_signed(A+B,101) and (row(A)[3]-row(B)[3])%101==0
        a2,b2=family(par,1,1);a3,b3=family(par,-1,1)
        # Kdiff is degree at most two, so this difference certifies a simple root.
        if ((row(a2)[3]-row(b2)[3])-(row(a3)[3]-row(b3)[3]))%101:
            return par
    raise AssertionError('no simple ordinary root')
fixed101=choose101()
selected=[]
for r in range(683,30000,12):
    if prime(r):
        b=alt(r)
        if b:selected.append((r,b))
        if len(selected)==8:break
assert len(selected)==8
for m in (1,2,4,8):
    rset=selected[:m]
    local=[(7,(1,0,0,3,-3)),(37,fixed37),(101,fixed101)]
    for r,(B,mu) in rset:
        local.append((r,(1,mu,B[2],B[3],(B[1]-B[3])%r)))
    vv=[];NN=None
    for i in range(5):
        x,NN=crt([(r,p[i]) for r,p in local]);vv.append(x)
    # A tiny grid is sufficient for these explicit regression cases.
    par=None
    for j in range(1,20):
        trial=[v+NN*(j+i) for i,v in enumerate(vv)]
        aa,bb=coef(trial)
        if aa<=0:continue
        Ap,Bp=family(trial,-bb,aa)
        if len({abs(x) for x in Ap+Bp})==8 and all(Ap+Bp) and h(trial,-bb,aa)!=0 and row(Ap)[3]!=row(Bp)[3]:
            par=trial;break
    assert par
    aa,bb=coef(par)
    qq=eta=None
    for q0 in range(10007,12000,2):
        if not prime(q0) or any(q0==r for r,_ in rset):continue
        for eta0 in range(q0):
            X,Y=family(par,eta0,1);rx,ry=row(X),row(Y)
            if (rx[4]-ry[4])%q0==0 and rx[2]%q0 and good_signed(X+Y,q0) and all((64*r[3]**3+r[2]**4)%q0 for r in (rx,ry)):
                qq,eta=q0,eta0;break
        if qq:break
    assert qq
    pp=None
    for p0 in range(qq+1,2*qq):
        if p0%12!=11 or not prime(p0) or aa%p0==0:continue
        pe=(-bb*pow(aa%p0,-1,p0))%p0;X,Y=family(par,pe,1)
        if good_signed(X+Y,p0) and h(par,pe,1)%p0:
            pp=p0;break
    assert pp
    vv,N=crt([(7,0),(101,0),(pp,pe),(qq,eta)]+[(r,0) for r,_ in rset])
    V=vv+N*(10000+max(abs(a) for a in par)+abs(aa)+abs(bb));W=1
    A,B=family(par,V,W);a,b=row(A),row(B)
    assert all(x>0 for x in A+B) and len(set(A+B))==8 and a[2]==b[2]!=0 and a[3]!=b[3] and a[4]!=b[4]
    t=a[2];h0=a[4]-b[4]
    assert t%pp==0 and h0%pp!=0 and t%qq!=0 and h0%qq==0
    assert good_signed(A+B,pp) and good_signed(A+B,qq)
    assert (64*a[3]**3+t**4)%7==0 and a[3]%7 and (64*b[3]**3+t**4)%7
    assert a[3]%101==b[3]%101 and good_signed(A+B,101)
    X,Y=point(A,101),point(B,101)
    MA=multiples(X,432*a[3],101,12);MB=multiples(Y,432*a[3],101,12)
    assert None not in MA and None not in MB and set(MB[:3]).isdisjoint(set(MA[:3])|{(x,-y%101) for x,y in MA[:3]})
    for r,_ in rset:
        assert t%r==0 and h0%r==0 and (a[3]-b[3])%r==0 and good_signed(A+B,r)
        assert point(A,r)==point(B,r)
        assert None not in multiples(point(A,r),432*a[3],r,int(r**0.2))
print('Exact coordinate identities and 4 growing true common-score linear CRT fixtures verified, including all-axis privacy and the ordinary witness.')
