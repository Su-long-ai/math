# Exhaustive physical finite-field regression for the joint moment-secant /
# literal B09 map on fixed-increment transition pairs.
#
# Verifies full product image for p=11 and p=13:
#   (s(E,F), H_B09(E,F)) = F_p x F_p^*
#
# Pure cube P(x)=x^3, fixed transition increment D=1.

from collections import defaultdict

def inv(a, p):
    a %= p
    if a == 0:
        raise ZeroDivisionError
    return pow(a, -1, p)

def P(x, p):
    return x**3 % p

def Q2(x, y, p):
    return (x*x + x*y + y*y) % p

def chord_score(c, p):
    x, y = c
    return (P(x, p) - P(y, p)) % p

def transition_moments(E, p):
    (x, y), (X, Y) = E
    m = ((X - Y) - (x - y)) % p
    Q = ((X*X - Y*Y) - (x*x - y*y)) % p
    if m == 0:
        return None
    return m, Q, Q * inv(m, p) % p

def phi(c, d, p):
    x, y = c
    z, w = d
    n1 = ((x-y)*Q2(z, w, p) - (z-w)*Q2(x, y, p)) % p
    n2 = (P(z, p) - P(x, p)) % p
    den = ((z-x)*Q2(w, y, p) - (w-y)*Q2(z, x, p)) % p
    if den == 0:
        return None
    out = n1 * n2 % p
    if out == 0:
        return 0
    return out * inv(den, p) % p

def b09_holonomy(E, F, p):
    a, b = E
    c, e = F
    vals = [
        phi(a, b, p),
        phi(c, e, p),
        phi(a, c, p),
        phi(b, e, p),
    ]
    if any(v is None or v == 0 for v in vals):
        return None
    return vals[0] * vals[1] % p * inv(vals[2], p) % p * inv(vals[3], p) % p

def run(p, D=1):
    chords = [
        (x, y)
        for x in range(p)
        for y in range(p)
        if x != y and chord_score((x, y), p) != 0
    ]

    by_score = defaultdict(list)
    for c in chords:
        by_score[chord_score(c, p)].append(c)

    transitions = []
    for a in chords:
        s0 = chord_score(a, p)
        for b in by_score[(s0 + D) % p]:
            if len(set(a + b)) < 4:
                continue
            mom = transition_moments((a, b), p)
            if mom is not None:
                transitions.append(((a, b), mom))

    joint = set()
    clean_pairs = 0
    hs_by_s = defaultdict(set)
    ss_by_h = defaultdict(set)
    representative = {}

    for E, mE in transitions:
        for F, mF in transitions:
            roots = E[0] + E[1] + F[0] + F[1]
            if len(set(roots)) < 8:
                continue

            a, q, rho = mE
            b, r, rho2 = mF
            if a == b:
                continue

            s = (rho - rho2) * inv(a - b, p) % p
            H = b09_holonomy(E, F, p)
            if H is None:
                continue

            clean_pairs += 1
            joint.add((s, H))
            hs_by_s[s].add(H)
            ss_by_h[H].add(s)
            representative.setdefault((s, H), (E, F))

    expected = {(s, h) for s in range(p) for h in range(1, p)}
    assert joint == expected
    assert all(len(hs_by_s[s]) == p - 1 for s in range(p))
    assert all(len(ss_by_h[h]) == p for h in range(1, p))
    assert len(representative) == p * (p - 1)

    print({
        "p": p,
        "D": D,
        "clean_transitions": len(transitions),
        "clean_transition_pairs": clean_pairs,
        "joint_image": len(joint),
        "expected_product": p * (p - 1),
        "full_product": True,
    })

for p in (11, 13):
    run(p)
