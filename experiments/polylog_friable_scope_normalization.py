"""Exact finite replay for two-sided normalization and local harmonic chains."""
from fractions import Fraction as F
from itertools import combinations, product


def quad(a, x):
    return sum(a[i][j]*x[i]*x[j] for i in range(len(x)) for j in range(len(x)))


def psd(a):
    """Fraction-free input, exact Schur complements over the rationals."""
    a = [list(map(F, row)) for row in a]
    for i in range(len(a)):
        assert a[i][i] >= 0
        if not a[i][i]:
            assert all(a[i][j] == 0 for j in range(i+1, len(a)))
            continue
        for j in range(i+1, len(a)):
            for k in range(i+1, len(a)):
                a[j][k] -= a[j][i]*a[i][k]/a[i][i]
    return True


def covariance_replay():
    mu = [F(1, 6), F(1, 3), F(1, 2)]
    kappa = F(2, 7)
    rows = [[(1-kappa)*mu[j]+kappa*(i == j) for j in range(3)] for i in range(3)]
    nu = [sum(mu[i]*rows[i][j] for i in range(3)) for j in range(3)]
    assert nu == mu
    c = [[sum(mu[i]*(rows[i][j]-nu[j])*(rows[i][k]-nu[k]) for i in range(3))
          for k in range(3)] for j in range(3)]
    atom = [[(nu[j] if j == k else 0)-nu[j]*nu[k] for k in range(3)]
            for j in range(3)]
    assert c == [[kappa*kappa*a for a in row] for row in atom]
    assert psd(atom)
    incidence = [{0, 1}, {1, 2}, {2, 3}]
    w = [1, 2, 1, 3]
    bank = list(product(range(4), (0, 1)))
    f = {j: sum(mu[i]*((j[0] in incidence[i]) == j[1]) for i in range(3))
         for j in bank}
    tests = 0
    for values in product((-1, 1), repeat=len(bank)):
        g = dict(zip(bank, values))
        centered = [[int((p in row) == b)-f[p, b] for p, b in bank]
                    for row in incidence]
        coeff = [F(w[p], 2*sum(w))*g[p, b] for p, b in bank]
        left = sum(mu[i]*sum(a*t for a, t in zip(coeff, centered[i]))**2
                   for i in range(3))
        right = sum(coeff[j]*coeff[k] *
                    sum(mu[i]*centered[i][j]*centered[i][k] for i in range(3))
                    for j in range(len(bank)) for k in range(len(bank)))
        assert left == right
        tests += 1
    return tests


def gram(positions, scopes, weights, primes):
    n = len(positions)
    result = [[F(0) for _ in positions] for _ in positions]
    for p in primes:
        cnt = sum(i in scopes[p] for i in positions)
        if cnt:
            v = [int(i in scopes[p])-F(cnt, n) for i in positions]
            for i in range(n):
                for j in range(n):
                    result[i][j] += weights[p]*v[i]*v[j]/cnt
    return result


def peel_replay():
    m = 40
    scopes = [{0}, {1}, {0, 2, 3, 4}, {2, 4, 6, 8, 10},
              set(range(10, 20)), {0, 1, 2, 3}]
    w = [F(1), F(1), F(1, 1024), F(1, 1024), F(1, 1024), F(1, 1024)]
    rare, freq = {0, 1}, {2, 3, 4, 5}
    eps = sum(w[p] for p in freq)
    eta = 64*eps
    whole = list(range(m))
    B = gram(whole, scopes, w, freq)
    assert psd([[eps*(i == j)-B[i][j] for j in whole] for i in whole])
    gone = set()
    rare_mass = sum(w[p]*len(scopes[p]) for p in rare)
    while True:
        dead = rare | {p for p in freq if 2*len(scopes[p] & gone) >= len(scopes[p])}
        r = [int(i in gone) for i in whole]
        assert len(gone) <= m//4
        assert sum(w[p]*len(scopes[p]) for p in dead-rare) <= 16*quad(B, r)
        keep = [i for i in whole if i not in gone]
        bad = [i for i in keep if sum(w[p] for p in dead if i in scopes[p]) > eta]
        if not bad:
            break
        gone.add(bad[0])
        assert eta*len(gone) <= rare_mass+16*eps*len(gone)
    assert gone == {0, 1} and 5 in dead
    C = gram(keep, scopes, w, dead)
    D = gram(keep, scopes, w, freq-dead)
    n = len(keep)
    assert psd([[eta*(i == j)-C[i][j] for j in range(n)] for i in range(n)])
    assert psd([[2*eps*(i == j)-D[i][j] for j in range(n)] for i in range(n)])


def complement_replay():
    whole = list(range(7))
    tests = 0
    for k in range(1, len(whole)):
        for subset in combinations(whole, k):
            scopes = [set(subset), set(whole)-set(subset)]
            b = gram(whole, scopes, [F(1), F(1)], (0, 1))
            a = gram(whole, scopes, [F(1), F(1)], (int(k > len(whole)/2),))
            assert psd([[x-y for x, y in zip(row, ref)] for row, ref in zip(b, a)])
            tests += 1
    return tests


def chains():
    tests = dense = 0
    for m in (20, 40, 80, 120, 160):
        for n in range(1, m//2+1):
            for r in range(1, m//20+1):
                for e in range(min(n//2, r)+1):
                    for h in range(r-e+1):
                        M, N, s = n-2*e, m-n-2*h, r-e-h
                        if s > min(M, N):
                            continue
                        # Squared chain coefficients; radicals are not needed.
                        pmf = [F(1)]
                        for j in range(s):
                            pmf.append(pmf[-1]*F((s-j)*(N-s+j+1), (j+1)*(M-j)))
                        pmf = [x/sum(pmf) for x in pmf]
                        ej = sum(t*j for j, t in enumerate(pmf))
                        assert ej == F(s*(N-s+1), M+N-2*s+2)
                        down = sum(t*j*(M-j+1) for j, t in enumerate(pmf))
                        assert down == sum(t*(s-j)*(N-s+j+1) for j, t in enumerate(pmf))
                        dev = sum(t*(e+j-F(n*r, m))**2 for j, t in enumerate(pmf))
                        if 8*(M-s+1) >= n:
                            assert 24*down >= n*s
                        else:
                            assert 25*dev >= n*s
                            dense += 1
                        tests += 1
    assert dense
    return tests, dense


if __name__ == '__main__':
    peel_replay()
    print(f'{covariance_replay()} bit tests, {complement_replay()} complementary '
          f'scopes, peeling passed; chains (all, dense): {chains()}')
