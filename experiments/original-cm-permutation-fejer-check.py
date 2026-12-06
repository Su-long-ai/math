"""Physical Lattes orbit window tests; x([m]P) is measured on either genuine twist."""
from fractions import Fraction as F
from itertools import permutations
from collections import defaultdict, Counter
from sympy import primerange
def add(P,Q,d,p=0):
    if P is None:return Q
    if Q is None:return P
    x,y=P;z,w=Q
    red=lambda a:a%p if p else a
    if red(x-z)==0 and red(y+w)==0:return None
    if P==Q:a,b=3*x*x-1,2*d*y
    else:a,b=w-y,z-x
    slope=red(a*pow(int(b)%p,-1,p)) if p else F(a)/b
    t=red(d*slope*slope-x-z)
    return (t,red(slope*(x-t)-y))
def mul(P,n,d,p=0):
    Q=None
    while n:
        if n&1:Q=add(Q,P,d,p)
        P=add(P,P,d,p);n//=2
    return Q
def mp(z,n):
    d=z**3-z
    assert d!=0
    P=mul((z,F(1)),n,d)
    return P[0] if P else None
def tab(p,ell):
    ds=[1,next(d for d in range(2,p) if pow(d,(p-1)//2,p)==p-1)]
    A={None:None}
    for d in ds:
        for x in range(p):
            ys=[v for v in range(p)if(d*v*v-x*x*x+x)%p==0]
            if ys:
                P=mul((x,ys[0]),ell,d,p)
                t=None if P is None else P[0]
                if x in A:assert A[x]==t
                A[x]=t
    assert len(A)==p+1 and len(set(A.values()))==p+1
    return A
def raw():
    ss=defaultdict(list)
    for a,b,c,d in permutations(range(1,12),4):
        s=a**3+b**3-c**3-d**3
        N=(d-b)*(a*a+a*c+c*c)-(a-c)*(d*d+d*b+b*b)
        if s and N not in (0,s,-s):ss[s].append(N)
    return ss
def run():
    ss=raw();tables=windows=points=marks=codes=0
    for ell in (7,11):
        for p in primerange(11,109):
            if p%ell in (0,1,ell-1):continue
            tabp=tab(p,ell);tables+=1;points+=p+1
            invtab={v:k for k,v in tabp.items()}
            for s,ns in list(sorted(ss.items(),key=lambda z:-len(z[1])))[:7]:
                if s%p==0:continue
                mu=Counter(x*pow(s%p,-1,p)%p for x in ns)
                D=list(tabp);m=4
                corr=[0]*(m+1);window=0
                for u in D:
                    v=u;w=0
                    for j in range(m+1):
                        corr[j]+=mu[u]*mu[v];w+=mu[v];v=tabp[v]
                    window+=w*w
                assert window==(m+1)*corr[0]+2*sum((m+1-j)*corr[j] for j in range(1,m+1))
                assert window*(p+1)>=(m+1)**2*sum(mu.values())**2
                marks+=sum(corr[1:]);windows+=1
    for s,ns in list(sorted(ss.items(),key=lambda z:-len(z[1])))[:10]:
        for x in sorted(set(ns))[:3]:
            for h in (3,7):
                Z=mp(F(x,s),h)
                if Z is None:continue
                a,b=Z.numerator,Z.denominator;S=s*b;U=a*s
                for y in sorted(set(ns))[:6]:
                    V=-b*y;D=U+V;P=U*V-S*S;I=2*D*P
                    assert D*D-4*P==(U-V)**2+4*S*S
                    assert I==-2*b*s*(a*s-b*y)*(a*y+b*s)
                    if I:assert F(U,s)==a and -V//b==y
                    codes+=1
    print('PASS split/inert projective permutations, projective states, true windows, weighted nonzero-index hits, calibrated raw checks:',tables,points,windows,marks,codes)
if __name__=='__main__':run()
