"""Exact sparse cubic secants, with only genuine score equalities."""
from collections import Counter
from fractions import Fraction
from itertools import combinations, product
from math import isqrt

ID = (0, 1, 2, 3)
SWAP12 = (1, 0, 2, 3)
SWAP13 = (2, 1, 0, 3)
PERMS = ID, SWAP12, SWAP13


def move(p, s):
    return tuple(p[i] for i in s)


def f(x, b):
    return x**3 + b*x


def score(p, b):
    return sum(f(x, b) for x in p)


def beta(p, b):
    return f(p[0], b) + f(p[1], b)


def gate(p):
    u, v = sum(p[:3]), p[3]
    return (p[0]-p[1])*(p[0]-p[2])*v*(u**3+v**3)*(u**3+9*v**3)


def source_cell_gate(x):
    a,b,c,d = x
    return ((a**3+b**3)*(c**3+d**3)
            *((a*d)**3-(b*c)**3)*((a*c)**3-(b*d)**3))


def pole(p, q):
    return sum((y-x)**3 for x,y in zip(p,q))


def pole_fixed_level(p,q,b):
    return (-3*sum(x*y*y for x,y in zip(p,q))
            + sum((3*x*x-b)*y for x,y in zip(p,q)) + b*sum(p))


def actual_parameter(p, q):
    a = pole(p,q)
    if not a:
        return None
    b = 3*sum(x*(y-x)**2 for x,y in zip(p,q))
    value = Fraction(-a-b,a)
    return None if value in (0,1) else value


def mod_parameter(p, q, ell):
    a = pole(p,q) % ell
    if not a:
        return None
    b = 3*sum(x*(y-x)**2 for x,y in zip(p,q)) % ell
    value = (-a-b)*pow(a,-1,ell) % ell
    return None if value in (0,1) else value


def verified_cubic_intersection(p, q, b, c, r):
    assert score(p,b) == score(q,b) == c
    assert score(tuple(x+r*(y-x) for x,y in zip(p,q)),b) == c
    assert pole(p,q) == pole_fixed_level(p,q,b)
    h = 1/r-1
    check = (sum(x*y*y + (h*x*x+Fraction(b,3)*(h+2))*y
                 for x,y in zip(p,q))
             + Fraction(b,3)*(2*h+1)*sum(p) - (1+h)*c)
    assert check == 0


def spread_primes(a):
    n = abs(a)
    out = []
    for d in range(2,isqrt(n)+1):
        if d*d > n:
            break
        if n%d == 0:
            out.append(d)
            while n%d == 0:
                n //= d
    if n > 1:
        out.append(n)
    return out


def bin_good(c,t,b,ell):
    s = c-t
    return (c*t*s*(t-s)*(t+s)*
            (27*t*t+16*b**3)*(27*s*s+16*b**3))%ell != 0


def fixture(b):
    bin = {}
    for x in combinations(range(1,46),4):
        c0 = score(x,b)
        for y in bin.get(c0,()):
            if len(set(x+y)) != 8:
                continue
            for i,j in combinations(range(4),2):
                top = (x[i],x[j])
                bottom = tuple(-x[k] for k in range(4) if k not in (i,j))
                for k,l in combinations(range(4),2):
                    p = top + (-y[k],-y[l])
                    q = tuple(y[m] for m in range(4) if m not in (k,l)) + bottom
                    c = score(p,b)
                    assert c == score(q,b)
                    if not c or not gate(p):
                        continue
                    sources = [move(p,s) for s in PERMS]
                    ratios = [actual_parameter(s,q) for s in sources]
                    if any(r is None for r in ratios):
                        continue
                    lag = beta(p,b)-beta(q,b)
                    if not lag:
                        continue
                    for ell in spread_primes(lag):
                        if not 11 <= ell <= 197 or not gate(p)%ell:
                            continue
                        if not bin_good(c,beta(p,b),b,ell):
                            continue
                        if any(source_cell_gate(s)%ell==0 for s in sources):
                            continue
                        if beta(sources[-1],b)%ell == beta(p,b)%ell:
                            continue
                        if all(mod_parameter(s,q,ell) is not None for s in sources):
                            return p,q,c,ell,ratios
        bin.setdefault(c0,[]).append(x)
    raise AssertionError(f"no physical fixture for {b=}")


