"""Finite native recut/interpolation and low-order projector diagnostics."""
from cmath import exp, pi
from collections import Counter
from itertools import combinations, product
from math import gcd, sqrt


def chart_tests(p):
    def inv(t):
        return pow(t % p, -1, p)

    def f(t):
        return pow(t % p, 3, p)

    def gaps(r):
        x, y, u, v = r
        return ((x-y) % p, (u-v) % p)

    def score(r):
        x, y, u, v = r
        return ((f(x) - f(y)) % p, (f(u) - f(v)) % p)

    def recuts(r):
        x, y, u, v = r
        return (r, (x, u, y, v), (v, y, u, x), (v, u, y, x))

    def canon(E, F):
        j, r = gaps(E)
        k, s = gaps(F)
        a, d = score(E)
        return (a-d) * (j-r) * k * s * (k-s) * (j*k-r*s) % p

    def additive(E, F):
        x, y, u, v = E
        X, Y, U, V = F
        g, h, c, d = x-X, y-Y, u-U, v-V
        den = (g-c)*(h-d) % p
        if not den:
            return None
        Ccross = f(x)-f(X)-f(u)+f(U)
        return Ccross * (g*h-c*d) * inv(den) % p

    a, d = 3, 7
    ab = [(x, y) for x, y in product(range(p), repeat=2) if (f(x)-f(y))%p == a]
    cd = [(u, v) for u, v in product(range(p), repeat=2) if (f(u)-f(v))%p == d]
    bulk = [tuple(x+y) for x, y in product(ab, cd) if len(set(x+y)) == 4]
    selected = 0
    max_pair = 0
    pair_count = 0
    labels = 0
    for E in bulk[::max(1,len(bulk)//16)]:
        rs = recuts(E)
        jr = list(map(gaps,rs))
        h = (jr[0][0]-jr[0][1]) % p
        assert all((j-r)%p==h for j,r in jr)
        if not h or any((j+r)%p==0 for j,r in jr):
            continue
        zs = [j*inv(r)%p for j,r in jr]
        assert len(set(zs))==4
        selected += 1
        for aux in combinations(range(1,4),2):
            chosen = (0,) + aux
            data = []
            for F in bulk:
                if set(E)&set(F):
                    continue
                k,s=gaps(F)
                lam=s*inv(k)%p
                if lam in (0,1) or (pow(lam,3,p)*a-d)%p==0 or (pow(lam,3,p)*pow(a,3,p)-pow(d,3,p))%p==0:
                    continue
                H=additive(E,F)
                if not H:
                    continue
                I=tuple(canon(rs[i],F) for i in chosen)
                if 0 in I:
                    continue
                V=lam*(1-lam)*pow(k,4,p)%p
                assert all(I[u]==(a-d)*h*jr[i][1]*V*(zs[i]-lam)%p
                           for u,i in enumerate(chosen))
                data.append((H,I,lam,V))
                if len(data)==35:
                    break
            labels += len(data)
            grouped=Counter()
            polynomials={}
            for F,G in product(data,repeat=2):
                H,I,lam,V=F
                H2,I2,lam2,V2=G
                key=tuple(x*y%p for x,y in zip(I,I2))
                # Coefficients after dividing the three values by u_i²
                # are recovered by exact three-point interpolation.
                A=V*V2%p
                poly=(A,-A*(lam+lam2)%p,A*lam*lam2%p)
                assert polynomials.setdefault(key,poly)==poly
                grouped[((H+H2)%p,key)]+=1
                pair_count+=1
            max_pair=max(max_pair,max(grouped.values(),default=0))
    assert selected and labels and pair_count
    assert max_pair < 80 # illustrative, not a certification of Bezout's constant
    return selected,labels,pair_count,max_pair


def moving_square_projectors(p,J):
    # The ordinary two-sheet cover b=1−Legendre(h+z) has the
    # single moving branch z=−h. h=0 is not a good fixed axis fibre.
    for g in range(2,p):
        order={pow(g,t,p):t for t in range(p-1)}
        if len(order)==p-1:
            break
    low=[m for m in range(1,p-1) if (p-1)//gcd(m,p-1)<=J]
    assert low
    chars={m:[exp(2j*pi*m*order[z]/(p-1)) for z in range(1,p)] for m in low}
    tab=[]
    peak=0
    for h in range(p):
        def b(z):
            a=(h+z)%p
            return 1-((1 if pow(a,(p-1)//2,p)==1 else -1) if a else 0)
        coeff={m:sum(b(z)*a.conjugate() for z,a in enumerate(chars[m],1))/(p-1)
               for m in low}
        if h:
            peak=max(peak,max(map(abs,coeff.values())))
            assert max(map(abs,coeff.values()))<=(sqrt(p)+1)/(p-1)+1e-7
        tab.append(coeff)
    mean={m:sum(T[m] for T in tab)/p for m in low}
    assert max(map(abs,mean.values()))<=(sqrt(p)+2)/p+1e-7
    return len(low),peak


if __name__=="__main__":
    for p in [47,59,71]:
        print("native",p,chart_tests(p))
    for p in [127,257,1009]:
        print("moving square",p,moving_square_projectors(p,16))
