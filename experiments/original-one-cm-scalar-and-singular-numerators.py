"""Exact one-shore, size-constant ordinary denominator calibration (standard library)."""
from fractions import Fraction as F
from itertools import permutations
from collections import defaultdict
from math import gcd,prod,isqrt
def primes(a):
    a=abs(a);p=2
    while p*p<=a:
        if a%p==0:
            yield p
            while a%p==0:a//=p
        p+=1
    if a>1:yield a
def chart(x,k):
    b,c,d,e=x[0],x[1],-x[2],-x[3];l=b+c+d+e
    f=lambda t:t**3+k*t;s=sum(map(f,(b,c,d,e)))
    N=s-l*(b*b+c*c+d*d+e*e+2*k-b*c-d*e)
    return (l,s,N),(b,c,d,e)
def check():
  for k in (0,2,-3):
    G=defaultdict(list);level=0;proper=0;contact=0;rows=0;good=0;raw_factor=0;J=12
    for raw in permutations(range(1,13),4):
        (l,s,N),b=chart(raw,k)
        if not l*s*N or N in (s,-s):continue
        f=lambda t:t**3+k*t
        for p in primes(gcd(s,l)):
            if p<=3: continue
            rots=[(0,1,2,3),(0,2,1,3),(0,3,1,2)]
            assert any((f(b[a])+f(b[c]))%p==(f(b[d])+f(b[e]))%p==0 for a,c,d,e in rots)
            level+=1
        for mode in (0,1): # mixed denominator only; exact neighboring cubic.
            fixed=abs(N if mode==0 else s+N)
            means=1
            for m in range(1,J+1):
                h=s+m*l;n=N if mode==0 else N-m*l
                if h==0 or n in (0,h,-h):continue
                if mode:
                    assert chart(raw,k+m)[0]==(l,h,n)
                else:
                    assert (h-N)%l==0
                gg=gcd(h,n);ut=gg
                for p in primes(gg):
                    if p<=J or l%p==0:
                        if l%p==0: assert s%p==0
                        while ut%p==0:ut//=p
                means*=ut
                a=F(n,h)
                assert abs(h)==a.denominator*gg and abs(n)==abs(a.numerator)*gg
                for p in primes(N):
                    if p>3 and s%p and h%p and mode==0:
                        den=abs(n)
                        while den%p==0:den//=p
                        assert abs(a.numerator)% (abs(n)//den)==0
                        contact+=1
            assert fixed%means==0
            proper+=1
        G[s].append((raw,l,N))
    for s,g in G.items():
        for r,l,N in g:
            for rr,ll,NN in g:
                if r[0]>=rr[0] or set(r)&set(rr):continue
                rows+=1
                for c0 in (0,1,-1):
                    D=N+NN; A=2*D*(N*NN-s*s)-c0*s*(N-NN)**2
                    if not A:continue
                    if not c0:
                        P=N*NN-s*s;assert 2*D*P==A and D*D-4*P==(N-NN)**2+4*s*s
                    else:
                        P=2*N*NN-c0*s*D;D+=2*c0*s
                        assert D*P==A and (16*s-6*c0*D)**2-32*(N-NN)**2==4*D**2+64*P
                    raw_factor+=1
                for m in range(1,J+1):
                    h=s+m*l
                    if not h or N in (0,h,-h):continue
                    X=F(N,h);U=F(NN,s)
                    if X==U:continue
                    T=2*(X+U)*(X*U-1)/(X-U)**2
                    if T in (0,1,-1):continue
                    assert (X+U+2*T)*(X-U)**2==(X+U)*((X+U)**2-4)
                    good+=1
    assert proper and rows and good and level and contact
    print(k, 'shore divisor-ledgers:',proper,'actual gcd(s,l) prime checks:',level,'old unit contacts:',contact,'eight-distinct rows:',rows,'ordinary Abel records:',good,'raw singular factors:',raw_factor)
if __name__=='__main__':check()
