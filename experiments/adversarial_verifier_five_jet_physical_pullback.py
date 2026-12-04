#!/usr/bin/env python3
"""Physical F_47 pullback witness for the two-edge five-jet Jacobian minors."""

import sympy as sp

p = 47
B1,L1,B2,L2,Dc = sp.symbols("B1 L1 B2 L2 Dc")
VARS=(B1,L1,B2,L2)

def shape(B,L):
    a=B+1
    A1=2*a*L+a*a-1
    A2=3*a*L*L+3*a*a*L+a**3-1
    return sp.expand(A1),sp.expand(A2)

def edge(B,L,D):
    A1,A2=shape(B,L)
    return {
        2:1/B,
        4:-D/B,
        5:-A1/B**3,
        6:D**2/B,
        7:3*A1*D/B**3,
        8:(6*A1**2-A2*B-3*B**4*D**3)/(3*B**5),
        9:-6*A1*D**2/B**3,
        10:-D*(30*A1**2-4*A2*B-3*B**4*D**3)/(3*B**5),
        11:-5*A1*(3*A1**2-A2*B-6*B**4*D**3)/(3*B**7),
        12:D**2*(90*A1**2-10*A2*B-3*B**4*D**3)/(3*B**5),
        13:5*A1*D*(7*A1**2-2*A2*B-3*B**4*D**3)/B**7,
        14:(42*A1**4-21*A1**2*A2*B-210*A1**2*B**4*D**3
            +A2**2*B**2+20*A2*B**5*D**3+3*B**8*D**6)/(3*B**9),
    }

def composite(D):
    a=edge(B1,L1,D); b=edge(B2,L2,D)
    c2=a[2]+b[2]
    c5=-2*a[2]*b[2]+a[5]+b[5]
    c8=3*a[2]**2*b[2]-5*a[2]*b[5]-2*a[5]*b[2]+a[8]+b[8]
    c11=(a[11]-4*a[2]**3*b[2]+15*a[2]**2*b[5]+6*a[2]*a[5]*b[2]
         -8*a[2]*b[8]-6*a[4]*b[6]-5*a[5]*b[5]-4*a[6]*b[4]
         -2*a[8]*b[2]+b[11])
    c14=(-2*a[11]*b[2]+a[14]+5*a[2]**4*b[2]-35*a[2]**3*b[5]
         -12*a[2]**2*a[5]*b[2]+36*a[2]**2*b[8]+42*a[2]*a[4]*b[6]
         +30*a[2]*a[5]*b[5]+20*a[2]*a[6]*b[4]+6*a[2]*a[8]*b[2]
         -11*a[2]*b[11]+10*a[4]**2*b[4]+6*a[4]*a[6]*b[2]-9*a[4]*b[9]
         +3*a[5]**2*b[2]-8*a[5]*b[8]-7*a[6]*b[7]-6*a[7]*b[6]
         -5*a[8]*b[5]-4*a[9]*b[4]+b[14])
    return tuple(map(sp.cancel,(c2,c5,c8,c11,c14)))

c = composite(Dc)
J11 = sp.cancel(sp.Matrix([[sp.diff(f,v) for v in VARS] for f in c[:4]]).det(method="domain-ge"))
J14 = sp.cancel(sp.Matrix([[sp.diff(f,v) for v in VARS] for f in (c[0],c[1],c[2],c[4])]).det(method="domain-ge"))

def mod_value(expr, vals):
    q=sp.cancel(expr.subs(vals))
    n,d=sp.fraction(q)
    return (int(n)%p)*pow(int(d)%p,-1,p)%p

# Clean shortest-path F_47 witness:
# X0=0, X1=2, X2=1; (A1,B1phys)=(4,42), (A2,B2phys)=(5,39).
# Forward B04 shapes are (27,21) and (33,10).
# Edge reversal sends L -> -L-B.
checks=[]
for l1 in (21, (-21-27)%p):
    for l2 in (10, (-10-33)%p):
        vals={B1:27,L1:l1,B2:33,L2:l2,Dc:3}
        a=mod_value(J11,vals)
        b=mod_value(J14,vals)
        assert a != 0 and b != 0
        checks.append((l1,l2,a,b))

assert checks == [
    (21,10,40,19),
    (21,4,6,9),
    (46,10,14,28),
    (46,4,42,43),
]
print({"p":p,"orientation_checks":checks})
print("five_jet_physical_pullback_nonidentity=PASS")
