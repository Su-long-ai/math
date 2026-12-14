"""Projective plus/minus infinity and common-direction jet certificates."""
from collections import Counter, defaultdict
from itertools import combinations, product
from original_source_curve_jet import add, scale, mul, powers, section, cube_sum


def rank_test(forms, degrees, p):
    # Full rank at sum(d_i-1)+1 rules out even a geometric basepoint.
    n = sum(degrees) - 2
    index = {m:i for i,m in enumerate(powers(n))}
    dim = len(index)
    basis = {}
    for F,d in zip(forms,degrees):
        assert all(sum(a) == d for a in F)
        for r,s,t in powers(n-d):
            row = [0]*dim
            for (i,j,k),a in F.items():
                row[index[i+r,j+s,k+t]] = a % p
            for idx in range(dim):
                if not row[idx]:
                    continue
                if idx not in basis:
                    inv = pow(row[idx], -1, p)
                    basis[idx] = [(x*inv) % p for x in row]
                    break
                a = row[idx]
                row = [(x-a*y) % p for x,y in zip(row, basis[idx])]
    return len(basis) == dim


def positions(p):
    sites = defaultdict(list)
    for a in range(p):
        for b in range(p):
            sites[(a**3+b**3)%p].append((a,b))
    for x in range(1,p):
        plus, minus = defaultdict(list), defaultdict(list)
        for eps, items, out in ((1,sites[p-2],plus),(-1,sites[0],minus)):
            for a,b in items:
                if b:
                    y = (-(1+x*a*a)*pow(b*b,-1,p)) % p
                    out[y].append((1,eps,a,b))
        for y in sorted(plus):
            if y and (x**3-y**3)%p and len(plus[y]) == len(minus[y]) == 6:
                if any(not a or not b for _,_,a,b in plus[y]+minus[y]):
                    continue
                yield x,y,plus[y],minus[y]


def dot(T,V):
    return sum(x*y for x,y in zip(T,V))


def lin(V,Z):
    out = {}
    for v,z in zip(V,Z):
        out = add(out, scale(z,v))
    return out


def jets(P,c,v,p,Z):
    # v=(1,1,a,b); choose Y_1=s as parameter. Dot B_1=dot B_2=0.
    _,_,a,b = v
    x,y=P[2:]
    L = [t*t+c for t in P]
    D0 = dot(L,v)%p
    assert D0 and a*b
    j = (2*a*b*(x*b-y*a)) % p
    assert j
    r = (D0*b*b*pow(j,-1,p)) % p
    t = (-D0*a*a*pow(j,-1,p)) % p
    B = (0,0,r,t)
    assert dot([w*w for w in v],B)%p == 0
    assert (2*dot([u*w for u,w in zip(P,v)],B)-D0)%p == 0
    h = ((P[0]+P[1])*pow(2,-1,p)+dot(L,B)*pow(D0,-1,p)) % p
    Z2 = [mul(z,z) for z in Z]
    S = add(Z[0],Z[1])
    N = lin([w*w for w in v],Z)
    D = lin(v,Z2)
    E = lin(B,Z2)
    J = lin([u*w for u,w in zip(B,v)],Z)
    A = add(scale(D,2),scale(mul(S,N),-1))
    H = add(mul(A,add(scale(D,h),scale(E,-1))),
            mul(S,add(mul(N,E),scale(mul(D,J),-2))))
    return [N,D,A,H]


def verify(P,c,p,plus,minus,debug):
    L = [t*t+c for t in P]
    Lt = [L[1],L[0],L[2],L[3]]
    for v in plus+minus:
        assert dot([w*w for w in v],P)%p == 0
        assert not sum(w**3 for w in v)%p
        if not (dot(L,v)%p and dot(Lt,v)%p):
            return False
    if len({dot(L,v)%p for v in minus}) != 6:
        return False
    bank = [(2,3,5), (7,11,13)]
    needed = {(i,j,k) for i,j in combinations(range(6),2) for k in range(4)}
    covered = {}
    for h in bank:
        Z = section(h)
        F = cube_sum(Z)
        tests = [jets(P,c,v,p,Z) for v in plus]
        for i,j,k in list(sorted(needed)):
            d = [1,2,2,4][k]
            if rank_test([F,tests[i][k],tests[j][k]],[3,d,d],p):
                covered[i,j,k] = h
                needed.remove((i,j,k))
        if not needed:
            break
    if debug or not needed:
        print("CERT", p,P,c,"plus",plus,"minus",minus,
              "planes",dict(Counter(covered.values())), "left",sorted(needed), flush=True)
    return not needed


def fixed(c):
    p = 433
    P = (2+c,432-c,10,23)
    plus, minus = next((U,V) for x,y,U,V in positions(p) if (x,y)==(10,23))
    assert verify(P,c,p,plus,minus,True)


def physical(n,c):
    rows = defaultdict(list)
    for P in product(range(1,n+1),repeat=4):
        rows[sum(x**3+3*c*x for x in P)].append(P)
    T = kept = const = conv = 0
    for D,members in rows.items():
        T += len(members)**2
        for P in members:
            d = P[0]-P[1]
            if not d:
                continue
            S = P[0]+P[1]
            count = Counter()
            for Y in members:
                L = sum((x*x+c)*(y-x) for x,y in zip(P,Y))
                Q = sum(x*y*y-(x*x-c)*y-c*x for x,y in zip(P,Y))
                h = Y[0]-Y[1]
                U = Y[0]+Y[1]
                Lp = L-d*h*S
                Qp = Q-d*h*(U-S)
                assert sum((y-x)**3 for x,y in zip(P,Y)) == -3*Q
                assert sum((y-x)**3 for x,y in zip((P[1],P[0],*P[2:]),Y)) == -3*Qp
                assert Q*Lp-Qp*L == d*h*((U-S)*Lp-S*Qp)
                if not L*Lp or Q*Lp==Qp*L:
                    continue
                kept += 1
                # A source-adaptive projective relation: choose most
                # frequent nonzero difference in the reciprocal chart.
                from math import gcd
                a,b = Q*Lp-Qp*L,L*Lp
                z = gcd(a,b)*(1 if b>0 else -1)
                count[a//z,b//z] += 1
                if len(set(P+Y))==8:
                    conv += 1
            if count:
                const += max(count.values())
    assert T >= kept >= const > 0 and conv > 0
    print("PASS true adjacent",n,c,"T,n5,unequal,menu,eight distinct",
          T,n**5,kept,const,conv,flush=True)


if __name__ == "__main__":
    fixed(0)
    fixed(1)
    print("PASS both adjacent plus jet configurations")
    physical(12,0)
    physical(12,1)
