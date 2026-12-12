"""Exact finite checks of transitive CRT and raw-moment receivers.

Not evidence for an asymptotic supplier, PTE theorem, or scalar bound.
All loops and congruences use actual integer roots.
"""

from collections import defaultdict
from itertools import product
import cmath
import json


def val(c, x):
    a, b, c1, e = c
    return ((a * x + b) * x + c1) * x + e


def deriv(c, x):
    a, b, c1, _ = c
    return (3 * a * x + 2 * b) * x + c1


def cycles(c, n, p, q, need_one=True):
    rows, cols = defaultdict(list), defaultdict(list)
    values = {x: val(c, x) for x in range(1, n + 1)}
    for x in values:
        rows[x % p].append(x)
        cols[x % q].append(x)
    bins = defaultdict(dict)
    paths = matched = 0
    example = None
    for a in values:
        for b in cols[a % q]:
            if a % p == b % p:
                continue
            for c0 in rows[b % p]:
                if a % q == c0 % q:
                    continue
                for d in cols[c0 % q]:
                    if d % p in (a % p, b % p):
                        continue
                    paths += 1
                    s = values[a] - values[b] + values[c0] - values[d]
                    key = (a % p, d % p, s)
                    mask = (1 << (a % q)) | (1 << (c0 % q))
                    m1, m2 = a - b + c0 - d, a*a - b*b + c0*c0 - d*d
                    for old_mask, (t, t1, t2) in bins[key].items():
                        if not (old_mask & mask):
                            matched += 1
                            assert len(set(t + (a, b, c0, d))) == 8
                            assert (m1 - t1) % (p*q) == 0
                            assert (m2 - t2) % (p*q) == 0
                            if example is None:
                                example = (*t, a, b, c0, d)
                    bins[key].setdefault(mask, ((a, b, c0, d), m1, m2))
    if need_one:
        assert matched and example is not None
    if example is not None:
        a, b, c0, d, e, f, g, h = example
        pos, neg = (a, c0, f, h), (b, d, e, g)
        assert sum(values[x] for x in pos) == sum(values[x] for x in neg)
        # Along the joined walk: positve edges (a,c,f,h), negative (b,d,e,g).
        row, col = (2, 0, 3, 1), (0, 1, 2, 3)
        inv_col = {v: i for i, v in enumerate(col)}
        perm = [inv_col[row[i]] for i in range(4)]
        j, visited = 0, set()
        for _ in range(4):
            visited.add(j)
            j = perm[j]
        assert len(visited) == 4 and j == 0
        for i in range(4):
            assert (pos[i] - neg[row[i]]) % p == 0
            assert (pos[i] - neg[col[i]]) % q == 0
        ds = [sum(x**j for x in pos) - sum(x**j for x in neg) for j in (1, 2)]
        for h0, h1 in [(0, 1), (1, p*q), (p*q, 2*p*q), (-p*q, p*q)]:
            lhs = (sum(val(c, x+h0)-val(c, x+h1) for x in pos)
                   - sum(val(c, x+h0)-val(c, x+h1) for x in neg))
            rhs = (h0-h1) * (3*c[0]*ds[1] + (3*c[0]*(h0+h1)+2*c[1])*ds[0])
            assert lhs == rhs and lhs % ((h0-h1)*p*q) == 0
    return {"paths": paths, "sample_pair_count": matched, "example": example}


def arithmetic(c, extent):
    a, b, c1, e = c
    nonzero = exceptional = singular_both = 0
    for x, y, z in product(range(-extent, extent+1), repeat=3):
        if x == y or z == y:
            continue
        w, q = x-y+z, x*x-y*y+z*z
        d = val(c, x)-val(c, y)+val(c, z)
        q0 = q-w*w
        assert q0 == -2*(x-y)*(z-y) != 0
        assert q0*(3*a*(x+z)+2*b) == 2*(d-val(c,w))
        aa, bb = 2*(d-b*q-e), 2*(a*q+c1)
        assert 3*a*q0*y == aa + a*w**3 - (3*a*q+2*c1)*w
        assert (aa-bb*w) % q0 == 0
        rr = aa*aa - bb*bb*q
        assert rr % q0 == 0
        if rr:
            nonzero += 1
        elif bb:
            exceptional += 1
            assert aa % bb == 0
            w0 = aa//bb
            assert w0*w0 == q and val(c,w0) == d
            assert w != -w0 and bb % (w+w0) == 0
        else:
            singular_both += 1
            assert aa == 0 and 3*y == -w
            assert (x-z)**2 == 2*q-2*y*y
    return nonzero, exceptional, singular_both


