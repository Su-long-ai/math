"""Finite checks for the A01 endpoint-transition quadratic chirp identity."""
from cmath import exp, pi

def P(coef,x):
    a,b,c,d=coef
    return ((a*x+b)*x+c)*x+d

def phi(coef,x):
    a,b,_,_=coef
    return 3*a*x*x+2*b*x

checks=0
for coef in [(1,0,0,0),(1,-2,5,7),(-3,5,1,-2)]:
    a,b,c,d=coef
    kappa=12*a*c-4*b*b
    for u in range(-7,8):
        for h in range(-5,6):
            if h==0:
                continue
            xi=phi(coef,u+h)-phi(coef,u)
            lhs=12*a*h*(P(coef,u+h)-P(coef,u))
            rhs=xi*xi+kappa*h*h+3*a*a*h**4
            assert lhs==rhs
            checks+=1

for p in (7,11,13,17,19):
    inv=lambda x: pow(x%p,-1,p)
    for h in range(1,p):
        for k in range(1,p):
            if h==k:
                continue
            total=0j
            for xi in range(p):
                th=(xi*xi*inv(12*h)+h**3*inv(4))%p
                tk=(xi*xi*inv(12*k)+k**3*inv(4))%p
                total += exp(2j*pi*((th-tk)%p)/p)
            assert abs(abs(total)-(p**0.5)) < 1e-8
            checks+=1

print(f"PASS: {checks} endpoint-transition identity / Gauss checks")