def codomain(p, b, ell):
    # Enumerate the entire scalar level, emphatically not the two-score cell.
    p = tuple(x%ell for x in p)
    c = score(p,b)%ell
    preimage = [[] for _ in range(ell)]
    for y in range(ell):
        preimage[f(y,b)%ell].append(y)
    sources = [move(p,s) for s in PERMS]
    h = Counter()
    t0 = 0
    for x1,x2,x3 in product(range(ell),repeat=3):
        for x4 in preimage[(c-f(x1,b)-f(x2,b)-f(x3,b))%ell]:
            q = x1,x2,x3,x4
            reads = []
            for a in sources:
                assert (pole(a,q)-pole_fixed_level(a,q,b))%ell == 0
                reads.append(mod_parameter(a,q,ell))
            if all(v is not None for v in reads):
                t0 += 1
                h[tuple(reads)] += 1
    assert max(h.values(),default=0)<=24
    return h,t0


def count_proportional_preimages(p, b, ell):
    # Crossed source model: apply (13) before measuring, and pull back
    # the two-block-proportional moved sources through the same swap.
    s = move(p,SWAP13)
    t, u = beta(p,b)%ell, (score(p,b)-beta(p,b))%ell
    assert source_cell_gate(s)%ell != 0
    # The actual two leading row vectors after pulling back (13):
    # row one: (s_2^3, s_3^3), row two: (s_1^3, s_4^3).
    d = (s[1]*s[3])**3-(s[0]*s[2])**3
    assert d%ell
    h = 0
    for a,k in product(range(ell),repeat=2):
        z = move((a*s[0],a*s[1],k*s[2],k*s[3]),SWAP13)
        if (beta(z,b)%ell,(score(z,b)-beta(z,b))%ell)==(t,u):
            h += 1
    assert 1 <= h <= 9
    return h


for b in (0,2):
    p,q,c,ell,real = fixture(b)
    assert len(set(map(abs,p+q)))==8
    assert (beta(p,b)-beta(q,b))%ell==0
    assert beta(move(p,SWAP13),b)%ell!=beta(q,b)%ell
    for s,r in zip(PERMS,real):
        a = move(p,s)
        verified_cubic_intersection(a,q,b,c,r)
        k = mod_parameter(a,q,ell)
        assert k == (r.numerator*pow(r.denominator,-1,ell))%ell
    h = count_proportional_preimages(p,b,ell)
    fresh = next(k for k in (7,11,13,17,19,23,29,31,37,41,43,47)
                 if k != ell and gate(p)%k
                 and (beta(p,b)-beta(q,b))%k
                 and all(mod_parameter(move(p,s),q,k) is not None for s in PERMS))
    words,mass = codomain(p,b,fresh)
    true_word = tuple(mod_parameter(move(p,s),q,fresh) for s in PERMS)
    assert 1 <= words[true_word] <= 24
    print({"b":b,"source":p,"target":q,"true_level":c,
           "old_witness_prime":ell,"independent_nonmatching_prime":fresh,
           "ratios":[str(r) for r in real],
           "actual_triple_residue_fibre":words[true_word],
           "proportional_moved_sources":h, "scalar_level_words":mass})

total,largest,owners = 0,0,0
for ell,b in product((7,11,13,17,19,23),(-5,0,2)):
    for i in range(1,9):
        p = (i,2*i+1,3*i+3,4*i+2)
        if not gate(p)%ell:
            continue
        owners += 1
        words,mass = codomain(p,b,ell)
        total += mass
        largest = max(largest,max(words.values(),default=0))
assert owners >= 50 and total >= 10000
print({"accepted_sources":owners,"true_scalar_level_words":total,
       "largest_three_reading_fibre":largest})

# At a true deep p^3 offset, invert three actual readings without
# picking a new binary mark or counting an arbitrary raw lift.
from itertools import permutations

ALL_PERMS = tuple(permutations(ID))


def scalar_echelon(mat, q):
    x = [[v%q for v in row] for row in mat]
    pivots = []
    r = 0
    for j in range(len(x[0])):
        i = next((i for i in range(r,len(x)) if x[i][j]), None)
        if i is None:
            continue
        x[i],x[r] = x[r],x[i]
        w = pow(x[r][j],-1,q)
        x[r] = [w*y%q for y in x[r]]
        for k in range(len(x)):
            if k != r:
                w = x[k][j]
                x[k] = [(a-w*b)%q for a,b in zip(x[k],x[r])]
        pivots.append(j)
        r += 1
        if r==len(x):
            break
    return r,x,pivots


def target_gate_rows(z):
    w,x,y,v = z
    return [
        [y+v,y+v,w+x,w+x],
        [x+v,w+y,x+v,w+y],
        [x+y,w+v,w+v,x+y],
        [2*w*(y-v),-2*x*(y-v),-(w*w-x*x),w*w-x*x],
    ]


