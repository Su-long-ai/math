"""Regression: true startup holes can coexist with principal B09 ladder holonomy."""

def inv(a,p):
    return pow(a % p,-1,p)

def P(x,k=2):
    return x**3+k*x

def Q(x,y,k,p):
    return (x*x+x*y+y*y+k)%p

def theta(c,d,k,p):
    x,y=c; z,w=d
    j=(x-y)%p; kd=(z-w)%p
    qc=Q(x,y,k,p); qd=Q(z,w,k,p)
    lam=((j*qd-kd*qc)%p)*inv(j*qc,p)%p
    num=((z-x)*Q(w,y,k,p)-(w-y)*Q(z,x,k,p))%p
    den=((z-x)*Q(z,x,k,p))%p
    mu=num*inv(den,p)%p
    return lam*inv(mu,p)%p

def hol(a,b,ap,bp,k,p):
    return (
        theta(a,b,k,p)*theta(bp,ap,k,p)
        *inv(theta(a,ap,k,p)*theta(bp,b,k,p),p)
    )%p

k=2
A=[x for x in range(-15,16) if x]
V={P(u,k)-P(v,k) for u in A for v in A if u!=v}

anchors=(-8,-6,6,-2,-9)
a0,a1,a2,b0,b1=anchors
chain=(( -11,-15),(-10,-14),(10,1),(8,-3))
chainp=((2,-1),(-7,-4),(12,14),(9,13))

def scores(chain):
    return [P(u,k)-P(v,k) for u,v in chain]

s=scores(chain); sp=scores(chainp)
D=[s[i+1]-s[i] for i in range(3)]
Dp=[sp[i+1]-sp[i] for i in range(3)]
assert D==Dp==[-300,-735,-456]
assert len(set(s))==len(set(sp))==4

roots=list(anchors)+[z for e in chain+chainp for z in e]
assert len(roots)==len(set(roots))==21

t=s[0]+P(a0,k)-P(b0,k)
tp=sp[0]+P(a0,k)-P(b0,k)
assert t==1536 and tp==-501

assert [
    t-P(a0,k)+P(b0,k),
    t-P(a1,k)+P(b0,k),
    t-P(a1,k)+P(b1,k),
    t-P(a2,k)+P(b1,k),
]==s
assert [
    tp-P(a0,k)+P(b0,k),
    tp-P(a1,k)+P(b0,k),
    tp-P(a1,k)+P(b1,k),
    tp-P(a2,k)+P(b1,k),
]==sp

holes=[s[0]+D[1],s[0]+D[0]+D[2]]
holesp=[sp[0]+D[1],sp[0]+D[0]+D[2]]
assert holes==[1317,1296] and holesp==[-720,-741]
assert all(x not in V for x in holes+holesp)

Delta=sp[0]-s[0]
assert Delta==-2037
assert all(sp[i]-s[i]==Delta for i in range(4))

p=661
vals=[
    theta(chain[0],chain[1],k,p),
    theta(chainp[1],chainp[0],k,p),
    theta(chain[0],chainp[0],k,p),
    theta(chainp[1],chain[1],k,p),
]
assert vals==[455,273,107,469]
assert hol(chain[0],chain[1],chainp[0],chainp[1],k,p)==1
assert D[0]%p and Delta%p

print("verified genuine holes + principal B09 ladder holonomy fixture")
