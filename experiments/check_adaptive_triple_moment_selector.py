#!/usr/bin/env python3
"""Exact finite regressions of the selector identities; no external modules."""
from collections import Counter, defaultdict
from itertools import product
from random import Random


def score(x, k):
    return x**3 + k*x


def moments(a, b, c, d, y, z, k):
    h = a + b + c - d - y - z
    K = a*a + b*b + c*c - d*d - y*y - z*z
    L = sum(score(x, k) for x in (a, b, c)) - sum(score(x, k) for x in (d, y, z))
    return h, K, L


def q0(a, b, d, h):
    s = a+b-h
    return 2*d*d - 2*d*s + s*s - a*a - b*b


def T(a, b, K, L, k):
    return [1, -3*(a+b), 6*a*b+3*K-2*k, 2*L-3*K*(a+b)]


def determinant(A):
    # Bareiss elimination with exact integer arithmetic.
    A = [list(r) for r in A]
    last = sign = 1
    n = len(A)
    for i in range(n-1):
        if not A[i][i]:
            j = next((j for j in range(i+1, n) if A[j][i]), None)
            if j is None:
                return 0
            A[i], A[j] = A[j], A[i]
            sign = -sign
        p = A[i][i]
        for j in range(i+1, n):
            for l in range(i+1, n):
                num = A[j][l]*p - A[j][i]*A[i][l]
                assert num % last == 0
                A[j][l] = num // last
        for j in range(i+1,n):
            A[j][i] = 0
        last = p
    return sign * A[-1][-1]


def resultant(P, Q):
    # preserve leading zeroes in Q: deg(P)=3, deg(Q)<=2;
    # this computes the product of Q over P roots since P is monic.
    n, m = len(P)-1, len(Q)-1
    return determinant([[0]*i+list(P)+[0]*(m-1-i) for i in range(m)]
                     + [[0]*i+list(Q)+[0]*(n-1-i) for i in range(n)])


def tau(a,b,d,L,k):
    g = a+b-d
    C = score(a,k)+score(b,k)-L
    # -[f(g-H)+f(d)-C] is monic.
    return [1, -3*g, 3*g*g+k, C-score(d,k)-score(g,k)]


def eval_poly(P, x):
    r = 0
    for a in P:
        r = r*x+a
    return r


def verify_tuple(a,b,c,d,y,z,k):
    h,K,L = moments(a,b,c,d,y,z,k)
    s = a+b-h
    C = score(a,k)+score(b,k)-L
    E = K+q0(a,b,d,h)
    assert E == 2*(c-y)*(c-z)
    t = eval_poly(tau(a,b,d,L,k),h)
    assert -2*t == 3*(y+z)*E
    P, Q = T(a,b,K,L,k), [1, 2*(d-a-b), q0(a,b,d,0)+K]
    assert 3*(c-d)*E == eval_poly(P,h)
    assert E == eval_poly(Q,h)
    if E:
        assert resultant(P,Q) % E == 0
    else:
        assert resultant(P,Q) == 0

    D = 3*s*(a*a+b*b-K)-s**3+2*k*s-2*C
    assert D == 6*(c-d)*(c-y)*(c-z)
    if D:
        # A genuine, d-dependent graph that happens to pass through the
        # attained projected point. Verify its virtual substitution divides.
        G2, G1 = d*d + c - y, b+z+2*d
        G0 = K-G2*h*h-G1*h
        Fspec = [-1-G2, -2*(d-a-b)-G1, -q0(a,b,d,0)-G0]
        assert eval_poly(Fspec,h) == -E
        r = resultant([-2*v for v in tau(a,b,d,L,k)],Fspec)
        assert r % E == 0
        assert any(Fspec)


def check_resonance_sets():
    rng=Random(317309)
    total_off=0
    cases=[(tuple(sorted(rng.sample(range(-12,13),rng.randint(4,8)))),
            rng.randint(-15,10),rng.randint(-200,200)) for _ in range(90)]
    forced=((0,(-6,6,-8,2,-4,-2)),(1,(-2,4,-8,-5,-7,-6)),
            (5,(3,4,-8,-6,-7,-7)),(-6,(-6,6,-8,0,-5,-3)))
    for k,(c,cc,y,z,yy,zz) in forced:
        A=tuple(sorted({c,cc,y,z,yy,zz}))
        a,b,d=A[:3]
        U=score(c,k)-score(y,k)-score(z,k)
        assert U==score(cc,k)-score(yy,k)-score(zz,k)
        cases.append((A,k,U-score(d,k)+score(a,k)+score(b,k)))
    for A,k,L in cases:
        V={x:score(x,k) for x in A}
        raw=defaultdict(Counter)
        witness=defaultdict(list)
        mult=Counter()
        for a,b,d in product(A,repeat=3):
            mult[V[d]-V[a]-V[b]+L]+=1
        for c,y,z in product(A,repeat=3):
            S,U=y+z,V[c]-V[y]-V[z]
            if S:
                raw[S,U][V[c]]+=1
                witness[S,U].append((c,y,z))
        reorg=0
        for (S,U),counter in raw.items():
            assert max(counter.values()) <= 6
            n0=sum(counter.values())
            off=n0*n0-sum(x*x for x in counter.values())
            assert n0*(n0-6) <= off
            direct=0
            for c,y,z in witness[S,U]:
                for cc,yy,zz in witness[S,U]:
                    if V[c] == V[cc]:
                        continue
                    h1,h2=y-yy,y+yy-S
                    assert V[c]-V[cc] == 3*S*h1*h2 != 0
                    assert (S+h1+h2)//2 == y and y-h1 == yy
                    direct+=1
            assert off==direct
            reorg+=off*mult[U]
        # Independently rebuild the weighted count over actual anchor triples.
        over_anchors=0
        moving_total=0
        for a,b,d in product(A,repeat=3):
            U=V[d]-V[a]-V[b]+L
            vals=[]
            for S in range(2*min(A),2*max(A)+1):
                if not S:
                    continue
                ctr=raw.get((S,U),Counter())
                r=sum(ctr.values())
                over_anchors += r*r-sum(x*x for x in ctr.values())
                vals.append(r)
            moving_total+=max(vals,default=0)
        assert reorg==over_anchors
        base=6*len(A)**3
        assert moving_total<=base or (moving_total-base)**2<=len(A)**3*reorg
        total_off+=reorg
    assert total_off>0
    return total_off


def main():
    N = 0
    for six in product(range(-2,3), repeat=6):
        for k in (-3,0,5):
            verify_tuple(*six,k)
            N += 1
    rnd=Random(20261201)
    for _ in range(1200):
        verify_tuple(*(rnd.randint(-100,100) for _ in range(7)))
        N += 1
    for _ in range(700):
        a,b,K,L,k = (rnd.randint(-15,15) for _ in range(5))
        vals = [resultant(T(a,b,K,L,k),[1,2*(d-a-b),q0(a,b,d,0)+K]) for d in range(-10,11)]
        assert vals.count(0) <= 6
        for i in range(6):
            vals = [y-x for x,y in zip(vals,vals[1:])]
        assert all(x == 8*720 for x in vals)
    print(f"{N} signed and shifted actual tuples; 700 whole anchor polynomials: PASS")
    print(f"94 moving-selector support/shift tests, {check_resonance_sets()} exact ordered off-score pairs: PASS")


if __name__ == '__main__':
    main()