def deep_example(b):
    bin = {}
    for x in combinations(range(1,43),4):
        c0 = score(x,b)
        for y in bin.get(c0,()):
            if len(set(x+y)) != 8:
                continue
            for i,j in combinations(range(4),2):
                for k,l in combinations(range(4),2):
                    p = (x[i],x[j],-y[k],-y[l])
                    q = tuple(y[m] for m in range(4) if m not in (k,l)) + tuple(-x[m] for m in range(4) if m not in (i,j))
                    c = score(p,b)
                    if not c or not sum(p):
                        continue
                    assert c == score(q,b)
                    if not (lag := beta(p,b)-beta(q,b)):
                        continue
                    ss = [move(p,s) for s in ALL_PERMS]
                    for ell in spread_primes(lag):
                        if not 23<=ell<=401 or not sum(p)%ell or not bin_good(c,beta(p,b),b,ell):
                            continue
                        if len({u%ell for u in p})!=4 or len({u%ell for u in q})!=4:
                            continue
                        if scalar_echelon(target_gate_rows(q),ell)[0] != 4:
                            continue
                        if not all(mod_parameter(s,q,ell) is not None for s in ss):
                            continue
                        return p,q,c,ell,ss
        bin.setdefault(c0,[]).append(x)
    raise AssertionError(f"no deep fixture for {b=}")


def modular_fraction(x,m):
    return x.numerator*pow(x.denominator,-1,m)%m


def jac_row(s,t,b,h,p):
    k = (b*pow(3,-1,p)*(h+2))%p
    return [(2*x*y+h*x*x+k)%p for x,y in zip(s,t)]


def level_residual(a,h,z,b,c,m):
    g = pow(3,-1,m)
    return (sum(x*y*y+(h*x*x+b*g*(h+2))*y for x,y in zip(a,z))
            + b*g*(2*h+1)*sum(a)-(h+1)*c)%m


