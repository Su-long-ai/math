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



def progression_norm_check():
    from fractions import Fraction
    p=11
    # One actual nontrivial four-row fixture. The fitted cubic is
    # fixed inside the fixture, not a claim on arbitrary f.
    a,b,c0,e,r,t0,u,c = 1,-631,5,17,0,0,2,1
    f=lambda x:a*x**3+b*x*x+c0*x+e
    t=[t0+u*j+p*c*comb(j,2) for j in range(4)]
    x=[r+p*v for v in t]
    bz=3*a*x[0]+b
    assert bz%p and u%p and diff([f(y) for y in x])==0
    assert [v%p for v in t] == [0,2,4,6]
    v=4*u+13*p*c
    z=105*a*p*p*c-8*bz
    assert z*z-105*(a*p*v)**2==64*bz*bz != 0

    checked=0
    for u,c,t0 in product(range(-3,4),range(-3,4),range(4)):
        t=[t0+u*j+p*c*comb(j,2) for j in range(4)]
        x=[r+p*v for v in t]
        bz=3*a*x[0]+b
        coeff=2*bz*c+a*(2*u*u+13*u*p*c+8*p*p*c*c)
        assert diff([f(y) for y in x])==3*p**3*(u+p*c)*coeff
        y=4*u+13*p*c
        lhs=(105*a*p*p*c-8*bz)**2-105*(a*p*y)**2-64*bz*bz
        assert lhs==-840*a*p*p*coeff
        checked+=1

    return checked


def ladder_checks():
    from fractions import Fraction
    p=101
    a,b,c0,e=1,-3,2,5
    f=lambda x:a*x**3+b*x*x+c0*x+e
    dd=2*p*p
    common=set()
    for w in range(-8,9,2):
        middle_t=-w-p*w*w//4
        z=p*middle_t
        ww=p*(2+p*w)
        x=[z+(dd-ww)//2,z,z+(dd+ww)//2]
        assert x[0]-2*z+x[2]==dd and x[2]-x[0]==ww
        assert [(v//p)%p for v in x]==[(middle_t+j)%p for j in (-1,0,1)]
        ff=diff([f(y) for y in x])
        cc=4*dd*(3*a*c0-b*b)+3*a*a*dd**3
        yy=6*a*z+3*a*dd+2*b
        assert yy%p
        assert 12*a*ff-cc==yy*(3*a*(ww*ww-dd*dd)+dd*yy)==0
        assert 3*a*ww*ww+2*(3*a*z+b)*dd==0
        assert Fraction(middle_t) == -w-Fraction(p*w*w,4)
        common.add(ff)
    assert len(common)==1
    v=[Fraction(0),Fraction(-1),Fraction(-1,4)]
    def mul(x,y):
        res=[Fraction(0)]*(len(x)+len(y)-1)
        for i,bx in enumerate(x):
            for j,by in enumerate(y):
                res[i+j]+=bx*by
        return res
    cube=mul(v,mul(v,v))
    sq=mul(v,v)
    coeff=[a*cube[j]+(b*sq[j] if j<len(sq) else 0)
           for j in range(3,7)]
    assert all(x.numerator%p and x.denominator%p for x in coeff)
    exact0=[coeff[0].numerator*pow(coeff[0].denominator,-1,p)%p,
            coeff[1].numerator*pow(coeff[1].denominator,-1,p)%p]
    assert exact0==[-20*pow(2**3,-1,p)%p, -15*pow(2*2**3,-1,p)%p]
    return 9, [str(v) for v in coeff]

if __name__ == "__main__":
    p=101
    dims = [kneser_check(h,p) for h in (1,2)]
    degrees = [actual_cube(h,p) for h in (1,2,3)]
    rows = [short_progression(h,p) for h in (1,2,3,4)]
    print(dict(integer_norm_fixture_and_general_4AP_expansion=progression_norm_check(),
               exceptional_ladder_zero_fixture_and_p_units=ladder_checks(),
               kneser_exact_matrix_ranks_and_filtration_checks=dims,
               genuine_p_adic_fourth_constants=degrees,
               short_progression_real_checks=rows))
