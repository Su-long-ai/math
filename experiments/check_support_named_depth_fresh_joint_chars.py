# Run: python -B experiments/check_support_named_depth_fresh_joint_chars.py
from cmath import exp, pi
from fractions import Fraction as F
from math import sqrt, isqrt
from sympy import primitive_root

def pf(x,k): return x**3+k*x
def C(x,y,k): return x*x+x*y+y*y+k
def actual(row,k):
    x,y,u,v=row
    return pf(x,k)-pf(y,k)-pf(u,k)+pf(v,k),(u-v)*C(x,y,k)-(x-y)*C(u,v,k)
def vp(z,p):
    def w(a):
        assert a
        t=0
        while a%p==0:a//=p;t+=1
        return t
    z=F(z)
    return w(z.numerator)-w(z.denominator)
def mod(z,q):
    z=F(z)
    return z.numerator*pow(z.denominator,-1,q)%q
def J(x,y): return (y-x)*(1+x*y)

cases=[
   (0,24,((3,24,10,22),(14,12,21,16),(9,6,19,13),(15,27,2,23))),
   (2,34,((2,4,15,10),(3,8,19,17),(12,5,27,25),(16,23,6,18))),
   (-3,8,((2,15,23,24),(6,22,8,21),(4,9,19,18),(5,17,10,16))),
]
fixtures=[]
independent=0
for kap,j,rows in cases:
    p,h=7,1
    data=[actual(e,kap) for e in rows]
    assert len(set(sum(rows,())))==16 and len(set(z[0] for z in data))==1
    s=data[0][0]
    _,x,xp,y,yp=(s,*(z[1] for z in data))
    U,Up=F(x,s),F(xp,s)
    V,Vp=F(y,s)-j,F(yp,s)-j
    r,t=xp-x,yp-y
    assert all(vp(w-z,p)==h for z in (U,Up) for w in (V,Vp))
    R=J(U,V)*J(Up,Vp)/(J(U,Vp)*J(Up,V))
    assert vp(R-1,p)==vp(r,p)+vp(t,p)-2*h
    sq=lambda v:v>=0 and isqrt(v.numerator)**2==v.numerator and isqrt(v.denominator)**2==v.denominator
    independent+=all(not sq(v) for v in (R,R-1,R*(R-1)))
    old=[U,Up,V]
    marks=sum(([v,(-1/v if v else None)] for v in old),[])
    assert len(set(marks))==6
    C0=J(U,V)/J(Up,V)
    C1=(Up-U)*(1+U*Up)/J(Up,V)
    for z in (Vp,F(42),F(43)):
        Rz=J(U,V)*J(Up,z)/(J(U,z)*J(Up,V))
        assert Rz==C0*J(Up,z)/J(U,z)
        assert Rz-1==C1*J(V,z)/J(U,z)
    f=lambda z:2*z/(1-z*z)
    assert R==(f(V)-f(U))*(f(Vp)-f(Up))/((f(Vp)-f(U))*(f(V)-f(Up)))
    tau=1<<(1+max(abs(z[1]) for z in data).bit_length())
    assert tau>2*max(abs(z[1]) for z in data)
    for q in (19,23,29,31,37,43,47,53,59,61,67,71):
        if s*r*t%q==0: continue
        a,b=F(r,s),F(t,s)
        ka,kb=mod(a/F(tau),q),mod(b/F(tau),q)
        if vp(R,q) or vp(R-1,q): continue
        assert ka and kb and tau*ka*s!=r and tau*kb*s!=t
        assert (tau*ka*s-r)%q==(tau*kb*s-t)%q==0
        fixtures.append((kap,p,h,q,ka,kb,mod(R,q),mod(R-1,q)))
        break
    else: raise AssertionError(kap)

# Complete residue regression: deliberately include equal and opposite shifts.
def sites(x,a,b,q):
    if x%q==0 or (x+a)%q==0: return None
    u,v=-pow(x,-1,q)%q,-pow((x+a)%q,-1,q)%q
    return tuple(z%q for z in (u,u-b,v,v-b,x,x+a,x-b,x+a-b))
def qual(x,a,b,q):
    d=sites(x,a,b,q)
    if d is None or (1+x*(x+a))%q==0:return False
    return d.count(d[0])==d.count(d[1])==1 and all((1+v*(v+b))%q for v in d[:2])
def rat(x,v,a,b,q):
    A=J(x,v)*J(x+a,v+b)%q
    B=J(x,v+b)*J(x+a,v)%q
    if not B or not A or A==B: return None
    R=A*pow(B,-1,q)%q
    assert (R-1)*B%q==a*b*(1+x*(x+a))*(1+v*(v+b))%q
    return R
spectra=0
maxnorm=0
for q in (97,157,193):
    g=int(primitive_root(q));log={}
    u=1
    for d in range(q-1): log[u]=d;u=u*g%q
    roots=[exp(2j*pi*d/(q-1)) for d in range(q-1)]
    for a,b in ((1,1),(1,q-1),(3,5),(125%q,83%q)):
        valid=[x for x in range(q) if qual(x,a,b,q)]
        assert q-len(valid)<=30
        R={x:[rat(x,v,a,b,q) for v in range(q)] for x in valid}
        for m,n in ((0,1),(1,0),(13,17),(1,q-2),((q-1)//2,(q-1)//2)):
            # Product character nontrivial -> private denominator; otherwise private numerator.
            ix=int((m+n)%(q-1)!=0)
            T={x:[0 if r is None else roots[(m*log[r]+n*log[r-1])%(q-1)]
                  for r in R[x]] for x in valid}
            for x in valid:
                selected=sites(x,a,b,q)[ix]
                bad=[y for y in valid if selected in sites(y,a,b,q)]
                assert len(bad)<=8
                for y in valid:
                    if y in bad:continue
                    test=abs(sum(a*b.conjugate() for a,b in zip(T[x],T[y])))
                    assert test<=24*sqrt(q)
                    maxnorm=max(maxnorm,test/sqrt(q))
                    spectra+=1
print(dict(actual_independent_two_word_rectangles=independent, actual_16_root_old_fresh=fixtures,joint_private_gram_cases=spectra,
           max_observed_gram_over_sqrtq=round(maxnorm,6)))