for b in (0,2):
    p,q,c,ell,ss = deep_example(b)
    assert (beta(p,b)-beta(q,b))%ell==0
    hh = [1/actual_parameter(s,q)-1 for s in ss]
    grad = [3*x*x+b for x in q]
    assert any(x%ell for x in grad)
    jr = [jac_row(s,q,b,modular_fraction(h,ell),ell) for s,h in zip(ss,hh)]
    assert scalar_echelon(jr,ell)[0]==4
    for ids in combinations(range(len(ss)),3):
        J = [grad]+[jr[i] for i in ids]
        if scalar_echelon(J,ell)[0]==4:
            break
    else:
        raise AssertionError("no actual three-reading frame")
    m = ell**3
    lift = [v%ell for v in q]
    for j in (1,2):
        r = ell**j
        err = [(score(lift,b)-c)%m]
        err += [level_residual(ss[i],modular_fraction(hh[i],m),lift,b,c,m) for i in ids]
        assert all(e%r==0 for e in err)
        _,res,pivs = scalar_echelon([row+[-e//r] for row,e in zip(J,err)],ell)
        assert pivs == [0,1,2,3]
        lift = [a+r*row[-1] for a,row in zip(lift,res)]
        assert lift == [v%(r*ell) for v in q]
    assert (score(lift,b)-c)%m==0
    assert all(level_residual(ss[i],modular_fraction(hh[i],m),lift,b,c,m)==0 for i in ids)
    print({"b":b,"deep_same_native_p":ell,"source":p,"target":q,
           "read_frame":[ALL_PERMS[i] for i in ids],
           "h_mod_p_cubed":[modular_fraction(hh[i],m) for i in ids],
           "target_mod_p_cubed":lift})


def kernel_det_is_unit(t,p):
    def row(v):
        def r(i,j):
            return (v[i]-v[j])*pow((t[i]-t[j])%p,-1,p)%p
        return ((t[0]**2-t[1]**2)*r(2,3)+(t[1]**2-t[2]**2)*r(0,3)
                -(t[0]**2-t[2]**2)*r(1,3),
                (t[0]**2-t[1]**2)*r(2,3)+(t[1]**2-t[3]**2)*r(0,2)
                -(t[0]**2-t[3]**2)*r(1,2))
    a,b = row([0,1,0,0])
    c,d = row([0,0,1,0])
    return (a*d-b*c)%p!=0


def coded_targets(x,b,p):
    up = [move(x,s) for s in ALL_PERMS]
    c = score(x,b)%p
    pre = [[] for _ in range(p)]
    for y in range(p):
        pre[f(y,b)%p].append(y)
    for x1,x2,x3 in product(range(p),repeat=3):
        if len({x1,x2,x3})!=3:
            continue
        for x4 in pre[(c-f(x1,b)-f(x2,b)-f(x3,b))%p]:
            q = (x1,x2,x3,x4)
            if len(set(q))!=4 or not kernel_det_is_unit(q,p):
                continue
            data = [mod_parameter(a,q,p) for a in up]
            if all(v is not None for v in data):
                yield tuple((pow(r,-1,p)-1)%p for r in data),q


coded_total, distances = 0, []
for b,p in product((0,2),(17,19,23,29)):
    x = (1,3,6,10)
    assert sum(x)%p and len({(a+k)%p for a,k in combinations(x,2)})==6
    forms = list(coded_targets(x,b,p))
    coded_total += len(forms)
    for offset in (0,4,13,20):
        projected = set()
        for a,_ in forms:
            token = a[:offset]+a[offset+4:]
            assert token not in projected
            projected.add(token)
    shortest = min((sum(v!=w for v,w in zip(a,k))
                    for (a,_),(k,_) in combinations(forms[:100],2)),
                   default=24)
    assert shortest>=5
    distances.append(shortest)
assert coded_total>100
print({"gated_coded_targets":coded_total,
       "minimum_sample_distance":min(distances)})


def solve_local(J, rhs, p, e):
    m = p**e
    A = [[u%m for u in r]+[v%m] for r,v in zip(J,rhs)]
    for j in range(4):
        k = next(k for k in range(j,4) if A[k][j]%p)
        A[j],A[k] = A[k],A[j]
        v = pow(A[j][j],-1,m)
        A[j] = [v*x%m for x in A[j]]
        for i in range(4):
            if i!=j:
                v = A[i][j]
                A[i] = [(x-v*y)%m for x,y in zip(A[i],A[j])]
    return [r[-1] for r in A]


def reference_on_same_level(t,b,p):
    for i,j,k,l in ((0,2,1,3),(0,3,1,2),(0,1,2,3)):
        u,v = t[i]**2-t[j]**2,t[k]**2-t[l]**2
        if not v%p:
            continue
        z = (-u*pow(v%p,-1,p))%p
        for z0 in (z,z+p,z+2*p):
            direction = [0]*4
            direction[i],direction[j],direction[k],direction[l] = 1,-1,z0,-z0
            A = sum((3*x*x+b)*d for x,d in zip(t,direction))
            B = 3*sum(x*d*d for x,d in zip(t,direction))
            if not B%p or not A or A%p or not A%(p*p):
                continue
            ref = tuple(Fraction(u)-Fraction(A,B)*v for u,v in zip(t,direction))
            assert score(ref,b)==score(t,b)
            assert all(modular_fraction(x,p)==y%p for x,y in zip(ref,t))
            assert any(modular_fraction(x,p*p)!=y%(p*p) for x,y in zip(ref,t))
            return ref
    raise AssertionError("no distinct exact-rational reference on this gate")


for b in (0,2):
    p,q,c,ell,ss = deep_example(b)
    ref = reference_on_same_level(q,b,ell)
    m = ell**3
    a = [modular_fraction(x,m) for x in ref]
    hh = [1/actual_parameter(s,q)-1 for s in ss]
    h0 = [1/actual_parameter(s,ref)-1 for s in ss]
    assert all(modular_fraction(v-w,ell)==0 for v,w in zip(hh,h0))
    grad = [3*x*x+b for x in a]
    for ids in combinations(range(len(ss)),3):
        J0 = [grad]+[jac_row(ss[i],a,b,modular_fraction(h0[i],m),m) for i in ids]
        if scalar_echelon(J0,ell)[0]==4:
            break
    else:
        raise AssertionError("no chart at rational reference")
    z = [modular_fraction(hh[i]-h0[i],m)//ell for i in ids]
    assert any(v%ell for v in z)
    K0 = pow(3,-1,m)
    E = [sum(x*x*y for x,y in zip(ss[i],a))+b*K0*(sum(a)+2*sum(ss[i]))-c for i in ids]
    w = solve_local(J0,[0]+[-v*y for v,y in zip(E,z)],ell,2)
    curv = [3*sum(x*y*y for x,y in zip(a,w))]
    curv += [sum(x*y*y for x,y in zip(ss[i],w))+
             v*sum((x*x+b*K0)*y for x,y in zip(ss[i],w)) for i,v in zip(ids,z)]
    d2 = solve_local(J0,[-v for v in curv],ell,1)
    assert [(x+ell*y+ell*ell*j)%m for x,y,j in zip(a,w,d2)] == [x%m for x in q]
    for i in range(4):
        phase_resid = ell*grad[i]*w[i]+ell*ell*(grad[i]*d2[i]+3*a[i]*w[i]*w[i])
        assert phase_resid%m == (f(q[i],b)-f(a[i],b))%m
    print({"b":b,"taylor_same_native_p":ell,"reference":[str(x) for x in ref],
           "actual_target":q,"h_deep_increments":z,"quadratic_corrections":d2})
