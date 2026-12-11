#!/usr/bin/env python3
"""Actual signed-root ledger + one frozen physical angular mask."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import combinations, product
from math import cos, fsum, gcd, isclose, pi, sin

TAU = 2*pi


def dist(x, q):
    y = x % q
    return min(y, q-y)


def cubic(x):
    return x*x*x


def real_sq(scores, theta):
    phases = [TAU*((f*theta) % 1.0) for f in scores]
    return fsum(map(cos, phases))**2+fsum(map(sin, phases))**2


def physical_ledgers(A, p):
    rows = defaultdict(list)
    for a, b, c, d in product(A, repeat=4):
        t = cubic(a)-cubic(b)-cubic(c)+cubic(d)
        if t % p == 0:
            rows[t//p].append((a,b,c,d))
    v = Counter({g:len(rr) for g,rr in rows.items()})
    proper = Counter()
    for g, rr in rows.items():
        if not g:
            continue
        for r1, r2 in product(rr,repeat=2):
            roots = r1+r2
            if len(set(roots)) != 8 or len({abs(cubic(x)) for x in roots}) != 8:
                continue
            signed = [s*cubic(x) for s,x in zip((1,-1,-1,1,-1,1,1,-1),roots)]
            sums=[0]
            for s in signed:
                sums += [t+s for t in sums]
            assert sums[-1] == 0
            if 0 not in sums[1:-1]:
                proper[g] += 1
    assert v == Counter({-g:u for g,u in v.items()})
    assert proper == Counter({-g:u for g,u in proper.items()})
    return v, proper


def fft_pow2(x, invert=False):
    # Independent radix-two transform; padding/folding yields cyclic orbit
    # autocorrelations even for the non-power-of-two native q^j grid.
    n = len(x)
    j = 0
    for i in range(1,n):
        bit = n >> 1
        while j & bit:
            j ^= bit
            bit >>= 1
        j ^= bit
        if i < j:
            x[i],x[j] = x[j],x[i]
    block = 2
    while block <= n:
        half = block//2
        w = [complex(cos(TAU*t/block), (1 if invert else -1)*sin(TAU*t/block))
             for t in range(half)]
        for lo in range(0,n,block):
            for k in range(half):
                u = x[lo+k]
                v = w[k]*x[lo+k+half]
                x[lo+k], x[lo+k+half] = u+v, u-v
        block <<= 1
    if invert:
        for i in range(n):
            x[i] /= n


def cyclic_corr(J):
    N = len(J)
    m = 1 << (2*N-1).bit_length()
    x = [complex(v) for v in J]+[0j]*(m-N)
    fft_pow2(x)
    x = [complex(abs(v)**2) for v in x]
    fft_pow2(x, invert=True)
    return [x[0].real/N]+[(x[i].real+x[N-i].real)/N for i in range(1,N)]


def dft(J, g):
    N = len(J)
    s = [(TAU*((g*i)%N)/N,j) for i,j in enumerate(J) if j]
    return complex(fsum(w*cos(z) for z,w in s), -fsum(w*sin(z) for z,w in s))/N


def gamma_values(z2, q):
    return [fsum(w*cos(TAU*((a*g)%q)/q) for g,w in z2.items()) for a in range(q)]


def verify_product(J, h, z2, q):
    N = len(J)
    gamma = gamma_values(z2,q)
    L = N//q
    c2 = {g:abs(dft(J,g))**2 for g in {(-g)%q + t*q for g in z2 for t in range(L)}}
    exact_fold = fsum(w*fsum(c2[(-g)%q+t*q] for t in range(L)) for g,w in z2.items())
    unfurled_lower = fsum(w*c2[(-g)%N] for g,w in z2.items())
    direct = fsum(h[a]*gamma[a] for a in range(q))/q
    assert isclose(exact_fold,direct,rel_tol=1e-9,abs_tol=1e-8)
    assert exact_fold+1e-10 >= unfurled_lower
    return gamma, exact_fold, unfurled_lower


def rich_menu(A, p, q):
    # Exact finite version of the old finite rich-lattice fixture.
    spans = defaultdict(list)
    for k in range(6,len(A)+1):
        for B in combinations(A,k):
            S = sorted(map(cubic,B))
            g = gcd(*(s-S[0] for s in S))
            spans[g].append((S[-1]-S[0])//g)
    bad = {a for a in range(q) if any(
        20*min(v)*dist(a*g*h,q) <= p*q for g,v in spans.items() for h in (1,2)
    )}
    return bad


def deep_safe(k, denominator):
    # Actual retuned angle intervals: centres c/d in the modular s*theta
    # variable, common half-width 1/480. Non-grid exclusions use strict gaps.
    for s,c,d in ((1,0,1),(2,1,7),(3,2,11),(5,1,3),(7,1,9)):
        if 480*dist(s*k*d-c*denominator,d*denominator) <= d*denominator:
            return False
    return True


def true_joint_fixture():
    A = (1,2,3,5,8,10,11,12)
    scores = tuple(map(cubic,A))
    p = 101
    q = p*p
    N = 2*q
    Den = 2*p*N
    v, proper = physical_ledgers(A,p)
    b = v[0]
    full = Counter({g:z*z for g,z in v.items() if g})
    W = b*b+sum(full.values())
    assert (b,sum(full.values()),sum(proper.values())) == (120,200,64)
    assert proper == Counter({-18:32,18:32})
    assert N > 2*max(map(abs,v))
    J = [0.]*N
    kept = {}
    # A predeclared true dyadic restriction, intersected with two fixed
    # physical p-pullbacks. Close-to-zero internal overlaps lie in the taboo.
    c1 = Fraction(1,5)
    c2 = c1+Fraction(3967,q)
    width = Fraction(8,q)
    for i in range(N):
        s = Fraction(2*i+1,2*N)
        if not (abs(s-c1) < width or abs(s-c2) < width):
            continue
        values = []
        for j in range(p):
            raw_index = i+j*N
            theta_numerator = 2*raw_index+1
            f2 = real_sq(scores,theta_numerator/Den)
            values.append(f2*f2)
            if 9 < f2 < 36 and deep_safe(theta_numerator,Den):
                kept[raw_index] = f2*f2
                J[i] += f2*f2/p
        oracle_K = fsum(w*cos(TAU*g*float(s)) for g,w in v.items())
        assert isclose(fsum(values)/p,oracle_K,rel_tol=2e-10)
        assert J[i] <= oracle_K+1e-8
    assert 0 < len(kept) < p*N
    corr = cyclic_corr(J)
    h = corr[::N//q]
    assert all(hh >= -1e-10 for hh in h)
    assert h[0] <= W
    assert min(h) < 1e-11 and max(h)>0

    taboo = rich_menu(A,p,q)
    assert len(taboo) == 155 and 0 in taboo
    print(f"p={p}, q={q}, true frozen physical dyad samples={len(kept)}, "
          f"taboo={len(taboo)}; exact b²={b*b}, full off-self={sum(full.values())}, "
          f"proper={sum(proper.values())}")
    for label, z2 in (("full-minus-self",full),("proper-only",proper)):
        gamma, folded, diagonal = verify_product(J,h,z2,q)
        assert folded>0 and folded>diagonal+1e-10
        # Nontrivial compatibility: some positive ledger frequencies have
        # no angular overlap in this very same frozen mask.
        assert any(a not in taboo and gamma[a]>1 and abs(h[a])<1e-9 for a in range(q))
        winner = max((a for a in range(q) if a not in taboo and a%p),key=lambda a:h[a]*gamma[a])
        assert h[winner] > 0 and gamma[winner] > 0
        weight = []
        counts = []
        pairs = []
        for j in range(p):
            off = winner*N//q+j*N
            sh = [(i, (i+off)%(p*N)) for i in kept if (i+off)%(p*N) in kept]
            counts.append(len(sh)/(p*N))
            weight.append(fsum(kept[i]*kept[k] for i,k in sh)/(p*N))
            pairs.append(sh[0] if sh else None)
        assert isclose(fsum(weight)/p,h[winner],rel_tol=1e-8,abs_tol=1e-8)
        best = max(range(p),key=counts.__getitem__)
        assert counts[best] >= h[winner]/6**8-1e-10 and pairs[best] is not None
        i,k = pairs[best]
        assert all(deep_safe(2*z+1,Den) and 9<real_sq(scores,(2*z+1)/Den)<36 for z in (i,k))
        assert ((k-i)%(p*N)) == (winner*N//q+best*N)%(p*N)
        print(f"  {label}: same a={winner}, h={h[winner]:.8f}, gamma={gamma[winner]:.8f}, "
              f"folded product={folded:.8f}>kept={diagonal:.8f}, "
              f"r={best} physical shift, actual midpoint overlap={counts[best]:.9f}")

    verify_physical_three_factor(A,p,q,N,kept,h,taboo,v,full,proper)


def verify_physical_three_factor(A, p, q, N, kept, h, taboo, v, full, proper):
    """No selection of separate lifts inside the winning numerator class."""
    assert N % q == 0
    raw_size=p*N
    step=N//q
    physical_size=p*q
    # Direct physical sample-pair differences at exactly admissible grid shifts.
    by_remainder=defaultdict(list)
    for i,w in kept.items():
        by_remainder[i%step].append((i,w))
    accum=Counter()
    for row in by_remainder.values():
        for i,u in row:
            for j,vv in row:
                accum[((j-i)//step)%physical_size] += u*vv/raw_size
    by_group=Counter()
    for ell,H in accum.items():
        by_group[ell%q] += H
    for a in range(q):
        assert isclose(by_group[a]/p,h[a],rel_tol=1e-9,abs_tol=2e-8)

    raw_v, raw_proper=physical_ledgers(A,1)
    T=sum(vv*vv for vv in raw_v.values())
    W=sum(vv*vv for vv in v.values())
    exact_self=v[0]**2
    assert raw_v[0]**2 == exact_self
    absolute_native_full=gamma_values(full,q)
    absolute_native_proper=gamma_values(proper,q)
    g_fourth=Counter()
    candidates=[]
    scores=tuple(map(cubic,A))
    for ell,H in accum.items():
        d=Fraction(ell,physical_size)
        a=ell%q
        G=absolute_native_full[a]+exact_self
        F8=real_sq(scores,float(d))**4
        g_fourth[a] += (H*G*F8)**4
        if not (a and a not in taboo and a%p and absolute_native_full[a]>0
                and absolute_native_proper[a]>0):
            continue
        native_phase_direct=fsum(vv*cos(TAU*((t*ell)%physical_size)/physical_size)
                               for t,vv in ((p*g,z*z) for g,z in v.items()))
        assert isclose(native_phase_direct,G,rel_tol=1e-12)
        true_full=fsum(vv*vv*cos(TAU*((t*ell)%physical_size)/physical_size)
                       for t,vv in raw_v.items())
        assert true_full + 1e-6 >= H
        true_proper=fsum(vv*cos(TAU*((t*ell)%physical_size)/physical_size)
                         for t,vv in raw_proper.items())
        if true_proper>0 and true_full>exact_self and deep_safe(ell,physical_size):
            candidates.append((H*absolute_native_proper[a]*F8,ell,H,
                               absolute_native_full[a],absolute_native_proper[a],
                               F8,true_full-exact_self,true_proper))
    # Every actual forbidden quotient group is charged by one H' integral:
    # sum_lift (H' Gamma |F|^8)^4 <= (T W n^8)^4 p W/T.
    max_charge=(T*W*len(A)**8)**4*p*W/T
    assert max(g_fourth.values()) <= max_charge*(1+1e-9)
    assert candidates, "there must be a literal single-lift witness for all finite checks"
    _,ell,H,GN,GP,F8,full_phys,prop_phys=max(candidates)
    off=ell*step
    sample=next((i,(i+off)%raw_size) for i in kept if (i+off)%raw_size in kept)
    assert ((sample[1]-sample[0])%raw_size)==off
    assert all(deep_safe(2*z+1,2*raw_size) for z in sample)
    assert all(9<real_sq(scores,(2*z+1)/(2*raw_size))<36 for z in sample)
    print(f"single original lift ell={ell}, a={ell%q}, H_phys={H:.7f}, "
          f"|F(d)|^8={F8:.4f}, p-marked full/proper={GN:.7f}/{GP:.7f}, "
          f"unmasked physical full/proper={full_phys:.7f}/{prop_phys:.7f}, "
          f"{len(by_group)} grouped H identities; no extra p multiplier per group")


def holder_fixture():
    # Genuine 4+4 Prouhet pair, inherited under arbitrary translation:
    # +/-1,+/-8 and +/-4,+/-7 agree in moments 1,2,3.
    A = tuple(1+3*(1+y) for y in (-8,-7,-4,-1,1,4,7,8))
    p = 3
    q = 81
    v, proper = physical_ledgers(A,p)
    assert proper, "full Holder calibration must also contain real proper cubic octets"
    scores = tuple(map(cubic,A))
    b = v[0]
    W = fsum(z*z for z in v.values())
    native_scores = [(s-scores[0])//p for s in scores]
    assert all((s-scores[0]) % p == 0 for s in scores)
    max_g = max(map(abs,v))
    N = q*(2*max_g//q+3)
    U = sum(w for g,w in v.items() if g)
    K = []
    J = []
    for i in range(N):
        s = (i+.5)/N
        f2 = real_sq(native_scores,s)
        keep = f2>6.25 and abs(s-.125)>.005
        K.append(f2*f2)
        J.append(K[-1] if keep else 0.)
        if i % 419 == 0:
            assert all(isclose(f2,real_sq(scores,(s+j)/p),abs_tol=1e-7)
                       for j in range(p))
    assert isclose(fsum(z*z for z in K)/N,W,rel_tol=1e-9)
    Wj = fsum(z*z for z in J)/N
    assert b*b < Wj <= W+1e-6
    cross = fsum(k*j for k,j in zip(K,J))/N-b*fsum(J)/N
    assert cross >= Wj-b*b-1e-6 and cross>0
    # <K,J>-bEJ equals the sum over actual nonzero coefficients; use
    # a single zero-padded convolution only for a sampled product sanity
    # check in the other fixture, not an unbounded alias claim here.
    print(f"same true p-lift calibration: b²={b*b}, W={W:.0f}, W_J={Wj:.1f}, "
          f"positive centered Fourier input={cross:.1f}, proper count={sum(proper.values())}")

def genuine_distinct_prime_tree():
    # This is a finite witness for the path/rational conventions, not an
    # independent-set theorem on this small, non-excess sample.
    A = (1,2,3,5,8,10,11,12)
    scores = tuple(map(cubic,A))
    p1,p2 = 3,101
    q1,q2 = p1*p1,p2*p2
    _,z1 = physical_ledgers(A,p1)
    _,z2 = physical_ledgers(A,p2)
    a1 = (3,6)
    a2 = (3967,q2-3967)
    assert all(sum(w*cos(TAU*a*g/q1) for g,w in z1.items())>60 for a in a1)
    assert all(sum(w*cos(TAU*a*g/q2) for g,w in z2.items())>60 for a in a2)
    assert not set(a2)&rich_menu(A,p2,q2)
    assert not set(a1)&rich_menu(A,p1,q1)

    def valid(x):
        return deep_safe(x.numerator,x.denominator) and 4<real_sq(scores,float(x))<16

    def first_step(theta, a, p):
        q=p*p
        for r in range(p):
            x=(theta+Fraction(a+r*q,p*q))%1
            if valid(x):
                yield x,r

    answer=None
    for k in range(2048):
        root=Fraction(2*k+1,4096)
        if not valid(root):
            continue
        candidate=[]
        for aa in a1:
            row=None
            for x,r1 in first_step(root,aa,p1):
                leaves=[next(first_step(x,a,p2),None) for a in a2]
                if all(y is not None for y in leaves):
                    row=(x,r1,leaves)
                    break
            if row is None:
                break
            candidate.append(row)
        if len(candidate)==2:
            answer=(root,candidate)
            break
    assert answer is not None
    root,candidate=answer
    vertices={root}
    for aa,(x,r1,leaves) in zip(a1,candidate):
        assert valid(x) and x not in vertices
        assert (x-root)%1 == Fraction(aa+r1*q1,p1*q1)
        vertices.add(x)
        for a,(y,r2) in zip(a2,leaves):
            assert valid(y) and y not in vertices
            assert (y-x)%1 == Fraction(a+r2*q2,p2*q2)
            # The ordered native numerator and physical lift of BOTH
            # distinct primes can be recovered from the final real angle.
            mod1,mod2 = p1*q1,p2*q2
            total = (y-root)%1 * mod1*mod2
            assert total.denominator == 1
            assert total.numerator*pow(mod2,-1,mod1)%mod1 == aa+r1*q1
            assert total.numerator*pow(mod1,-1,mod2)%mod2 == a+r2*q2
            vertices.add(y)
    assert len(vertices)==7
    print(f"true two-prime proper path witness: root {root}, 2 true middle + 4 distinct "
          "real leaves in one dyad/deep-cut complement; all ordered lift remainders recovered")

    # An exact same-p odd cycle: two +1/9 steps and one +7/9
    # all have the same positive numerator 3 modulo q1, but different
    # physical lifts. The test does not assert a fixed label in general.
    triangle=None
    for j in range(2048):
        t=Fraction(2*j+1,4096)
        vertices=[(t+Fraction(l,9)) % 1 for l in range(3)]
        if all(map(valid,vertices)):
            assert len(set(vertices))==3
            diffs=[(vertices[(l+1)%3]-vertices[l])%1 for l in range(3)]
            assert all((diff*p1*q1).denominator==1 and int(diff*p1*q1)%q1==3
                       for diff in diffs)
            assert all((p1*vertices[l]-p1*vertices[0])*q1 % 1==0 for l in range(3))
            triangle=vertices
            break
    assert triangle is not None
    print(f"true same-p short odd cycle: {triangle}, all three physical angle "
          "vertices in the same retained dyad and all three proper labels allowed")


if __name__ == "__main__":
    true_joint_fixture()
    holder_fixture()
    genuine_distinct_prime_tree()
    print("PASS: genuine simultaneous native numerator, true physical two-angle shift, and separate full/proper tests")
