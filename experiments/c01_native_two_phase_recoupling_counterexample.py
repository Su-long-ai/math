#!/usr/bin/env python3
"""Corrected F_23 witness: native A01 W_square/(lambda_+ lambda_-) is not separable."""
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
    assert len({x,y,xp,yp})==4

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

    # A01 single-record three-code:
    # A_q=phi(x)+phi(y'), B_q=phi(y)+phi(x')
    dA=(phi(u)+phi(vp)-phi(x)-phi(yp))%P
    dB=(phi(v)+phi(up)-phi(y)-phi(xp))%P
    W=(-dA*dB)%P

    assert lp and lm and dA and dB and W
    R=W*inv(lp*lm)%P
    return lp,lm,dA,dB,W,R

q1=(6,(14,12),(17,9))
q2=(5,(5,2),(14,20))
d1=(1,(13,19),(15,18))
d2=(17,(3,21),(4,7))

for rec in (q1,q2,d1,d2):
    check_record(rec)

expected={
    (0,0):(17,10,4,22,4,3),
    (0,1):(4,4,10,3,16,1),
    (1,0):(18,12,20,8,1,18),
    (1,1):(20,11,3,12,10,22),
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
assert lhs==20
assert rhs==18
assert lhs!=rhs

print("generic_record_checks=PASS")
print("correct_native_three_code_values=PASS")
print("multiplicative_rank_one_test=FAIL_AS_REQUIRED")
print("lhs=",lhs,"rhs=",rhs)
