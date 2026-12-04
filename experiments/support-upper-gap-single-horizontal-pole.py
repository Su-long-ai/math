#!/usr/bin/env python3
"""Check genuine three-edge transverse poles and name-free four-root readout."""
from fractions import Fraction as F
from itertools import product
from math import isqrt

def v(a,p):
    a=F(a)
    if not a:
        return None
    def count(n):
        c=0
        while n%p==0:
            n//=p; c+=1
        return c
    return count(a.numerator)-count(a.denominator)
def red(a,p):
    a=F(a)
    return a.numerator*pow(a.denominator,-1,p)%p
def prime(p):
    return p>1 and all(p%k for k in range(2,isqrt(p)+1))
def gap(a): return a[0]-a[1]
def score(a): return a[0]**3-a[1]**3
def quad(x,y): return x*x+x*y+y*y
def N(a,b): return gap(a)*quad(*b)-gap(b)*quad(*a)
def D(a,b):
    x,y=a; u,v=b
    return (u-x)*quad(v,y)-(v-y)*quad(u,x)
def phi(a,b):
    return F((b[0]**3-a[0]**3)*N(a,b),D(a,b))
def clean(raw,p,ii):
    assert prime(p)
    for k in ii:
        x=raw[k]
        for fun in (lambda z:z,lambda z:z**3):
            assert fun(x)%p
            for l,y in enumerate(raw):
                if k!=l:
                    assert (fun(x)-fun(y))%p and (fun(x)+fun(y))%p, (p,x,y)
def reconstruct_first_two(e,i,raw,h,Pbank):
    """This function takes no actual target roots or its mark."""
    j=gap(e)
    t=score(e)-score(i)
    M=max(raw)-min(raw)
    ans=set()
    for q in Pbank:
        if not h or h.denominator%q:
            continue
        a=-v(h,q)
        for r in range(-M,M+1):
            if not r or not r%q or not j-r or v(j-r,q)!=a:
                continue
            de=red(q**a*h*F((j-r)//q**a,r),q)
            for c in product(raw,repeat=2):
                if gap(c)!=r or (score(e)-score(c)-de)%q or not score(c)-t:
                    continue
                for d in product(raw,repeat=2):
                    if score(d)!=score(c)-t:
                        continue
                    k,s=gap(i),gap(d)
                    if k==j or r==s:
                        continue
                    obs=F((score(e)-score(c))*r,j-r)-t*(F(k,j-k)+F(r,r-s))
                    if obs==h:
                        ans.add((c,d,q))
    return ans
def check(R,p,P,q,cancel,exact_product=False):
    e,i,c,d=R
    raw=sum(R,())
    assert len(raw)==len(set(raw))==8
    clean(raw,q,range(8))
    clean(raw,p,range(4))
    clean(raw,P,range(4,8))
    j,k,r,s=map(gap,R)
    t=score(e)-score(i)
    de=score(e)-score(c)
    assert t==score(c)-score(d) and de==score(i)-score(d)
    assert t%p and t%P and (t*(j-k)*(r-s)*de)%q
    assert (j-r)%q==0 and j*r%q and j!=r and k!=s
    V=phi(e,c)*phi(i,d)/(phi(e,i)*phi(c,d))
    assert v(V,p)<0 and v(V,P)<0 and N(e,i)%p==N(c,d)%P==0
    Hup=F(de*r,j-r)-t*(F(k,j-k)+F(r,r-s))
    H=Hup+F(de*k,k-s)
    assert -v(Hup,q)==v(j-r,q)
    if cancel:
        assert v(H,q) is None or v(H,q)>=0
        assert (k-s)%q==0 and (j*k-r*s)%q**2==0
        A,B=(r-j)//q,(s-k)//q
        assert (k*A+j*B) and (k*A+j*B)%q==0
        assert (j*k==r*s)==exact_product
    else:
        assert H and v(H,q)<0
    Pbank=[p for p in range(5,180) if prime(p)]
    decoded=reconstruct_first_two(e,i,raw,Hup,Pbank)
    assert (c,d,q) in decoded, decoded
    print(t,(p,P,q),Hup,H,(v(V,p),v(V,P)),sorted(decoded))
check(((225,465),(33,447),(51,24),(10,19)),1223,353,89,False)
check(((136,148),(164,199),(208,173),(179,167)),227,19717,47,True,exact_product=True)
check(((10,188),(28,147),(40,103),(135,1)),257,1114943,23,True)

# A true nonzero square-contact row can use the curve receiver, but a
# deliberately tangent curve through the same row pair does not identify q.
j,k,r,s,q=-178,-119,-63,134,23
assert (j-r)%q==0 and (j-r)  # off-curve polynomial F=x-r
a,b=(r-j)//q,(s-k)//q
assert a==5 and b==11
assert b*(r-j)-a*(s-k)==0  # through both: non-tangent line
W=j*b+k*a
assert W==-2553 and W%q==0
T=k*(r-j)+j*(s-k)
Ftan=lambda x,y:(r-j)**2*(k*(x-j)+j*(y-k))-T*(x-j)**2
assert T and Ftan(j,k)==Ftan(r,s)==0
dx,dy=(r-j)**2*k,(r-j)**2*j
assert j*dx-k*dy==0  # tangent; W identically zero at first point only

# The very same scalar witness also permits the alternative own-ordinary marks.
e,i,c,d=(10,188),(28,147),(40,103),(135,1)
clean(e+i+c+d,59,range(4));clean(e+i+c+d,197,range(4,8))
assert (j-k)%59==(r-s)%197==0
t=score(e)-score(i)
de=score(e)-score(c)
H=de*(F(r,j-r)+F(k,k-s))-t*(F(k,j-k)+F(r,r-s))
assert H==F(311463750528,127853) and v(H,23)==0
assert v(H,59)==v(H,197)==-1
print("True nonzero square-product branch and real curve receiver:",t,W,T,H)

# Exact tangent form is independent of the auxiliary denominator (small broad grid).
cnt=0
for j,k in product(range(-7,8),repeat=2):
    if not j*k:continue
    for q in (3,5,7):
        for A,B in product(range(-4,5),repeat=2):
            r,s=j+q*A,k+q*B
            assert (k*A+j*B==0)==(F(r,j)+F(s,k)==2)
            cnt+=1
print("Exact-null incidence checks",cnt)
