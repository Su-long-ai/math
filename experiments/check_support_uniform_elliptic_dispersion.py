#!/usr/bin/env python3
"""Finite controls for uniform translated-difference dispersion."""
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


def num(r,k):
    return r*k*(r+k)+1

def den(r,k):
    return r*r*k*k+r+k

# Raw branch support factor, tested first as a polynomial identity at many
# exact integer values (degrees <=6 per direction).
for r in range(-5,6):
    for k in range(-5,6):
        assert num(r,k)**3-den(r,k)**3==(1-r**3)*(1-k**3)*(1-r**3*k**3)

q=41
def ratio_point(R,p):
    if R==p:
        return fwd(1,0,1,p)
    rhs=(R**3+1)%p
    if not rhs:
        return None
    y=pow(inv(rhs,p),pow(3,-1,p-1),p)
    return fwd(R*y%p,y,1,p)

def primitive_ratio(a,b,p):
    return a*inv(b,p)%p if b%p else p

def ratio(r,k,p):
    if k==p:
        return primitive_ratio(-r,r*r,p)
    return primitive_ratio(-num(r,k),den(r,k),p)

def deck(r,k,p):
    if k==0:
        return p
    if k==p:
        return 0
    return inv(r*k,p)

def neg(P,p):
    return None if P is None else (P[0],-P[1]%p)

for q in (29,41,83):
    ell=model(1,q)
    assert len(ell)==q+1
    # Over an inert prime the degree-three ratio quotient is a bijection
    # on rational points, including its unique rational branch point.
    assert {ratio_point(j,q) for j in range(q+1)}==set(ell)
    for r in range(2,q):
        for k in range(q+1):
            assert ratio(r,k,q)==ratio(r,deck(r,k,q),q)
    # Check targets are genuinely different and invariant under either
    # projective deck reflection, without imposing any target order.
    for r,s in ((2,3),(3,5),(4,7)):
        P=[ratio_point(ratio(r,k,q),q) for k in range(q+1)]
        Q=[neg(ratio_point(ratio(s,l,q),q),q) for l in range(q+1)]
        counts={}
        for k in range(q+1):
            for l in range(q+1):
                delta=add(Q[l],neg(P[k],q),q)
                assert delta==add(Q[deck(s,l,q)],neg(P[k],q),q)
                assert delta==add(Q[l],neg(P[deck(r,k,q)],q),q)
                counts[delta]=counts.get(delta,0)+1
        assert len(counts)>q//2
    # Coincident-curve ratio sign change in a component really is a
    # partial projective bijection on the fixed native endpoint scores.
    g=5
    for z in range(1,q):
        if (z-1)*(z+1)%q==0:
            continue
        y=g*inv(z-1,q)%q
        y2=g*inv(-z-1,q)%q
        assert y2==-g*y*inv(g+2*y,q)%q

print("OK: exact six-branch factor, genuine varying elliptic targets, deck invariance, and component Möbius alias.")
