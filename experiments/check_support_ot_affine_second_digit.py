#!/usr/bin/env python3
"""Check actual affine-second-digit transport on a previously retained real OT atom."""
from collections import Counter

# Same physical atom as check_support_crossed_phase_box.py.
# Stored order (X,Y,c,d): B04 companions are (d,c).
e=(1,37,5,21)
f=(34,45,7,22)
p,q=107,167

def data(block):
    x,y,b,a=block
    s=x**3-y**3
    t=s+a**3-b**3
    N=x*x-y*y
    Q=N+a*a-b*b
    L=x-y
    H=L+a-b
    return t,s,H,Q,L,N

def moved(block, lam, delta):
    return tuple(lam*x+delta for x in block)

t,a,He,Qe,Le,Ne=data(e)
u,b,Hf,Qf,Lf,Nf=data(f)
assert t==u and t%p==0 and t%q
assert (a-b)%q==0 and (a-b)%p
assert len({sg*x**3%q for x in e+f for sg in (1,-1)})==16
assert len({x*x%q for x in e+f})==8
assert He*Hf*Le*Lf%q and (He*Ne-Le*Qe)%q and (Hf*Nf-Lf*Qf)%q
assert (t*Ne-a*Qe)%q and (t*Nf-b*Qf)%q
for block in (e,f):
    t0,a0,H,Q,L,N=data(block)
    for scale in (1,2,13):
        for shift in (0,1,12,55):
            gt,ga,*_=data(moved(block,scale,shift))
            assert gt==scale**3*t0+3*scale**2*shift*Q+3*scale*shift**2*H
            assert ga==scale**3*a0+3*scale**2*shift*N+3*scale*shift**2*L

def curve(t,a,H,Q,L,N):
    return [( (t+3*r*Q+3*r*r*H)%q, (a+3*r*N+3*r*r*L)%q) for r in range(q)]

c1=curve(*data(e))
c2=curve(*data(f))
k1=Counter(c1)
counts={}
for rho in range(1,q):
    counts[rho]=sum(k1[(rho*s%q,rho*r%q)] for s,r in c2)
exception=pow(Le*pow(Lf,-1,q)%q,3,q)
assert all(v<=4 for rho,v in counts.items() if rho!=exception)
assert counts[1]<=4
assert counts[exception]<=2*q

kappa=(a-b)//q
all_dig=set()
literal=0
for r in range(q):
    s=-t*r*pow(Qe,-1,q)%q
    lt,la,*_=data(moved(e,1+p*q*r,p*q*s))
    assert (lt-t)%q**2==0
    assert (la-a)%(p*q)==0  # literal first digits survived
    dn=((la-b)//q)%q
    assert dn==(kappa+3*p*(a*r+Ne*s))%q
    all_dig.add(dn)
    literal+=lt==t
assert len(all_dig)==q and literal==1

# The same pair is nonresonant for the exact common-scale Pell identity.
K=Hf*Qe*Qe-He*Qf*Qf
assert K
for r in range(-10,11):
    for s in range(-10,11):
        assert ((data(moved(e,1,r))[0]==data(moved(f,1,s))[0]) ==
           (Hf*(2*He*r+Qe)**2-He*(2*Hf*s+Qf)**2==K))
print(f"PASS: {q-1} field scale ratios, {counts[1]} shared-colour shift pairs at common scale,")
print(f"{len(all_dig)} distinct true second digits, only {literal} preserving the old exact native t.")
