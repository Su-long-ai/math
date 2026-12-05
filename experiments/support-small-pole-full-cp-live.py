"""Named true upper/lower pole units, exchange parity, and weighted curve sieve."""
from fractions import Fraction
from itertools import product,combinations

LIVE=(
 (1,(157,8,166,89),(109,21,212,202),67,1),
 (1,(109,21,212,202),(189,336,42,315),283,1),
 (-5,(268,98,269,105),(123,274,221,309),107,0),
 (-5,(268,98,269,105),(252,290,220,267),211,1),
 (-5,(252,290,220,267),(63,163,258,277),31,0),
 (0,(312,403,95,330),(241,171,208,12),431,1),
 (0,(312,403,95,330),(152,59,199,166),67,1),
 (0,(241,171,208,12),(152,59,199,166),163,1),
)
HOLES=((1,(201,263,19,216),(249,256,112,140),5),
       (-5,(153,149,69,38),(179,274,377,409),11),
       (0,(107,99,207,205),(76,97,9,78),29))

def forms(K,E,F):
    f=lambda x:x**3+K*x
    Q=lambda a,b:a*a+a*b+b*b+K
    x,y=E;a,b=F
    return f(a)-f(x),(x-y)*Q(a,b)-(a-b)*Q(x,y),(a-x)*Q(b,y)-(b-y)*Q(a,x)

def phi(A):
    return Fraction(A[0]*A[1],A[2])

def legs(K,E,F):
    x,y,u,v=E;a,b,c,d=F
    f=lambda x:x**3+K*x
    t=f(x)-f(y)-f(u)+f(v)
    assert t==f(a)-f(b)-f(c)+f(d)==126
    j,k=x-y,u-v;r,s=a-b,c-d
    H=Fraction((f(x)-f(y)-f(a)+f(b))*(j*k-r*s),(j-r)*(k-s))
    HT=Fraction(t*(j*r-k*s),(j-k)*(r-s))
    cols=(forms(K,E[:2],F[:2]),forms(K,E[2:],F[2:]),
          forms(K,E[:2],E[2:]),forms(K,F[:2],F[2:]))
    V=phi(cols[0])*phi(cols[1])/phi(cols[2])/phi(cols[3])
    return H,HT,V,cols,(j-r,k-s)

def sign(v,p):
    u=v.numerator*pow(v.denominator,-1,p)%p
    return 0 if not u else (1 if pow(u,(p-1)//2,p)==1 else -1)

def live(K,E,F,p,a):
    assert len(set(E+F))==8 and p%4==3
    forward=legs(K,E,F)
    reverse=legs(K,F,E)
    H,HT,V,cols,diffs=forward
    assert diffs[a]%p==0 and diffs[1-a]%p
    assert H.denominator%p==0
    for G in (forward,reverse):
        assert all(c%p for r in G[3] for c in r)
    assert forward[:3]==reverse[:3]
    assert phi(cols[a])==-phi(reverse[3][a])
    T=sign(HT,p)
    assert T and sign(phi(cols[a]),p)==-sign(phi(reverse[3][a]),p)
    assert sign(V/phi(cols[a]),p)==-sign(V/phi(reverse[3][a]),p)
    for G in (forward,reverse):
        assert sign(G[1],p)==T and sign(G[2],p)==sign(V,p)

def hole(K,E,F,p):
    H,HT,V,cols,diffs=legs(K,E,F)
    assert diffs[0]%p==0 and diffs[1]%p
    assert H.denominator%p==0 and cols[0][1]%p and cols[0][2]%p
    assert cols[1][2]%p==0 and cols[1][2]!=0

def check_weighted_curves():
    p=13;K=1
    Z=[(u,v) for u,v in product(range(p),repeat=2)
       if u!=v and (3*u*u+K)%p and (3*v*v+K)%p]
    C={z:{w for w in Z if forms(K,z,w)[2]%p==0} for z in Z}
    assert all(len(C[a]&C[b])<=9 for a,b in combinations(Z,2))
    weights={z:1+(z[0]**2+3*z[1])%5 for z in Z}
    mu=sum(weights.values());amax=max(weights.values())
    load={w:sum(weights[z] for z in Z if w in C[z]) for w in Z}
    val=sum(weights[z]*load[z] for z in Z)
    gram=sum(weights[z]*load[z]**2 for z in Z)
    assert val*val<=mu*gram<=10*amax*mu**3
    return len(Z)

if __name__=="__main__":
    for case in LIVE:live(*case)
    for case in HOLES:hole(*case)
    print(f"{len(LIVE)} genuinely full-CP-live named poles, {2*len(LIVE)} oriented sign rows; "
          f"{len(HOLES)} real opposite-B holes; weighted family of {check_weighted_curves()} finite cubic curves.")
