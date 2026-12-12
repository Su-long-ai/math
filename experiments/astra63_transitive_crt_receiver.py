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
    p_transforms=[]
    for sh,dx,dt in product(range(p),range(3),range(3)):
        transformed=[
            [phase(dt*((i%3)-(j%3))/3)*pd[3*((i//3-sh)%p)+(i%3-dx)%3]
                                         [3*((j//3-sh)%p)+(j%3-dx)%3]
             for j in range(3*p)] for i in range(3*p)]
        v0=trprod(pc,transformed)
        assert v0.real >= -2e-7*max(1,abs(v0))
        assert near(v0.imag,0)
        pinched+=v0
        p_transforms.append(transformed)
    # Independent diagonal Fourier blocks; the color depolarization
    # leaves one third of the product of block traces.
    def blocks(matrix):
        return [sum(phase(a*(i-j)/p)*matrix[3*i+k][3*j+k]/p
                    for i,j,k in product(range(p),range(p),range(3)))
                for a in range(p)]
    block_pred=sum(x*y for x,y in zip(blocks(pc),blocks(pd)))/3
    assert near(pinched/(9*p),block_pred)
    assert mixed <= pinched.real/(3*p)*(1+2e-7)+2e-7
    q_tot=0j
    gramq=matmul(adj(u),u)
    for sh in range(q):
        gramq_transformed=[
            [gramq[3*((i//3-sh)%q)+i%3][3*((j//3-sh)%q)+j%3]
              for j in range(3*q)] for i in range(3*q)]
        inverse_join=matmul(matmul(u,gramq_transformed),adj(u))
        for shifted_pd in p_transforms:
            td=trprod(inverse_join,shifted_pd)
            assert td.real >= -2e-7*max(1,abs(td))
            assert near(td.imag,0)
            q_tot += td
    assert mixed <= q_tot.real/(3*p*q)*(1+2e-7)+2e-7
    split_tot=0j
    for t in range(p):
        row_transform=[[v[3*((i//3-t)%p)+i%3][j] for j in range(3*q)] for i in range(3*p)]
        ag=matmul(adj(v),row_transform)
        ags=adj(ag)
        for sh in range(q):
            qb=[[ags[3*((i//3-sh)%q)+i%3][3*((j//3-sh)%q)+j%3]
                 for j in range(3*q)] for i in range(3*q)]
            split_tot+=trprod(ag,qb)
    assert near(split_tot.imag,0)
    assert split_tot.real >= -2e-7
    assert mixed <= trace(pc).real*split_tot.real/(p*q)*(1+2e-7)+2e-7
    return {"coprime_grid":[p,q],"tested_entries":2*p*q,"twirl_terms":9*p,
            "simultaneous_twirl_terms":9*p*q,"closed_rectangle_twirl_terms":p*q}


def both_shift_fixture(c, n, p, q):
    roots=range(1,n+1)
    scores={x:val(c,x) for x in roots}

    def colors(mod):
        previous=defaultdict(int)
        result=[]
        for r in range(mod):
            k=val(c,r)%mod
            result.append(previous[k])
            previous[k]+=1
        return result

    kp,kq=colors(p),colors(q)
    rows,cols,by_score=defaultdict(list),defaultdict(list),defaultdict(list)
    for x in roots:
        rows[x%p].append(x)
        cols[x%q].append(x)
        by_score[scores[x]%q,kq[x%q]].append(x)
    first=defaultdict(list)
    for x1,y1 in product(roots,repeat=2):
        if x1==y1 or kq[x1%q]!=kq[y1%q]:
            continue
        s=(scores[x1]-scores[y1])%q
        if s==0:
            continue
        for x2 in rows[y1%p]:
            if x2 in (x1,y1):
                continue
            for y2 in by_score[(scores[x2]+s)%q,kq[x2%q]]:
                if y2 in (x1,y1,x2):
                    continue
                z=scores[x1]-scores[y1]+scores[x2]-scores[y2]
                first[z,(kp[x1%p]-kp[y2%p])%3].append((x1,y1,x2,y2,s))
    for x3 in roots:
        for y3 in cols[x3%q]:
            if x3==y3:
                continue
            for x4 in rows[y3%p]:
                if x4 in (x3,y3):
                    continue
                for y4 in cols[x4%q]:
                    if y4 in (x3,y3,x4):
                        continue
                    z=scores[x3]-scores[y3]+scores[x4]-scores[y4]
                    for x1,y1,x2,y2,s in first[-z,(kp[y4%p]-kp[x3%p])%3]:
                        t=(scores[x3]-scores[y2])%p
                        roots8=(x1,y1,x2,y2,x3,y3,x4,y4)
                        if t==0 or len(set(roots8))!=8:
                            continue
                        dp=(kp[x3%p]-kp[y2%p])%3
                        assert (scores[x1]-scores[y4])%p == (-t)%p
                        assert (kp[x1%p]-kp[y4%p])%3 == (-dp)%3
                        assert (scores[x2]-scores[y2])%q == (-s)%q
                        assert kq[x2%q] == kq[y2%q] and kq[x1%q] == kq[y1%q]
                        assert x2%p==y1%p and x4%p==y3%p
                        assert x3%q==y3%q and x4%q==y4%q
                        assert sum(scores[x] for x in roots8[::2])==sum(scores[y] for y in roots8[1::2])
                        return {"roots":roots8,"score_shifts":[t,s],
                                "color_shift":dp,"true_shifted_score":z}
    raise AssertionError("no proper simultaneously shifted real word")



def closed_rectangle_word(c,n,p,q):
    points=range(1,n+1)
    fs={x:val(c,x) for x in points}
    rows,cols,pairs=defaultdict(list),defaultdict(list),defaultdict(list)
    for x in points:
        rows[x%p].append(x)
        cols[x%q].append(x)
    for x,y in product(points,repeat=2):
        if x<y:
            pairs[fs[x]+fs[y]].append((x,y))
    for a in points:
        for b in cols[a%q]:
            if b==a:
                continue
            for h in rows[b%p]:
                if h in (a,b):
                    continue
                for k in cols[h%q]:
                    if k%p!=a%p or k in (a,b,h):
                        continue
                    d=fs[a]+fs[h]-fs[b]-fs[k]
                    if not d:
                        continue
                    assert d%(p*q)==0
                    dr=tuple(a**i+h**i-b**i-k**i for i in (1,2))
                    assert all(x%(p*q)==0 for x in dr)
                    for z,w in product(points,repeat=2):
                        if z>=w or z in (a,b,h,k) or w in (a,b,h,k):
                            continue
                        for x,y in pairs[fs[z]+fs[w]-d]:
                            path=(a,b,h,k,x,z,y,w)
                            if len(set(path))!=8:
                                continue
                            assert fs[x]+fs[y]-fs[z]-fs[w] == -d
                            # f is a permutation modulo these two primes on this fixture.
                            assert len({val(c,r)%p for r in range(p)})==p
                            assert len({val(c,r)%q for r in range(q)})==q
                            assert (fs[x]-fs[z]+fs[y]-fs[w])%q == 0
                            assert (fs[y]-fs[z]+fs[x]-fs[w])%p == 0
                            return {"word":path,"real_lag_score":d,"raw_moments":dr,
                                    "second_cycle_shifts":[(fs[y]-fs[z])%p,(fs[x]-fs[z])%q]}
    raise AssertionError("no proper true exact rectangle on the supplied grid")



def primitive_grid_endpoints(c,p):
    from collections import Counter
    a,b,_,_=c
    assert p>3 and a%p
    buckets=defaultdict(dict)
    row_sq=Counter()
    valid=0
    for r in range(1,p):
        if (3*a*r+b)%p==0 or deriv(c,r)%p==0:
            continue
        valid+=1
        slope,frac=divmod(deriv(c,r),p)
        hits=Counter()
        for u in range(p):
            x=r+p*u
            j=(val(c,x)//(p*p))%p
            top=((3*a*r+b)*u*u+slope*u+(frac*p*u+val(c,r))//(p*p))%p
            assert j==top
            hits[j]+=1
            buckets[j].setdefault(val(c,r)%p,x)
        row_sq[r]=sum(y*y for y in hits.values())
        assert row_sq[r]<=5*p
    j,rep=max(buckets.items(),key=lambda kv:len(kv[1]))
    roots=tuple(sorted(rep.values()))
    assert len(roots)>=valid/15
    assert len({x%p for x in roots})==len(roots)
    assert len({val(c,x)%p for x in roots})==len(roots)
    angles=[]
    for b0 in range(1,p//40+1):
        fsum=sum(cmath.exp(2j*cmath.pi*b0*(val(c,x)%(p**3))/(p**3)) for x in roots)
        assert abs(fsum)>=len(roots)*__import__('math').cos(__import__('math').pi/40)-1e-8
        angles.append(b0)
    return roots,{"p":p,"bucket":j,"retained":len(roots),"primitive_angles":len(angles),
                  "max_row_square_sum":max(row_sq.values())}


def translated_primitive_grid(c,p,raw):
    from collections import Counter
    xs=raw[:8]
    assert len(xs)==8
    def moments(values,k):
        sums=Counter({values[0]*0:1}) if isinstance(values[0],int) else Counter({(0,0,0):1})
        for _ in range(k):
            out=Counter()
            for x,m in sums.items():
                for v in values:
                    dst=(x+v if isinstance(v,int) else tuple(a+b for a,b in zip(x,v)))
                    out[dst]+=m
            sums=out
        return sum(y*y for y in sums.values()),len(sums)
    vv=[(x,x*x,x**3) for x in xs]
    j4,j6=moments(vv,4)[0],moments(vv,6)[0]
    for s0 in range(1,21):
        ys=[x+p**3*s0 for x in xs]
        assert all(val(c,x)%p**3==val(c,y)%p**3 for x,y in zip(xs,ys))
        scores=[val(c,y) for y in ys]
        t4,_=moments(scores,4)
        t6,fold=moments(scores,6)
        if (t4,t6)==(j4,j6):
            return {"p":p,"roots":xs,"translation":p**3*s0,
                    "true_T8":t4,"true_T12":t6,"true_sixfold_size":fold}
    raise AssertionError("finite translation did not remove all nonpersistent equalities")



def primitive_reservoir(c,p,K):
    from collections import Counter
    buckets=defaultdict(dict)
    a,b,_,_=c
    for r in range(1,p):
        if (3*a*r+b)%p==0 or deriv(c,r)%p==0:
            continue
        places=defaultdict(list)
        for u in range(p):
            root=r+p*u
            j0=val(c,root)//(p*p)%p
            for k in range(K):
                x=root+p*p*k
                j=(j0+k*deriv(c,r))%p
                assert val(c,x)//(p*p)%p == j
                places[j].append(x)
        assert sum(len(values) for values in places.values())==p*K
        assert sum(len(values)**2 for values in places.values())<=5*p*K*K
        for j,values in places.items():
            if len(values)>=max(1,K//2):
                buckets[j].setdefault(val(c,r)%p,values[:max(1,K//2)])
    j,groups=max(buckets.items(),key=lambda kv:len(kv[1]))
    assert len(groups)>=p/80
    all_candidates=tuple(x for v in groups.values() for x in v)
    assert len(set(all_candidates))==len(groups)*max(1,K//2)
    assert all(0<x<=p*p*K and val(c,x)//(p*p)%p==j for x in all_candidates)
    rng=__import__('random').Random(42)
    real_sample=[rng.choice(ls) for ls in list(groups.values())[:10]]
    assert len({val(c,x)%p for x in real_sample})==len(real_sample)
    sums=Counter({0:1})
    energies={}
    for ell in range(1,7):
        nxt=Counter()
        for x,w in sums.items():
            for y in real_sample:
                nxt[x+val(c,y)]+=w
        sums=nxt
        if ell in (4,6):
            energies[2*ell]=sum(v*v for v in sums.values())
    return {"p":p,"K":K,"bucket":j,"groups":len(groups),"choices":max(1,K//2),
            "actual_small_sample_T8_T12":energies,"small_true_sixfold_size":len(sums)}



def independent_prime_comb(c,primes,K):
    from math import cos, gcd, pi, prod
    D=prod(primes)
    s=len(primes)
    a,b,_,_=c
    buckets=defaultdict(dict)
    qsize=max(1,K//2)
    for r in range(1,D):
        if gcd((3*a*r+b)*deriv(c,r),D)!=1:
            continue
        base=defaultdict(list)
        for t in range(D):
            x=r+D*t
            j=tuple(val(c,x)//(p*p)%p for p in primes)
            for i,p in enumerate(primes):
                m=D//p
                A,B=divmod(m*deriv(c,r),p)
                exact=(m*m*(3*a*r+b)*t*t+A*t+
                       (B*p*t+val(c,r))//(p*p))%p
                assert exact==j[i]
            base[j].append(x)
        assert sum(len(v)**2 for v in base.values()) <= (1+2**(2*s+1))*D
        lifted=defaultdict(list)
        for j, roots in base.items():
            for k in range(K):
                shifted=tuple((j[i]+k*(D//p)**2*deriv(c,r))%p
                              for i,p in enumerate(primes))
                lifted[shifted].extend(x+D*D*k for x in roots)
        assert sum(len(v)**2 for v in lifted.values()) <= (1+2**(2*s+1))*D*K*K
        for j, roots in lifted.items():
            if len(roots)>=qsize:
                buckets[j].setdefault(val(c,r)%D,roots[:qsize])
    j,groups=max(buckets.items(),key=lambda t:len(t[1]))
    picked=tuple(v[0] for v in groups.values())
    assert len(picked)>2 and len({x%D for x in picked})==len(picked)
    assert len({val(c,x)%D for x in picked})==len(picked)
    assert max(picked)<=D*D*K
    shifts={}
    for b0 in (1,-1):
        denominator=prod(p**3 for p in primes)
        numerator=sum(b0*(denominator//(p**3)) for p in primes)
        assert gcd(numerator,D)==1
        ampl=abs(sum(cmath.exp(2j*pi*((numerator*val(c,x))%denominator)/denominator)
                     for x in picked))/len(picked)
        assert ampl>=cos(pi*sum(1/p for p in primes))-1e-8
        shifts[b0]=round(ampl,9)
    assert all(tuple(val(c,x)//(p*p)%p for p in primes)==j for x in picked)
    return {"primes":primes,"D":D,"bucket":j,"groups":len(groups),"choices":qsize,
            "genuine_joint_grid_amplitudes":shifts}



def reduced_three_slot_secant_jets(p,b):
    inv3=pow(3,-1,p)
    tau=b*inv3 %p
    def dot(x,y): return sum(a*c for a,c in zip(x,y))%p
    def powers(v,k): return tuple(x**k %p for x in v)
    checks=special=nonpure=0
    for w1,w2 in product(range(1,p),repeat=2):
        W=(1,w1,w2)
        ws=powers(W,2)
        if sum(powers(W,3))%p:
            continue
        D=tau*sum(W)%p
        kept=0
        for s0,s1 in product(range(1,p),repeat=2):
            s2=(-s0*w1**0-s1*w1*w1)*pow(w2*w2,-1,p)%p
            P=(s0,s1,s2)
            assert dot(P,ws)==0
            P2=powers(P,2)
            A=dot(P2,W)
            C=sum(x**3+b*x for x in P)%p
            if A*(A+D)*C%p==0:
                continue
            ss=sum(P)%p
            E=sum(powers(P,3))%p
            PW=tuple(a*t%p for a,t in zip(P,W))
            i,j=next((i,j) for i,j in [(0,1),(0,2),(1,2)]
                     if (ws[i]*PW[j]-ws[j]*PW[i])%p)
            det=pow((ws[i]*PW[j]-ws[j]*PW[i])%p,-1,p)
            for h in range(p):
                u=-(h*(A+D)+2*D)*pow(2*A%p,-1,p)%p
                U=tuple(u*x%p for x in P)
                U2=powers(U,2)
                k0=(tau*(1+2*h)*ss-(1+h)*C)%p
                f2=(-u*u*A-D)%p
                q2=-(dot(P,U2)+h*dot(P2,U)+tau*(h+2)*sum(U)+k0)*pow(2,-1,p)%p
                V=[0,0,0]
                V[i]=((f2*PW[j]-q2*ws[j])*det)%p
                V[j]=((ws[i]*q2-PW[i]*f2)*det)%p
                assert dot(ws,V)==f2 and dot(PW,V)==q2
                zeros=0
                special+=bool(D and (u*u*A+2*D)%p==0)
                nonpure+=bool(D)
                for alpha in range(p):
                    d0=(alpha*alpha*A+D)%p
                    if not d0:
                        continue
                    v0=(alpha*u*A+D)%p
                    h1=(-2*v0*pow(d0,-1,p))%p
                    beta=(C-alpha**3*E-b*alpha*ss)*pow(3*d0%p,-1,p)%p
                    T=tuple((alpha*x+beta*w)%p for x,w in zip(P,W))
                    assert sum(x**3+b*x for x in T)%p==C and dot(T,ws)==0
                    k1=(tau*(1+2*h1)*sum(T)-(1+h1)*C)%p
                    assert (2*sum(t*w*u0 for t,w,u0 in zip(T,W,U))+h1*dot(powers(T,2),W)
                            +tau*(h1+2)*sum(W))%p==0
                    actual=(2*sum(t*w*v for t,w,v in zip(T,W,V))+dot(T,U2)
                            +h1*dot(powers(T,2),U)+tau*(h1+2)*sum(U)+k1)%p
                    pred=(beta*(-u*u*A-D+2*h1*v0)+u*(h1*alpha**2-alpha*h)*E
                          +u*tau*((h1+2)-alpha*(h+2))*ss
                          +2*alpha*tau*(h1-h)*ss+(alpha*(1+h)-1-h1)*C)%p
                    assert actual==pred
                    zeros+=not actual
                    checks+=1
                assert zeros<=5
            kept+=1
            if kept>=12:
                break
    assert checks>0
    return {"p":p,"linear_term":b,"direct_second_jets":checks,
            "nonpure_first_jets":nonpure,"nonpure_special_double_pole_cases":special}



def six_permutation_resultant_screen(p,S,b):
    from functools import lru_cache
    from itertools import permutations
    from math import comb, factorial, prod
    def el(a):
        i,j,k=a
        return ((i+j+k)%p,(i*j+i*k+j*k)%p,i*j*k%p)
    es=el(S)
    ss,ee,zz=es
    C=(ss**3-3*ss*ee+3*zz+b*ss)%p
    assert ss and C
    phi=(3*ee+b)*pow(ss,-1,p)%p
    orders=list(permutations(range(3)))
    sig=lambda a: -1 if sum(a[i]>a[j] for i in range(len(a)) for j in range(i+1,len(a)))%2 else 1
    @lru_cache(None)
    def schr(e,k):
        if len(set(k))<3:
            return 0
        inc=sorted(k)
        lam=[inc[2]-2,inc[1]-1,inc[0]]
        H=[1]
        def hh(i): return H[i] if i>=0 else 0
        for i in range(1,max(lam)+3):
            H.append((e[0]*hh(i-1)-e[1]*hh(i-2)+e[2]*hh(i-3))%p)
        return sig(k)*sum(sig(a)*prod(hh(lam[i]-i+a[i]) for i in range(3)) for a in orders)%p
    @lru_cache(None)
    def parts(n):
        return [(i,j,n-i-j) for i in range(n+1) for j in range(n-i+1)]
    @lru_cache(None)
    def raw_mom(i,j,ey):
        z=0
        for a in parts(i):
            for d in parts(j):
                ad=tuple(zip(a,d))
                if ad!=tuple(sorted(ad)) or len(set(ad))<3:
                    continue
                c=(factorial(i)//prod(map(factorial,a)))*(factorial(j)//prod(map(factorial,d)))
                z+=c*schr(es,tuple(2*x+y for x,y in ad))*schr(ey,tuple(x+2*y for x,y in ad))
        return z%p
    def mom(i,j,ey):
        sy=ey[0]
        a=(-3*C+b*(2*ss+sy))%p
        d=(-3*C+b*(ss+2*sy))%p
        return sum(comb(i,x)*comb(j,y)*3**(x+y)*a**(i-x)*d**(j-y)*raw_mom(x,y,ey)
                    for x in range(i+1) for y in range(j+1))%p
    y0=(10,13,21)
    ey0=el(y0)
    dm=prod((v[j]-v[i]) for v in (S,y0) for i in range(3) for j in range(i+1,3))%p
    assert dm
    for i,j in [(1,1),(2,1),(1,2),(3,1),(1,3),(4,1),(1,4),(3,2),(2,3),(3,0),(0,3)]:
        true=sum(sig(pi)*
                 sum(S[k]**2*y0[pi[k]] for k in range(3))**i*
                 sum(S[k]*y0[pi[k]]**2 for k in range(3))**j for pi in orders)%p
        assert true==dm*raw_mom(i,j,ey0)%p
    def ey(t):
        e=(phi*t-b)*inv3%p
        z=(C-t**3+3*t*e-b*t)*inv3%p
        return (t,e,z)
    def trim(a):
        a=[v%p for v in a]
        while len(a)>1 and not a[-1]:
            a.pop()
        return a
    def plus(a,d):
        return trim([(a[i] if i<len(a) else 0)+(d[i] if i<len(d) else 0)
                     for i in range(max(len(a),len(d)))])
    def mul(a,d):
        out=[0]*(len(a)+len(d)-1)
        for i,x in enumerate(a):
            for j,y in enumerate(d):
                out[i+j]+=x*y
        return trim(out)
    def spl(a,d):
        a=trim(a)
        out=[0]*max(1,(len(a)-len(d)+1))
        while a!=[0] and len(a)>=len(d):
            i=len(a)-len(d)
            u=a[-1]*pow(d[-1],-1,p)%p
            out[i]=u
            a=plus(a,[0]*i+[-u*y for y in d])
        return trim(out),a
    def norm(a):
        if a==[0]:
            return a
        iv=pow(a[-1],-1,p)
        return trim([v*iv for v in a])
    def gcd(a,d):
        while d!=[0]:
            _,r=spl(a,d)
            a,d=d,r
        return norm(a)
    def interp(vals):
        out=[0]
        for i,v in enumerate(vals):
            pol=[v]
            for j in range(len(vals)):
                if j!=i:
                    iv=pow((i-j)%p,-1,p)
                    pol=mul(pol,[-j*iv,iv])
            out=plus(out,pol)
        return out
    inv3=pow(3,-1,p)
    remainders=[]
    full=[]
    for i,j in [(3,1),(4,1),(3,2),(5,1)]:
        def eq(t):
            return (mom(i,j,ey(t))-mom(j,i,ey(t)))%p
        lim=max(i+2*j,j+2*i)-3
        poly=interp([eq(t) for t in range(lim+1)])
        assert all(sum(x*t**k for k,x in enumerate(poly))%p==eq(t)
                   for t in [ss,(lim+1)%p,(lim+2)%p,(lim+3)%p])
        assert eq(ss)==0
        qu,rem=spl(poly,[-ss%p,1])
        assert rem==[0]
        remainders.append(qu)
        full.append(poly)
    gg=remainders[0]
    for q in remainders[1:]:
        gg=gcd(gg,q)
    return {"p":p,"S":S,"b":b,"invariants":full,"after_source_sum_gcd":gg}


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
    raw,grid=primitive_grid_endpoints(pure,307)
    translated=translated_primitive_grid(pure,307,raw)
    endpoints=[grid]+[primitive_grid_endpoints(f,p)[1] for f,p in [(pure,101),(other,101),(other,307),((2,3,-5,2),307)]]
    print(json.dumps({"crt":reports, "primitive_grid_endpoints":endpoints, "translated_primitive_grid":translated,
                      "six_permutation_resultants":[six_permutation_resultant_screen(101,(1,2,4),b) for b in (0,2,-9,5)],
                      "three_slot_secant_jets":[reduced_three_slot_secant_jets(p,b)
                                                 for p,b in [(17,0),(17,2),(19,-9),(23,4)]],
                      "independent_prime_combs":[independent_prime_comb(pure,(11,17),4),
                                                 independent_prime_comb(other,(5,7,11),1)],
                      "primitive_reservoirs":[primitive_reservoir(pure,101,10),
                                              primitive_reservoir(other,101,10),
                                              primitive_reservoir((2,3,-5,2),47,47)], "arithmetic":arithmetic_report,
                      "local_det_checks":det_checks, "explicit_carries":explicit_carry(),
                      "weyl_twirl_terms":twirl(),
                      "closed_raw_rectangle":closed_rectangle_word(pure,72,5,11),
                      "both_shift_words":[both_shift_fixture(pure,72,11,5),
                                          both_shift_fixture(other,72,5,7)],
                      "crt_score_fourier":[score_fourier_twirl(f,roots,p,q,t,d)
                         for f,roots,p,q,t,d in [
                          (pure,range(1,33),5,7,.013,.007),
                          (other,[x for x in range(1,42) if x%3!=1],5,11,.017,.019),
                          ((2,3,-5,2),[x*x+2 for x in range(1,18)],7,11,.023,-.008)]]},sort_keys=True))


if __name__=="__main__":
    main()
