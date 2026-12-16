#!/usr/bin/env python3
"""Audit actual conditional score transfer and exact synthetic exponent margins."""

from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd, isqrt, log


def factor_ymask(n, primes):
    a={}
    for p in primes:
        e=0
        while n%p==0:
            n//=p
            e+=1
        if e: a[p]=p**e
    return a,n


def primitive(w):
    return gcd(gcd(w[0],w[1]),gcd(w[2],w[3]))


def all_distinct(w):
    return len(set(map(abs,w)))==4


def sample_projection():
    T=160
    ps=(2,3,5,7,11,13)
    F={u for u in range(1,T+1) if factor_ymask(u,ps)[1]==1}
    rows=defaultdict(list)
    for x,y in product(F,repeat=2):
        rows[x+y].append(x)
    cells={}
    signed=0
    for h,xx in rows.items():
        for x,z in product(xx,repeat=2):
            y,w=h-x,h-z
            if not all_distinct((x,y,z,w)):
                continue
            t,b=x-z,x+z-h
            assert b!=0 and t!=0
            # Exact signed rechart for the old positive sum label.
            assert x-z == -y+w and x-(-y)==h
            signed+=1
            A=gcd(x,z)
            if A<=1 or gcd(A,h)!=1:
                continue
            unit={}
            for p in ps:
                if x*y*z*w%p:
                    unit[p]=None
            S=D=E=1
            for i,v in enumerate((h,t,b)):
                ff,_=factor_ymask(abs(v),ps)
                for p,e in ff.items():
                    if p not in unit: continue
                    if i==0: S*=e
                    if i==1: D*=e
                    if i==2: E*=e
                    del unit[p]
            if S*D*E==1:
                continue
            assert gcd(A,S*D*E)==1
            u,up=x//A,z//A
            actual_delta=u-up
            assert actual_delta!=0 and actual_delta%D==0
            assert y-w==-A*actual_delta
            mod=S*E
            rr=u%mod
            key=A,actual_delta,D,S,E,rr
            if key not in cells: cells[key]=set()
            cells[key].add((u,y))
    checked=active=bothgood=shortgood=longgood=bothbad=0
    for (A,d,D,S,E,r),orig in cells.items():
        mod=S*E
        X=[(u,u-d) for u in F if u<=T//A and u-d in F and u-d<=T//A
           and (u-r)%mod==0 and gcd(u*(u-d),D*mod)==1]
        Y=[(y,y+A*d) for y in F if y+A*d in F and
           (y+A*r)%S==0 and (y-A*(r-d))%E==0
           and gcd(y*(y+A*d),A*D*mod)==1]
        assert all((u,u-d) in X and (y,y+A*d) in Y for u,y in orig)
        active+=1
        for side,ds,book,ret in ((X,d,D,mod),(Y,-A*d,A*D,mod)):
            raw=len(side)**2
            good=0
            for B,C in product(side,repeat=2):
                if not all_distinct(B+C): continue
                m=primitive(B+C)
                assert gcd(m,book*ret)==1
                o=tuple(x//m for x in B+C)
                assert primitive(o)==1 and ds%m==0
                assert (ds//m)%book==0
                assert (o[0]-o[2])%ret==0
                good+=1
                checked+=1
            if good:
                assert raw<=25*good
            if side is X: gx=good
            else: gy=good
        if gx and gy: bothgood+=1
        elif gx: shortgood+=1
        elif gy: longgood+=1
        else: bothbad+=1
    assert min(checked,active,bothgood,bothbad,signed)>0
    return checked,active,bothgood,shortgood,longgood,bothbad,signed


def rational_margins():
    c=Fraction(1,3)
    b=Fraction(748,1000)
    a=Fraction(334,1000)
    a1=Fraction(27,100)
    lam,U=Fraction(8,100),Fraction(2,100)
    assert b+a-1==Fraction(82,1000)
    assert b+a1-1==Fraction(18,1000)
    assert (a+c)*lam+a*U<b-2*c
    k=Fraction(5,1000)
    b0=b-k
    cut=Fraction(67,100)
    assert (1+k-b0)/(2*c-a1)<cut<(b0-c)/(a1+c)
    assert b0>Fraction(5,9)+2*a1/3+k*(a1+c)
    # Mixed owner + native strict single-score estimates on all row degrees.
    assert a+c/2-(b+a1)/2 == -Fraction(1,120)
    assert (2*a+c-b0-a1)/2 == -Fraction(7,1200)
    assert (b+b0)/2==Fraction(1491,2000)<b
    # Small foreign strict tag sector: even the genuine two diagonals pay.
    g,h,z=Fraction(4,100),Fraction(1,2),Fraction(1,1000)
    proper=(a+c/2-b/2)*(g+h)-a1*(max(0,g-z)+max(0,h-z))/2
    assert z<=Fraction(3,100)*g and proper<0
    assert -k*(1-g)+z/3<0 and -k*(1-h)+z/3<0



def cross_core_margins():
    c=Fraction(1,3)
    beta,k,gamma,b=map(Fraction,("0.7498","0.0002","0.290","0.3334"))
    beta0=beta-k
    assert beta0>Fraction(5,9)+2*gamma/3+k*(gamma+c)
    assert (1+k-beta0)/(2*c-gamma)<(beta0-c)/(gamma+c)
    m=(beta+gamma)/2-b-c/2
    assert m==Fraction(119,6000) and m/gamma==Fraction(119,1740)
    assert 0<m/gamma<Fraction(1,14) and b>c
    examples=[("0.4","0.4","0.045","0"),("0.23","0.25","0.185","0.16")]
    for vals in examples:
        g,h,sigma,q=map(Fraction,vals)
        base=-m*(g+h)+gamma*(sigma-q)
        assert g+h+q<1 and base<0
        low2=base-k*(1-(g+h)/2)
        lh=base-k*(1-h)/2
        hl=base-k*(1-g)/2
        assert max(low2,lh,hl)<base
    assert -Fraction(1,120)*Fraction(8,10)+Fraction(27,100)*Fraction(23,1000)<0
    return m,m/gamma


def true_cross_core():
    T=384
    ps=(2,3,5,7,11,13)
    sm={n:n//factor_ymask(n,ps)[1] for n in range(1,2*T+1)}
    F={n for n in range(1,T+1) if sm[n]==n}
    rows=defaultdict(list)
    for x,y in product(F,repeat=2):
        if gcd(x,y)==1 and x!=y:
            rows[x+y].append(x)
    full=marked=rough=covered=skipped=0
    for h,xx in rows.items():
        hp,_=factor_ymask(h,ps)
        for x,z in product(xx,repeat=2):
            y,w=h-x,h-z
            if not all_distinct((x,y,z,w)):
                continue
            G,H=gcd(x,z),gcd(y,w)
            if G*H==1: continue
            s=x-z
            assert s==w-y and gcd(G,H)==1 and s%(G*H)==0
            u,v,k=s//G,s//H,s//(G*H)
            Q=sm[abs(k)]
            assert sm[abs(u)]==H*Q and sm[abs(v)]==G*Q
            assert gcd(x//G,z//G)==1 and gcd(y//H,w//H)==1
            full+=1
            for p,e in hp.items():
                assert gcd(x*y*z*w,p)==1
                assert h%e==0 and gcd(G*H,e)==1
                assert (G*(x//G)+H*(y//H))%e==0
                marked+=1
                if Q==1: rough+=1
                if e**1740<=Q**1740*(G*H)**119: covered+=1
                else: skipped+=1
    assert min(full,marked,rough,covered,skipped)>0
    return full,marked,rough,covered,skipped



def rich_address_margins():
    beta,gamma,b=map(Fraction,("0.7498","0.290","0.3334"))
    m=(beta+gamma)/2-b-Fraction(1,6)
    theta=b-Fraction(1,3)+m
    C=b+Fraction(1,6)-beta/2
    g,h,q,s,nu,nv=map(Fraction,(".02",".01","0",".12",".22",".22"))
    old=C*(g+h)-gamma*(max(0,h+q-s)+max(0,g+q-s))/2
    new=C*(g+h)-(max(gamma*(h+q-s),theta*nu)+
                   max(gamma*(g+q-s),theta*nv))/2
    assert theta==Fraction(199,10000) and old>0 and new<0
    return old,new


def rich_address_transport():
    T=384
    ps=(2,3,5,7,11,13)
    sm={n:n//factor_ymask(n,ps)[1] for n in range(1,2*T+1)}
    F={n for n in range(1,T+1) if sm[n]==n}
    cells=defaultdict(list)
    for x,y in product(F,repeat=2):
        if x<=y or gcd(x,y)!=1: continue
        u=x-y
        for S in (2,3,4,5,7):
            if gcd(x*y,S)==1:
                cells[u,S,x%S].append(x)
    checks=0
    for (u,S,r),xs in cells.items():
        for x,xx in product(xs,repeat=2):
            y,yy=x-u,xx-u
            if not all_distinct((x,y,xx,yy)): continue
            A,B=gcd(x,xx),gcd(y,yy)
            if A<=1: continue
            assert gcd(A,S*u)==1
            t=x-xx
            assert t==y-yy and t%S==0 and t%(A*B)==0
            assert gcd(x*xx*y*yy,S)==1 and gcd(A,B)==1
            assert sm[abs(t)//(A*B)]%S==0
            checks+=1
    assert checks>0
    return checks


def closed_small_owner_margin():
    beta,gamma,b=map(Fraction,("0.7498","0.29","0.3334"))
    C=b+Fraction(1,6)-beta/2
    theta=(beta+gamma-1)/2
    g,h,sigma=map(Fraction,(".005",".005",".09"))
    sX=beta-Fraction(2,3)-b*g-(b-Fraction(1,3))*h-(gamma+Fraction(1,3))*sigma
    sY=beta-Fraction(2,3)-(b-Fraction(1,3))*g-b*h-(gamma+Fraction(1,3))*sigma
    gap=sX+sY-2*C*(g+h)/(3*theta)
    assert min(sX,sY)>0 and gap>Fraction(8,1000)
    # Independent spread check with small addresses but high full rows.
    m=(beta+gamma)/2-b-Fraction(1,6)
    g,h,sigma,r=map(Fraction,(".02",".01",".12",".09"))
    spread=-m*(g+h)+gamma*sigma-max(0,r-sigma/3)
    assert -m*(g+h)+gamma*sigma>0 and spread<0
    return sX,sY,gap,spread


def exact_synthetic_lattice():
    A,B,k=4,25,257
    primes=(11,13,17)
    S=11*13*17
    M=10*k
    depth=2
    T=M*S*27**depth*B*16
    y=int(log(T)**1.5)
    assert max(primes)<y<k and all(k%a for a in range(2,isqrt(k)+1))
    rs=[]
    for p in primes:
        loc=[r for r in range(p) if (M*r+1)%p not in (0,B*k%p)][:2]
        assert len(loc)==2
        rs.append(loc)
    inv=pow(B*M,-1,S)
    ctr_x=(3*T//(4*A*M*S))*S
    ctr_y=(3*T//(4*B*M*S))*S
    digs=[sum(c*27**j for j,c in enumerate(rr))
          for rr in product(range(3),repeat=depth)]
    values_x,values_y=set(),set()
    words=checks=not_smooth=0
    pair_set=set()
    for residue in product(*rs):
        r=sum(z*(S//p)*pow(S//p,-1,p)
              for p,z in zip(primes,residue))%S
        w=(-(A*(M*r+1)+B)*inv)%S
        xs=[M*(ctr_x+r+S*n)+1 for n in digs]
        ys=[M*(ctr_y+w+S*n)+1 for n in digs]
        values_x.update(xs)
        values_y.update(ys)
        for x,z in product(xs,ys):
            a,b,c,d=A*x,B*z,A*(x-B*k),B*(z+A*k)
            assert T//2<min(a,b,c,d)<=max(a,b,c,d)<=T
            assert a+b==c+d and a-c==d-b==A*B*k
            assert (a+b)%S==0 and gcd(a*b*c*d,S)==1
            assert gcd(a,c)==A and gcd(b,d)==B
            assert primitive((a,b,c,d))==1 and all_distinct((a,b,c,d))
            assert ((A*x-B*z)**2+4*A*B*x*z)%(S*S)==0
            assert (x,z) not in pair_set
            pair_set.add((x,z))
            words+=1
    for p in primes:
        sq={t*t%(p*p) for t in range(p*p) if t%p}
        vals={-4*A*B*(t*pow(2*A,-1,p*p))*(-t*pow(2*B,-1,p*p))%(p*p)
              for t in range(p*p) if t%p}
        assert vals==sq and len(vals)==(p*p-p)//2
    factor_primes=[i for i in range(2,y+1)
                   if all(i%j for j in range(2,isqrt(i)+1))]
    for stock in (values_x,values_y):
        assert len(stock)==len(digs)*2**len(primes)
        for x in stock:
            if factor_ymask(x,factor_primes)[1]!=1:
                not_smooth+=1
            for d in (1,3,9,27,11,13,17,S,3*S,9*S,27*S,S*M,27*S*M):
                for J in (1,3,9,27,100):
                    n=sum(x+d*i in stock for i in range(J))
                    assert n**3<=216*y*J
                    checks+=1
    assert words==len(digs)**2*2**len(primes)
    assert not_smooth>0 and checks>0
    return words,checks,not_smooth


def restricted_trace_margins():
    beta,beta0,gamma,delta,b=map(Fraction,(".7498",".7496",".334","13/300",".3334"))
    k=beta-beta0
    w=gamma-delta
    c=Fraction(1,3)
    cut=Fraction(".6668")
    assert beta0>Fraction(5,9)+2*w/3+k*(w+c)
    assert (1+k-beta0)/(2*c-w)<cut<(beta0-c)/(w+c)
    B=(w+c)/(beta0-c)
    assert B>1 and cut*B<1
    assert c+(gamma-delta+c)/B==beta0
    m=(beta+gamma)/2-b-c/2
    assert m==Fraction(251,6000)
    assert (Fraction("1.435")-1)/Fraction("1.5")==Fraction(".29")
    return w,(1+k-beta0)/(2*c-w),cut,(beta0-c)/(w+c),m/gamma


def true_restricted_label_stock():
    T=384
    ps=(2,3,5,7,11,13)
    low=int(log(T)**1.2)
    sm={n:n//factor_ymask(n,ps)[1] for n in range(1,2*T+1)}
    F={n for n in range(1,T+1) if sm[n]==n}
    ds=[]
    for d in F:
        fa,_=factor_ymask(d,ps)
        lo=sq=1
        for p,q in fa.items():
            if p<=low: lo*=q
            e=0
            while q%p==0:
                q//=p
                e+=1
            if e>=2: sq*=p**e
        if lo**50>=d**13 or sq**50>=d**13:
            ds.append(d)
    tags={h:max(d for d in ds if h%d==0) for h in sm}
    good=promoted=unit=0
    for a,b in product(F,repeat=2):
        if a<=b or gcd(a,b)!=1: continue
        for h in (a+b,a-b):
            d=tags[h]
            assert h%d==0 and gcd(a*b,d)==1
            assert sm[h]%d==0
            if sm[h] in ds:
                assert d==sm[h]
                good+=1
            elif d>1:
                promoted+=1
            for g in (2,3,5,7):
                if gcd(g,d)!=1: continue
                assert (g*h)%d==0 and gcd(g*a,g*b)==g
                assert tags[(g*h)//g]>=d
                unit+=1
    assert min(good,promoted,unit)>0
    return good,promoted,unit


def true_marked_cycle():
    T=1024
    ps=(2,3,5,7,11,13,17)
    v=(8,11,16,5,12,25)
    assert max(ps)<log(T)**1.5 and max(v)<=T
    assert all(factor_ymask(x,ps)[1]==1 for x in v)
    gaps=tuple(x-v[(i+1)%len(v)] for i,x in enumerate(v))
    labels=tuple(abs(d) for d in gaps)
    assert labels==(3,5,11,7,13,17) and sum(gaps)==0
    assert all(gcd(x,v[(i+1)%len(v)])==1 and gcd(x,labels[i])==1
               for i,x in enumerate(v))
    checks=0
    for i,A in enumerate(labels):
        for step in (-1,1):
            B=1
            for j in range(1,4):
                d=labels[(i+j*step)%len(labels)]
                B=B*d//gcd(B,d)
            assert gcd(A,B)==1
            checks+=1
    beta,gamma=map(Fraction,(".7496",".334"))
    L=12
    private=Fraction(".15")
    margins=[]
    for nu in map(Fraction,(".62",".65",".76")):
        xi=nu-private
        edge=beta-gamma*nu
        needed=(2-xi+Fraction(1,L))/3
        assert edge-needed>Fraction(".004")
        assert nu+L*private>2
        margins.append(edge-needed)
    return checks,*margins


def layered_mellin_margins():
    c=Fraction(1,3)
    rho=Fraction(1,1000)
    eta=Fraction(1,200)
    b=Fraction(1499,1000)
    a=1-1/b
    theta=Fraction(1,10**7)
    sigma0=Fraction(7,40)
    topgain=Fraction(1,10**5)
    step=Fraction(1,10**6)
    omega_lo,omega_hi=map(Fraction,(".1",".45"))
    assert (1+rho)*(4*c-a-eta)<1
    assert Fraction(1,6)<sigma0<(1-omega_hi)*c
    assert (1+rho)*(2*sigma0-c-2*theta) > 2*sigma0-c+topgain
    assert c-a-2*theta>topgain
    for sigma in (sigma0, Fraction(3,10), c):
        for omega in (omega_lo,omega_hi):
            paid=sigma-omega*(2*(sigma-step)-c+topgain)
            assert paid<(1-omega)*c
    return (1+rho)*(4*c-a-eta),topgain,step


def exact_layered_product_alias():
    p=(11,13,17,19)
    coef=Counter(a*b*c for a,b,c in product(p,repeat=3))
    checks=0
    for m in (2,5,7,8,11,22,39,65):
        vals={z:c for z,c in coef.items() if gcd(z,m)==1}
        r=Counter()
        for z,c in vals.items():
            r[z%m]+=c
        diag=sum(c*c for c in vals.values())
        nz=sum(c*d for (x,c),(z,d) in product(vals.items(),repeat=2)
               if x!=z and (x-z)%m==0)
        assert sum(c*c for c in r.values())==diag+nz
        checks+=1
    # Exact kernel tail convolved on nonzero multiples of the same modulus.
    for R,Z in ((1,1),(7,11),(15,400),(120,175),(500,20)):
        assert sum(Fraction(Z,Z+R*j)**3 for j in range(1,50))<Fraction(Z,2*R)
        checks+=1
    return checks


def low_trace_ordinary_margins():
    c=Fraction(1,3)
    b0,gamma,k=map(Fraction,(".7496",".334",".001"))
    vals=[]
    for nu in map(Fraction,(".62",".65",".75",".76")):
        cutoff=2*(b0-c-(gamma+c/2)*nu)-k-Fraction(".002")
        g=max(0,1+k+(gamma-2*c)*nu-b0)
        assert c+(gamma+c/2)*nu+(cutoff+k)/2==b0-Fraction(".001")
        ordinary=cutoff-4*g-Fraction(".004")
        assert cutoff>Fraction(".06") and ordinary>Fraction(".0241")
        vals.append(ordinary)
    a=b0-c-gamma*Fraction(".65")
    assert 3*(24*a-8+Fraction(23,3)*Fraction(".65"))==Fraction("5.29")
    assert 72*a==Fraction("14.34")
    return (*vals,3*(24*a-8+Fraction(23,3)*Fraction(".65")),72*a)


def actual_ordinary_valuation_one():
    a,b=384,13
    ps=(2,3,5,7,11,13,17)
    T=1024
    assert log(T)**1.5>max(ps)
    assert all(factor_ymask(x,ps)[1]==1 for x in (a,b))
    d,q=7,53
    h=a-b
    assert log(T)**2<q and h==d*q and gcd(a*b*d,q)==1 and h%(q*q)
    assert a*pow(b,-1,q*q)%(q*q)==(1+q*d*pow(b,-1,q*q))%(q*q)
    k=53**3*59
    pp,ord_part,rr=1,1,k
    for p in (53,59):
        a0=0
        while rr%p==0:
            rr//=p
            a0+=1
        if a0==1: ord_part*=p
        elif a0>=2: pp*=p**a0
    assert rr==1 and pp*ord_part==k and ord_part==59 and gcd(ord_part,k//ord_part)==1
    return q,ord_part


def paired_large_mellin_margins():
    w0,w1,a0,c=map(Fraction,(".1",".65",".166333333333",".00001"))
    h=Fraction(1,3)
    for w in (w0,Fraction(1,2),w1):
        assert -2*a0+w/2<0
        for a in (Fraction(0),a0/2,a0):
            assert (2*w-1)*a-a0+w/6-c*w<0
            for ap in (a,a0):
                ell=h-2*a+c
                ellp=h-2*ap+c
                real=-a-ap+w*(Fraction(1,2)-max(ell+ellp/2,ell/2+ellp))
                reduced=(2*w-1)*a+(w-1)*ap-Fraction(3,2)*c*w
                assert real==reduced<0
    checks=0
    for eps in (Fraction(1,1000),Fraction(1,8),Fraction(1,2)):
        for z in (Fraction(1,2),Fraction(1),Fraction(3,2)):
            for sign in (-1,1):
                aa=1+sign*eps*z
                assert aa>0
                c2=abs(sign*eps*z/aa**2)
                assert eps/8<c2<25*eps
                checks+=1
        for a in (Fraction(1,2),Fraction(1),Fraction(3,2)):
            d=1-a*eps
            assert 0<d<1
            # Near-difference second derivative in r/eps.
            c2=eps**2*d/(1-d)**2
            assert Fraction(1,10)<c2<=4
            checks+=1
    return checks,-2*a0+w1/2


def optimized_ordinary_menu_margins():
    beta,beta0,gamma,c,eta=map(Fraction,(".7498",".7496",".334","1/3",".001"))
    vals=[]
    for nu in map(Fraction,(".62",".65",".75",".754")):
        L=2*beta0-beta-(gamma+c)*nu
        g=max(0,1-nu-L)
        ordinary=L-2*g-3*eta
        assert ordinary>Fraction(".24") and 2*g+2*eta<Fraction(".091")
        assert nu+2*ordinary>Fraction("1.10")
        assert nu+L-eta>Fraction(".95")
        if g:
            assert ordinary==Fraction(".2482")-Fraction(".002")*nu-3*eta
        vals.append(ordinary)
    nu=Fraction(".754")
    assert (beta+1+(gamma-2*c)*nu)/2<beta0
    assert 1+(gamma-2*c)*nu<beta0
    return vals


def actual_joint_bad_part():
    # Both small support and powerful LARGE support are removed in one factor.
    q,r=53,59
    k=2**3*5*q**3*r
    fullbad=2**3*5*q**3
    assert k%fullbad==0 and k//fullbad==r
    assert gcd(fullbad,r)==1 and k%(r*r)
    h=7*17*r
    # Literal single residue over a full native-plus-ordinary-square modulus.
    mod=7*r*r
    assert 0<h<mod and mod>2*h and (h//7)%r==0 and (h//7)%(r*r)
    return fullbad,r

def fine_digits():
    r=101
    c=(r-1)//2
    uv=Counter(u+v for u,v in product(range(r),repeat=2))
    t=sum(n for f,n in uv.items() if 0<=f-c<r)
    assert t==7651
    ef=sum(n*n for n in uv.values())
    assert ef==((2*r**3+r)//3)==686901
    assert min(uv[s] for s in range(c,c+r))==c+1
    assert t**17000 > r**(3*10977)
    # Relative exponent lambda/3 + sigma log_base(ef/t), .216 < x < .218.
    lo=(Fraction(216,1000)-Fraction(32,100)/3)/Fraction(34,100)
    hi=(Fraction(218,1000)-Fraction(32,100)/3)/Fraction(34,100)
    assert ef**lo.denominator > t**lo.denominator * r**(3*lo.numerator)
    assert ef**hi.denominator < t**hi.denominator * r**(3*hi.numerator)
    return t,ef


if __name__=="__main__":
    print("proper projection checks, active cells, both good, short good, long good, both bad, signed rechart audits:",
          *sample_projection())
    rational_margins()
    print("exact cross-axis margin and slope:", *cross_core_margins())
    print("actual cross-core words, tags, rough core, covered, uncovered:", *true_cross_core())
    print("old and promoted rich-address exponents:", *rich_address_margins())
    print("genuine rich-address internal owner transfers:", rich_address_transport())
    print("all-profile small-owner margins and spread:", *closed_small_owner_margin())
    print("synthetic exact lattice words, AP tests, nonfriable controls:", *exact_synthetic_lattice())
    print("restricted true-label trace margins:", *restricted_trace_margins())
    print("actual full-label, restricted-only and unit-peel checks:", *true_restricted_label_stock())
    print("true cycle half-lcm checks and density margins:", *true_marked_cycle())
    print("exact layered Mellin spectral and contour margins:", *layered_mellin_margins())
    print("layered real product alias/kernel controls:", exact_layered_product_alias())
    print("low trace ordinary factor and union exponent margins:", *low_trace_ordinary_margins())
    print("actual ordinary unit and valuation-one witnesses:", *actual_ordinary_valuation_one())
    print("paired large Mellin kernel controls and bottom margin:", *paired_large_mellin_margins())
    print("optimized ordinary valuation-one menu margins:", *optimized_ordinary_menu_margins())
    print("actual disjoint combined bad-part witness:", *actual_joint_bad_part())
    print("exact macro transfer, conditional trace and small-cap margins verified")
    print("fine cubic-base digit numerator and energy:",*fine_digits())

    # Exact checks of conductor / cycle margins at every piecewise-linear endpoint.
    c=Fraction(1,3)
    bp,b,gam=map(Fraction,(".7496",".7498",".334"))
    for nu in (Fraction(".62"), Fraction(".754"),(1-2*bp+b)/(1-gam-c)):
        lam=2*bp-b-(gam+c)*nu
        g=max(0,1-nu-lam)
        e=bp-gam*nu
        a=e-c
        u=nu/6+(g+Fraction(".002"))/2
        assert Fraction(".24")+22*(a-u)-(2*c-e)>Fraction(".90")
        assert Fraction(".24")+10*(a-u)-(2*c-e)>Fraction(".447")
        assert Fraction(".24")+5*(a-u)-(2*c-e)+nu-2*g-Fraction(".002")>Fraction("1.011")
        assert nu/3+2*g+Fraction(".002")-lam<Fraction(".0072")
        assert 2*c+Fraction(".008")-Fraction(".178")<e
    from math import lcm
    roots=(384,13,72,125,18,77,16,243)
    qs=(53,59,53,107,59,61,227)
    assert all(factor_ymask(z,(2,3,5,7,11,13,17))[1]==1 for z in roots)
    assert lcm(*qs)>2048
    checks=0
    for x,z,q in zip(roots,roots[1:],qs):
        h=x-z
        assert gcd(x,z)==1 and h%q==0 and h%(q*q)!=0
        w=(h//q)*pow(z,-1,q)%q
        assert (x*pow(z,-1,q*q))%(q*q)==1+q*w
        assert ((h//q)*pow(w,-1,q)+roots[0]-z)%q==roots[0]%q
        for a,c0 in ((0,1),(1,2),(q-1,60)):
            r=61 if q!=61 else 67
            assert gcd((1+a*q)*r+c0*q*q,q*q*r)==1
            checks+=1
    print("actual ordinary primitive frequency/path control count:", checks)

    # Exact local kernels: off-diagonal signed decomposition on the true rough edge.
    p,q,r=53,53*59,61
    def cprime(p,z):
        return p-1 if z%p==0 else -1
    def local_full(p,h,qt):
        z=h-qt
        return Fraction(cprime(p,z//p),p) if z%p==0 else Fraction(0)
    def local_agreement(p,h):
        # p^2 primitive orthogonality, times the actual unit score's additive sum.
        prim=p*(p-1)*(h%(p*p)==0)-(p-1)*(h%p==0)
        return Fraction(-p*prim,(p*(p-1))**2)
    for p in (53,59,61):
        for t in (1,7,13,17):
            d=local_agreement(p,p*t)
            f=local_full(p,p*t,p*t)
            assert d/f==Fraction(1,(p-1)**2) and f>d>0
            assert local_agreement(p,p*p)==-Fraction(1,p)
            assert local_agreement(p,1)==0
    for x,y,t in ((384,13,7),(77,16,1),(72,13,1)):
        q0=53 if x==384 else 59
        L=q0*t
        # Principal/nonprincipal cross after summing c != 0.
        actual_complement=Fraction(cprime(r,-y-L),r)+Fraction(cprime(r,-L),r*(r-1))
        assert actual_complement==Fraction((y+L)%r==0)-Fraction(1,r-1)
        # The r-character diagonal excludes the principal character.
        assert Fraction(cprime(r,-L)*((r-1)*((x-y)%r==0)-1),(r-1)**2)==(
                    -Fraction((r-1)*((x-y)%r==0)-1,(r-1)**2))
    for nu in map(Fraction,(".62","2/3",".754")):
        g=max(0,1-nu-(Fraction(".7494")-(Fraction(".334")+Fraction(1,3))*nu))
        e=Fraction(".7496")-Fraction(".334")*nu
        row=max(Fraction(2,3),Fraction(4,3)-nu)
        assert e-(row+nu/6+(2*g+Fraction(".002"))/4+Fraction(".004")-Fraction(".345"))>Fraction(".04")
        assert e-(row+nu/3+(2*g+Fraction(".002"))/2-Fraction(".46"))>Fraction(".03")
    print("exact primitive local agreement, positive complement and auxiliary character gates passed")

    # Exact phase histograms for shortened wild vectors and tame diagonal.
    checked_short=0
    for p,x,y in ((53,384,13),(59,72,13),(61,77,16)):
        h=x-y
        assert h%p==0 and gcd(x*y,p)==1
        m=p*p
        for lam,t in product((1,2,5,11),(h//p,2,7)):
            base=lam*pow(x,-1,p)%p
            direct=Counter((a*(h-p*t)//p)%p for a in range(1,m)
                           if a*x%p==a*y%p==lam)
            assert direct=={base*(h//p-t)%p:p}
            agreement=Counter()
            for a in range(1,m):
                if a%p==0: continue
                k=base*pow(a,-1,p)%p
                teich=pow(k,p,m)
                assert pow(teich,p-1,m)==1 and teich%p==k
                agreement[(a*teich*h//p-a*t)%p]+=1
            missing=(base*(h//p))%p
            assert agreement=={z:p for z in range(p) if z!=missing}
            checked_short+=2
    for nu in (Fraction(".62"),Fraction(".754")):
        assert (Fraction(2,3)+Fraction(".008")+(1-nu)/5-Fraction(".23")
                  < Fraction(".7496")-Fraction(".334")*nu-Fraction(".003"))
    print("exact short wild packet phase histogram checks:", checked_short)

    for nu in map(Fraction,(".62",".73",".754")):
        beta,gamma=map(Fraction,(".7496",".334"))
        lam=Fraction(".7494")-(gamma+Fraction(1,3))*nu
        g=max(0,1-nu-lam)
        e=beta-gamma*nu
        u=nu/3+g+Fraction(".001")
        assert Fraction(2,3)+u-Fraction(".43")<e-Fraction(".008")
        assert Fraction(5,3)-2*nu/3-Fraction(".72")<e-Fraction(".009")
        if nu>=Fraction(".73"):
            assert Fraction(2,3)+u-Fraction(".452")<e-Fraction(".029")
            assert Fraction(2,3)+Fraction(".008")+(1-nu)/10-Fraction(".205")<e
    arch=Fraction(".395")
    a=(3*Fraction(".253")+2*Fraction(".27")+Fraction(".061"))/2
    assert (a+1+arch/3)/2-Fraction(".416")<Fraction(".490")
    true_scores={5*210,7*147,11*91,13*81,17*63}
    for r in (37,41,43,47):
        for h in range(960,1081):
            for t in true_scores:
                if h//31!=t//31: continue
                assert Fraction(cprime(r,h-t),r)==(
                        Fraction(r-1,r) if h==t else Fraction(-1,r))
    # The layered pair LP, including the mixed and two-bottom endpoints.
    for w in map(Fraction,(".05",".50",".75",".95")):
        c0=Fraction(".001")
        a0=Fraction(".165")
        assert -2*a0<-w/3
        for a in (Fraction(0), a0/2,a0):
            for aa in (a,a0):
                decay=-a-aa-w*(Fraction(1,3)-2*a+c0)
                assert decay<=-w/3-w*c0
    print("squarefree, prime and true arch-window carriers; layered close-pair checks passed")

    # Exact coupled upper envelope for ordinary 2k Mellin windows.
    for k,nu0,width,rho in ((2,".62",".10",".325"),(3,".73",".10",".30"),
                             (4,".753",".01",".26")):
        w0=Fraction(width)
        nu0,rho=Fraction(nu0),Fraction(rho)
        assert nu0-(k-1)*(1-nu0)-w0>0
        mu=1-Fraction(1,k)
        for nu in (nu0,Fraction(".754")):
            assert nu>mu*(1-w0)
            score=1-nu/3-mu*(1-w0)/3
            roots=1+w0/3
            e=Fraction(".7496")-Fraction(".334")*nu
            assert (score+roots)/2-rho<e-Fraction(".005")
    # Actual score kernel in one bin: it is not a spectral contraction.
    h1=384-13
    h2=484-119
    r=37
    assert h1==7*53 and h2==5*73
    assert 360<=h2<h1<376
    ps=(2,3,5,7,11,13,17)
    assert all(factor_ymask(x,ps)[1]==1 for x in (384,13,484,119))
    mat=[[Fraction(cprime(r,x-y),r) for y in (h1,h2)] for x in (h1,h2)]
    assert [row[0]-row[1] for row in mat]==[1,-1]
    print("ordinary interval moments and genuine arch-window norm obstruction replayed")

    # Actual integer product support used by the joint Euler/ordinary moment.
    banks=((37,38,39),(1,4,9,12),(7,11,13),(7,11,13))
    p2=Counter(x*y for x,y in product(banks[2],banks[3]))
    bj=Counter(q*j for q,j in product(banks[0],banks[1]))
    weighted=Counter()
    alternatives=Counter()
    for x,y in product(p2,bj):
        weighted[x*y]+=p2[x]*bj[y]
        alternatives[x*y]+=p2[x]**2*bj[y]**2
    assert weighted==Counter(a*b*c*d for a,b,c,d in product(*banks))
    max_way=max(sum(n%x==0 and n//x in bj for x in p2) for n in weighted)
    assert sum(v*v for v in weighted.values())<=max_way*sum(alternatives.values())
    for nu in map(Fraction,(".62",".73",".754")):
        e=Fraction(".7496")-Fraction(".334")*nu
        for sig,rho in ((Fraction(".01"),Fraction(".26")),(Fraction(".10"),Fraction(".29"))):
            assert 1-nu/3+sig/3-rho<e-Fraction(".005")
            for a in (Fraction(0),Fraction(1,12),Fraction(1,6)):
                power=nu*(Fraction(2,3)-2*a)+(nu-sig)*(-Fraction(1,3)+2*a)
                assert power==nu/3+sig/3-2*a*sig
    print("mixed integer coefficient moments and whole-band arch exponents checked")

    # Real primitive cofactor pencils, full modulus after divisor peel.
    from itertools import combinations
    ds=(5,7,11,13)
    dsigned=(5,7,-11,-13)
    us=[n for n in range(1,26) if factor_ymask(n,(2,3,5,7,11,13,17))[1]==1]
    words=[u for u in product(us,repeat=4)
           if sum(a*b for a,b in zip(u,dsigned))==0
           and primitive(tuple(a*b for a,b in zip(u,ds)))==1]
    assert len(words)>2
    checks=0
    for u,v in zip(words[:200],words[1:201]):
        minor=lambda i,j:u[i]*v[j]-u[j]*v[i]
        pairs=list(combinations(range(4),2))
        i,j=max(pairs,key=lambda ij:abs(minor(*ij)))
        delta=abs(minor(i,j))
        assert delta>0
        g=gcd(*(abs(minor(k,l)) for k,l in pairs))
        gi=gcd(*(abs(minor(i,k)) for k in range(4) if k!=i))
        assert (g*gcd(u[i],v[i]))%gi==0
        k,l=tuple(z for z in range(4) if z not in (i,j))
        A,B=minor(i,k),minor(i,l)
        a,b=gcd(A,delta),gcd(B,delta)
        c=gcd(a,b)
        assert c==gi
        assert dsigned[k]%(b//c)==0 and dsigned[l]%(a//c)==0
        step=delta*c//(a*b)
        assert (a//c)*(b//c)*step==delta//c
        assert (A//a*(dsigned[k]//(b//c))+B//b*(dsigned[l]//(a//c)))%step==0
        checks+=1
    s=Fraction(".956")
    assert Fraction(2,3)*s+(Fraction(8,3)-Fraction(8,43))*(1-s)<Fraction(3,4)
    print("real primitive prefix pencils and full scaled congruence witness count:",checks)

    # Real arc margins and exact joint character product diagonal.
    s=Fraction(".998")
    beta=Fraction(".7498")
    target=Fraction(".74979")
    assert s*(beta-Fraction(".004"))+(1-s)*Fraction(4,3)<target
    err=Fraction(4,3)+(1-s)/s-Fraction(".58")-Fraction(".61")
    assert err<Fraction(".1454")
    assert s*(err+3*beta/4)+(1-s)*Fraction(4,3)<target
    assert Fraction(".61")-Fraction(".60")>(1-s)/s
    q=65537
    bs=[Counter(a*b for a,b in product((1,p0),repeat=2)) for p0 in (2,3,5,7)]
    assert 7**4<q
    rows=[[(l,r,bl*br) for l,bl in bank.items() for r,br in bank.items()]
          for bank in bs]
    joint=0
    for t1,t2,t3,t4 in product(*rows):
        l1,r1,w1=t1
        l2,r2,w2=t2
        l3,r3,w3=t3
        l4,r4,w4=t4
        if ((l1*l4-r1*r4)%q==0 and (l2*l4-r2*r4)%q==0
                and (l3*r4-r3*l4)%q==0):
            assert l1==r1 and l2==r2 and l3==r3 and l4==r4
            joint+=w1*w2*w3*w4
    assert joint==6**4
    print("shared rational arc margins and actual independent palette product moment verified")
