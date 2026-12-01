"""Exact checks for the A01 rowwise dual-hyperbola restriction identities."""
import cmath

def ep(x,p):
    return cmath.exp(2j*cmath.pi*(x%p)/p)

def P(x,p):
    return x**3 % p

def phi(x,p):
    return 3*x*x % p

for p in (11,17,23,29):
    # Pure cube; use all roots so the score rows are easy to enumerate.
    rows={}
    for x in range(p):
        for y in range(p):
            if x==y:
                continue
            g=(P(x,p)-P(y,p))%p
            rows.setdefault(g,[]).append((x,y))

    for g,chords in rows.items():
        if g==0 or not chords:
            continue
        for kappa in range(1,p):
            total_gamma=0.0
            for gamma in range(p):
                H=0.0
                for r in range(1,p):
                    s=kappa*pow(r,-1,p)%p
                    L=sum(
                        ep(-gamma*P(x,p)-r*phi(x,p)-s*phi(y,p),p)
                        for x,y in chords
                    )
                    H+=abs(L)**2
                total_gamma+=H

            target=p*(p-1)*len(chords)
            assert abs(total_gamma-target)<1e-6*max(1,target)

        # The reverse-row identity.
        rg=(-g)%p
        for gamma in (0,1,2):
            for r in (1,2):
                for s in (1,3):
                    if r>=p or s>=p:
                        continue
                    Lminus=sum(
                        ep(-gamma*P(x,p)-r*phi(x,p)-s*phi(y,p),p)
                        for x,y in rows.get(rg,[])
                    )
                    Lswap=sum(
                        ep(-gamma*P(x,p)-s*phi(x,p)-r*phi(y,p),p)
                        for x,y in chords
                    )
                    rhs=ep(gamma*g,p)*Lswap
                    assert abs(Lminus-rhs)<1e-7

    print("p",p,"PASS")

print("PASS: exact gamma-average and reverse-row identities")
