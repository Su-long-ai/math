"""Check exact two-digit filtering on literal integer roots, not generated residues."""
from collections import Counter, defaultdict
from itertools import product
from math import tau
from cmath import exp


def phase(r, q):
    return exp(1j * tau * (r % q) / q)


def score(x, k):
    return x**3 + k*x


def swap(P, Q):
    x, a = P
    y, b = Q
    return 3 * (x - a) * (y - b) * (x + a - y - b)


def regular(P, Q, p, k):
    x, a = P
    y, b = Q
    u, r = x + a, x - a
    v, s = y + b, y - b
    t = score(x, k) + score(a, k)
    t2 = score(y, k) + score(b, k)
    assert (t - t2) % (p*p) == 0
    J = (3*v*v + 3*s*s + 4*k)*(u-v) + 6*v*s*s
    return all(v0 % p for v0 in (t, r, s, u-v, J, b*b-u*b+u*u+k))


def exercise(p, k):
    q, D = p*p, p**4
    # Vary high digits and sign while retaining genuinely distinct residues mod p^2.
    X = [j + q*((13*j*j + j) % 41 - 20) for j in range(-9, 10)]
    assert len(X) == len({x % q for x in X})
    heads = defaultdict(list)
    head_score = {}
    for P in product(X, repeat=2):
        s = sum(score(x, k) for x in P)
        heads[s % q].append(P)
        head_score[P] = s
    scores = Counter(head_score.values())
    native = defaultdict(list)
    for P, s in head_score.items():
        for tail, tail_s in head_score.items():
            native[s + tail_s, s % q].append((P, tail))
    actual_words = Counter()
    signed_words = defaultdict(complex)
    for (z, mark), owners in native.items():
        for P, L in owners:
            for Q, R in owners:
                assert head_score[P]+head_score[L] == z == head_score[Q]+head_score[R]
                assert head_score[P] % q == mark == head_score[Q] % q
                actual_words[P, Q] += 1
                signed_words[P, Q] += phase(2*(head_score[R]-head_score[L]), 101)
    assert actual_words
    digits = (0, 1, p, p+1, q-1)
    filtered = dict.fromkeys(digits, 0j)
    reconstructed = dict.fromkeys(digits, 0j)
    kept = dropped = changed_good = 0
    for P, old_t in head_score.items():
        readings = {
            (swap(P, Q) % D, Q[0] % p)
            for Q in heads[old_t % q] if regular(P, Q, p, k)
        }
        lift = {(d % q, y): d for d, y in readings}
        assert len(lift) == len(readings)
        for Q in heads[old_t % q]:
            if regular(P, Q, p, k):
                assert (swap(P, Q) % D, Q[0] % p) in readings
        for b in digits:
            modes = [] if not readings else [
                (a, c, sum(phase(-a*d, D)*phase(-c*y, p)
                           for d, y in readings) / (D*p))
                for a in range(b, D, q) for c in range(p)
            ]
            for Q in heads[old_t % q]:
                d, y = swap(P, Q) % D, Q[0] % p
                target = lift.get((d % q, y))
                expected = 0j if target is None else phase(-b*((target-d)//q), q)/q
                if regular(P, Q, p, k):
                    assert target == d
                    assert abs(expected - 1/q) < 1e-12
                assert abs(expected) <= 1/q + 1e-12
                direct = sum(phase(-b*j, q)/q for j in range(q)
                             if ((d+j*q) % D, y) in readings)
                explicit = sum(w*phase(a*d, D)*phase(c*y, p) for a,c,w in modes)
                assert abs(direct-expected) < 1e-12
                assert abs(explicit-expected) < 1e-10
                filtered[b] += signed_words[P, Q]*direct
                reconstructed[b] += signed_words[P, Q]*explicit
                if b == 1:
                    if regular(P, Q, p, k):
                        kept += actual_words[P, Q]
                        changed_good += bool((swap(P, Q)//q) % q)
                    else:
                        dropped += actual_words[P, Q]
    assert all(abs(filtered[b]-reconstructed[b]) < 1e-6 for b in digits)
    assert sum(actual_words.values()) >= sum(v*v for v in scores.values())
    return kept, dropped, changed_good


counts = [exercise(p, k) for p, k in [(5, -2), (7, 5), (11, -3)]]
assert all(sum(row[i] for row in counts) > 0 for i in range(3)), counts
print("literal true-word counts (good, discarded, nontrivial upper digits):", counts)
print("PASS: primitive and imprimitive prescribed digits, exact lift and signed Fourier reconstruction")


def full_prescribed_tag_regression(p, q, depth, mark_power, k):
    # These literal roots deliberately have raw and old-score aliases.
    X = (-33, -22, -17, -9, -8, -3, 1, 2, 6, 7, 12, 19, 26, 34, 37)
    D, mark = p**depth, p**mark_power
    a, lam = D - 2, 2
    hscore = {P: sum(score(x, k) for x in P) for P in product(X, repeat=2)}
    cells = defaultdict(list)
    buckets = defaultdict(list)
    tag = lambda P: (P[0] % p, (P[0]+lam*P[1]) % q)
    for P, s in hscore.items():
        buckets[s % mark, *tag(P)].append(P)
        for tail, tail_s in hscore.items():
            cells[s + tail_s, s % mark].append((P, tail))
    assert any(len(v) > 1 for v in buckets.values())
    active = {k0: v[0] for k0, v in buckets.items() if len(v) == 1}
    assert active
    by_mark = defaultdict(dict)
    for (t, y, z), Q in active.items():
        by_mark[t][y, z] = Q
    signed = defaultdict(complex)
    native = Counter()
    for (z, t), owners in cells.items():
        for P, L in owners:
            for Q, R in owners:
                assert hscore[P] + hscore[L] == hscore[Q] + hscore[R] == z
                assert hscore[P] % mark == hscore[Q] % mark == t
                native[P, Q] += 1
                signed[P, Q] += phase(3*(hscore[R]-hscore[L]), 113)
    native_alias = sum(m for (P,Q), m in native.items()
                       if (hscore[Q] % mark,*tag(Q)) not in active)
    assert 0 < native_alias < sum(native.values())
    expected = actual = 0j
    for P, s in hscore.items():
        t = s % mark
        coeff = {(c,e): sum(phase(-a*swap(P,Q),D)*phase(-c*y,p)*phase(-e*z,q)
                           for (y,z),Q in by_mark[t].items())/(p*q)
                 for c in range(p) for e in range(q)}
        parseval = sum(abs(v)**2 for v in coeff.values())
        assert abs(parseval-len(by_mark[t])/(p*q)) < 1e-10
        for (tt,y,z), Qs in buckets.items():
            if tt != t:
                continue
            for Q in Qs:
                if not native[P,Q]:
                    continue
                reconstructed = sum(v*phase(c*y,p)*phase(e*z,q)
                                    for (c,e),v in coeff.items())
                got = reconstructed*phase(a*swap(P,Q), D)
                want = int((tt,y,z) in active)
                assert abs(got-want) < 1e-10
                actual += signed[P,Q]*got
                expected += signed[P,Q]*want
    assert abs(expected-actual) < 1e-6
    return len(active), native_alias, sum(native.values())


print("complete fixed numerator with unchanged signed words, old native and deep mark:",
      full_prescribed_tag_regression(5, 7, 4, 1, -2),
      full_prescribed_tag_regression(5, 7, 4, 2, -2))


def single_genuine_score_tag():
    prime, D, a = 11, 11**4, 11**4-2
    k, dnum, dden = -4, 2, 109
    X = [j + prime*((j*j+7*j) % 31) for j in range(-8, 10)]
    colors = defaultdict(list)
    loads = Counter()
    for x in X:
        s = score(x,k) % prime
        colors[loads[s]].append(x)
        loads[s] += 1
    U, V = colors[0], colors[1]
    assert len(U) > 3 and len(V) > 2
    assert len({score(x,k)%prime for x in U}) == len(U)
    assert len({score(x,k)%prime for x in V}) == len(V)
    hscores = {P: sum(score(x,k) for x in P) for P in product(U, repeat=2)}
    cells = defaultdict(list)
    htag = defaultdict(dict)
    for P,h in hscores.items():
        key = h % prime
        tag = score(P[0],k)%prime
        assert tag not in htag[key]
        htag[key][tag] = P
        for tail in product(V, repeat=2):
            w = sum(score(x,k) for x in tail)
            cells[h+w,key].append((P,w))
    own = defaultdict(dict)
    for P,h in hscores.items():
        ts = htag[h%prime]
        own[P] = {c: sum(phase(-a*swap(P,Q),D)*phase(-c*w,prime)
                         for w,Q in ts.items())/prime for c in range(prime)}
        assert abs(sum(abs(v)**2 for v in own[P].values())-len(ts)/prime) < 1e-10
    total = reconstructed = 0j
    true_words = offdiag = 0
    for (z,t), row in cells.items():
        for P, L in row:
            for Q, R in row:
                assert hscores[P]+L == hscores[Q]+R == z
                assert hscores[P]%prime == hscores[Q]%prime == t
                phi = phase(dnum*(R-L),dden)
                w = score(Q[0],k)%prime
                inp = sum(val*phase(c*w,prime) for c,val in own[P].items())
                leg = inp*phase(a*swap(P,Q),D)
                assert abs(leg-1) < 1e-10
                total += phi
                reconstructed += phi*leg
                true_words += 1
                offdiag += (P != Q)
    assert true_words > 0 and offdiag > 0
    assert abs(reconstructed-total) < 1e-8
    return len(U), len(V), true_words, offdiag


print("one literal score tag, two distinct actual colors:", single_genuine_score_tag())
