#!/usr/bin/env python3
"""Exact F_23 witness: native W_square / (lambda_+ lambda_-) is not separable."""
P=23
KAPPA=1

def inv(a):
    return pow(a%P,P-2,P)

def poly(x):
    return (x**3+KAPPA*x)%P

def phi(x):
    return (3*x*x)%P

def check_record(rec):
    g,c0,c1=rec
    x,y=c0
    xp,yp=c1
    assert (poly(x)-poly(y))%P==g
    assert (poly(xp)-poly(yp))%P==g
    assert x!=y and xp!=yp

def data(q,d):
    g,(x,y),(xp,yp)=q
    h,(u,v),(up,vp)=d
    roots=(x,y,xp,yp,u,v,up,vp)
    assert len(set(roots))==8

    j0=(x-y)%P
    j1=(xp-yp)%P
    k0=(u-v)%P
    k1=(up-vp)%P
    assert all(z!=0 for z in (g,h,j0,j1,k0,k1))

    lp=((j0*inv(k0))*h*inv(g)-k0*inv(j0))%P
    lm=((k1*inv(j1))*g*inv(h)-j1*inv(k1))%P

    xi=(phi(up)+phi(yp)-phi(x)-phi(v))%P
    zeta=(phi(vp)+phi(xp)-phi(y)-phi(u))%P
    W=(-xi*zeta)%P

    assert lp and lm and xi and zeta and W
    R=W*inv(lp*lm)%P
    return lp,lm,xi,zeta,W,R

q1=(13,(12,1),(8,19))
q2=(14,(7,8),(3,20))
d1=(8,(10,21),(17,0))
d2=(15,(0,17),(21,14))

for rec in (q1,q2,d1,d2):
    check_record(rec)

expected={
    (0,0):(11,17,11,4,2,16),
    (0,1):(15,1,3,18,15,1),
    (1,0):(1,5,22,18,18,22),
    (1,1):(5,6,14,9,12,5),
}

qs=(q1,q2)
ds=(d1,d2)
R=[[None,None],[None,None]]
for i,q in enumerate(qs):
    for j,d in enumerate(ds):
        got=data(q,d)
        assert got==expected[(i,j)], (i,j,got,expected[(i,j)])
        R[i][j]=got[-1]

lhs=R[0][0]*R[1][1]%P
rhs=R[0][1]*R[1][0]%P
assert lhs==11
assert rhs==22
assert lhs!=rhs

print("generic_record_checks=PASS")
print("native_vs_two_opposite_phase_values=PASS")
print("multiplicative_rank_one_test=FAIL_AS_REQUIRED")
print("lhs=",lhs,"rhs=",rhs)
