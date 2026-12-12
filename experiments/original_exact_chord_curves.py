"""Finite checks on actual cubic-score equalities. No asymptotic inference."""
from collections import Counter, defaultdict
from cmath import exp, pi
from itertools import combinations, product
from math import isclose


def phase(t):
    return exp(2j*pi*(t % 1))


def proof_arithmetic(P, Q, a, b, c):
    f = lambda x: a*x**3 + b*x*x + c*x
    D = tuple(y-x for x, y in zip(P, Q))
    Z = tuple(6*a*x + 3*a*d + 2*b for x, d in zip(P, D))
    assert sum(map(f, P)) == sum(map(f, Q))
    A1, A3 = sum(D), sum(d**3 for d in D)
    rhs = -3*a*a*A3 - (12*a*c-4*b*b)*A1
    assert sum(d*z*z for d,z in zip(D,Z)) == rhs
    assert sum((3*a*x*y+b*(x+y)+c)*d for x,y,d in zip(P,Q,D)) == -a*A3
    return D, Z, A1, A3


def special(P, D, c, H, expected):
    Q = tuple(x+d for x,d in zip(P,D))
    _, Z, S, B = proof_arithmetic(P, Q, 1, 0, c)
    assert H(S) == B
    count = 0
    for i,j in combinations(range(4),2):
        x,y = D[i],D[j]
        if x*y <= 0:
            continue
        count += 1
        z,k = x+y,x**3+y**3
        s,b = S-z,B-k
        assert H(s) == b
        if expected == "complement":
            assert H(z) == k and s and H(s+z)-H(z)-H(s) == 0
            assert any(H(s+w)-H(w)-H(s) for w in range(5))
        if expected == "minority":
            u = min(D)
            assert sum(u+h == s for h in D if h > 0)
            assert any(H(u+h) != u**3+h**3 for h in range(5))
        if expected == "grid":
            assert H(s) == s**3 and any(H(u) != u**3 for u in range(5))
    assert count
    if expected == "opposite":
        t = D[0]
        assert t == -D[1] and D[3] == 0
        target = -12*((Q[2]**3-P[2]**3) + c*D[2])
        assert t*(Z[0]-Z[1])*(Z[0]+Z[1]) == target
        assert bool(target) == (c == -7)
    print("exception", expected, "P,Q", P, Q, "c", c, "allowed tails", count)


special((1,1,2,2), (1,1,-1,-1), 0, lambda x:x**3/4, "complement")
special((1,)*4, (1,)*4, -7, lambda x:x*x-5*x+8, "complement")
special((2,)*4, (1,1,1,-1), -25, lambda x:x*x-x, "minority")
special((1,)*4, (1,1,1,0), -7, lambda x:x*x-3*x+3, "grid")
special((1,2,1,1), (1,-1,2,0), -13, lambda x:x**3, "opposite")
special((1,3,1,1), (1,-1,2,0), -7, lambda x:x**3, "opposite")


