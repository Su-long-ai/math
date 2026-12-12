"""Native scatter identities on genuine old marked octets; finite checks only."""
from fractions import Fraction as F
from itertools import product, combinations
from collections import Counter, defaultdict
from cmath import exp, pi


def coeff(P,Y,b):
    T=tuple(y-x for x,y in zip(P,Y))
    return (sum(d*d*d for d in T),
            sum(x*d*d for x,d in zip(P,T)),
            sum((3*x*x+b)*d for x,d in zip(P,T)))


def score(W,b):
    return sum(x**3+b*x for x in W)


def mod(x,p):
    x=F(x)
    return x.numerator*pow(x.denominator,-1,p)%p


def phase(r,k,h,p):
    D=(1+h+h*h)%p
    if not D:
        return None
    U=(r+(r-1)*h)%p
    return k*(h+1)*U*(D+(h-1)*U)*pow(D,-2,p)%p


def detailed(P,Y,p,b):
    A,B,C=coeff(P,Y,b)
    A1,B1,C1=coeff(P[:2],Y[:2],b)
    assert A+3*B+C==0 and (A1+3*B1+C1)%p==0
    assert score(P,b)==score(Y,b)
    assert A%p and C%p and (C-A)%p
    r=F(C,A)
    k=A1*(1+r)+3*B1
    assert mod(k,p)
    h0=r/(1-r)
    hp=mod(h0,p)
    assert (1+hp+hp*hp)%p
    N=1+p**9
    D=tuple(y-x for x,y in zip(P,Y))
    exc=0
    labels=[]
    cross=next((i for i in (2,3)
                if (score((Y[0],Y[i]),b)-score((P[0],P[i]),b))%p),None)
    if cross is not None:
        Pc,Yc=(P[0],P[cross]),(Y[0],Y[cross])
        Ac,Bc,Cc=coeff(Pc,Yc,b)
        kc=mod(Ac*(1+r)+3*Bc,p)
        old_cross=(Ac+3*Bc+Cc)%p
        assert old_cross
    X=(sum(x*y*y for x,y in zip(P,Y)),sum(x*x*y for x,y in zip(P,Y)))
    for j in range(p):
        h=h0+F(j,N)
        u=(r+(r-1)*h)/(1+h+h*h)
        v=1+h*u
        LL=tuple(x+u*d for x,d in zip(P,D))
        RR=tuple(x+v*d for x,d in zip(P,D))
        assert score(LL,b)==score(RR,b)
        translated=tuple(y+j*x for x,y in zip(P,Y))
        correction=score(translated,b)-score(Y,b)-score(tuple(j*x for x in P),b)
        assert correction == 3*j*X[0]+3*j*j*X[1]
        drift=score(RR[:2],b)-score(LL[:2],b)
        got=phase(mod(r,p),mod(k,p),(hp+j)%p,p)
        if got is None:
            exc+=1
        else:
            assert mod(drift,p)==got
            labels.append(got)
            if cross is not None:
                cross_lag=score((RR[0],RR[cross]),b)-score((LL[0],LL[cross]),b)
                hf=(hp+j)%p
                d0=(1+hf+hf*hf)%p
                uh=(mod(r,p)+(mod(r,p)-1)*hf)%p
                vv=(d0+(hf-1)*uh)*pow(d0,-1,p)%p
                assert mod(cross_lag,p)==(phase(mod(r,p),kc,hf,p)+old_cross*vv)%p
        if j==0:
            assert LL==P and RR==Y and (got or 0)==0
        assert max(abs(x-y) for x,y in zip(LL,P))<F(1,10000)
        assert max(abs(x-y) for x,y in zip(RR,Y))<F(1,10000)
    assert exc<=2 and 4*len(set(labels))>=len(labels)
    return mod(r,p),mod(k,p),exc,cross


def collect(p,b):
    # Ordered dyad pairs, true integer score and native binary residue both retained.
    roots=tuple(range(-12,0))+tuple(range(1,13))
    marks=defaultdict(list)
    for x,y,z,w in combinations(roots,4):
        for P in ((x,y,z,w),(x,z,y,w),(x,w,y,z)):
            c,t=score(P,b),score(P[:2],b)%p
            s=(c-t)%p
            if not c%p or not t*s or t in (s,-s%p):
                continue
            if not (27*t*t+16*b**3)%p or not (27*s*s+16*b**3)%p:
                continue
            marks[c,t].append(P)
    out=[]
    for cell in marks.values():
        for P,Y in combinations(cell,2):
            if len(set(P+Y))!=8 or score(P[:2],b)==score(Y[:2],b):
                continue
            A,B,C=coeff(P,Y,b)
            if not A*C*(C-A)%p:
                continue
            r=F(C,A)
            A1,B1,C1=coeff(P[:2],Y[:2],b)
            k=A1*(1+r)+3*B1
            h0=mod(r/(1-r),p)
            if mod(k,p) and (1+h0+h0*h0)%p:
                out.append((P,Y))
                if len(out)==4:
                    return out
    return out


def validate_rational_correlations(p,rays):
    def sample(r,k):
        h0=r*pow(1-r,-1,p)%p
        return [phase(r,k,(h0+j)%p,p) for j in range(p)]
    table={r:sample(*r) for r in set(rays)}
    assert all(sum(x is None for x in v)<=2 for v in table.values())
    # For unequal parameters with disjoint/changed translated poles or distinct
    # scale, test the actual complete character sums numerically, not an asymptotic conclusion.
    peak=0.0
    for key,other in combinations(table,2):
        lhs=sum(exp(2j*pi*(u-v)/p) for u,v in zip(table[key],table[other]) if u is not None and v is not None)
        peak=max(peak,abs(lhs))
        assert abs(lhs) <= 12*p**0.5+1e-8
    return len(table),peak


genuine=( (2,3,-1,-10), (5,18,-4,-19) )
print("original p47 signed pure witness:",detailed(*genuine,47,0))
totals=Counter()
for p,b in product((13,19,31,47),(0,2)):
    pairs=collect(p,b)
    rays=[detailed(P,Y,p,b)[:2] for P,Y in pairs]
    for r in range(2,min(10,p)):
        h0=r*pow(1-r,-1,p)%p
        if (1+h0+h0*h0)%p:
            rays.extend((r,k) for k in (1,2,3))
    print("native conservative phase:",p,b,len(pairs),validate_rational_correlations(p,rays))
    totals[b]+=len(pairs)
assert totals[0]>=4 and totals[2]>=4

for p in (257,271):
    rays=[(r,k) for r in range(2,11) for k in (1,2,3)
          if (1+(h0:=r*pow(1-r,-1,p)%p)+h0*h0)%p]
    print("nonvacuous complete-rational Fourier check:",p,validate_rational_correlations(p,rays))


# The fixed finite poles needed in the nonpure normalization argument.
def nonpure_poles(p,t,b):
    roots=[a for a in range(1,p) if a**3%p==1]
    assert len(roots)==3 and b%p
    finite=[]
    for a in roots:
        zeros=[]
        for x,y in product(range(p),repeat=2):
            if (score((x,y),b)-t)%p:
                continue
            w=(x+a*a*y)%p
            v=(x-a*a*y)%p
            if not w:
                zeros.append((x,y))
                assert a!=1 and 2*b*(1-a)*v%p==4*t%p
                continue
            L=(3*(x*x-a*y*y)+b*(1-a))*pow(w,-1,p)%p
            assert L==(3*v+b*(1-a)*pow(w,-1,p))%p
        if a==1:
            assert not zeros
        else:
            assert len(zeros)==1
            finite.append(zeros[0])
    assert len(set(finite))==2
    return finite

print("distinct nonpure affine poles:",nonpure_poles(19,2,2),nonpure_poles(31,3,2))


