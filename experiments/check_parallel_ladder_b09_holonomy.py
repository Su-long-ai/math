"""Exact finite regression for the parallel-ladder B09 holonomy guardrail."""

def inv(a,p):
    return pow(a % p, -1, p)

def Q(x,y,k,p):
    return (x*x + x*y + y*y + k) % p

def theta(c,d,k,p):
    x,y=c
    z,w=d
    j=(x-y)%p
    kd=(z-w)%p
    qc=Q(x,y,k,p)
    qd=Q(z,w,k,p)
    lam=((j*qd-kd*qc)%p)*inv(j*qc,p)%p
    num=((z-x)*Q(w,y,k,p)-(w-y)*Q(z,x,k,p))%p
    den=((z-x)*Q(z,x,k,p))%p
    mu=num*inv(den,p)%p
    return lam*inv(mu,p)%p

def hol(a,b,ap,bp,k,p):
    return theta(a,b,k,p)*theta(bp,ap,k,p)%p*inv(theta(a,ap,k,p)*theta(bp,b,k,p),p)%p

def P(x,k):
    return x**3+k*x

k=2
chain1=[(29,20),(23,13),(19,10),(7,14)]
chain2=[(9,15),(6,21),(24,30),(8,28)]
s1=[P(u,k)-P(v,k) for u,v in chain1]
s2=[P(u,k)-P(v,k) for u,v in chain2]
assert [s1[i+1]-s1[i] for i in range(3)] == [-6417,-4113,-8292]
assert [s2[i+1]-s2[i] for i in range(3)] == [-6417,-4113,-8292]
assert all(s2[i]-s1[i] == -19065 for i in range(4))
roots=[z for e in chain1+chain2 for z in e]
assert len(roots)==len(set(roots))==16

expected={
    1019:[934,137,499],
    1031:[507,674,569],
    1063:[196,806,674],
    1091:[245,435,650],
}
for p,vals in expected.items():
    got=[]
    for j in range(3):
        a=chain1[j]; b=chain1[j+1]
        ap=chain2[j]; bp=chain2[j+1]
        got.append(hol(a,b,ap,bp,k,p))
    assert got==vals,(p,got,vals)
    assert all(v!=1 for v in got)

print("verified parallel-ladder B09 holonomies at", sorted(expected))
