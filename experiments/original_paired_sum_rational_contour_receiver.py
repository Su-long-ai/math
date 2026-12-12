"""Exact finite checks for paired-sum contours and the rational-pencil payment."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product
from math import gcd, isqrt


def proper_divs(x):
    x = abs(x)
    assert x
    return {t for d in range(1, isqrt(x)+1) if x % d == 0
            for t in (d, x//d)}


def totient(n):
    return sum(gcd(j,n) == 1 for j in range(1,n+1))


def direction(v):
    x,y = v
    g = gcd(x,y)
    assert g
    x,y = x//g,y//g
    if x < 0 or (x == 0 and y < 0):
        x,y = -x,-y
    return x,y


def pencil(H, O):
    from math import lcm
    D = lcm(O[0].denominator, O[1].denominator)
    a,b = int(D*O[0]),int(D*O[1])
    m = max(abs(x) for x in H)
    r = Counter(x+y for x,y in product(H,repeat=2))
    shell = defaultdict(Counter)
    ascores = defaultdict(Counter)
    for x,y,z,w in product(H,repeat=4):
        uv = (D*(x+y)-a,D*(z+w)-b)
        if not all(uv):
            continue
        d = direction(uv)
        ascores[d][x**3+y**3+z**3+w**3] += 1
    for u,v in product(r, repeat=2):
        U,V = D*u-a,D*v-b
        if U*V:
            R = 2**(max(abs(U),abs(V)).bit_length()-1)
            shell[R][(U,V)] += r[u]*r[v]
    c = 0
    for R, points in shell.items():
        direct = sum(gcd(U,V)*w for (U,V),w in points.items())
        exact_floor = Counter()
        uu,vv = Counter(),Counter()
        for u in r:
            U = D*u-a
            if U and abs(U)<2*R:
                for d in proper_divs(U):
                    uu[d] += r[u]
        for v in r:
            V = D*v-b
            if V and abs(V)<2*R:
                for d in proper_divs(V):
                    vv[d] += r[v]
        for (u,v), mass in points.items():
            assert gcd(u,v) == sum(totient(d) for d in proper_divs(gcd(u,v)))
            q=max(abs(i) for i in direction((u,v)))
            assert R <= gcd(u,v)*q < 2*R
            for d in proper_divs(gcd(u,v)):
                exact_floor[d] += mass
            c += 1
        assert direct == sum(totient(d)*w for d,w in exact_floor.items())
        assert direct <= sum(d*w*vv[d] for d,w in uu.items())
        for d,w in uu.items():
            assert w <= len(H)*(1+4*Fraction(R*gcd(d,D),D*d))
        for d, ns in ascores.items():
            q = max(abs(i) for i in d)
            count_uv = sum(direction((D*u-a,D*v-b)) == d
                           for u,v in product(r,repeat=2)
                           if (D*u-a)*(D*v-b))
            assert count_uv <= 1+Fraction(4*m,q)
    return c


def contrasts(H):
    a,b,c,e = 2,-3,5,4
    f = lambda t: a*t**3+b*t*t+c*t+e
    count = 0
    for x,y,p,q in product(H, repeat=4):
        if x+y == p+q:
            u=x+y
            h=f(x)+f(y)-f(p)-f(q)
            assert 4*h == (3*a*u+2*b)*((x-y)**2-(p-q)**2)
            count+=1
    return count


def level_lines():
    levels = defaultdict(list)
    for u,v in product(range(-12,13),repeat=2):
        levels[Fraction(2*u-1,3*v-2)].append((u,v))
    checks = 0
    for c, pts in levels.items():
        if len(pts) < 2:
            continue
        u,v = pts[0]
        x,y = pts[1]
        # Integer determinant with the rational centre (1/2,2/3).
        assert (2*u-1)*3*(y-v) == (3*v-2)*2*(x-u)
        for t in (-3,-1,0,1,5):
            U,V = u+t*(x-u),v+t*(y-v)
            assert Fraction(2*U-1,3*V-2) == c
            checks += 1
    lines = defaultdict(set)
    for L in range(-80,81):
        if L != -7:
            lines[Fraction(L*L,L+7)].add(L)
    assert max(map(len,lines.values())) <= 2
    return checks + len(lines)


def adaptive_lines(H):
    from fractions import Fraction
    a,b,c,e = 2,-3,5,4
    f = lambda t: a*t**3+b*t*t+c*t+e
    vc = Fraction(-2*b,3*a)
    zc = 4*f(vc/2)
    checked = 0
    for A,B,C in ((1,1,1),(1,-1,0),(2,3,21),(3,-2,5),(5,7,-19)):
        u_at = lambda v: Fraction(C-B*v,A)
        exceptional = defaultdict(set)
        for x,y,p,q in product(H, repeat=4):
            u,v=x+y,p+q
            if A*u+B*v!=C or v==vc:
                continue
            z=f(x)+f(y)+f(p)+f(q)
            wx = lambda t: 4*A**3*(z-f(x)-f(u_at(t)-x)-2*f(t/2))
            g = wx(Fraction(v)); k=(3*a)**3*wx(vc)
            assert g.denominator == k.denominator == 1
            assert g == A**3*(3*a*v+2*b)*(p-q)**2
            assert int(k) % (3*a*v+2*b) == 0
            if not k and z != zc:
                exceptional[z].add(x)
            checked += 1
        assert all(len(xs)<=2 for xs in exceptional.values())
    return checked


def resultant(P,Q):
    while P and not P[-1]:
        P = P[:-1]
    while Q and not Q[-1]:
        Q = Q[:-1]
    if not P or not Q:
        return 0
    k,l = len(P)-1,len(Q)-1
    if not k or not l:
        return (P[0]**l if not k else Q[0]**k)
    R=[]
    for i in range(l):
        R.append([0]*i+P[::-1]+[0]*(l-1-i))
    for i in range(k):
        R.append([0]*i+Q[::-1]+[0]*(k-1-i))
    R=[[Fraction(x) for x in row] for row in R]
    det=Fraction(1)
    for j in range(k+l):
        z=next((i for i in range(j,k+l) if R[i][j]),None)
        if z is None:
            return 0
        if z!=j:
            R[z],R[j]=R[j],R[z]
            det=-det
        d=R[j][j]
        det*=d
        for i in range(j+1,k+l):
            m=R[i][j]/d
            if m:
                R[i]=[a-m*b for a,b in zip(R[i],R[j])]
    assert det.denominator==1
    return int(det)


def horner(coeffs, x):
    v=0
    for c in reversed(coeffs):
        v=v*x+c
    return v


def adaptive_curves(H):
    a,b,c,e=2,-3,5,4
    f=lambda t:a*t**3+b*t*t+c*t+e
    vc=Fraction(-2*b,3*a)
    zc=4*f(vc/2)
    checked=exceptions=0
    # C(u,v)=q(u)+scale*v+mixed*u*v.
    for q,scale,mixed in (((-12,1,1),-1,0), ((-5,0,1),-3,1),
                          ((-24,-2,0,1),2,0), ((-2,1),1,0),
                          ((1,0,2),-5,2)):
        dd=max(len(q)-1,2)
        low=list(q)
        low[0]+=scale*vc
        low[1]+=mixed*vc
        low=[int((3*a)**dd*u) for u in low]
        cache={}
        for x,y,p,r in product(H,repeat=4):
            u,v=x+y,p+r
            if horner(q,u)+scale*v+mixed*u*v or v==vc:
                continue
            z=f(x)+f(y)+f(p)+f(r)
            if z==zc:
                continue
            key=(z,x)
            if key not in cache:
                raw=[int(z-f(x)-f(-x)-2*f(vc/2)),
                     -(3*a*x*x-2*b*x+c),3*a*x-b,-a]
                g=[4*(3*a)**3*j for j in raw]
                cache[key]=(g,resultant(low,g))
            g,r0=cache[key]
            d=3*a*v+2*b
            assert horner(low,u)%d==0
            assert horner(g,u)%d==0
            assert r0%d==0
            checked+=1
            exceptions+=not r0
        zs={z for z,_ in cache}
        assert all(sum(not R for (T,_),(g,R) in cache.items() if T==z)
                   <=2*(len(low)-1) for z in zs)
    return checked,exceptions


if __name__ == "__main__":
    H = (-12,-7,-2,0,3,7,11,16)
    vertices = sum(pencil(H,O) for O in
                   ((Fraction(0),Fraction(0)),
                    (Fraction(1,2),Fraction(2,3)),
                    (Fraction(-83,31),Fraction(671,37))))
    assert resultant([-2,1],[-4,0,1])==0
    assert abs(resultant([-2,1],[-5,0,1]))==1
    cu, ex = adaptive_curves(H)
    assert cu>0
    print(f"{cu} actual resultant-divisibility checks, {ex} exceptional actual words; "
          f"{adaptive_lines(H)} actual line divisibility checks; "
          f"{level_lines()} exact rational level-line checks; "
          f"{vertices} weighted physical pair-sum cells, "
          f"{contrasts(H)} exact signed same-axis contrasts")
