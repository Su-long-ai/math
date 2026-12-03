#!/usr/bin/env python3
"""C01 finite regression for fixed-center-root one-state (Z,Q) fibres.

Uses the same F_23 target configuration as the C08 aggregate-center verifier.
The theorem is algebraic; this scan is only a regression.
"""

P=23
KAPPA=1
TARGET_ROOTS={1,2,3,5,7,9,11,13}

def inv(a):
    a%=P
    if a==0:
        raise ZeroDivisionError
    return pow(a,-1,P)

def poly(x):
    return (x**3+KAPPA*x)%P

def qform(a,b):
    return (a*a+a*b+b*b+KAPPA)%P

def edge(j,z,r,x):
    y=(x-j)%P
    voltage=(
        (poly(x)-poly(y)-poly(z)+poly(z-r))
        *r*inv(j-r)
    )%P
    lam=(qform(z,z-r)*inv(qform(x,y))-r*inv(j))%P
    mu=(
        qform(z-r,y)*inv(qform(z,x))
        -(z-r-y)*inv(z-x)
    )%P
    theta=lam*inv(mu)%P
    return voltage,theta

fibres={}

for x in range(P):
    for j1 in range(1,P):
        for j2 in range(1,P):
            if j1==j2:
                continue
            roots={x,(x-j1)%P,(x-j2)%P}
            if len(roots)!=3 or roots & TARGET_ROOTS:
                continue
            try:
                z1,t1=edge(j1,2,1,x)
                z2,t2=edge(j2,5,2,x)
                Z=(-z1+z2)%P
                Q=t2*inv(t1)%P
            except ZeroDivisionError:
                continue
            if Z==0 or Q==0:
                continue
            fibres[(x,Z,Q)]=fibres.get((x,Z,Q),0)+1

assert max(fibres.values())==4
print("fixed_X_Z_Q_max_fibre=4")
print("fixed_center_root_two_port_regression=PASS")
