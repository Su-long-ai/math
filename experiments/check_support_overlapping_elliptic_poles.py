#!/usr/bin/env python3
"""Finite controls for the overlapping-pole Fermat-pair cut."""
def inv(x,p):
    return pow(x%p,-1,p)

def add(P,Q,p):
    if P is None: return Q
    if Q is None: return P
    x,y=P; a,b=Q
    if x==a and (y+b)%p==0: return None
    slope=((b-y)*inv(a-x,p) if x!=a else 3*x*x*inv(2*y,p))%p
    c=(slope*slope-x-a)%p
    return c,(slope*(x-c)-y)%p

def mul(n,P,p):
    if n<0:
        return mul(-n,None if P is None else (P[0],-P[1]%p),p)
    Q=None
    while n:
        if n&1: Q=add(Q,P,p)
        P=add(P,P,p)
        n>>=1
    return Q

def model(s,p):
    a=(-16*s*s*inv(27,p))%p
    squares={y*y%p:[] for y in range(p)}
    for y in range(p): squares[y*y%p].append(y)
    return [None]+[(x,y) for x in range(p) for y in squares.get((x*x*x+a)%p,[])]

def fwd(x,y,s,p):
    h=4*s*inv(3,p)
    return h*inv(x+y,p)%p,h*(x-y)*inv(x+y,p)%p

def back(P,s,p):
    U,V=P
    h=4*s*inv(3*U,p)%p
    d=V*inv(U,p)%p
    return ((h+d)*inv(2,p)%p,(h-d)*inv(2,p)%p)

for p in (101,107,113,131,137):
    s=17
    assert len(model(s,p))==p+1
    H={P for P in model(s,p) if P is None or P[0]==0}
    assert H=={None}
    for x in range(1,p):
        y=pow((s-x**3)%p,pow(3,-1,p-1),p)
        if not y or (x**3-y**3)%p==0: continue
        P=fwd(x,y,s,p)
        Q=mul(2,P,p)
        assert Q is not None and Q[0]
        u,v=back(Q,s,p)
        a=-y*(2*x**3+y**3); b=x*(x**3+2*y**3); d=x**3-y**3
        assert (u,v)==(a*inv(d,p)%p,b*inv(d,p)%p)
        assert (u*b-v*a)%p==0

# Check the integral duplication identity before reduction, including the sign
# yielding a nonzero positive invariant for exact positive raw roots.
for x in range(1,12):
    for y in range(1,12):
        a=-y*(2*x**3+y**3); b=x*(x**3+2*y**3); d=x**3-y**3
        assert a**3+b**3==(x**3+y**3)*d**3
        assert a<0<b

for p in (127,181,223,277,307):
    zeta=next(z for z in range(2,p) if z**3%p==1)
    def zact(P):
        return P if P is None else (P[0]*inv(zeta,p)%p,P[1])
    def cm(a,b,P):
        return add(mul(a,P,p),mul(b,zact(P),p),p)
    E=model(1,p)
    H={P for P in E if P is None or P[0]==0}
    assert len(H)==3 and all(zact(P)==P for P in H)
    # 3+zeta and 2-zeta are coprime Eisenstein factors of norm 7.
    # The norm degrees agree but the common kernel, even after pulling back H,
    # is just H; a proof cannot rely on the two norm degrees being coprime.
    alpha=lambda P:cm(3,1,P)
    beta=lambda P:cm(2,-1,P)
    assert {P for P in E if alpha(P) in H and beta(P) in H}==H
    for P in E:
        assert beta(alpha(P))==mul(7,P,p)
        assert add(add(P,zact(P),p),zact(zact(P)),p) is None

print("OK: inert duplication and positivity invariant; split CM homomorphisms and shared-pole preimage controls.")
