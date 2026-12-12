"""Exact enumeration of the arity-three and arity-five PTE-free families."""
from itertools import combinations_with_replacement


def endpoints(p, divisor, modulus_base, power):
    return tuple(modulus_base*i + pow(i,power,p) for i in range(1,p//divisor+1))


def true_forms(A,k):
    boxes = {}
    nonzero = set()
    conflicts = tuples = 0
    for values in combinations_with_replacement(A,k):
        tuples += 1
        key = (sum(values),sum(x*x for x in values))
        y = sum(x**3 for x in values)
        if key in boxes:
            conflicts += 1
            if y != boxes[key]:
                nonzero.add(y-boxes[key])
        else:
            boxes[key] = y
    return tuples,conflicts,len(nonzero)


def first_proper(A,k):
    boxes = {}
    for values in combinations_with_replacement(A,k):
        key = (sum(values),sum(t*t for t in values))
        total = sum(t**3 for t in values)
        if key in boxes and boxes[key][0] != total:
            other_total, other = boxes[key]
            return values, other, total-other_total
        boxes.setdefault(key,(total,values))
    return None


def sidon(A):
    sums = [x+y for x,y in combinations_with_replacement(A,2)]
    return len(set(sums)) == len(sums)


def tune_quadratic_family(p, disjoint=False):
    from collections import defaultdict
    m = p//4
    groups = defaultdict(list)
    from itertools import combinations
    get = combinations if disjoint else combinations_with_replacement
    for a in get(range(1,m+1),4):
        groups[sum(a),sum(i*i for i in a)].append(a)
    for core in groups.values():
        for pos,u in enumerate(core):
            for v in core[:pos]:
                if disjoint and len(set(u+v))!=8:
                    continue
                d3 = (sum(i**3 for i in u)-sum(i**3 for i in v))%p
                d4 = (sum(i**4 for i in u)-sum(i**4 for i in v))%p
                if not d3:
                    continue
                b = (-d4*pow(2*d3,-1,p))%p
                forbidden_sum = (-3*b*pow(2,-1,p))%p
                if 3<=forbidden_sum<=3*m:
                    continue
                for c in range(p):
                    def residue(i):
                        return (i*i+b*i+c)%p
                    ur,vr = tuple(map(residue,u)),tuple(map(residue,v))
                    if sum(ur)!=sum(vr):
                        continue
                    crossed = sum(i*j for i,j in zip(u,ur))-sum(i*j for i,j in zip(v,vr))
                    sq = sum(j*j for j in ur)-sum(j*j for j in vr)
                    denom = 2*p*crossed
                    if not denom and not sq:
                        C=4
                    elif not denom or (-sq)%denom:
                        continue
                    else:
                        C=(-sq)//denom
                    if C<4:
                        continue
                    X,Y = tuple(C*p*i+r for i,r in zip(u,ur)),tuple(C*p*i+r for i,r in zip(v,vr))
                    assert sum(X)==sum(Y) and sum(t*t for t in X)==sum(t*t for t in Y)
                    shift = sum(t**3 for t in X)-sum(t**3 for t in Y)
                    if shift:
                        return b,c,C,X,Y,shift
    return None

if __name__ == "__main__":
    for p in (47,83,131):
        A = endpoints(p,4,4*p,2)
        assert sidon(A)
        lo = true_forms(A,3)
        assert lo[1:] == (0,0)
        hi = true_forms(A,4)
        print("quadratic digits p,roots,arity3,arity4 =",p,len(A),lo,hi)
    for p in (47,71,101):
        A = endpoints(p,6,20*p*p,3)
        assert sidon(A)
        lo = true_forms(A,5)
        assert lo[1:] == (0,0)
        hi = true_forms(A,6)
        print("cubic digits p,roots,arity5,arity6 =",p,len(A),lo,hi)
    for p in (191,277,397):
        A = endpoints(p,4,4*p,2)
        result = first_proper(A,4)
        print("critical arity4 exact witness search:",p,len(A),result)
        if result:
            break
    for p in (137,173,211):
        A = endpoints(p,6,20*p*p,3)
        result = first_proper(A,6)
        print("cubic height arity6 exact witness search:",p,len(A),result)
        if result:
            break
    for p in (53,79,101,137,163):
        found = tune_quadratic_family(p)
        print("tuned critical strict Sidon arity4:",p,found)
        if found:
            break

    for p in (79,101,137,163,211,251):
        found = tune_quadratic_family(p, disjoint=True)
        print("tuned critical strict Sidon arity4 disjoint:",p,found)
        if found:
            assert len(set(found[3]+found[4]))==8
            break


    # Verify the exact symbolic-p digit identities on a prime from the
    # admissible progression; the theorem uses Dirichlet, not this search.
    from fractions import Fraction
    from math import gcd, lcm
    L, x = 1, 3
    for _ in range(5):
        L, x = 3*L+4*x, 2*L+3*x
    assert (L,x)==(17631,12467) and x%13==0
    m=x//13
    U=(24*m,10*m,-10*m,-24*m)
    V=(L+5,L-5,-L+3,-L-3)
    dp=lambda s: sum(z**s for z in U)-sum(z**s for z in V)
    assert len(set(U+V))==8 and (dp(1),dp(2),dp(3))==(0,0,-96*L)
    assert dp(4)==8*(28322*m**4-11492*m*m+546)
    B=Fraction(-dp(4),2*dp(3))
    A,D=B.numerator,B.denominator
    assert B>4*max(abs(z) for z in U+V)**2
    tau=24*m+1
    forbidden=-3*(B-2*tau)/2
    c,d=forbidden.numerator,forbidden.denominator
    g=gcd(A,d)
    r0=A//4 + (c-A//4)%g
    while gcd(r0,A)!=1:
        r0+=g
    k=((c-r0)//g)*pow(A//g,-1,d//g) % (d//g) if d//g>1 else 0
    mod=lcm(A,d)
    r=(r0+A*k)%mod
    assert gcd(r,mod)==1
    def prime64(N):
        if not (2 <= N < 2**64):
            raise ValueError("64-bit deterministic Miller-Rabin range")
        for v in (2,3,5,7,11,13,17,19,23,29,31,37):
            if N % v == 0:
                return N == v
        odd, s = N-1, 0
        while odd % 2 == 0:
            odd //= 2
            s += 1
        for a in (2,325,9375,28178,450775,9780504,1795265022):
            if a%N==0:
                continue
            v=pow(a,odd,N)
            if v in (1,N-1):
                continue
            for _ in range(s-1):
                v=v*v%N
                if v==N-1:
                    break
            else:
                return False
        return True
    p = next(r+j*mod for j in range(1, 250)
             if gcd(r+j*mod,D*d)==1 and prime64(r+j*mod))
    assert (p-r0)%A==0 and (p-c)%d==0
    fp=c*pow(d,-1,p)%p
    assert fp>3*(p//8)
    X=lambda z:D*z*z+A*z
    Z=lambda S,j:sum(X(z)**j for z in S)
    assert Z(U,1)==Z(V,1) and Z(U,2)==Z(V,2) and Z(U,3)!=Z(V,3)
    t=1+4*(p-r0)//A
    lam=D*(1-Fraction(4*r0,A))
    def digit(z):
        i=tau+z
        assert 1<=i<=p//8
        target=lam*(z*z+B*z)
        return 4*p*i+(target.numerator*pow(target.denominator,-1,p)%p)
    for W in (U,V):
        assert tuple(digit(z) for z in W)==tuple(4*p*tau+t*X(z) for z in W)
    assert len({digit(z) for z in U+V})==8
    got=sum(digit(z)**3 for z in U)-sum(digit(z)**3 for z in V)
    assert got==t**3*(Z(U,3)-Z(V,3)) and got!=0
    print("Pell infinite-family prime and exact remainder:",L,m,A,D,d,mod,p)