def actual(A, a, b, c, p):
    f = lambda x:a*x**3+b*x*x+c*x
    shores = defaultdict(list)
    for P in product(A,repeat=4):
        shores[sum(map(f,P))].append(P)
    T = sum(len(L)**2 for L in shores.values())
    assert T >= len(A)**8/(4*(max(map(f,A))-min(map(f,A)))+1)
    bins, lags, modal, branches = Counter(), Counter(), Counter(), Counter()
    proper_mark = None
    for row in shores.values():
        for P,Q in product(row,repeat=2):
            D,Z,S,B = proof_arithmetic(P,Q,a,b,c)
            bins[B] += 1
            v = f(Q[2])+f(Q[3])-f(P[2])-f(P[3])
            lags[v] += 1
            if B % p == 0:
                modal[v] += 1
                if B and len(set(P+Q)) == 8 and not proper_mark:
                    signs = tuple(map(f,Q))+tuple(-f(u) for u in P)
                    if all(sum(U) for k in range(1,5) for U in combinations(signs,k)):
                        proper_mark = (P,Q,v,B)
            if sum(bool(u) for u in D) < 3:
                continue
            i,j = next((i,j) for i,j in combinations(range(4),2) if D[i]*D[j]>0)
            x,y = D[i],D[j]
            z,k = x+y,x**3+y**3
            s,t = S-z,B-k
            assert z and k and k % z == 0 and z**3-k == 3*z*x*y
            # Irreducible conic F(X,Y) = Y^2 + X - B^2 - S (not a graph Y=H(X)).
            assert (t*t+s-B*B-S) % z == 0
            # Choose an affine line, checking its zero tail separately.
            lam = -(x*x-x*y+y*y) if (abs(x)&1) else 2
            tail = (B+lam*S)-(t+lam*s)
            if tail:
                assert tail % z == 0
                branches["divisor"] += 1
            else:
                assert z*z+3*(x-y)**2 == -4*lam
                branches["hexagonal"] += 1
            norm = x*Z[i]**2+y*Z[j]**2
            assert bool(norm) == bool(Z[i] or Z[j])
    assert sum(bins.values()) == T and bins[0] >= len(A)**4
    assert min(branches['divisor'],branches['hexagonal']) > 0
    shifts = (0, 1/(5*max(map(abs,map(f,A)))), 1/13, 2/7)
    # For alpha=j/p take the exact Fourier coefficients of C(theta,alpha)^2.
    # K_d is their correlation; compare to literal p-divisible true words.
    coeff = Counter((f(y)-f(x),(y-x)**3) for x,y in product(A,repeat=2))
    J = [0.0]*len(shifts)
    for j in range(p):
        pair = defaultdict(complex)
        for (u,m),w in coeff.items():
            pair[u] += w*phase(j*m/p)
        layer = defaultdict(complex)
        for x,xx in pair.items():
            for y,yy in pair.items():
                layer[x+y] += xx*yy
        for i,d in enumerate(shifts):
            value = sum(abs(w)**2*phase(d*v) for v,w in layer.items())
            assert abs(value.imag) < 1e-6 and value.real >= -1e-6
            J[i] += value.real/p
    for d,tot in zip(shifts,J):
        H = sum(z*phase(d*v) for v,z in lags.items()).real
        lhs = sum(z*phase(d*v) for v,z in modal.items()).real
        assert isclose(lhs,tot,rel_tol=1e-8,abs_tol=1e-6)
        assert lhs+1e-6 >= H/p
    print("actual", (a,b,c), "n", len(A), "T", T, "T/n^5", round(T/len(A)**5,4),
          "self", bins[0], "A3 labels",len(bins), "p",p,"nonzero marked",
          sum(modal.values())-bins[0], "sign cases", dict(branches), "proper", proper_mark)
    return proper_mark


actual((-7,-5,-2,0,1,3,4,8),3,2,-4,7)
actual(tuple(range(1,10)),-2,5,1,11)
witness = actual(tuple(range(1,15)),1,0,0,13)
assert witness


def guarded():
    # Distinct ordered roots and prime-pair unique lifts are imposed literally.
    A = tuple(range(1,49))
    bank = (5,7,11,13,17,19)
    p = 47
    f = lambda x:x**3+2*x
    pairs = defaultdict(list)
    for x,y in product(A,repeat=2):
        if x != y:
            pairs[x].extend((q,y) for q in bank if (x-y)%q == 0)
    approve = {(x,q,r) for x,q,r in product(A,bank,bank)
               if q != r and all((y-x)%(q*r) for y in A if x != y)}
    labels = defaultdict(list)
    for a in A:
        for q,b in pairs[a]:
            for r,c in pairs[b]:
                if (b,q,r) not in approve or a == c:
                    continue
                for s,d in pairs[c]:
                    if (c,r,s) not in approve or b == d:
                        continue
                    for t,e in pairs[d]:
                        if a != e or (d,s,t) not in approve or (a,t,q) not in approve:
                            continue
                        X,L = (a,b,c,d),(q,r,s,t)
                        v = f(a)-f(b)+f(c)-f(d)
                        m = (a-b)**3+(c-d)**3
                        for Y,R,k in labels[v,m%p]:
                            if len(set(X+Y)) != 8 or m == k:
                                continue
                            P,Q = (b,d,Y[0],Y[2]), (a,c,Y[1],Y[3])
                            signs = tuple(map(f,Q))+tuple(-f(u) for u in P)
                            if any(sum(U)==0 for j in range(1,5) for U in combinations(signs,j)):
                                continue
                            D,Z,S,B = proof_arithmetic(P,Q,1,0,2)
                            assert m-k == B != 0 and B%p == 0
                            for words,marks in ((X,L),(Y,R)):
                                for i in range(4):
                                    assert [u for u in A if (u-words[i-1])%marks[i-1]==0 and
                                            (u-words[(i+1)%4])%marks[i]==0] == [words[i]]
                            print("guarded", X,L,Y,R,"v",v,"A3",B,"p",p)
                            return True
                        labels[v,m%p].append((X,L,m))
    return False


assert guarded()
