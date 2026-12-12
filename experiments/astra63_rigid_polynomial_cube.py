"""Exact bounded-degree algebra, not a search for a cubic proof."""
from itertools import combinations, product
from math import comb, factorial, prod


def mat_rank(rows, p):
    rows = [list(row) for row in rows]
    n = len(rows)
    piv = 0
    for j in range(n):
        a = next((i for i in range(piv, n) if rows[i][j] % p), None)
        if a is None:
            continue
        rows[piv], rows[a] = rows[a], rows[piv]
        base = rows[piv]
        inv = pow(base[j] % p, -1, p)
        for i in range(piv+1, n):
            row = rows[i]
            term = row[j]*inv % p
            if term:
                row[j:] = [(v-term*b) % p for v,b in zip(row[j:],base[j:])]
        piv += 1
    return piv


def kneser_check(h, p):
    k, d = 2*h, 5*h
    sets = [sum(1 << i for i in c) for c in combinations(range(d),k)]
    diag = [[int(a & b == 0) for b in sets] for a in sets]
    assert mat_rank(diag, p) == len(sets)
    relations=0
    for rr in range(k+1):
        for seed in combinations(range(d),rr):
            if rr > 1 and seed[-1] != d-1:
                continue
            m = sum(1 << i for i in seed)
            lam = comb(3*h-rr, 2*h-rr)
            assert lam % p
            for ii,a in enumerate(sets):
                lhs = sum(diag[ii][jj] for jj,b in enumerate(sets) if m & b == m)
                inc = sum((-1)**len(t) for j in range(rr+1) for t in combinations(seed,j)
                          if all(a >> v & 1 for v in t))
                assert lhs == lam*inc
                relations += 1
    return len(sets), relations


def diff(arr, k=None):
    if k is None:
        k=len(arr)-1
    return sum((-1)**(k-i)*comb(k,i)*arr[i] for i in range(k+1))


def cube_diff(fun, weights):
    n=len(weights)
    return sum((-1)**(n-sum(e))*fun(sum(ei*a for ei,a in zip(e,weights)))
               for e in product((0,1),repeat=n))


def make_model(h,p):
    # The coefficient chosen to pass the first obstruction, with a
    # genuine lower-order perturbation. It must fail the next one.
    a, b, r = 2, 1, 3
    br = 3*a*r + b
    c = -a * pow(2*br,-1,p)%p
    d4 = -5*a*a*pow(4*br,-1,p)%p
    pol = lambda x: 3*x**h + 2*x + 5
    lead = 5 if h == 1 else 3
    t = lambda x: pol(x)+p*(c*pol(x)**2+2*x+1)
    f = lambda x: a*x**3+b*x*x-5*x+17
    ff = lambda x: f(r+p*t(x))
    return pol,t,ff,d4,lead


def actual_cube(h,p):
    pol,t,ff,d4,lead = make_model(h,p)
    w = tuple((-1)**i*(i+1) for i in range(5*h))
    assert cube_diff(t,w[:3*h])==0
    three = cube_diff(ff,w[:3*h])
    assert three % (p**4) == 0
    four = cube_diff(ff,w[:4*h])
    expected = d4 * lead**4 * factorial(4*h) * prod(w[:4*h]) % p
    assert expected
    assert four//(p**4)%p == expected and four%(p**4)==0
    return expected


def short_progression(h,p):
    pol,t,ff,d4,_ = make_model(h,p)
    exceptional=[]
    ok=0
    order=3*h+1
    for step in (1,2,5):
        bad=0
        for a in range(p):
            xx=[a+step*j for j in range(order+1)]
            target=diff([pol(x)**4 for x in xx])%p
            if not target:
                bad+=1
                continue
            assert diff([t(x) for x in xx],2*h+1)==0
            true=diff([ff(x) for x in xx])
            assert true % (p**4)==0
            assert true//(p**4)%p == d4*target%p != 0
            ok+=1
        assert bad<=h-1
        exceptional.append(bad)
    return ok, exceptional


if __name__ == "__main__":
    p=101
    dims = [kneser_check(h,p) for h in (1,2)]
    degrees = [actual_cube(h,p) for h in (1,2,3)]
    rows = [short_progression(h,p) for h in (1,2,3,4)]
    print(dict(kneser_exact_matrix_ranks_and_filtration_checks=dims,
               genuine_p_adic_fourth_constants=degrees,
               short_progression_real_checks=rows))
