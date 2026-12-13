"""Real displacement, old mark, aperture and pair-return identities (integers)."""
from collections import Counter, defaultdict
from fractions import Fraction as Q
from itertools import product


def sums(S):
    r = Counter(a-b for a,b in product(S,repeat=2))
    C4 = Counter()
    for a,u in r.items():
        for b,v in r.items():
            C4[a+b] += u*v
    return r,C4


def old(S,p):
    r,C = sums(S)
    # B_d=|F|^2 |F(.+d)|^2, d=1/2. Project the first chord
    # of each four-slot expression onto its actual residue class.
    bands = defaultdict(Counter)
    all_b = Counter()
    for i,m in r.items():
        for j,n in r.items():
            a = (-1)**(i%2)*m*n
            bands[i%p][i+j] += a
            all_b[i+j] += a
    vdiag = Counter({v:sum(b[v]**2 for b in bands.values()) for v in C})
    direct = Counter()
    unsigned = Counter()
    zero = Counter()
    for v in C:
        pool = [(w,r[w]*r[v-w]) for w in r if r[v-w]]
        for (u,m),(w,n) in product(pool,repeat=2):
            k = u-w
            if k%p:
                continue
            direct[v] += (-1)**(k%2)*m*n
            unsigned[v] += m*n
            if k==0:
                zero[v] += m*n
    assert all(vdiag[v] == direct[v] and 0<=direct[v]<=unsigned[v] for v in C)
    assert sum(zero.values()) == C[0]**2
    assert all(p*direct[v]>=all_b[v]**2 for v in C)
    # The anchored product B times J has a different wave but the
    # same signed zero term and same old residue comparison.
    anchored = Counter()
    for term in bands.values():
        for v,b in term.items():
            for w in r:
                if w:
                    anchored[v-w] += b*term[w]*r[w]
    for d in anchored:
        assert anchored[d] == anchored[-d]
    assert anchored[0] == sum(r[v]*direct[v] for v in C if v)
    # v=0 must be omitted before passing to the old prime: this
    # checks positivity for every individual v, including negative v.
    out = sum(r[v]*direct[v] for v in C if v)
    off = Counter()
    env = Counter()
    for v,b in direct.items():
        for h,a in r.items():
            if h:
                off[v-h] += b*a
                env[v-h] += unsigned[v]*a
    assert off[0]==out
    for R in [None,43]:
        filt = {k:(1 if R is None else Q(max(0,R-abs(k)),R))*(-1)**(k%2) for k in env}
        teeth = [sum(b*filt[k]*(1 if a*k%3==0 else Q(-1,2)) for k,b in off.items())
                 for a in range(3)]
        assert sum(teeth)/3 == sum(b*filt[k] for k,b in off.items() if k%3==0)
        alias = sum(v for k,v in env.items() if k and k%3==0 and filt[k])
        cap = sum(v for k,v in env.items() if filt[k])
        for mask in product([0,1],repeat=3):
            score = sum((1-j)*z for j,z in zip(mask,teeth))/3
            assert abs(score-off[0])<=alias+Q(sum(mask)*cap,3)
    print('PASS old p, signed d=1/2, zero and off-chord weights',p,
          r[0]*direct[0],out,'unmarked',sum(r[v]*all_b[v]**2 for v in C if v))


def ten(S):
    r,C = sums(S)
    T = sum(v*v for v in C.values())
    T6 = sum(r[d]*C[d] for d in r)
    ten_weight = sum(r[d]*C[d]**2 for d in r if d)
    assert len(S)**2*ten_weight >= (T6-len(S)*C[0])**2
    assert T*4 >= len(S)**5
    print('PASS interval n T8 T6 nonzero ten-slot',len(S),T,T6,ten_weight)


def discrete_returns(S):
    # Positive semidefinite comparison and survivor for an exact finite circle.
    # The squared wave is integral on the test grid of order 6.
    q = 6
    twice_cos = [2,1,-1,-2,-1,1]
    levels = [Q(sum(twice_cos[(j*(x-y))%q] for x,y in product(S,repeat=2)),2)
              for j in range(q)]
    assert all(x>=0 for x in levels)
    for mask in product([0,1],repeat=q):
        H = [sum(mask[x]*mask[(x+t)%q] for x in range(q)) for t in range(q)]
        L = sum(h*v for h,v in zip(H,levels))
        assert len(S)**2*L >= sum(v*b for v,b in zip(levels,mask))**2
        for p in (1,2,3,6):
            assert q*sum(H[t]*levels[t] for t in range(0,q,q//p)) >= p*L
    print('PASS PSD finite return mask, all 64 subsets; 4 grid sizes',levels)


if __name__=="__main__":
    for p in (1,3,5,7):
        old([j**3+2*j for j in range(3,10)],p)
    ten([j**3 for j in range(1,17)])
    discrete_returns([j**3 for j in [1,2,3,5,7,8,11]])