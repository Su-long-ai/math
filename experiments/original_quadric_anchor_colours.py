"""Finite arithmetic diagnostics, not an asymptotic or geometric proof."""
from collections import Counter
from fractions import Fraction as F
from itertools import combinations, permutations, product


def g(x, k):
    return x**3 + k*x


def true_ledger():
    results = []
    for A, k in ((tuple(range(1,15)), 0),
                 (tuple(i*i+2 for i in range(1,15)), -7)):
        n = len(A)
        eq = None
        prescribed_H = sum(g(x,k) for x in A[:4])
        prescribed_c = A[0]*A[1]-A[2]*A[3]
        for sig in ((1,1,1,1), (1,-1,1,1), (-1,-1,1,1), (-1,-1,-1,-1)):
            levels = Counter()
            proper = Counter()
            hits = Counter()
            for raw in product(A, repeat=4):
                word = tuple(x*e for x,e in zip(raw, sig))
                H = sum(g(x,k) for x in word)
                levels[H] += 1
                if len(set(raw)) < 4:
                    continue
                proper[H] += 1
                assert all(g(x,k)+g(y,k)!=0 for x,y in combinations(word,2))
                # A levelwise, predetermined quadric, including signed words.
                x,y,z,w = word
                c = prescribed_c if H==prescribed_H else (0 if H%2 else H%13)
                if x*y - z*w == c:
                    hits[H] += 1
            T = sum(q*q for q in levels.values())
            if eq is None:
                eq=T
            assert T==eq
            assert sum(levels[h]*v for h,v in hits.items()) <= sum(
                levels[h]*v for h,v in proper.items()) <= T
            if sig==(1,1,1,1):
                assert hits
                results.append((n, max(A), T, sum(hits.values())))
                if k==0:
                    assert n**5<=T<=10*n**5
    return results


def graph_patterns():
    pairs = list(combinations(range(4), 2))
    counts = Counter()
    for values in product((-1,0,1),repeat=6):
        A = dict(zip(pairs,values))
        def a(i,j): return A[min(i,j),max(i,j)]
        for ds in product((0,1),repeat=4):
            def cap(j,k): return ds[j] or ds[k] or a(j,k)
            if any(not any(cap(j,k) for j,k in combinations(
                     [x for x in range(4) if x!=i],2)) for i in range(4)):
                continue
            if not any(values):
                counts["separable"]+=1
                continue
            for i,l,j,k in permutations(range(4)):
                if cap(j,k) and (a(i,j)*a(l,k)!=a(i,k)*a(l,j)
                                  or (not a(l,j) and a(i,j))):
                    counts["pivot"]+=1
                    break
            else:
                if sum(map(bool,values))==2:
                    assert not any(ds)
                    assert any(a(i,j)*a(k,l) for i,j,k,l in permutations(range(4)))
                    counts["matching"]+=1
                    continue
                p,q,r=a(0,1)*a(2,3),a(0,2)*a(1,3),a(0,3)*a(1,2)
                assert p==q==r!=0
                counts["rank-one"]+=1
    assert len(counts)==4
    return sorted(counts.items())


def pivots_and_products():
    pivots=matches=0
    for a,b,c,d in product(range(-2,3),repeat=4):
        det=a*d-b*c
        if not det: continue
        for x,l in product((3,-4,8),(-9,5)):
            u,v = F(3,5), F(-7,4)
            I = d*(u+c*l)-c*(v+d*l)
            assert (d*(u+a*x)-c*(v+b*x)-I)/det==x
            pivots+=1
    u,v,r,s=map(F,("1/3","-2/5","7/3","-11/4"))
    for alpha,beta,x,y,z,w in product((-3,2), (5,-7),
                                       (3,-8),(1,-2),(5,-4),(7,-6)):
        C=alpha*(x+u)*(y+v)+beta*(z+r)*(w+s)
        if not C: continue
        A=F(alpha,beta)*(x+u)
        B=A*v-C/beta
        Ap=F(beta,alpha)*(z+r)
        Bp=Ap*s-C/alpha
        gamma=Ap*s-Bp
        ratio=(A*v-B)/gamma
        assert ratio==F(alpha,beta) and x==A/ratio-u
        matches+=1
    return pivots,matches


