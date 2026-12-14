"""Exact tests on finite octets.  Printed angular samples are numerical only."""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product, combinations
from math import cos, isqrt, pi


def moment(a):
    c = Counter(sum(t) for t in product(a, repeat=4))
    return sum(x*x for x in c.values())


def best(a):
    return max((b for k in range(1, len(a)+1)
                for b in combinations(a, k)),
               key=lambda b: Q(moment(b), len(b)**5))


def test(f, x, q, extra):
    # x are true roots, not score names.
    n = len(x)
    y = {i: f(i) for i in x}
    T = moment(tuple(y.values()))
    assert all(moment(tuple(y[i] for i in sub))*n**5 <= T*len(sub)**5
               for j in range(1, n+1) for sub in combinations(x, j))
    G = list(product(range(q), repeat=2 if extra else 1))
    zero = G[0]

    def char(i):
        return (i % q, y[i] % q) if extra else (y[i] % q,)

    def add(a,b):
        return tuple((i+j) % q for i,j in zip(a,b))

    def sub(a,b):
        return tuple((i-j) % q for i,j in zip(a,b))

    def conv(a,b,dif=False):
        r = Counter()
        op = sub if dif else add
        for i,u in a.items():
            for j,v in b.items():
                if u and v:
                    r[op(i,j)] += u*v
        return r

    def mass(a, t):
        return {i:Q(j,t) for i,j in a.items() if j}

    p = Counter(char(i) for i in x)
    P = mass(conv(p,p,True), n*n)
    raw2 = Counter(y[i]+y[j] for i,j in product(x,repeat=2))
    blocks = defaultdict(Counter)
    for i,j in product(x,repeat=2):
        for r,m in raw2.items():
            blocks[r-y[i]-y[j]][add(char(i),char(j))] += m
    # Record the actual signed lags and the mask (-1)^(x1+x5+d).
    rows = defaultdict(list)
    for i,j,k,l in product(x, repeat=4):
        d = y[i]+y[j]-y[k]-y[l]
        h = sub(add(char(i),char(j)),add(char(k),char(l)))
        rows[d].append((h,i))
    count, marked, from_blocks = Counter(), Counter(), Counter()
    for d,rr in rows.items():
        for (h,i),(_,j) in product(rr,repeat=2):
            count[h] += 1
            marked[h] += (-1)**((i+j+d)%2)
    for b in blocks.values():
        from_blocks.update(conv(b,b,True))
    assert sum(count.values()) == T and count == from_blocks
    assert all(abs(marked[k]) <= count[k] for k in G)
    W, signed = mass(count,T), mass(marked,T)
    signed2 = conv(signed,signed,True)
    checks = 0
    for v in [{zero:1}, {i:1+sum(i)%4 for i in G},
              {i:3 for i in G if i[-1] in (0,2)}]:
        K = conv(v,v,True)
        # Equation (3) at zero, still using true integer f in the rows.
        assert sum(sum(v.get(add(z,char(i)),0) for i in x)**2 for z in G) == (
            n*n*conv(K,P)[zero])
        C,D = K,K
        B = K
        for _ in range(4):
            B = conv(B,P)
        assert B[zero] >= Q(K[zero],n**4)
        # C'_5 <= 1/(1-5/8)+1/(10/8-1) < 7.
        m = 24 if extra else 16
        assert B[zero] <= K[zero]
        for j in range(6):
            X = conv(C,W)
            assert X[zero]**m <= 7**32 * C[zero]**(m-1)*B[zero]
            assert 0 <= X[zero] <= C[zero]
            if j%2 == 1:
                D = conv(D,signed2)
                assert 0 <= D[zero] <= X[zero]
            C = X
            checks += 1
    return T,checks


def cusp(p):
    k = isqrt(p)
    u, z, x = [], [], []
    for i in range(1,p):
        a,b = i*i%p, (i**3-i*i)*pow(k,-1,p)%p
        v = (1+p**4)*a+(k+10*p**5)*b
        assert (v-i**3)%p==0
        t = ((v-i**3)//p)*pow(3*i*i,-1,p)%p
        u.append((a,b))
        z.append(v)
        x.append(i+p*t)
    assert len(set(x)) == p-1 and max(x) <= p*p
    assert all((r**3-s)%(p*p)==0 for r,s in zip(x,z))
    h = Counter(a-b for a,b in product(z,repeat=2))
    assert max(m for a,m in h.items() if a)!=0
    assert max(m for a,m in h.items() if a)<=4
    assert max(Counter(a+b for a,b in product(z,repeat=2)).values())<=6
    c = Counter()
    cal = Counter()
    for ij in product(u,repeat=2):
        (i,j),(s,t) = ij
        c[i+s,j+t] += 1
    for (i,j),m in c.items():
        for (s,t),l in c.items():
            cal[i-s,j-t] += m*l
    T = sum(m*m for m in cal.values())
    assert T == moment(z)
    assert sum(cal.values())==(p-1)**4
    assert all(abs(i+k*j) <= 2*(1+k)*(p-1) for i,j in cal)
    assert all(max(min(a,p-a),min(k*a%p,(-k*a)%p))**2*16 >= p
               for a in range(1,p))
    def w(a):
        return sum(m*m*cos(2*pi*(((i+k*j)*(1+a*p))%(p*p))/(p*p))
                   for (i,j),m in cal.items())/T
    print("cusp",p,"exact T",T,"numerical W0, max neighbor",
          round(w(0),7),round(max(w(a) for a in range(1,p)),7))


def main():
    cases = [lambda i:i**3,lambda i:2*i**3-5*i**2+i+4]
    checks=0
    for f in cases:
        x=tuple(range(1,8))
        cmp = best(tuple(map(f,x)))
        assert len(set(map(f,x)))==len(x)
        roots=tuple(i for i in x if f(i) in cmp)
        assert len(roots)>=3
        for q in (5,7):
            for extra in (False,True):
                T,j=test(f,roots,q,extra)
                checks+=j
        print("actual",roots,T)
    m=9
    full=moment([i**3 for i in range(1,m+1)])
    assert full==moment([(m*i)**3 for i in range(1,m+1)])
    assert 4*full>=m**5
    for p in (17,29,43):
        cusp(p)
    print("PASS: exact walk comparisons",checks,"fifth-scale T",full)


if __name__=="__main__":
    main()