def det_bareiss(mat):
    a = [row[:] for row in mat]
    piv, sign = 1, 1
    for i in range(len(a)-1):
        j = next((j for j in range(i,len(a)) if a[j][i]), None)
        if j is None:
            return 0
        if j != i:
            a[i],a[j] = a[j],a[i]
            sign = -sign
        for jj in range(i+1,len(a)):
            for kk in range(i+1,len(a)):
                v = a[jj][kk]*a[i][i] - a[jj][i]*a[i][kk]
                assert v % piv == 0
                a[jj][kk] = v//piv
            a[jj][i] = 0
        piv = a[i][i]
    return sign*a[-1][-1]


def local_determinants(c, p, depth):
    from itertools import combinations
    point = [11,22,34]
    assert len({x % p for x in point}) == 3
    target = sum(val(c, x) for x in point)
    r = 6
    required = depth * (r*(r-1)//2)
    done = 0
    for lead, lin in [(1,0),(1,3),(p,1)]:
        c0 = sum(lead*x*x-lin*x for x in point)
        a = [(2*lead*x-lin)%p for x in point]
        b = [deriv(c,x)%p for x in point]
        i,j = next((i,j) for i,j in combinations(range(3),2)
                         if (a[i]*b[j]-a[j]*b[i]) % p)
        free = 3-i-j
        inv = pow((a[i]*b[j]-a[j]*b[i]) % p,-1,p)
        matrix = []
        for k in range(r):
            x = list(point)
            x[free] += k * p**depth
            for exponent in range(1, required+1):
                mod = p**exponent
                A = sum(lead*z*z-lin*z for z in x)-c0
                B = sum(val(c,z) for z in x)-target
                assert A % mod == B % mod == 0
                a0,b0 = -A//mod,-B//mod
                x[i] += mod * ((a0*b[j]-b0*a[j])*inv % p)
                x[j] += mod * ((a[i]*b0-b[i]*a0)*inv % p)
            x0,x1,x2=x
            assert all((z-w) % p**depth == 0 for z,w in zip(x,point))
            assert (sum(lead*z*z-lin*z for z in x)-c0) % p**(required+1)==0
            assert (sum(val(c,z) for z in x)-target) % p**(required+1)==0
            matrix.append([1,x0,x1,x2,x0*x0,x0*x1])
        determinant=det_bareiss(matrix)
        assert determinant % (p**required)==0
        done += 1
    return done


def matmul(a,b):
    return [[sum(u*v for u,v in zip(row,col)) for col in zip(*b)] for row in a]


def adj(a):
    return [list(map(complex.conjugate, col)) for col in zip(*a)]


def trace(a):
    return sum(a[i][i] for i in range(len(a)))


def twirl():
    p,q=5,7
    def build(theta):
        a=[[0j for _ in range(q)] for _ in range(p)]
        for x in range(1,43):
            a[x%p][x%q]+=cmath.exp(2j*cmath.pi*theta*(x**3+2*x))
        b=matmul(a,adj(a))
        return matmul(b,b)
    c,d=build(.013),build(.013+.007)
    running=0j
    for s,t in product(range(p),repeat=2):
        z=[[cmath.exp(2j*cmath.pi*t*(i-j)/p)*d[(i-s)%p][(j-s)%p]
                for j in range(p)] for i in range(p)]
        tr=trace(matmul(c,z))
        assert tr.real>=-1e-8 and abs(tr.imag)<1e-8
        running+=tr
    assert abs(running/p**2-trace(c)*trace(d)/p)<1e-8
    return p*p



def score_fourier_twirl(c, roots, p, q, theta, xi):
    def addresses(mod):
        used = defaultdict(int)
        out = {}
        for r in range(mod):
            label = val(c, r) % mod
            color = used[label]
            assert color < 3
            used[label] += 1
            out[r] = 3*label+color
        return out

    def phase(v):
        return cmath.exp(2j*cmath.pi*v)

    def vectors(mod, sign):
        return [[phase(sign*a*(i//3)/mod)/(3*mod)**.5 for i in range(3*mod)]
                for a in range(mod)]

    def build(t):
        u=[[0j for _ in range(3*q)] for _ in range(3*p)]
        for x in roots:
            u[row[x % p]][col[x % q]] += phase(t*val(c,x))
        gram=matmul(u,adj(u))
        return u,matmul(gram,gram)

    def trprod(s,t):
        return sum(s[i][j]*t[j][i] for i in range(len(s)) for j in range(len(s)))

    def near(x,y):
        return abs(x-y) <= 2e-7 * max(1,abs(x),abs(y))

    row,col=addresses(p),addresses(q)
    u,pc=build(theta)
    v,pd=build(theta+xi)
    phi,psi=vectors(p,-1),vectors(q,1)
    compressed=matmul(matmul(adj(list(zip(*phi))),u),list(zip(*psi)))
    shifted=matmul(matmul(adj(list(zip(*phi))),v),list(zip(*psi)))
    for a,b in product(range(p),range(q)):
        for t,z in [(theta,compressed[a][b]),(theta+xi,shifted[a][b])]:
            exact_score_sum=sum(phase(t*val(c,x)+(a/p+b/q)*val(c,x)) for x in roots)
            assert near(z,exact_score_sum/(3*(p*q)**.5))
    scalar=sum(abs(z)**8 for r in compressed for z in r)
    assert scalar <= trprod(pc,pc).real*(1+2e-7)+2e-7

    mixed=sum(abs(compressed[a][b])**4*abs(shifted[a][b])**4
              for a,b in product(range(p),range(q)))
    pinched=0j
    for sh,dx,dt in product(range(p),range(3),range(3)):
        transformed=[
            [phase(dt*((i%3)-(j%3))/3)*pd[3*((i//3-sh)%p)+(i%3-dx)%3]
                                         [3*((j//3-sh)%p)+(j%3-dx)%3]
             for j in range(3*p)] for i in range(3*p)]
        v0=trprod(pc,transformed)
        assert v0.real >= -2e-7*max(1,abs(v0))
        assert near(v0.imag,0)
        pinched+=v0
    # Independent diagonal Fourier blocks; the color depolarization
    # leaves one third of the product of block traces.
    def blocks(matrix):
        return [sum(phase(a*(i-j)/p)*matrix[3*i+k][3*j+k]/p
                    for i,j,k in product(range(p),range(p),range(3)))
                for a in range(p)]
    block_pred=sum(x*y for x,y in zip(blocks(pc),blocks(pd)))/3
    assert near(pinched/(9*p),block_pred)
    assert mixed <= pinched.real/(3*p)*(1+2e-7)+2e-7
    return {"coprime_grid":[p,q],"tested_entries":2*p*q,"twirl_terms":9*p}


def explicit_carry():
    # Two independent actual cube identities: 1729 and 8^3*39312.
    # The shallow q=5 matching is one cycle, not the two taxicab pairings.
    pos, neg = (1,12,120,264), (9,10,16,272)
    assert len(set(pos+neg)) == 8
    assert sum(x**3 for x in pos)==sum(x**3 for x in neg)
    assert all((pos[i]-neg[i]) % 2 == 0 for i in range(4))
    assert len({x % 5 for x in pos}) == 4
    match, k, seen = (3,2,0,1), 0, set()
    for _ in range(4):
        seen.add(k)
        k=match[k]
    assert k==0 and len(seen)==4
    assert all((neg[i]-pos[match[i]]) % 5 == 0 for i in range(4))
    carries=tuple(sum(x**j for x in pos)-sum(x**j for x in neg) for j in (1,2))
    assert all(c != 0 and c % 10 == 0 for c in carries)
    return carries


def main():
    pure=(1,0,0,0)
    other=(1,-2,3,4)
    reports={str(f):cycles(f,84,5,7,need_one=(f==pure)) for f in (pure,other)}
    arithmetic_report={str(f):arithmetic(f,14) for f in
                       (pure,(1,0,-9,0),other,(1,3,-5,2))}
    assert arithmetic_report[str((1,0,-9,0))][2] > 0
    det_checks=sum(local_determinants(f,p,d) for f,p,d in
                   product((pure,other),(5,7),(1,2)))
    print(json.dumps({"crt":reports, "arithmetic":arithmetic_report,
                      "local_det_checks":det_checks, "explicit_carries":explicit_carry(),
                      "weyl_twirl_terms":twirl(),
                      "crt_score_fourier":[score_fourier_twirl(f,roots,p,q,t,d)
                         for f,roots,p,q,t,d in [
                          (pure,range(1,33),5,7,.013,.007),
                          (other,[x for x in range(1,42) if x%3!=1],5,11,.017,.019),
                          ((2,3,-5,2),[x*x+2 for x in range(1,18)],7,11,.023,-.008)]]},sort_keys=True))


if __name__=="__main__":
    main()