# Geometry regression: with all source corner gates in force, a fixed
# true secant-parameter residue and crossed cubic score have bounded joint fibres.
def cross_fibres(p,t,s,b):
    rho=[q for q in range(p) if q**3%p==p-1]
    assert len(rho)==3
    used=0
    highest=0
    ET=[(x,y) for x,y in product(range(p),repeat=2) if score((x,y),b)%p==t]
    ES=[(u,v) for u,v in product(range(p),repeat=2) if score((u,v),b)%p==s]
    targets=[P+Q for P,Q in product(ET,ES)]
    level=(t+s)%p
    for P in targets:
        ls=[(P[0]+r*r*P[1])%p for r in rho]
        rs=[(P[2]+r*r*P[3])%p for r in rho]
        if not all(ls) or not all(rs) or any((a**3+c**3)%p==0 for a,c in product(ls,rs)):
            continue
        for rr in (2,3):
            mu=(pow(rr,-1,p)-1)%p
            n1,n2=Counter(),Counter()
            for Y in targets:
                q=(sum(x*y*y+mu*x*x*y for x,y in zip(P,Y))
                   +b*(mu+2)*pow(3,-1,p)*sum(Y)
                   -(1+mu)*level+b*(1+2*mu)*pow(3,-1,p)*sum(P))
                if q%p==0:
                    n1[score((Y[0],Y[2]),b)%p]+=1
                    n2[score((Y[0],Y[3]),b)%p]+=1
            highest=max(highest,max(n1.values(),default=0),max(n2.values(),default=0))
            used+=1
    assert highest<=54
    return used,highest

print("two crossed-score joint fibre regression:",cross_fibres(19,2,3,2),cross_fibres(31,2,3,2))


def polynomial_lag(r,k,l,j,q):
    t=pow(1-r,-1,q)
    d=(t*t-t+1)%q
    h=(t-1+j)%q
    D0=(1+h+h*h)%q
    U=(r+(r-1)*h)%q
    V=(D0+(h-1)*U)%q
    return D0**4*V*(k*(h+1)*U+l*D0)*pow(d,-6,q)%q


def check_deep_polynomials(P,Y,p):
    q=p*p
    b=0
    A,B,C=coeff(P,Y,b)
    r=F(C,A)
    h0=r/(1-r)
    d=1+h0+h0*h0
    N=1+p**13
    D=tuple(y-x for x,y in zip(P,Y))
    for cut in ((0,1),(0,2)):
        PP=tuple(P[i] for i in cut)
        YY=tuple(Y[i] for i in cut)
        A1,B1,C1=coeff(PP,YY,b)
        K=A1*(1+r)+3*B1
        old=score(YY,b)-score(PP,b)
        for j in (0,1,p-1,p,p+1,q-1):
            h=h0+F(j,N)
            D0=1+h+h*h
            u=(r+(r-1)*h)/D0
            v=1+h*u
            s=(D0/d)**2
            PP0=tuple(s*(x+u*w) for x,w in zip(P,D))
            YY0=tuple(s*(x+v*w) for x,w in zip(P,D))
            assert score(PP0,b)==score(YY0,b)
            lag=score(tuple(YY0[i] for i in cut),b)-score(tuple(PP0[i] for i in cut),b)
            assert mod(lag,q)==polynomial_lag(mod(r,q),mod(K,q),old,j,q)
    # Last-digit Taylor check on different real-rational phase labels. The old
    # integer stock above tests normalization; here the functional stress-test
    # scans coefficients explicitly at the same prime.
    r1,r2=4,8
    assert r1%p!=r2%p
    roots=0
    for j0 in range(p):
        def lag(j):
            return (polynomial_lag(r1,1,2,j,q)-polynomial_lag(r2,4,2,j,q))%q
        z=lag(j0)
        delta=(lag(j0+p)-z)%q
        assert delta%p==0
        roots+=delta==0
        for u in range(p):
            assert lag(j0+p*u)==(z+u*delta)%q
    assert roots<=11
    return roots

print("same-prime square phase, pure raw polynomial conservation:",check_deep_polynomials(*genuine,47))


# Shared arithmetic lattice: all genuine rows use the same N^4, while
# the exact full cube equality and real-score lag on the lattice are preserved.
def check_shared_integer_lattice(P,Y,p):
    A,_,C=coeff(P,Y,0)
    K=A-C
    Q=A*A-A*C+C*C
    assert A*K*Q%p
    q=p*p
    N=1+p**13
    r=F(C,A)
    D=tuple(y-x for x,y in zip(P,Y))
    output=[]
    for j in (0,1,p-1,p,p+1,q-1):
        S=N*N+A*(A+C)*j*N+A*A*Q*j*j
        XX=tuple(S*S*x-S*K*K*j*N*w for x,w in zip(P,D))
        YY=tuple(S*S*y-S*K*j*(C*N+A*Q*j)*w for y,w in zip(Y,D))
        assert score(XX,0)==score(YY,0)
        if j==0:
            assert XX==tuple(N**4*x for x in P)
            assert YY==tuple(N**4*y for y in Y)
        assert all( abs(x-F(u,N**4))<F(1,p**2)
                    for (x,u) in zip(P+Y,XX+YY))
        for cut in ((0,1),(0,2),(0,3)):
            P0=tuple(P[i] for i in cut)
            Y0=tuple(Y[i] for i in cut)
            A0,B0,_=coeff(P0,Y0,0)
            k=A0*(1+r)+3*B0
            old=score(Y0,0)-score(P0,0)
            actual=score(tuple(YY[i] for i in cut),0)-score(tuple(XX[i] for i in cut),0)
            d=F(S,N*N)
            z=F(j,N)
            G=d+K*(K-C-A*Q*z)*z
            expect=d**4*G*(old*d-k*K*A*(1+Q*z)*z)
            assert actual==N**12*expect and actual%q==mod(expect,q)
            D0=1+A*(A+C)*j+A*A*Q*j*j
            G0=D0+K*(K-C-A*Q*j)*j
            assert actual%q==D0**4*G0*(old*D0-mod(k,q)*K*A*(1+Q*j)*j)%q
            output.append(actual%q)
    return len(output)

for p in (31,47):
    rows=collect(p,0)+([genuine] if p==47 else [])
    assert rows
    print("common N^4 actual integer octets and real Fourier lag:",p,len(rows),
          sum(check_shared_integer_lattice(P,Y,p) for P,Y in rows))


def distinct_integer_scale_shapes(p):
    book=defaultdict(set)
    ds=set()
    for A,C in product(range(1,p),repeat=2):
        if A==C:
            continue
        s=A*(A+C)
        Q=A*A-A*C+C*C
        if not Q%p:
            continue
        ds.add((s%p,A*A*Q%p))
        K=A-C
        for a,b in ((1,0),(0,1),(1,1),(3,5)):
            data=[]
            for j in range(1,13):
                v=(1+s*j+A*A*Q*j*j)%p
                g=v+K*(K-C-A*Q*j)*j
                x=(v**4*g*(a*v+b*K*A*(1+Q*j)*j)-a)%p
                data.append(x)
            assert any(data)
            book[tuple(data)].add(C*pow(A,-1,p)%p)
    top=max(map(len,book.values()))
    assert top<=110
    return len(ds),len(book),top

print("uniform integer scale modular shape histograms:",
      distinct_integer_scale_shapes(31),distinct_integer_scale_shapes(47))


