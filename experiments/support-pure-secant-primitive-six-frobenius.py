"""Exact finite Frobenius certificate for a primitive six-orbit at a true original secant."""
from itertools import combinations
from math import gcd, isqrt

def ps(a,b,p):
    c=[((a[i]if i<len(a)else 0)-(b[i]if i<len(b)else 0))%p for i in range(max(len(a),len(b)))]
    while c and c[-1]==0:c.pop()
    return c

def pm(a,b,p):
    if not a or not b:return []
    z=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):z[i+j]=(z[i+j]+x*y)%p
    while z and z[-1]==0:z.pop()
    return z

def sc(n,a,p):
    return [(n*v)%p for v in a] if n%p else []

def add(a,b,p):
    return ps(a,sc(-1,b,p),p)

def rem(a,b,p):
    a=a[:]
    if not b: raise RuntimeError('zero divisor')
    inv=pow(b[-1],-1,p)
    while len(a)>=len(b):
        m=a[-1]*inv%p;k=len(a)-len(b)
        for j,z in enumerate(b):a[k+j]=(a[k+j]-m*z)%p
        while a and a[-1]==0:a.pop()
    return a

def gcdp(a,b,p):
    while b:a,b=b,rem(a,b,p)
    return a

def powp(a,n,F,p):
    d=[1]
    while n:
        if n&1:d=rem(pm(d,a,p),F,p)
        a=rem(pm(a,a,p),F,p)
        n//=2
    return d

def qparam(P,c,p):
    # Normalize finite p and use tangent quotient with w_5=0 and w_4 eliminated.
    if any(v%p==0 for v in P) or c%p==0:return None
    x=[v*pow(P[-1],-1,p)%p for v in P[:4]]
    w=[-v*v*pow(x[3]*x[3],-1,p)%p for v in x[:3]]
    def lift(z):
        return [*z,sum(a*b for a,b in zip(w,z))%p]
    def qf(z):
        return sum(a*b*b for a,b in zip(x,lift(z)))%p
    def bf(a,b):
        return sum(z*u*v for z,u,v in zip(x,lift(a),lift(b)))%p
    pts=[(1,i,j)for i in range(p)for j in range(p)]+[(0,1,i)for i in range(p)]+[(0,0,1)]
    v=next(t for t in pts if qf(t)==0)
    i=next(i for i in range(3) if v[i])
    e,f=[[int(j==k)for j in range(3)]for k in range(3) if k!=i]
    QW=[qf(e),2*bf(e,f)%p,qf(f)]
    BW=[2*bf(v,e)%p,2*bf(v,f)%p]
    params=[ps(sc(v[j],QW,p),pm(BW,[e[j],f[j]],p),p)for j in range(3)]
    vx=lift(v)
    last=[]
    for j in range(3):last=add(last,sc(w[j],params[j],p),p)
    X=params+[last]
    F=[]
    for a in X:F=add(F,pm(pm(a,a,p),a,p),p)
    if not F:return None
    d=len(F)-1
    if d<5:return None # multiple root at infinity
    D=[i*F[i]%p for i in range(1,len(F))]
    while D and D[-1]==0:D.pop()
    if len(gcdp(F,D,p))!=1:return None
    r=[0,1]; dims=[]
    for i in range(3):
        r=powp(r,p,F,p)
        dims.append(len(gcdp(F,ps(r,[0,1],p),p))-1)
    if d==6 and dims==[0,0,0]:return F,'6'
    if (d==6 and dims==[1,1,1]) or (d==5 and dims==[0,0,0]):return F,'5+1'
    if (d==6 and dims in ([1,3,4],[4,6,4])) or (d==5 and dims in ([0,2,3],[3,5,3])):return F,'transposition-power'
    if d==6 and dims==[0,6,0]:return F,'2+2+2'
    if d==6 and dims==[0,0,6]:return F,'3+3'
    return F,'other'

