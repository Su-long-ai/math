"""Finite-field identity check for the square-neutral quadratic Jacobi block."""

def legendre(a, p):
    a %= p
    if a == 0:
        return 0
    return 1 if pow(a, (p-1)//2, p) == 1 else -1

def direct_bilinear(f, g, p, tau):
    total = 0j
    chi_minus_one = legendre(-1, p)
    for C in range(p):
        for A in range(p):
            for B in range(p):
                for a in range(1, p):
                    total += chi_minus_one * f[C,A,B].conjugate() * g[(C+tau)%p,(A+a)%p,(B-a)%p]
    return total

def bucket_bilinear(f, g, p, tau):
    F = {}
    G = {}
    for C in range(p):
        for A in range(p):
            for B in range(p):
                S=(A+B)%p
                F[C,S]=F.get((C,S),0j)+f[C,A,B]
                G[C,S]=G.get((C,S),0j)+g[C,A,B]
    first=0j
    diagonal=0j
    for C in range(p):
        for S in range(p):
            first += F[C,S].conjugate()*G[(C+tau)%p,S]
            for A in range(p):
                B=(S-A)%p
                diagonal += f[C,A,B].conjugate()*g[(C+tau)%p,A,B]
    return legendre(-1,p)*(first-diagonal)

def run():
    for p in (5,7,11):
        tau=2
        f={}
        g={}
        for C in range(p):
            for A in range(p):
                for B in range(p):
                    # Deterministic nonconstant test vectors.
                    f[C,A,B]=complex((3*C+2*A+B+1)%7, (C+A+4*B)%5)
                    g[C,A,B]=complex((C+5*A+2*B+2)%11, (2*C+A+B)%3)
        x=direct_bilinear(f,g,p,tau)
        y=bucket_bilinear(f,g,p,tau)
        assert abs(x-y)<1e-7, (p,x,y)
    print("A05 square-neutral Jacobi bucket identity PASS")

if __name__ == "__main__":
    run()