# Gated native nonpure octets, exact rank-five transvections, common marker
# and genuine integer scores. The finite seed search tests these fixtures only.
def transvection_check(P,Y,p,b,congruence=1):
    from math import gcd
    from random import Random
    rng=Random(21933)
    d=tuple(v-u for u,v in zip(P,Y))
    A,_,C=coeff(P,Y,b)
    x0=tuple(u+v for u,v in zip(P,Y))+(1,)
    h=tuple(3*v for v in d)+(A,)
    assert all(v%p for v in h+x0) and A*C*(C-A)%p
    r=C*pow(A,-1,p)%p
    q=p*p
    zscale=4*congruence
    def dot(u,v):
        return sum(t*x*y for t,x,y in zip(h,u,v))
    def find_seed():
        for bound in (4,8,16,32):
            rg=range(-bound,bound+1)
            sums={h[0]*u*u+h[1]*v*v:(u,v) for u,v in product(rg,repeat=2) if u or v}
            for w,u,v in product(rg,repeat=3):
                k=-(h[2]*w*w+h[3]*u*u+h[4]*v*v)
                left=sums.get(k)
                if left:
                    es=left+(w,u,v)
                    g=gcd(*es)
                    return tuple(n//g for n in es)
        raise AssertionError("finite seed search exhausted")
    e0=find_seed()
    assert dot(e0,e0)==0 and any(v%p for v in e0)
    def jet(e,w):
        s=dot(x0,e)
        t=dot(x0,w)
        u=tuple(zscale*(s*x-t*y) for x,y in zip(w,e))
        v=tuple(-(zscale*zscale//2)*dot(w,w)*s*y for y in e)
        return u,v
    cuts=((0,1),(0,2))
    def lags(x):
        S,t=x[:4],x[4]
        assert all((s-t*v)%2==0 for s,v in zip(S,d))
        U=tuple((s-t*v)//2 for s,v in zip(S,d))
        V=tuple((s+t*v)//2 for s,v in zip(S,d))
        assert score(U,b)==score(V,b)
        assert all(u%congruence==v%congruence==0 for u,v in zip(U,V))
        if congruence==3:
            # f(x)=g_original(x-3)= (x-3)^3+2(x-3).
            assert b==18
            xx=tuple(u//3+3 for u in U)
            yy=tuple(v//3+3 for v in V)
            assert score(tuple(x-3 for x in xx),2)==score(tuple(y-3 for y in yy),2)
        E=tuple(score(tuple(V[i] for i in cut),b)-score(tuple(U[i] for i in cut),b) for cut in cuts)
        return U,V,E
    def lag_jets(u,v):
        half=pow(2,-1,p)
        out=[]
        for cut in cuts:
            E1=E2=0
            for i in cut:
                for x,sgn in ((P[i],-1),(Y[i],1)):
                    x1=(u[i]+sgn*d[i]*u[4])*half%p
                    x2=(v[i]+sgn*d[i]*v[4])*half%p
                    E1+=sgn*(3*x*x+b)*x1
                    E2+=sgn*((3*x*x+b)*x2+3*x*x1*x1)
            out.append((E1%p,E2%p))
        return (out[0][0],out[1][0]),(out[0][1],out[1][1])
    def get_move(good):
        for _ in range(30*p*p):
            y=tuple(rng.randrange(p) for _ in range(5))
            if dot(y,y)%p or not dot(y,x0)%p or not dot(y,e0)%p:
                continue
            e=tuple(2*dot(e0,y)*e1-dot(y,y)*e2 for e1,e2 in zip(y,e0))
            assert dot(e,e)==0 and dot(x0,e)%p
            idx=next(i for i in range(5) if h[i]*e[i]%p)
            hk=h[idx]*e[idx]
            for _ in range(8):
                w0=tuple(rng.randrange(p) for _ in range(5))
                w=tuple(hk*v-(dot(e,w0) if i==idx else 0) for i,v in enumerate(w0))
                assert dot(e,w)==0
                u,v=jet(e,w)
                v1,v2=lag_jets(u,v)
                if good(v1):
                    return (e,w),u,v,v1,v2
        raise AssertionError("finite tangent search exhausted")
    def det(a,v):
        return (a[0]*v[1]-a[1]*v[0])%p
    move1,u,v,l1,c1=get_move(any)
    move2,w,_,l2,_=get_move(lambda l:det(l1,l)!=0)
    c=next(c for c in (1,2)
           if det(l1,tuple(a+c*b for a,b in zip(c1,l2))))
    assert det(*lag_jets(u,tuple(vv+c*ww for vv,ww in zip(v,w))))
    def move(x,m,Z):
        e,w=m
        s=dot(x,e)
        t=dot(x,w)
        k=zscale*Z
        return tuple(a+k*(s*v-t*u)-(k*k//2)*dot(w,w)*s*u for a,u,v in zip(x,e,w))
    def at(j,depth=0):
        z=j*(j-r)**2
        Q0=p**depth
        x=move(move(x0,move1,Q0*z),move2,Q0*c*z*z)
        assert dot(x,x)==dot(x0,x0)
        return lags(x)
    assert at(0)[:2]==at(r)[:2]==(P,Y)
    e0tag=at(r)[2]
    assert tuple(v%q for v in at(r+p)[2])==tuple(v%q for v in e0tag)
    for j in (p-1,p,p+1,q-1):
        at(j)
    samples=[at(j)[2] for j in range(55)]
    for a,c in ((1,0),(0,1),(1,1),(1,2),(5,3),(11,19)):
        assert len({(a*E[0]+c*E[1])%p for E in samples})>1
    depth_checks=0
    for depth in (1,2,3):
        Q0=p**depth
        old=at(0,depth)[2]
        for j in (0,1,r,r+p,p-1,p,p+1,q-1):
            U,V,E=at(j,depth)
            assert all((u-v)%Q0==0 for u,v in zip(U+V,P+Y))
            z=j*(j-r)**2
            for ii in range(2):
                lag=E[ii]-old[ii]
                assert lag%Q0==0
                assert (lag//Q0-l1[ii]*z-c*l2[ii]*z*z)%p==0
                assert ((7*q+3)*E[ii]-(7*q+3)*old[ii]-3*Q0*(lag//Q0))%(Q0*q)==0
                if j==r+p:
                    assert lag%(Q0*q)==0
                depth_checks+=1
    return r, len(samples), len(str(max(abs(s) for pair in at(q-1)[:2] for s in pair))),depth_checks

for p in (59,61,67):
    data=[]
    for P,Y in collect(p,2):
        if all((x+y)*(x-y)%p for x,y in zip(P,Y)):
            data.append(transvection_check(P,Y,p,2))
    assert data
    print("true fixed-nonpure integer transvections with common native marker:",p,data)
P,Y=next((P,Y) for P,Y in collect(61,2) if all((x+y)*(x-y)%61 for x,y in zip(P,Y)))
print("depress-and-lift fixed general cubic with exact congruence:",
      transvection_check(tuple(3*x for x in P),tuple(3*y for y in Y),61,18,3))


# True normalized native chord regression: arbitrary-offset row coloring,
# summed raw collision budget, and the independently recovered Eisenstein norms.
def normalized_chord_cover(X,p,abc):
    from math import gcd
    aa,bb,cc=abc
    f=lambda x:aa*x**3+bb*x*x+cc*x+13
    Xr=defaultdict(list)
    for x in X:
        Xr[x%p].append(x)
    E=Counter()
    Z=set()
    for row in Xr.values():
        for x,y in product(row,repeat=2):
            assert (f(x)-f(y))%p==0
            if x!=y:
                E[(x-y)//p]+=1
            Z.add((f(x)-f(y))//p)
    fullE=sum(v*v for v in E.values())
    widths=(max(map(abs,Z))+1,max(map(abs,Z))//3+1,max(map(abs,Z))//13+1)
    info=[]
    for width in widths:
        def locate(z):
            D=3 if z>=0 else 5
            j,u=divmod(z,D)
            return D,u,j//width
        book={locate(z) for z in Z}
        stats=defaultdict(list)
        lower=0
        for row in Xr.values():
            x0=row[0]
            colors=defaultdict(list)
            for x in row:
                colors[locate((f(x)-f(x0))//p)].append(x)
            for key,group in colors.items():
                lower+=len(group)*(len(group)-1)
                D=key[0]
                for x,y in product(group,repeat=2):
                    if x==y:
                        continue
                    h=(x-y)//p
                    z=(f(x)-f(y))//p
                    assert z%h==z%D==0
                    assert 0<abs(z//D)<width
                    R=z//h
                    assert (3*aa*(x+y)+2*bb)**2+3*(aa*p*h)**2==12*aa*R-12*aa*cc+4*bb*bb
                    stats[key].append((h,R))
        perE=0
        for key,data in stats.items():
            D=key[0]
            ej=sum(v*v for v in Counter(h for h,R in data).values())
            perE+=ej
            norm=max(Counter(R for h,R in data).values())
            by_label=defaultdict(list)
            for h,R in data:
                g=gcd(h,D)
                H=1<<(abs(h).bit_length()-1)
                by_label[H,g].append((h,R))
            for (H,g),entry in by_label.items():
                count=len(entry)
                assert count*H<=2*norm*width*g
                assert count*count*g<=4*H*ej
                assert count**3<=8*norm*width*ej
        assert perE<=fullE and lower==sum(map(len,stats.values()))
        assert (lower+len(X))*p*len(book)>=len(X)**2
        info.append((len(book),lower,fullE,perE))
    return info

ET=tuple(2*19*j+j*j%19 for j in range(19))
et_diffs=[x-y for x,y in product(ET,repeat=2) if x!=y]
assert len(set(et_diffs))==len(et_diffs)
print("true chord short-progression cover pool, strict Sidon:",
      normalized_chord_cover(ET,5,(1,-7,17)))
print("true chord short-progression cover pool, high raw multiplicity:",
      normalized_chord_cover(tuple(range(10,67)),7,(2,3,-5)))


def digit_cover_obstruction():
    from random import Random
    rng=Random(991)
    B,L,r=23,2,4
    W={sum(u*B**i for i,u in enumerate(v)) for v in product(range(-L,L+1),repeat=r)}
    assert len(W)==(2*L+1)**r
    for k in (1,2,3):
        w={sum(u*B**i for i,u in enumerate(v))
           for v in product(range(-k*L,k*L+1),repeat=r)}
        assert len(w)==(2*k*L+1)**r
    maxhit,total=0,0
    for _ in range(200):
        K=rng.randrange(1,900)
        a=rng.choice(tuple(W))
        d=rng.randrange(1,65)*B**rng.randrange(r+1)
        hits=sum(a+d*i in W for i in range(K))
        m,unit=0,d
        while unit%B==0:
            m+=1
            unit//=B
        if m>=r:
            assert hits<=1
        else:
            for s in range(r-m+1):
                assert hits<=min((2*L+1)**(r-m), (K//B**s+1)*(2*L+1)**s)
        total+=1
        maxhit=max(maxhit,hits)
    return len(W),total,maxhit

print("low-fold digit-box short-AP obstruction checks:",digit_cover_obstruction())


def all_modulus_fibre_checks():
    from math import gcd
    tests=0
    worst_unit=0
    pp=11
    for aa,bb,cc in ((1,0,0),(2,3,-5),(1,3,3),(1,0,1)):
        ff=lambda x:aa*x**3+bb*x*x+cc*x
        for Q in (14,49,121,360,1573,175):
            primes=0
            x=Q
            for k in range(2,Q+1):
                if x%k==0:
                    primes+=1
                    while x%k==0:
                        x//=k
                if x==1:
                    break
            for r in (0,1,2,5,10):
                book=Counter()
                for t in range(Q):
                    y=r+pp*t
                    v=(ff(y)-ff(r))//pp
                    dg=gcd(3*aa*y*y+2*bb*y+cc,Q)
                    book[(v%Q,dg)]+=1
                assert all(v<=3**primes*d**3 for (_,d),v in book.items())
                tests+=len(book)
                worst_unit=max(worst_unit,max((v for (_,d),v in book.items() if d==1),default=0))
    return tests,worst_unit

print("all-composite native score fibre regression:",all_modulus_fibre_checks())


def real_crt_projection_floor(p,m,q,count=8):
    from random import Random
    rng=Random(202615+p)
    root={x**3%q:x for x in range(q)}
    assert len(root)==q
    n=p*m
    N=p*m*m
    data=[]
    for _ in range(count):
        rows=[]
        for r in range(p):
            d=rng.randrange(q)
            u=[root[(d+p*a)%q] for a in range(1,m+1)]
            row=[(r+p*((x-r)*pow(p,-1,q)%q)-1)%(p*q)+1 for x in u]
            assert all(x%p==r and x**3%q==(d+p*a)%q for a,x in enumerate(row,1))
            rows.append(row)
        X=tuple(x for row in rows for x in row)
        assert len(set(X))==n
        raw=Counter(x-y for x,y in product(X,repeat=2))
        h,z=Counter(),Counter()
        for row in rows:
            for x,y in product(row,repeat=2):
                if x==y:
                    continue
                h[(x-y)//p]+=1
                z[(x**3-y**3)//p]+=1
        assert set(v%q for v in set(z)|{0})=={v%q for v in range(-(m-1),m)}
        assert sum(h.values())==sum(z.values())==p*m*(m-1)
        zz=Counter()
        for u,v in product(z,repeat=2):
            zz[u+v]+=z[u]*z[v]
        E=sum(v*v for v in raw.values())
        Ep=sum(v*v for v in h.values())
        Eadd=sum(v*v for v in zz.values())
        assert len(zz)*Eadd>=p**4*m**4*(m-1)**4
        data.append((E/n**2,Ep/N,len(h)/N,len(zz)/N,Eadd/N**3))
    return tuple(round(sum(v[i] for v in data)/count,4) for i in range(5))

print("genuine CRT projection sharpness, raw budgets and growing integer lifts:",
      [real_crt_projection_floor(*row) for row in ((7,4,113),(11,5,281),(17,5,419))])


def kummers_specialized_four_root_check(q,a=17):
    from random import Random
    rng=Random(2066)
    m=10
    upper=0
    qr={x**3%q:x for x in range(q)}
    assert len(qr)==q
    used=0
    for _ in range(200):
        hs=tuple(rng.randrange(1,m+1) for _ in range(4))
        if sorted(hs[:2])==sorted(hs[2:]):
            continue
        c1,c2,c3,c4=(a*h for h in hs)
        found=sum((qr[(d+c1)%q]+qr[(d+c2)%q]-qr[(d+c3)%q]-qr[(d+c4)%q])%q==0
                  for d in range(q))
        upper=max(upper,found)
        assert found<=81
        used+=1
    return used, upper

print("same-row non-diagonal Kummer specialization sample:",kummers_specialized_four_root_check(10007))


def native_carry_cocycle_check(p):
    # Exact integer-address calibration, not a simulated cubic theorem.
    B=101
    b=(1,B,B**2)
    v=(1,5,7)
    ell=lambda x:sum(a*t for a,t in zip(b,x))
    # Normalize the generator so physical residue labels agree with u.
    vi=pow(ell(v),-1,p)
    v=tuple(x*vi%p for x in v)
    g_num=[tuple((u*x%p)-p*(i%2) for i,x in enumerate(v))
           for u in range(p)]
    alpha=[ell(x) for x in g_num]
    assert all(x%p==r for r,x in enumerate(alpha))
    def carry(u,v):
        diff=tuple(a+b-c for a,b,c in zip(g_num[u],g_num[v],g_num[(u+v)%p]))
        assert all(x%p==0 for x in diff)
        vec=tuple(x//p for x in diff)
        assert ell(vec)==(alpha[u]+alpha[v]-alpha[(u+v)%p])//p
        return vec
    for u,vv,w in product(range(p),repeat=3):
        left=tuple(a+b for a,b in zip(carry(u,vv),carry((u+vv)%p,w)))
        right=tuple(a+b for a,b in zip(carry(vv,w),carry(u,(vv+w)%p)))
        assert left==right
    rec=[tuple(sum(carry(u,w)[i] for w in range(p)) for i in range(3)) for u in range(p)]
    assert rec==g_num
    assert {tuple(x%p for x in row) for row in rec}=={tuple(u*x%p for x in v) for u in range(p)}
    return len(rec),p**3

print("complete native carry cocycles recover one p-index lattice, exact address checks:",
      [native_carry_cocycle_check(p) for p in (11,13,17)])


def sparse_coarse_address_check(p,J):
    def numerator(u):
        v=[u,(-u)%p]+[0]*(J-2)
        v[2+(7*u)%(J-2)]+=p
        return v
    A=[numerator(u) for u in range(p)]
    assert all(sum(map(abs,a))<=2*p for a in A)
    active={i for i in range(J) if any(A[u][i]%p for u in range(p))}
    assert active=={0,1}
    inactive={i for i in range(J) if any(A[u][i] and not A[u][i]%p for u in range(p))}
    assert len(inactive)>len(active)
    C={(u,v):tuple(a+b-c for a,b,c in zip(A[u],A[v],A[(u+v)%p]))
       for u,v in product(range(p),repeat=2)}
    assert all(sum(map(abs,c))<=6*p and all(t%p==0 for t in c) for c in C.values())
    for u in range(p):
        assert tuple(sum(C[u,v][i]//p for v in range(p)) for i in range(J))==tuple(A[u])
    return J,len(active),len(inactive),len(C)

print("sparse coarse carry calibration: inactive alphabet remains translates, not rank:",
      sparse_coarse_address_check(17,37),sparse_coarse_address_check(31,103))


def dependent_third_face_regression():
    from random import Random
    p=101
    rng=Random(447)
    def plus(a,b):
        n=max(len(a),len(b))
        return [((a[i] if i<len(a) else 0)+(b[i] if i<len(b) else 0))%p for i in range(n)]
    def times(a,b):
        out=[0]*(len(a)+len(b)-1)
        for i,x in enumerate(a):
            for j,y in enumerate(b):
                out[i+j]=(out[i+j]+x*y)%p
        return out
    def scale(a,v):
        return [v*x%p for x in a]
    def pol(a,kappa,B,h,co,la,mu):
        assert h[2]==(la*h[0]+mu*h[1])%p and all(h)
        raw=[2*B*h[1]*h[2],2*B*h[0]*h[2],2*B*h[0]*h[1]]
        inv=pow(3*a,-1,p)
        ks=[(T+(B*B+kappa)*inv*c)%p for T,c in zip(raw,co)]
        js=[(3*a*k-kappa*c)%p for c,k in zip(co,ks)]
        Ts=[[inv*j%p,0,-inv*c%p] for c,j in zip(co,js)]
        t1,t2,t3=Ts
        top=(6*a*h[0]*h[1]*h[2]+2*B*sum(x*y for x,y in zip(h,co)))%p
        W=plus(scale(t2,la),scale(t1,mu))
        core=plus(scale(times(t1,t2),3*a),
                  times([0,0,2],plus(scale(t2,co[0]+la*co[2]),scale(t1,co[1]+mu*co[2]))))
        eq=plus(times(core,core),times([0,0,0,-2*top*top],W))
        assert sum(c*pow(B,i,p) for i,c in enumerate(eq))%p==0
        exceptional=not all(js[:2]) or (co[0]*ks[1]-co[1]*ks[0])%p==0
        if not exceptional:
            assert any(eq)
        return bool(any(eq)), exceptional
    good=bad=0
    for _ in range(500):
        a=rng.randrange(1,p)
        B=rng.randrange(1,p)
        kappa=rng.randrange(p)
        x,y=rng.randrange(1,p),rng.randrange(1,p)
        la,mu=rng.choice(((1,1),(1,2),(2,0),(0,2),(-3,4)))
        h=(x,y,(la*x+mu*y)%p)
        if not all(h):
            continue
        _,ex=pol(a,kappa,B,h,tuple(rng.randrange(p) for i in h),la,mu)
        good+=not ex
        bad+=ex
    # The reduced polynomial really can vanish identically on exceptional
    # menus; the fallback to the original full odd/even polynomial is needed.
    assert pol(1,0,1,(1,2,4),(0,-24,6),0,2)==(False,True)
    assert pol(1,0,1,(1,2,3),(-36,-18,18),1,1)==(False,True)
    f=lambda x:2*x**3-7*x*x+13*x+1
    r,t0,h=5,3,7
    xs=[r+p*(t0+j*h) for j in range(4)]
    k=(f(xs[2])-2*f(xs[1])+f(xs[0]))//(p*p)
    v=(f(xs[3])-3*f(xs[2])+3*f(xs[1])-f(xs[0]))//(p**3)
    B=6*r-7
    assert (9*k*(2*k)**2-2*v*v*B**3)%p==0
    assert v!=0
    return good,bad,2,v

print("uncolored repeated/linear dependent directions: formal menu and true nonzero 4AP face:",
      dependent_third_face_regression())


def true_three_progression_squareclass_regression():
    from math import isqrt
    from random import Random
    a,b,c_f,e=2,6,13,1
    f=lambda x: a*x**3+b*x*x+c_f*x+e
    fp=lambda x: 3*a*x*x+2*b*x+c_f
    B=lambda x: 3*a*x+b
    kappa=3*a*c_f-b*b
    p,s=11,5
    def inspect(z,D,W):
        assert (D-W)%2==0
        x,y=z+(D-W)//2,z+(D+W)//2
        assert (x-z)%p==(y-z)%p==0
        u=[(xx//p)%p for xx in (x,z,y)]
        assert (u[0]-2*u[1]+u[2])%p==0 and len(set(u))==3
        d=x-2*z+y
        F=f(x)-2*f(z)+f(y)
        assert d%(p*p)==F%(p*p)==0
        c,k=d//(p*p),F//(p*p)
        gate=12*a*F-4*d*kappa-3*a*a*d**3
        Y=2*B(z)+3*a*d
        assert gate==Y*(3*a*W**2+2*B(z)*d)
        if B(z)%p:
            assert Y%p
            if gate:
                assert gate%Y==0
                assert (gate//Y-2*B(z)*d)==3*a*W**2
            else:
                assert c!=0 and 12*a*k==4*kappa*c+3*a*a*p**4*c**3
                assert 2*c*B(z)==-3*a*(W//p)**2
                # B(z) and -6ac have the same signed squareclass.
                square=B(z)*(-6*a*c)
                assert square>0 and isqrt(square)**2==square
        if (x-z)%s==(y-z)%s==0:
            assert c%s==0 and (k-fp(z%s)*c)%(s*s)==0
            if not gate and B(z)%p and B(z)%s:
                assert c%(s*s)==k%(s*s)==0
        return (x,z,y),c,k,gate
    v=137
    (x,z,y),c,k,zero_gate=inspect(v*v-1,-2*p*p*s*s,2*p*s*v)
    assert x>0 and c==-50 and zero_gate==0 and B(z)==6*v*v and B(z)%s
    assert (3*a)**3*f((6*v*v-b)//(3*a))==(3*a)**3*f(z)
    _,forbidden_c,_,forbidden_gate=inspect(s*v*v-1,-2*p*p*s,2*p*s*v)
    assert forbidden_c==-10 and forbidden_c%(s*s)!=0 and forbidden_gate==0
    assert B(s*v*v-1)%s==0 and B(s*v*v-1)%p!=0
    _,delta0,_,nonzero_gate=inspect(z,0,2*p*s*7)
    assert delta0==0 and nonzero_gate!=0
    rng=Random(809)
    tested=0
    for _ in range(500):
        z=rng.randrange(100,10000)
        ci=rng.randrange(-100,101)
        w=rng.randrange(-200,201)
        if w%p and (p*ci-w)%2==0:
            inspect(z,p*p*ci,p*w)
            tested+=1
    assert tested>=200
    # On the raw zero slice of each signed squareclass sextic, both
    # opposite raw differences divide each nonzero score difference.
    sextic_checks=0
    for d in (-6,-1,1,6,41):
        g=lambda x: a*(d*x*x-b)**3+b*(3*a)*(d*x*x-b)**2+c_f*(3*a)**2*(d*x*x-b)+e*(3*a)**3
        for q in range(4,11):
            for h1,h2 in ((1,2),(-2,1),(3,3)):
                l=g(q)+g(q-h1-h2)-g(q-h1)-g(q-h2)
                assert l%(h1*h2)==0
                sextic_checks+=1
    return tested,sextic_checks,c,forbidden_c,nonzero_gate

print("true second-digit 3AP: polynomial-height sixth degree, exact divisor and zero squareclass gates:",
      true_three_progression_squareclass_regression())


def true_native_raw_antimenu_regression():
    from collections import Counter, defaultdict
    from itertools import product, permutations
    from cmath import exp
    from math import pi
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    base=defaultdict(Counter)
    words=defaultdict(list)
    for P in product(X, repeat=4):
        c=sum(map(f,P))
        base[c][sum(P)]+=1
        words[c].append(P)
    mass={c:sum(row.values()) for c,row in base.items()}
    T=sum(t*t for t in mass.values())
    J2=sum(t*t for row in base.values() for t in row.values())
    assert T>=J2>=len(X)**4
    proper=defaultdict(list)
    for P in permutations(X,4):
        proper[sum(map(f,P))].append((P,sum(P),frozenset(P)))
    ledger=Counter()
    for stock in proper.values():
        for x,s,A in stock:
            for y,t,B in stock:
                if A.isdisjoint(B):
                    ledger[s-t]+=1
    assert sum(ledger.values())>0 and ledger[sum((2,3,-8,-15))-sum((1,19,-4,-22))]>0
    for lam in ((1,2,-3,4),(1,0,0,-3),(1,0,0,0),(0,0,0,0)):
        variant=Counter((c,sum(a*x for a,x in zip(lam,P))) for c,ps in words.items() for P in ps)
        J=sum(v*v for v in variant.values())
        k=sum(bool(a) for a in lam)
        assert J**4<=J2**k*T**(4-k)
    out=[]
    for p in (7,11,13,19):
        residues={c:tuple(sum(t for s,t in row.items() if s%p==r) for r in range(p)) for c,row in base.items()}
        V_num=p*sum(t*t for row in residues.values() for t in row)-T
        assert V_num>=0
        # Work entirely with true same-score residue histograms.
        bins=[sum(sum(row[r]*row[(r-l)%p] for r in range(p)) for row in residues.values())
              for l in range(p)]
        assert sum(bins)==T and bins[0]*p-T==V_num
        assert all(abs(z*p-T)<=V_num for z in bins)
        for J in (1,2,4):
            W=0
            for c,ps in words.items():
                row=residues[c]
                for x in ps:
                    first=(sum((i+2)*v*v for i,v in enumerate(x))+7*p-4*c)%p
                    menu={(first+j*j+j)%p for j in range(J)}
                    W+=sum(row[r] for r in menu)
            assert max(0,p*W-J*T)**2<=J*p*V_num*T
        hist=[sum(w for d,w in ledger.items() if d%p==r) for r in range(p)]
        # Numerical transform checked against independent integer bins.
        spec=[sum(w*exp(2j*pi*a*d/p) for d,w in ledger.items()) for a in range(p)]
        assert all(abs(sum(spec[a]*exp(-2j*pi*a*r/p) for a in range(p))/p-hist[r])<1e-6
                   for r in range(p))
        out.append((p,V_num,max(hist),sum(hist)))
    return (T,J2,sum(ledger.values()),out)

print("true native-prime score-fibre residue anti-menu, fixed direction and proper stock:",
      true_native_raw_antimenu_regression())


def same_prime_matched_raw_antimenu_regression():
    from collections import Counter, defaultdict
    from itertools import product
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    data=[(x,sum(x),sum(map(f,x)),f(x[0])+f(x[1])) for x in product(X,repeat=4)]
    reports=[]
    for p in (7,11,13,19):
        full=defaultdict(Counter)
        match=defaultdict(Counter)
        c_total=Counter()
        v_total=Counter()
        muted=defaultdict(Counter)
        for x,s,c,v in data:
            full[c][s%p]+=1
            match[c,v%p][s%p]+=1
            muted[c,v%p][(x[0]-2*x[1]+3*x[3])%p]+=1
            c_total[c]+=1
            v_total[c,v%p]+=1
        T=sum(q*q for q in c_total.values())
        Wp=sum(q*q for q in v_total.values())
        assert Wp*p>=T
        V=p*sum(q*q for menu in full.values() for q in menu.values())-T
        V2=p*sum(q*q for menu in match.values() for q in menu.values())-Wp
        V3=p*sum(q*q for menu in muted.values() for q in menu.values())-Wp
        assert 0<=V2<=V
        assert V3**4<=V**3*(p*T)
        for J in (1,2,4):
            count=0
            for x,s,c,v in data:
                first=(sum(t*x[t]**2 for t in range(4))+3*v+c)%p
                menu={(first+j*j+j)%p for j in range(J)}
                count+=sum(match[c,v%p][i] for i in menu)
            assert max(0,p*count-J*Wp)**2<=J*p*V2*Wp
        reports.append((p,Wp,V2,V,V3))
    return reports

print("same old prime: true matched raw variances and adaptive menu:",
      same_prime_matched_raw_antimenu_regression())


def native_two_binary_raw_sum_projection_regression():
    from collections import Counter, defaultdict
    from itertools import product
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    data=[(x,sum(map(f,x)),f(x[0])+f(x[1])) for x in product(X,repeat=4)]
    reports=[]
    for p in (7,11,13):
        box=defaultdict(Counter)
        cap=max(Counter(x%p for x in X).values())
        for x,c,v in data:
            if v%p and (c-v)%p:
                box[c,v%p][((x[0]+x[1])%p,(x[2]+x[3])%p)]+=1
        assert box and max(k for row in box.values() for k in row.values())<=4*cap**4
        E=sum(q*q for row in box.values() for q in row.values())
        W=sum(sum(row.values())**2 for row in box.values())
        total=0
        bag=0
        L=p//2
        for a,b in product(range(p),repeat=2):
            shifted=0
            for row in box.values():
                M=Counter()
                for (r,t),q in row.items():
                    M[(a*r+b*t)%p]+=q
                shifted+=sum(q*q for q in M.values())
            Vnum=p*shifted-W
            assert Vnum>=0
            total+=Vnum
            if a==1 and b<L:
                bag+=Vnum
        assert total==p*p*(p-1)*E
        assert bag<=L*p*E+p*W
        reports.append((p,W,E,total))
    return reports

print("same-old-prime two raw binary sums: exact projective average, including zero slope:",
      native_two_binary_raw_sum_projection_regression())


def true_matched_raw_fourier_phase_regression():
    from collections import Counter, defaultdict
    from itertools import product
    from cmath import exp
    from math import pi
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    data=[(x,sum(map(f,x)),f(x[0])+f(x[1])) for x in product(X,repeat=4)]
    out=[]
    for p in (7,11,13):
        rows=defaultdict(list)
        for x,c,v in data:
            if v%p and (c-v)%p:
                rows[c,v%p].append((x,(sum(x[:2])%p,sum(x[2:])%p)))
        cap=max(Counter(x%p for x in X).values())
        counts=Counter()
        signed=Counter()
        for row in rows.values():
            for P,(r,t) in row:
                for Q,(u,v) in row:
                    d=((r-u)%p,(t-v)%p)
                    counts[d]+=1
                    odd=sum((i+1)*a*b for i,(a,b) in enumerate(zip(P,Q)))+sum(P)**2
                    signed[d]+=(-1 if odd%2 else 1)
        W=sum(counts.values())
        E=sum(q*q for q in signed.values())
        assert E<=4*len(X)**4*cap**4*W
        assert all(abs(signed[d])<=counts[d] for d in counts)
        four=sum(abs(sum(w*exp(2j*pi*(a*r+b*t)/p) for (r,t),w in signed.items()))**2
                 for a,b in product(range(p),repeat=2))
        assert abs(four-p*p*E)<=1e-9*max(1,p*p*E)
        out.append((p,W,E,max(counts.values())))
    return out

print("same physical stock arbitrary signed raw twist: full rank-two Parseval:",
      true_matched_raw_fourier_phase_regression())


def uncapped_native_binary_residue_gate_regression():
    from collections import Counter, defaultdict
    from itertools import product
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    data=[(sum(map(f,x)),f(x[0])+f(x[1]),sum(x[:2]),sum(x[2:])) for x in product(X,repeat=4)]
    results=[]
    for p in (5,7,11):
        R=Counter(x%p for x in X)
        B2=sum(k*k for k in R.values())
        pair_center=sum(R[r]*R[s] for r,s in product(R,repeat=2) if (f(r)+f(s))%p==0)
        assert pair_center<=3*B2
        full=defaultdict(Counter)
        full_energy=0
        gated=defaultdict(Counter)
        for c,v,s,t in data:
            full[c,v%p][s%p,t%p]+=1
            if v%p and (c-v)%p:
                gated[c,v%p][s%p,t%p]+=1
        mass=lambda table:sum(sum(r.values())**2 for r in table.values())
        for c,r in full.items():
            v=c[1]
            if v==0 or (c[0]-v)%p==0:
                full_energy+=sum(r.values())**2
        assert mass(full)==mass(gated)+full_energy
        D=Counter()
        for row in gated.values():
            for (r,s),m in row.items():
                for (t,u),n in row.items():
                    D[(r-t)%p,(s-u)%p]+=m*n
        assert max(D.values())<=4*B2**4
        assert D[(0,0)]==sum(m*m for row in gated.values() for m in row.values())
        results.append((p,B2,pair_center,mass(gated),full_energy,max(D.values())))
    return results

print("uncapped native gate: true residue occupancies, central loss and fibre norm:",
      uncapped_native_binary_residue_gate_regression())


def fixed_binary_raw_twist_and_owner_regression():
    from collections import Counter, defaultdict
    from itertools import product
    from cmath import exp
    from math import pi
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    data=[(x,sum(map(f,x)),f(x[0])+f(x[1]),sum(x[:2])) for x in product(X,repeat=4)]
    L=max(q for t,q in Counter(f(x)+f(y) for x,y in product(X,repeat=2)).items() if t)
    out=[]
    for p in (7,11,13):
        b2=sum(q*q for q in Counter(x%p for x in X).values())
        rows=defaultdict(list)
        for x,c,v,s in data:
            if v%p and (c-v)%p:
                rows[c,v%p].append((x,s))
        W=sum(len(row)**2 for row in rows.values())
        n1=Counter()
        energy=0
        absolute=[0.0]*p
        nontrivial=0
        for row in rows.values():
            E=Counter(s%p for _,s in row)
            energy+=sum(q*q for q in E.values())
            for P,s in row:
                taps=Counter()
                for Q,t in row:
                    n1[(s-t)%p]+=1
                    taps[t%p]+=(-1)**(sum((i+1)*x*y for i,(x,y) in enumerate(zip(P,Q)))%2)
                    if s!=t and nontrivial<10:
                        j=(P[0]+Q[0])%p
                        a,b=p,p*j
                        d=lambda h:sum(f(x+h) for x in P[:2])-sum(f(y+h) for y in Q[:2])
                        mixed=d(a+b)-d(a)-d(b)+d(0)
                        assert mixed==6*p*p*j*(s-t)
                        assert abs(exp(2j*pi*(mixed%(p**3))/(p**3))-exp(2j*pi*(6*j*(s-t)%p)/p))<1e-9
                        nontrivial+=1
                for a in range(p):
                    absolute[a]+=abs(sum(w*exp(2j*pi*a*r/p) for r,w in taps.items()))
        assert sum(n1.values())==W and n1[0]==energy and nontrivial
        assert max(n1.values())<=2*L*len(X)**2*b2*b2
        lhs=sum(t*t for t in absolute)/p
        assert lhs<=W*energy+1e-9*max(1,W*energy)
        out.append((p,W,energy,max(n1.values()),nontrivial,round(lhs)))
    return out

print("fixed first-binary raw direction: uncapped fibre, owner phases and true mixed scalar translations:",
      fixed_binary_raw_twist_and_owner_regression())


def true_native_translation_replacement_obstruction_regression():
    from collections import Counter, defaultdict
    from itertools import product, permutations
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3
    gradient=lambda x:3*x*x
    score={f(x) for x in X}
    pair={a+b for a,b in product(score,repeat=2)}
    G={a-b for a,b in product(pair,repeat=2)}
    diffs={a-b for a,b in product(G,repeat=2)}
    Pu=(65,53,3,10)
    Qu=(64,54,2,17)
    assert len(set(Pu+Qu))==8 and sum(map(f,Pu))==sum(map(f,Qu))==424529
    assert sum(Pu[:2])==sum(Qu[:2])
    assert sum(map(f,Pu[:2]))-sum(map(f,Qu[:2]))==3894
    assert 3894%11==0 and 3894%(11**2)!=0
    out=[]
    for p in (7,11,13):
        p2,p3=p*p,p**3
        preimages=Counter(((f(x)+f(y))%p,(gradient(x)+gradient(y))%p) for x,y in product(range(p),repeat=2))
        assert max(preimages.values())<=6
        Ks={((z//p2)%p) for z in diffs if z%p2==0}
        Grep={z%p3 for z in G}
        target_bins=defaultdict(set)
        for z in G:
            target_bins[z%p2].add(z%p3)
        rows=defaultdict(list)
        for x in permutations(X,4):
            a,b=sum(f(t) for t in x[:2]),sum(f(t) for t in x[2:])
            if a%p and b%p:
                rows[a+b,a%p].append((x,a))
        checked=satisfied=nearby=0
        for group in rows.values():
            for (P,s),(Q,t) in product(group,repeat=2):
                if len(set(P+Q))!=8:
                    continue
                d=s-t
                dp=sum(map(gradient,P[:2]))-sum(map(gradient,Q[:2]))
                for j in (1,2):
                    h=p2*j
                    dh=sum(f(x+h) for x in P[:2])-sum(f(x+h) for x in Q[:2])
                    assert (dh-d-p2*j*dp)%p3==0
                    if dh%p3 in Grep:
                        assert (j*dp)%p in Ks
                        satisfied+=1
                    for g in target_bins[d%p2]:
                        residue=((g-dh)//p2)%p
                        if min((3*residue)%p,(-3*residue)%p)<=1:
                            assert ((j*dp+residue)%p) in Ks
                            nearby+=1
                    checked+=1
        out.append((p,checked,satisfied,nearby,len(Ks),max(preimages.values())))
    return out

print("translation replacement: true proper stock, derivative decoder, exact kernels and old-tag phase-neighbours:",
      true_native_translation_replacement_obstruction_regression())


def actual_shift_mixed_sixth_regression():
    from collections import Counter
    from itertools import product
    from cmath import exp
    from math import pi
    X=(-22,-15,-8,-4,1,2,3,11,19)
    f=lambda x:x**3+2*x
    S=[f(x) for x in X]
    binary=Counter(x+y for x,y in product(S,repeat=2))
    diffs=Counter()
    for (u,a),(v,b) in product(binary.items(),repeat=2):
        diffs[u-v]+=a*b
    assert diffs[0]==sum(q*q for q in binary.values())
    T4=diffs[0]
    K3={a+b for a,b in product(binary,S)}
    K3minus={a-b for a,b in product(K3,repeat=2)}
    reports=[]
    for p,h,q in ((7,2,1),(7,49,2),(11,121,1),(13,-169,2)):
        shifted=[f(x+h) for x in X]
        increments=[z-y for z,y in zip(shifted,S)]
        kernel=Counter(a-b for a,b in product(increments,repeat=2) if a-b in K3minus)
        exact=Counter(u+v+w for u,v in product(S,repeat=2) for w in shifted)
        E=sum(a*a for a in exact.values())
        compare=0
        for x,y in product(range(len(X)),repeat=2):
            compare+=diffs[shifted[y]-shifted[x]]
            R=increments[x]-increments[y]
            assert R==h*(X[x]-X[y])*3*(X[x]+X[y]+h)
        assert compare==E and E<=sum(kernel.values())*T4
        assert kernel[0]<=2*len(X)
        p3=p**3
        table=Counter()
        for s,a in exact.items():
            table[s%p3]+=a
        C=sum(a*a for a in table.values())
        if h%(p*p)==0 and (h//(p*p))%p:
            b2=sum(a*a for a in Counter(x%p for x in X).values())
            K={r for r in K3minus if r%(p*p)==0}
            assert C<=2*b2*len(K)*T4
            for x,y in product(range(len(X)),repeat=2):
                assert (increments[x]-increments[y]-h*3*(X[x]*X[x]-X[y]*X[y]))%p3==0
        qp3=q*p3
        theta,d=0.017,0.073
        grid=sum(abs(sum(exp(2j*pi*(theta+b/qp3)*z) for z in S))**4
                 *abs(sum(exp(2j*pi*(theta+d+b/qp3)*z) for z in shifted))**2
                 for b in range(qp3))
        assert grid<=qp3*C+1e-7*max(1,qp3*C)
        reports.append((p,h,E,C,round(grid)))
    return reports

print("genuine mixed six: exact short chords, p-cube counts, true complex grid phases:",
      actual_shift_mixed_sixth_regression())


def short_literal_lag_replacement_regression():
    from collections import Counter
    from itertools import product
    X=(3,10,17,53,54,64,65)
    f=lambda x:x**3
    P=(65,53,3,10)
    Q=(64,54,2,17)
    A=tuple(sorted(set(X+(2,))))
    sums={f(x)+f(y) for x,y in product(A,repeat=2)}
    palette={u-v for u,v in product(sums,repeat=2)}
    checked=inside=0
    for h in (-17,-1,1,3,19):
        g=lambda x:3*x*x+3*h*x # derivative plus h times the cubic's quadratic coefficient at x
        catalog=Counter(g(y)+g(z) for y,z in product(A,repeat=2))
        for (y,z) in product(A,repeat=2):
            assert (6*y+3*h)**2+(6*z+3*h)**2==12*(g(y)+g(z))+18*h*h
        for s in (P,Q):
            for t in (P,Q):
                lag=lambda q:sum(f(x+q) for x in s[:2])-sum(f(x+q) for x in t[:2])
                d0,dh=lag(0),lag(h)
                delta=sum(map(g,s[:2]))-sum(map(g,t[:2]))
                assert dh-d0==h*delta
                expected=sum(map(g,s[:2]))-(dh-d0)//h
                assert expected==sum(map(g,t[:2]))
                for G in (z for z in palette if abs(z-dh)<=40):
                    r=G-dh
                    assert (G-d0-r)%h==0
                    assert (G-d0-r)//h==delta
                    inside+=1
                checked+=1
    return checked,inside

print("small arbitrary true shifts: physical score errors and exact sum-of-two-squares receiver:",
      short_literal_lag_replacement_regression())


def angular_harmonics_of_literal_replacement_regression():
    from collections import Counter
    from itertools import product
    P=(3,-15,2,-8)
    Q=(1,19,-4,-22)
    X=tuple(sorted(set(P+Q)))
    f=lambda x:x**3
    assert len(X)==8 and sum(map(f,P))==sum(map(f,Q))
    d0=sum(map(f,P[:2]))-sum(map(f,Q[:2]))
    assert d0==-10208
    four={sum(map(f,row)) for row in product(X,repeat=4)}
    zset={a-b for a,b in product(four,repeat=2)}
    oldpair={f(x)+f(y) for x,y in product(X,repeat=2)}
    Gset={a-b for a,b in product(oldpair,repeat=2)}
    q3=[]
    for p in (11,29):
        p2,p3=p*p,p**3
        assert d0%p==0
        zmod=Counter(z%p3 for z in zset)
        for j in (1,3):
            h=p2*j
            dh=sum(f(x+h) for x in P[:2])-sum(f(x+h) for x in Q[:2])
            dhprime=sum(3*x*x for x in P[:2])-sum(3*x*x for x in Q[:2])
            assert dhprime%p
            for k in (1,2,3):
                wanted=(-k*p2*j*dhprime)%p3
                assert wanted%p2==0
                compatible=sum(bool(zmod[(k*(G-dh))%p3]) for G in Gset)
                assert compatible==sum(bool(zmod[(wanted-k*(d0-G))%p3]) for G in Gset)
                assert abs(dh)>max(map(abs,zset))+max(map(abs,Gset))
                assert not any(k*(G-dh) in zset for G in Gset)
                q3.append((p,j,k,compatible))
    return q3

print("phase substitution harmonics: continuous support and same p-cube congruence interfaces:",
      angular_harmonics_of_literal_replacement_regression())


def distinct_literal_shifts_are_old_support_orthogonal_regression():
    from itertools import product
    P=(3,-15,2,-8)
    Q=(1,19,-4,-22)
    X=tuple(sorted(set(P+Q)))
    f=lambda x:x**3
    d=lambda h:sum(f(x+h) for x in P[:2])-sum(f(y+h) for y in Q[:2])
    r=sum(P[:2])-sum(Q[:2])
    derivative=sum(3*x*x for x in P[:2])-sum(3*y*y for y in Q[:2])
    old_weight_values={sum(map(f,t)) for t in product(X,repeat=2)}
    oldmax=max(old_weight_values)-min(old_weight_values)
    oldmax=4*(max(map(f,X))-min(map(f,X)))+2*oldmax
    H=(0,121,242,363)
    checks=0
    for h in H:
        for v in H:
            if h==v:
                continue
            actual=d(h)-d(v)
            assert actual==(h-v)*(derivative+3*(h+v)*r)
            assert abs(actual)>oldmax
            checks+=1
    return checks,oldmax,min(abs(d(h)-d(v)) for h in H for v in H if h!=v)

print("different genuine lag shifts: exact factor and disjoint original finite Fourier support:",
      distinct_literal_shifts_are_old_support_orthogonal_regression())
