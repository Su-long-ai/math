from random import randint

def P(x,kappa):
    return x**3+kappa*x

for kappa in [0,1,7,-3]:
    for q,s in [(5,7),(7,11),(11,13)]:
        Q=q*q
        S=s*s
        for _ in range(200):
            y=randint(-50,50)
            r=randint(-3,3)
            x=y+r*S
            k=randint(-5,5)
            ell=randint(-5,5)
            xp=x+k*Q
            yp=y+ell*Q
            t=P(x,kappa)+P(yp,kappa)-P(y,kappa)-P(xp,kappa)
            assert t % Q == 0
            T=t//Q
            D=(yp*yp + yp*(y+k*Q) + (y+k*Q)**2 + kappa)
            assert (T-(ell-k)*D) % S == 0
print("deep-square scalar-attachment congruence verified")
