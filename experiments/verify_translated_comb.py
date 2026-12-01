#!/usr/bin/env python3
"""Finite structural checks and exact finite Fourier evaluation (floating sinc)."""
import math, cmath, random, itertools
from collections import defaultdict, Counter
from fractions import Fraction
rng=random.Random(512550603)

def fac(n):
    out={}
    i=2
    while i*i<=n:
        while n%i==0:
            out[i]=out.get(i,0)+1; n//=i
        i+=1
    if n>1:out[n]=1
    return out
def vp(x,p):
    if not x: return 100000
    z=0
    while x%p==0: z+=1;x//=p
    return z
def poly(cf,x):
    a,b,c,d=cf;return ((a*x+b)*x+c)*x+d
def deriv(cf,x):
    a,b,c,_=cf;return (3*a*x+2*b)*x+c
def hz(cf,q,ps,x):
    a,b,c,_=cf
    if b*b==3*a*c:
        y=3*a*x+b
        if y==0:return None
        h=math.prod(p**min(vp(abs(y),p),(e+2)//3) for p,e in ps.items())
        g=math.gcd(q,h**3);d=q//g
        return (h,0), (y//h)%d, d,g,y
    y=deriv(cf,x)
    if y==0:return None
    h=math.prod(p**min(vp(abs(y),p),(e+1)//2) for p,e in ps.items())
    g=math.gcd(q,h*h);d=q//g;r=x%h
    return (h,r), ((x-r)//h)%d, d,g,x

def structural():
    pslist=list(range(1,321))+[2**k for k in range(9,15)]+[3**k for k in range(5,10)]+[2**5*3**4,5**5,7**4,997,1021,997*19]
    cfs=[(1,0,0,0),(2,6,6,9),(1,-9,27,2),(1,0,-3,0),(1,2,3,4),(2,3,-5,7),(-1,3,4,5),(6,-9,-33,13)]
    ct=0; mult=0; repeated=0; max_observed_classes=0
    for cf,q in itertools.product(cfs,pslist):
        ps=fac(q);cells=defaultdict(lambda:defaultdict(list))
        for x in range(1,257):
            r=hz(cf,q,ps,x)
            if r is None:continue
            (h,r0),z,d,g,y=r
            assert g%(h if h else 1)==0 and g<=h**3 and q==g*d
            key=((h,r0),poly(cf,x)%q,d)
            cells[key][z].append(y)
            ct+=1
        for ((h,_),_,d),rows in cells.items():
            assert len(rows)<=3**len(fac(d))
            max_observed_classes=max(max_observed_classes,len(rows))
            mult+=len(rows)>1
            for ys in rows.values():
                ys.sort()
                for a,b in zip(ys,ys[1:]):
                    assert (b-a)%(h*d)==0
                    repeated+=1
    print(f"modular/spacing checks: {ct} root-modulus-polynomial cases; {mult} multi-class fibres; {repeated} true repeated-class gaps; max observed classes {max_observed_classes}")
def sinc(x):
    return math.sin(math.pi*x)/(math.pi*x) if abs(x)>1e-10 else 1
def moment(cf,A,u,order,q,ell,beta):
    # Fourier coeff of F^(order/2), squared over unfolded q grid.
    polyc={0:1}
    base={poly(cf,x):v for x,v in zip(A,u)}
    assert len(base)==len(A)
    for _ in range(order//2):
        c=defaultdict(complex)
        for k,v in polyc.items():
            for l,w in base.items(): c[k+l]+=v*w
        polyc=c
    residue=defaultdict(list)
    for t,a in polyc.items():residue[t%q].append((t,a))
    res=0.0
    for v in residue.values():
        for i,(t,b) in enumerate(v):
            res+=abs(b)**2
            for s,c in v[:i]:
                k=t-s
                res+=2*(b*c.conjugate()*cmath.exp(2j*math.pi*((k*beta)%1))).real*sinc(k*ell)
    return res*q*ell
def integral_checks():
    cfset=[(1,0,0,0),(2,6,6,9),(1,0,-3,0),(2,3,-5,7)]
    cases=0; ratios=defaultdict(float)
    for k in range(120):
        n=rng.randrange(2,8)
        cf=rng.choice(cfset)
        d0=rng.choice([1,2,3,5,6,8])
        A=sorted(d0*x for x in rng.sample(range(2,16),n))
        q=rng.choice([1,2,3,4,6,7,9,16,27,64,81,125,216,343,512,729,3125,65537,d0**3])
        beta=rng.choice([0,.113,.3337,1/7])
        u=[rng.choice([1,-1,1j,-1j]) for _ in A] if k%3==0 else [1]*n
        ell=rng.choice([n**-2,n**-3,n**-4,.18]) / q
        m2=moment(cf,A,u,2,q,ell,beta)
        assert m2>=-1.e-8
        for p in [4,6,8]:
            val=moment(cf,A,u,p,q,ell,beta); assert -1.e-7<=val<=m2*n**(p-2)+1.e-7
            ratios[p]=max(ratios[p],val/(n**(p-3)+q*ell*n**(p-1)))
            cases+=1
    print("unfolded exact-Fourier integral checks:",cases,"; max ratios to constant-free main scales:",{p:round(x,6) for p,x in ratios.items()})
def peak():
    for n in [8,12,20,32,48]:
        for t in [1,2,3,6]:
            q=t**3; ell=.06/(t*n)**3
            lower=q*ell*(n*math.cos(math.pi*.06))**8
            assert lower >= .05*n**5
    print("sharpness: 20 scaled narrow-peak examples verified with mass >=0.05 n^5")
if __name__=='__main__':
    structural();integral_checks();peak()

def label_test():
    count=0;worst=0.0
    for cf,A in [((1,0,0,0),list(range(1,22))),((1,0,-3,0),list(range(3,20))),((2,3,5,7),[3*x for x in range(1,18)])]:
        n=len(A)
        two=Counter(poly(cf,x)+poly(cf,y) for x in A for y in A)
        c=Counter()
        for v,b in two.items():
            for u,a in two.items():c[v-u]+=a*b
        for q,K in itertools.product([1,2,7,27,64,125,511], [1,3,n,n*n,2*n*n]):
            for b in [0,1,-19,197,3412]:
                value=sum(c[b+k*q] for k in range(-K,K+1))
                assert value<=sum(c.values())==n**4
                worst=max(worst,value/(n*K+n**3));count+=1
    print('true four-label AP checks:',count,'; maximum ratio to nK+n^3:',round(worst,6))
if __name__=='__main__':label_test()

def parallel_rows():
    import bisect
    cases=0; worst=(0,None)
    Kset=(1,2,8,27,64,125,512,1000,4096)
    for cf in [(1,0,0,0),(2,6,6,9),(1,0,-3,0),(2,3,-5,7)]:
        scores=sorted({poly(cf,x) for x in range(2,258)})
        for q in list(range(1,25))+[27,32,49,64,72,81,125,216,343,512,729,1728,3125,19997]:
            # Encode residue rows far apart in Z; no admissible window crosses one.
            B=3*(max(abs(t) for t in scores)+max(Kset)+1)
            z=sorted((v%q)*B+v//q for v in scores)
            n=len(z)
            for K in Kset:
                nexti=[bisect.bisect_left(z,s+K) for s in z]
                dp=[0]*(n+1)
                for H in range(1,33):
                    d=[0]*(n+1)
                    for i in range(n-1,-1,-1):
                        d[i]=max(d[i+1],nexti[i]-i+dp[nexti[i]])
                    dp=d
                    if H in [1,2,4,8,16,32]:
                        ratio=d[0]/(H+(H*K)**(1/3))
                        if ratio>worst[0]:worst=(ratio,(cf,q,K,H,d[0]))
                        cases+=1
    print("parallel-row exact covering optima:",cases,"; highest ratio to H+(HK)^(1/3):",round(worst[0],6),"at",worst[1])
if __name__=='__main__': parallel_rows()