def seek():
    primes=[p for p in range(7,151)if all(p%q for q in range(2,isqrt(p)+1))]
    N=18; pairs=list(combinations(range(1,N+1),2))
    seen={}; check=0
    for (a,b) in pairs:
        for (d,e) in pairs:
            if len({a,b,d,e})<4:continue
            x=(a,b,-d,-e); c=sum(z**3 for z in x)
            if not c:continue
            for y in seen.get(c,[])[:12]:
                if len(set(map(abs,x+y)))<8:continue
                v=[b-a for a,b in zip(x,y)]
                C=sum(z**3 for z in v); A=3*sum(a*a*z for a,z in zip(x,v))
                if not C or A in (0,C):continue
                P=[C*a+A*z for a,z in zip(x,v)]+[C]
                h=gcd(*P); P=[v//h for v in P]
                if not all(P) or len(set(map(abs,P[:4])))<4:continue
                assert sum(v**3 for v in P[:4])==c*P[-1]**3
                check+=1; cert={}
                for p in primes:
                    q=qparam(P,c,p)
                    if q is not None and q[1] in ('6','5+1','transposition-power'):cert[q[1]]=(p,q[0])
                    if len(cert)==3:
                        return dict(x=x,y=y,c=c,third=P,cert=cert,tried_actual_secants=check)
            seen.setdefault(c,[]).append(x)
    raise RuntimeError('no primitive witness in fixed true grid')

print(seek())


# An actual transitive proper S3 instance: the rational S3 permuting
# the first three equal coordinates acts regularly on the 6 geometric lines.
# Certify both a 2 and a 3 in its centralizer by distinct ordinary Frobenius.
from fractions import Fraction as Q
from itertools import product
from math import lcm

def cf(v):
    return sum(a**3 for a in v)

def move(x, match, t):
    i,j,k,l=match
    r,s,u,v=x[i]+x[j],x[k]+x[l],x[i]-x[j],x[k]-x[l]
    K=r*u*u+s*v*v
    D=1-2*r*u*t+r*K*t*t
    if not D:return None
    U=-s*v*v*t/D
    V=v*(r*u*t-r*K*t*t)/D
    z=list(x)
    z[i]+=U;z[j]-=U;z[k]+=V;z[l]-=V
    assert cf(z)==cf(x)
    return tuple(z)

def transitive_s3():
    primes=[p for p in range(7,151)if all(p%q for q in range(2,isqrt(p)+1))]
    asks=[Q(i,j)for i in (-3,-2,-1,1,2,3)for j in (7,11,13,17,19)]
    for a,b in [(1,-2),(1,-3),(2,-3),(2,-5)]:
        third=(a,a,a,b); v=tuple(map(Q,third)); d0=cf(v)
        # The transposition-fixed smooth cubic surface has no line
        # through this point: none of its four corner terms cancel pairwise.
        assert all(x+y for x,y in combinations([2*a**3,a**3,b**3,-d0],2))
        c0={};pp=[*third,1]
        for q in primes:
            r=qparam(pp,d0,q)
            if r is not None and r[1] in ('2+2+2','3+3'):c0[r[1]]=(q,r[0])
        if len(c0)<2:continue
        for s,t in product(asks,repeat=2):
            z=move(v,(0,1,2,3),s)
            if z is None: continue
            x=move(z,(0,2,1,3),t)
            if x is None: continue
            z=[q-r for q,r in zip(x,v)]; C=cf(z)
            A=3*sum(r*r*q for r,q in zip(v,z))
            if not C or A in (0,C):continue
            y=tuple(r+A*q/C for r,q in zip(v,z))
            if not all(x+y) or len(set(map(abs,x+y)))!=8:continue
            h=lcm(*(q.denominator for q in x+y)); opt={}
            for q in primes:
                if h%q==0:continue
                cert=qparam(pp,d0,q)
                if cert is not None and cert[1] in ('2+2+2','3+3'):opt[cert[1]]=(q,cert[0])
            if len(opt)<2:continue
            xx=tuple(int(h*q) for q in x); yy=tuple(int(h*q) for q in y)
            assert cf(xx)==cf(yy)==h**3*d0
            return dict(originalSignedX=xx,originalSignedY=yy,trueC=cf(xx),
                        actualThirdUpToScaling=third,basepointScale=h,cert=opt)
    raise RuntimeError('no actual S3 witness')
print(dict(transitive_regular_S3=transitive_s3()))


# Independently count geometric collision clusters in a finite tangent chart.
# All alternate singular points have the same diagonal polar and hence signs
# +- on the nonzero coordinates; they and their directions are residue-rational.
# We nonetheless enumerate actual projective directions independently, using
# a local power-series restriction of C to Q through order three.
from collections import Counter

def inv(a,p): return pow(a%p,-1,p)
def dirs3(p):
    for k in range(3):
        for v in product(range(p),repeat=2-k):
            yield (0,)*k+(1,)+v

def qmul(a,b,p):
    return [sum(a[j]*b[i-j] for j in range(i+1))%p for i in range(4)]

def valpoly(a,W,base,term,expo,p):
    s=[0]*4
    for i in range(5):
        v=[sum(W[j][i]*(base[j] if t==0 else term[j][t])for j in range(3))%p for t in range(4)]
        u=[1,0,0,0]
        for _ in range(expo):u=qmul(u,v,p)
        s=[(x+a[i]*y)%p for x,y in zip(s,u)]
    return s

def actual_direction_clusters(P,a,p,cache):
    key=tuple(P)+tuple(a)
    if key in cache:return cache[key]
    k,l=[i for i,w in enumerate(P)if w][:2]
    w=[a[i]*P[i]**2%p for i in range(5)]
    W=[]
    for j in range(5):
        if j in (k,l):continue
        W.append([int(i==j) if i!=l else -w[j]*inv(w[l],p)%p for i in range(5)])
    b=[a[i]*P[i]%p for i in range(5)]
    hist=Counter()
    for Z in dirs3(p):
        V=[sum(W[j][i]*Z[j] for j in range(3))%p for i in range(5)]
        if sum(b[i]*V[i]**2 for i in range(5))%p or sum(a[i]*V[i]**3 for i in range(5))%p:continue
        fix=next(i for i in range(3)if Z[i])
        j,k=[i for i in range(3)if i!=fix]
        dj,dk=[2*sum(b[i]*V[i]*W[z][i]for i in range(5))%p for z in (j,k)]
        if dk==0:j,k,dj,dk=k,j,dk,dj
        assert dk, (P,p,Z,'Q vertex unexpectedly in C')
        t=[[0]*4 for _ in range(3)]
        t[j][1]=1
        for r in range(1,4):
            val=valpoly(b,W,Z,t,2,p)[r]
            t[k][r]=-val*inv(dk,p)%p
        assert valpoly(b,W,Z,t,2,p)==[0]*4
        cubic=valpoly(a,W,Z,t,3,p)
        assert cubic[0]==0 and any(cubic[1:]),(P,p,Z,'contact exceeds 3')
        first=next(i for i in range(1,4) if cubic[i])
        if first>=2:hist[first]+=1
    ans=tuple(sorted(hist.items()))
    cache[key]=ans
    return ans

def all_contact_charts():
    aggregate=Counter()
    for p in (5,7,11):
        cache={}
        for d in (1,2,-2):
            a=(1,1,1,1,-d)
            # Affine projective representatives, all broad types can be read in T=1.
            for x in product(range(p),repeat=4):
                Z=x+(1,)
                zeros=sum(i==0 for i in Z)
                if zeros>1:continue
                U=[a[i]*pow(Z[i],3,p)%p for i in range(5)]
                if sum(U)%p:continue
                pairs=[(i,j)for i,j in combinations(range(5),2) if U[i] and U[j] and (U[i]+U[j])%p==0]
                n=len(pairs)
                if zeros:assert n%2==0
                expected=n//2 if zeros else n
                if zeros:assert expected<=2
                else:assert expected<=3
                cert=actual_direction_clusters(Z,a,p,cache)
                pred=((3 if zeros else 2,expected),) if expected else ()
                assert cert==pred,(p,d,Z,U,cert,pred)
                aggregate[(zeros,expected)]+=1
    assert {(0,0),(0,1),(0,2),(0,3),(1,0),(1,1),(1,2)}<=set(aggregate),aggregate
    return dict((f'{a}_zero_{b}_extra',n) for (a,b),n in sorted(aggregate.items()))

print(dict(good_prime_contact_charts=all_contact_charts()))


# Finite genuine K4 with one private superlinear witness per edge, including
# exact compatibility of both binary projections and the actual third point.
def signed_score(x,b=0):
    return cf(x)+b*sum(x)

def proper_original_pair(x,y,b0=0):
    plus=x[:2]+tuple(-z for z in y[2:])
    minus=y[:2]+tuple(-z for z in x[2:])
    if len(set(plus+minus))!=8 or sum(plus)==sum(minus): return False
    for score in (lambda a:a,lambda a:a*a,lambda a:signed_score((a,),b0)):
        if {score(a)+score(b) for a,b in combinations(plus,2)} & {score(a)+score(b) for a,b in combinations(minus,2)}:
            return False
    def triple_is_cube(z):
        return any(signed_score(t,b0) in cube_values for t in combinations(z,3))
    return not(triple_is_cube(plus) or triple_is_cube(minus))

def true_third_edge(x,y,c,primes,b0=0):
    dif=[b-a for a,b in zip(x,y)]
    A=sum(a*a*d for a,d in zip(x,dif))*3+b0*sum(dif)
    C=cf(dif)
    if not C or not A or A==C:return None
    if not proper_original_pair(x,y,b0):return None
    exact_lag=signed_score(x[:2],b0)-signed_score(y[:2],b0);t=signed_score(x[:2],b0);s=c-t
    if not exact_lag:return None
    allp=frozenset(p for p in primes if exact_lag%p==0)
    witnesses={}
    for p in allp:
        if c%p==0 or s%p==0 or t%p==0 or (t-s)%p==0 or C%p==0:continue
        ell=A*inv(C,p)%p
        if ell in (0,1):continue
        if all((dif[i]%p)==0 for i in (0,1)) or all((dif[i]%p)==0 for i in (2,3)):continue
        rr=tuple((a+ell*v)%p for a,v in zip(x,dif))
        if (signed_score(rr[:2],b0)-t)%p==0 or (signed_score(rr[2:],b0)-s)%p==0:continue
        assert (signed_score(rr,b0)-c)%p==0
        witnesses[p]=(ell,rr,signed_score(rr[:2],b0)%p,signed_score(rr[2:],b0)%p)
    return (allp,witnesses) if witnesses else None

def true_private_k4(b0=0):
    H=64
    global cube_values
    cube_values={signed_score((z,),b0) for z in range(1,2*H+1)}
    primes=[p for p in range(37,307)if all(p%d for d in range(2,isqrt(p)+1))]
    binary={}
    for z,w in combinations(range(1,H+1),2):
        binary.setdefault(signed_score((z,w),b0),[]).append((z,w))
    ck=Counter(u-v for u in binary for v in binary if u>v)
    for c,_ in ck.most_common(2200):
        st=[]
        for t,pp in binary.items():
            found=False
            for a,b in pp:
                for y,z in binary.get(t-c,[]):
                    if len({a,b,y,z})<4:continue
                    st.append((a,b,-y,-z));found=True;break
                if found:break
        ed={}
        for i,j in combinations(range(len(st)),2):
            hit=true_third_edge(st[i],st[j],c,primes,b0)
            if hit:ed[(i,j)]=hit
        adj=[{j for j in range(i+1,len(st))if(i,j)in ed}for i in range(len(st))]
        for i in range(len(st)):
            for j in adj[i]:
                for k in adj[i]&adj[j]:
                    for l in adj[i]&adj[j]&adj[k]:
                        keys=list(combinations((i,j,k,l),2))
                        rec=[]
                        for e in keys:
                            forbidden=set().union(*(ed[f][0] for f in keys if f!=e))
                            live=set(ed[e][1])-forbidden
                            if not live:break
                            p=min(live)
                            rec.append((e,p,ed[e][1][p]))
                        if len(rec)<6:continue
                        assert len({p for _,p,_ in rec})==6
                        stock=[st[r]for r in (i,j,k,l)]
                        roots=set(map(abs,sum(stock,())))
                        assert len(roots)==16 and all(signed_score(x,b0)==c for x in stock)
                        base=({61*q for q in range(1,15)} if not b0 else set(range(1,24)))
                        host={1}|roots|base|({800} if b0 else set())
                        if len(host)>=min(p for _,p,_ in rec):continue
                        bins=Counter(signed_score((a,b),b0) for a in host for b in host)
                        weight=Counter()
                        for a,va in bins.items():
                            for b,vb in bins.items():weight[a+b]+=va*vb
                        T8=sum(m*m for m in weight.values())
                        return dict(H=H,b=b0,exact_c=c,vertices=stock,host=sorted(host),
                                    physical_n=len(host),actual_M=max(host),T8=T8,
                                    private_edges=rec,original_bin_size=len(st))
    raise RuntimeError('no genuine growing-clique finite seed')

print(dict(private_native_K4=true_private_k4()))
print(dict(nonpure_private_native_K4=true_private_k4(2)))


# Exact nonconstancy of every allowed all-four-bad orientation menu ratio.
def bc_orient(S,T):
    gap=[b-a for a,b in zip(S,T)]
    B=3*sum(a*a*d for a,d in zip(S,gap))
    C=3*sum(a*a*d for a,d in zip(T,gap))
    assert B+C==cf(gap)
    return B,C

def ratio_palette_certificate():
    known=[((1,12),(9,10)),((2,16),(9,15)),((2,24),(18,20)),((10,27),(19,24))]
    types=['BC','CB','BL','LB','CL','LC']
    patterns=[(i,j)for i,j in combinations(range(6),2)
              if all(a!=b for a,b in zip(types[i],types[j]))]
    results={types[i]+'/'+types[j]:[]for i,j in patterns}
    for S,T in known:
        assert len(set(S+T))==4 and cf(S)==cf(T)
        b,c=bc_orient(S,T)
        bp,cp=bc_orient(S,T[::-1])
        assert b*c*bp*cp
        x,y,z=Q(bp,b),Q(cp,c),Q(c,b)
        palette=[(1,y),(x,1),(1,y/x),(x,x),(x/y,1),(y,y)]
        for i,j in patterns:
            D=palette[j][0]-palette[i][0]
            E=palette[j][1]-palette[i][1]
            if D and E:results[types[i]+'/'+types[j]].append(-z*E/D)
    assert all(len(set(v))>=2 for v in results.values()),results
    return {k:list(map(str,v)) for k,v in results.items()}

print(dict(all_bad_orientation_ratios=ratio_palette_certificate()))
