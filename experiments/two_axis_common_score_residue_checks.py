"""Exact folded two-axis Vieta family with independent conductor."""

from math import gcd
p,q,L=13,1009,1013
N=L*q
f=lambda x:x**3
h=8*p*q*L**2
m=L**6
defects=[]
rows=None
sq=set()
res=set()
seen=set()
last_R=None
passes=0


def good(t,prime,other):
    plus=(L*L*other*other-t*t+other*L*t)%prime
    minus=(L*L*other*other-t*t-other*L*t)%prime
    return len({0,plus*plus%prime,minus*minus%prime})==3 and (
        t-2*other*L)%prime!=0 and (t+2*other*L)%prime!=0


j0=next(t for t in range(p) if good(t,p,q))
for j in range((N+7)//8,N//7+1):
    if j%p!=j0 or not good(j,q,p):
        continue
    X=4*L*L*(p*p+q*q)-4*j*j
    Y,Z=4*p*L*j,4*q*L*j
    a,b,c,d=tuple(t//4 for t in (X+h+Y+Z,X+h-Y-Z,X-h+Y-Z,X-h-Y+Z))
    assert len({a,b,c,d})==4 and min(a,b,c,d)>0
    assert a+b-c-d==h
    assert 2*(a*a+b*b-c*c-d*d)==h*X+Y*Z
    native=[a-c,d-b]
    own=[a-d,b-c]
    assert min(native)>0
    assert all(t%q==0 and t%q**2!=0 for t in native)
    assert all(t%p==0 and t%p**2!=0 for t in own)
    assert len({0,(3*a*a)%q,(3*b*b)%q})==3
    assert len({0,(3*a*a)%p,(3*b*b)%p})==3
    new_rows=(a%p,b%p)
    if rows is None:
        rows=new_rows
    assert rows==new_rows and c%p==rows[1] and d%p==rows[0]
    v,w=f(a)-f(c),f(d)-f(b)
    D=v-w
    assert D==8*p*q*L**6*(p*p+3*q*q)*(3*p*p+q*q)
    assert D%q==0 and D%q**2!=0 and D%m==0 and gcd(m,p*q)==1
    assert v%L==0 and (v//L)%L==6*q*pow(j,5,L)%L
    assert v%m==w%m
    R=(a-c)*(a-d)*(b-c)*(b-d)
    assert 16*R==(h*h-Y*Y)*(h*h-Z*Z)
    if last_R is not None:
        assert R<last_R
    last_R=R
    if v%m not in res and not({a,b,c,d}&seen):
        res.add(v%m)
        sq.add(a*a+b*b-c*c-d*d)
        seen.update((a,b,c,d))
        passes+=1
assert passes>L//10 and len(sq)==len(res)==passes and len(seen)==4*passes
print("PASS: %d disjoint true common-score squares in distinct large-conductor residues"%passes)
