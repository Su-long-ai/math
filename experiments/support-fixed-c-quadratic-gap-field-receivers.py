"""True integer fixed-c/field tests, including the same native p|c."""
from collections import Counter, defaultdict
from itertools import combinations
from math import gcd, isqrt


def sqfree(x):
    z, k = x, 2
    while k <= isqrt(z):
        while z % (k*k) == 0:
            z //= k*k
        k += 1
    return z


def field(r,s):
    a,b = sqfree(r),sqfree(s)
    return a*b//gcd(a,b)**2


def row_check(row,c,D):
    a,x,b,y = row
    r,s = a-x,b-y
    assert len(set(row)) == 4 and min(row)>0 and r>0 and s>0
    assert a**3-x**3-b**3+y**3 == c
    assert field(r,s) == D
    d = gcd(r,s)
    D1,D2 = sqfree(r//d),sqfree(s//d)
    assert c % d == 0 and gcd(D1,D2)==1 and D1*D2==D
    u,v = isqrt(r//(d*D1)), isqrt(s//(d*D2))
    assert r == d*D1*u*u and s == d*D2*v*v and gcd(u,v)==1
    P,Q = a+x,b+y
    rhs = 4*c-r**3+s**3
    assert rhs == 3*r*P*P-3*s*Q*Q and rhs
    return r,s,(d,D1,D2,u,v)


def nonsplit():
    rows = [(21*v**3+1,21*v**3-1,15*v*v,9*v*v) for v in range(1,121)]
    ratios = set()
    A = {x for row in rows for x in row}
    for v,row in enumerate(rows,1):
        r,s,ch = row_check(row,2,3)
        assert ch == (2,1,3,1,v)
        assert 8-r**3+s**3 == 216*v**6
        ratios.add((r//gcd(r,s),s//gcd(r,s)))
    assert len(ratios) == len(rows) and len(A) <= 4*len(rows)
    return dict(level=2, nonsplitField=3, trueRows=len(rows), actualRoots=len(A), maxRoot=max(A))


def det(a,b,c):
    return (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])


def find_native():
    n,p = 110,113
    assert p > 2*isqrt(2*n) and p%3==2
    assert len({x**3%p for x in range(1,n+1)})==n
    raw = defaultdict(list)
    for a in range(2,n+1):
        for x in range(1,a):
            V = a**3-x**3
            raw[V%p].append((V,a,x,a-x,sqfree(a-x)))
    levels = defaultdict(list)
    for stock in raw.values():
        for (W,b,y,s,S),(V,a,x,r,R) in combinations(sorted(stock),2):
            if V==W or len({a,x,b,y})<4:
                continue
            C = V-W
            D = R*S//gcd(R,S)**2
            if D==1 or 4*C-r**3+s**3==0:
                continue
            levels[C,D].append((a,x,b,y))
    for (c,D),rows in sorted(levels.items(),key=lambda kv:-len(kv[1])):
        points = {(a-x,b-y) for a,x,b,y in rows}
        for tri in combinations(sorted(points),3):
            if det(*tri):
                return n,p,c,D,rows,tri
    raise AssertionError("no true same native level with three noncollinear field-labelled gap points")


def same_native():
    n,p,c,D,rows,tri = find_native()
    assert c and c%p==0 and D!=1
    U0 = []
    for row in rows:
        r,s,ch = row_check(row,c,D)
        assert r % p and s % p
        U0.append((r,s,ch))
    (r0,s0),(r1,s1),_ = tri
    # Product curve with a genuinely exceptional entire modular column.
    def value(r,s):
        return (r-r0)*(s-s0)*(s-s1)
    outer_exceptions = set()
    live_residues = defaultdict(set)
    for r,s,ch in U0:
        if value(r,s)%p==0:
            if (r-r0)%p==0:
                outer_exceptions.add(r%p)
            else:
                live_residues[(r,ch[:3])].add(s%p)
    assert len(outer_exceptions)==1
    assert all(len(gs)<=2 for gs in live_residues.values())
    alpha,beta = s1-s0,r0-r1
    if not(alpha and beta):
        for (r1,s1) in tri[1:]:
            alpha,beta=s1-s0,r0-r1
            if alpha and beta:
                break
    assert alpha%p and beta%p
    target = alpha*r0+beta*s0
    line_hits = [(r,s,ch) for r,s,ch in U0 if (alpha*r+beta*s-target)%p==0]
    assert len(line_hits)>=2
    for axis in (0,1):
        physical = defaultdict(set)
        for r,s,ch in line_hits:
            g=(r,s)
            physical[(g[axis],ch[:3])].add(g[1-axis])
        assert all(len(z)<=2 for z in physical.values())
    for a,b,z in combinations(sorted({(r,s) for r,s,_ in line_hits}),3):
        assert det(a,b,z)%p==0
    # q1 assigns a vertical-only branch, q2 horizontal-only. The selected
    # true point must be coprime to the whole modulus.
    composite = None
    for j1,j2 in [(7,11),(11,13),(13,17),(17,19)]:
        for r2,s2,ch in U0:
            q=j1*j2
            if gcd(q,r2*s2)==1:
                composite=(j1,j2,r2,s2)
                break
        if composite:
            break
    assert composite
    j1,j2,r2,s2=composite
    q=j1*j2
    assert q>isqrt(2*n)
    qt=0
    for r,s,ch in U0:
        if gcd(q,r*s)!=1:
            continue
        z=j2*(r-r2)+j1*(s-s2)
        assert (z%q==0)==((r-r2)%j1==0 and (s-s2)%j2==0)
        qt += z%q==0
    assert qt>=1
    return dict(rawAlphabet=n, markedPrime=p, trueNonzeroLevel=c, fixedField=D,
                nativeRows=len(U0), noncollinearTrueGaps=tri, det=det(*tri),
                lineHits=len(line_hits), composite=q, genuinelyMixedCRT=qt)


if __name__=="__main__":
    print("genuine-nonsplit",nonsplit())
    print("same-native",same_native())