def rank_one():
    cases=0
    for B,gamma in product((F(7,13), F(-2,3)),(0,9,-7)):
        u=[1,F(2,5),F(-3,8),F(5,9)]
        e=[0,3,-2,1]
        for d in ([3,1,-2,1],[0]*4):
            for w in permutations((5,8,-11,14)):
                q=(B+sum(a*t for a,t in zip(u,w)))**2+gamma
                q+=sum((a*t+b)*t for a,b,t in zip(d,e,w))
                for i in (1,2,3):
                    j,k=[s for s in (1,2,3) if s!=i]
                    Z=B+u[i]*w[i]
                    W=gamma+d[i]*w[i]**2+e[i]*w[i]
                    v=[s for s in range(4) if s!=i]
                    assert q==(Z+sum(u[s]*w[s] for s in v))**2+W+sum(
                        (d[s]*w[s]+e[s])*w[s] for s in v)
                    # Normalize from a signed arbitrary projective multiple.
                    a=F(-11,7)
                    a0j, a0k, ajk=2*a*u[j],2*a*u[k],2*a*u[j]*u[k]
                    assert a0j*a0k/(2*ajk)==a
                    if not any(d):
                        rho=e[j]/u[j]
                        I=gamma-rho*B
                        assert (W-rho*Z-I)/(e[i]-rho*u[i])==w[i]
                    cases+=1
    return cases


def four_edge_decoder():
    seen=Counter()
    checks=zero=0
    for a,b,c,d in permutations(range(-8,9),4):
        s,t,z=(a**j+b**j-c**j-d**j for j in (1,2,3))
        D=(s*s-t)//2
        h=c+d
        assert 2*D==s*s-t and a*b==c*d+s*h+D
        assert z==s**3-3*D*(h+s)-3*s*c*d
        if s:
            assert 3*(s*c+D)*(s*d+D)==3*D**2+s*(s**3-3*D*s-z)!=0
        else:
            assert t and 2*z==3*t*h and 2*(a-c)*(b-c)==-t
            zero+=1
        for k in (0,-5):
            # Alternating sum of true edge displacements.
            v=(-z-k*s, 7*s, 3*t-2*s)
            assert (v[1]//7,(v[2]+2*s)//3,-v[0]-k*s)==(s,t,z)
        seen[s,t,z]+=1
        checks+=1
    assert zero and max(seen.values())>=4
    return checks,zero,len(seen),max(seen.values())


def square_profiles():
    n=0
    for b,d,u,t,h,k in product((1,3,7),(-2,1,5),(0,1,3),
                                range(-5,6),(-5,-2,1),(-3,2)):
        A=-d*u*u
        def root(q):
            assert (A+d*(u+b*q)**2)%b==0
            return (A+d*(u+b*q)**2)//b
        def P(q): return g(root(q),-7)
        diff=P(t+h+k)-P(t+h)-P(t+k)+P(t)
        assert diff%(h*k)==0
        n+=1
    return n


def exponents():
    count=0
    for delta,over,a in product(map(F,("0.001","0.07","0.112","0.15","0.22")),
                                map(F,("0","0.01","0.2","0.5","0.7")),
                                map(F,("0.02","0.1","0.25","1/3"))):
        T=5+delta
        R=1+delta+over
        if R>2: continue
        s=T-R-3
        r=F(1,3)
        J=max(F(0),r+6-T-R)
        N=3-a
        Q=T-2*R
        assert 3*J<s
        assert 2*N+4*s-3*Q==T+2*R-6-2*a
        assert 2*N+4*s-3*Q>=F(1,3)+3*delta>J
        assert N+3*s-2*Q==T+R-a-6
        if delta>F(1,9):
            assert T+R-F(2,9)-6>0
        count+=1
    return count


if __name__=="__main__":
    for f in (true_ledger, graph_patterns, pivots_and_products, rank_one,
              four_edge_decoder, square_profiles, exponents):
        print("PASS",f.__name__, f())
