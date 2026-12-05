"""Literal same-level residue rosters. Mixed choices need NOT be a true integer triple."""
from math import prod
def row(t):
    return 6*t**3+1, 6*t**3-1, 6*t**2
def s(x):
    return x[0]**3-x[1]**3-x[2]**3
X=row(5); P=(31,37,41,43,47,53,59,61)
early=tuple(tuple(row(5+(i+1)*q) for q in P) for i in range(3))
assert s(X)==2 and all(s(y)==2 for block in early for y in block)
Z=row(7)
Y=(37*Z[0],37*Z[1],37*Z[2],52,34)
assert Y[0]**3-Y[1]**3-Y[2]**3-Y[3]**3+Y[4]**3==s(X)
assert len(set(X+Y))==8
good={}
for q in P:
    lists=[[a[i] for a in early[i] if a[i]!=X[i] and (a[i]-X[i])%q==0] for i in range(3)]
    if all(len(v)==1 for v in lists):
        mixed=tuple(v[0] for v in lists)
        assert all(x!=y and (x-y)%q==0 for x,y in zip(X,mixed))
        assert s(mixed)%q==s(X)%q
        assert s(mixed)!=s(X) # real parent rows, not a real mixed triple over Z
        good[q]=mixed
assert list(good)==[41,43,47,53,59] and prod(good)>2*max(X)
for i,x in enumerate(X):
    r,m=0,1
    for q,labels in good.items():
        r+=m*((labels[i]-r)*pow(m,-1,q)%q)
        m*=q
    assert r%m==x
print('actual octet subtotal',s(X),'hidden triple',X,'common named bank primes',list(good),'CRT',m)
