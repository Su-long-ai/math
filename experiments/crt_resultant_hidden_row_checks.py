"""Exact three-prime opposite octagons, resultants and hidden-row lifts."""
from math import prod


def crt(residues, primes):
    R = prod(primes)
    return sum(a * (R//p) * pow(R//p, -1, p)
               for a,p in zip(residues, primes)) % R


def main():
    p,q,r = 11,17,23
    primes = p,q,r
    R = prod(primes)
    weights = (12,1,-9,-10)
    w = (88,94,106,8)
    bil = lambda x,y: sum(u*v*c for u,v,c in zip(x,y,weights))
    assert bil(w,w) == 0
    local = ( (5,1,5,1), (2,1,1,-2), (2,1,-1,2) )
    v = tuple(crt(col, primes) for col in zip(*local))
    assert all(bil(v,v) % m == 0 and bil(w,v) % m != 0 for m in primes)
    A,B,C,D = (bil(v,v)*u - 2*bil(w,v)*t for u,t in zip(w,v))
    assert bil((A,B,C,D),(A,B,C,D)) == 0
    # Near macroscopic centres, avoid the finite forbidden k residues.
    k = 10*max(map(abs,(A,B,C,D)))//R + 2
    ranges = 10*R
    for k in range(k,k+ranges):
        L = R*k
        x = (12*L+A,L+B,12*L-A,L-B)
        y = (9*L+C,10*L+D,9*L-C,10*L-D)
        assert min(x+y)>0 and len(set(x+y))==8
        matchings = ((p,0),(q,-1),(r,1))
        assert all((x[i]-y[(i+d)%4])%m==0 for m,d in matchings for i in range(4))
        if all((x[i]-y[(i+d)%4])%(m*m)!=0 for m,d in matchings for i in range(4)) and k%p:
            break
    else:
        raise AssertionError("no valuation-one point in the sampled interval")
    assert len({z%(p*p) for z in x+y}) == 8
    assert len({z%p for z in x}) == len({z%q for z in x}) == len({z%r for z in x}) == 4
    moments = [sum(u**j-v**j for u,v in zip(x,y)) for j in (1,2,3)]
    H,Q,T=moments
    assert H==-12*L and H%(p*p)!=0 and T==0 and Q%R==0
    blocks = ((x[0],x[2],y[1],y[3]), (y[0],y[2],x[1],x[3]))
    score=lambda z: z[0]**3+z[1]**3-z[2]**3-z[3]**3
    resultant=lambda z: prod(a-b for a in z[:2] for b in z[2:])
    resultants=tuple(resultant(z) for z in blocks)
    assert score(blocks[0])==score(blocks[1])!=0
    assert resultants[0]!=resultants[1]
    assert (resultants[0]-resultants[1])%(p*(q*r)**2)==0
    assert all(R0%(q*r)**2==0 and R0%p for R0 in resultants)
    for i in range(4):
        j=(i-1)%4
        rhs=[]
        for d, total in zip((1,2,3),moments):
            base=sum(x[k]**d-y[k]**d for k in range(4) if k not in (i,j))
            rest=total-base
            assert rest%p==0
            rhs.append(rest//p*pow(d,-1,p)%p)
        h,k,t=rhs
        sigma=x[j]%p
        z=k-sigma*h
        assert z%p
        lam=((t-sigma*sigma*h)*pow(z%p,-1,p)-sigma)%p
        u=z*pow((lam-sigma)%p,-1,p)%p
        v=(h-u)%p
        assert lam==x[i]%p
        assert u==(x[i]-y[i])//p%p
        assert y[j]%(p*p)==(x[j]-p*v)%(p*p)
    print("Opposite octagon matchings, distinct off-diagonal resultants and all four hidden-row reconstructions PASS")


if __name__=="__main__":
    main()
