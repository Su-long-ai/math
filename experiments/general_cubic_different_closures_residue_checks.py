"""Negative linear term, same exact score, genuinely different closures."""

from collections import Counter
from math import gcd

p,q,L=13,1009,1013
iota=next(i for i in range(p) if (i*i+1)%p==0)
core=(p*p+3*q*q)*(3*p*p+q*q)
k=-21*L**4*core
f=lambda x:x**3+k*x
fp=lambda x:3*x*x+k
D=-20*8*p*q*L**6*core
d0=L**6
all_families=[]
own_rows=None
all_roots=set()
for scale,j0 in ((1,2*iota*L*q),(2,iota*L*q)):
    m=scale*L
    used,chosen=set(),{}
    for j in range((m*q+15)//16,m*q//15+1):
        if (j-j0)%p:
            continue
        h,X,Y,Z=8*p*q*m*m,4*m*m*(p*p+q*q)-4*j*j,4*p*m*j,4*q*m*j
        a,b,c,e=(t//4 for t in (X+h+Y+Z,X+h-Y-Z,X-h+Y-Z,X-h-Y+Z))
        if len({0,fp(a)%q,fp(b)%q})<3 or any(t%(q*q)==0 for t in (a-c,b-e)):
            continue
        roots=(a,b,c,e)
        assert len(set(roots))==4 and min(roots)>0
        all_roots.update(roots)
        assert max(map(fp,roots))<0 and max(map(f,roots))<0
        assert a-c>0 and e-b>0 and (a-c)%q==(e-b)%q==0
        assert (a-e)%p==(b-c)%p==0 and (a-e)%p**2 and (b-c)%p**2
        new_rows=(a%p,b%p)
        if own_rows is None:
            own_rows=new_rows
        assert own_rows==new_rows and all(fp(x)%p for x in roots)
        assert fp(a)%p!=fp(b)%p and e%p==a%p and c%p==b%p
        v,w=f(a)-f(c),f(e)-f(b)
        assert v-w==D and v%d0==w%d0 and gcd(d0,p*q)==1
        assert (v//L)%L==6*q*scale*pow(j,5,L)%L and v%L==0
        Q=a*a+b*b-c*c-e*e
        R=(a-c)*(a-e)*(b-c)*(b-e)
        assert a+b-c-e==h
        assert 2*Q==h*X+Y*Z and 16*R==(h*h-Y*Y)*(h*h-Z*Z)
        if not any(t in used for t in roots) and v%d0 not in chosen:
            chosen[v%d0]=(roots,h,Q,R)
            used.update(roots)
    assert len(chosen)>100
    all_families.append(chosen)
assert D%q==0 and D%q**2!=0 and D%d0==0
left,right=all_families
assert max(max(z[0]) for z in left.values())<min(min(z[0]) for z in right.values())
assert all(lh!=rh and lQ!=rQ and lR!=rR
    for (_ll,lh,lQ,lR) in left.values() for (_rl,rh,rQ,rR) in right.values())
N=L*q
for modulus in (p,q,p*q):
    caps=Counter(x%modulus for x in all_roots)
    assert max(caps.values()) <= 24*(1+N//modulus)
keep=min(len(left),len(right))//3
left_classes=set(list(left)[:keep])
right_classes=set(list(set(right)-left_classes)[:keep])
assert len(left_classes)==len(right_classes)==keep
assert not (left_classes & right_classes)
print("PASS: %d-by-%d genuine different-closure grid, %d-by-%d disjoint residue subgrid" %
      (len(left),len(right),keep,keep))
