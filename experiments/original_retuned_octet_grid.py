"""Finite checks only. Complex floating comparisons are marked as such."""
from cmath import exp, pi
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product, combinations


def moment(X):
    c=Counter(sum(t) for t in product(X,repeat=4))
    return sum(j*j for j in c.values())


def octets(X):
    rows=defaultdict(list)
    for t in product(X,repeat=4):
        rows[sum(x**3 for x in t)].append(t)
    return [a+b for row in rows.values() for a,b in product(row,repeat=2)]


def balanced(w, d):
    return w[0]**d+w[1]**d-w[4]**d-w[5]**d


def mul(a,b):
    return [[sum(x*z for x,z in zip(i,j)) for j in zip(*b)] for i in a]


def gram(X,Z,p):
    # Uniform 7-position family, last negative slot fixed.
    T,n=len(Z),len(X)
    assert all(moment([x**3 for x in Y])*n**5 <= T*len(Y)**5
               for i in range(1,n+1) for Y in combinations(X,i))
    O=[exp(2j*pi*i/p) for i in range(p)]
    def g(i,j,x):
        return (i*(j+1)*x**3+i*i*(j+2)*x*x+(i+1)**2*(j+3)*x)%p
    a=Counter((w[0],w[4]) for w in Z)
    M=[[n*a[x,y] for y in X] for x in X]
    assert M==list(map(list,zip(*M))) and sum(map(sum,M))==n*T
    triples=Counter(sum(t) for t in product([x**3 for x in X],repeat=3))
    assert all(a[x,y]==sum(m*triples[s+x**3-y**3] for s,m in triples.items())
               for x,y in product(X,repeat=2))
    # g-vector phases have a common mask. Check the actual comparison,
    # not just a test on the Gram matrix alone.
    inds=range(p)
    phases=[[sum((1 if j<4 else -1)*g(i,j,x)
                 for j,x in enumerate(w[:7]))%p for w in Z] for i in inds]
    c=[(-1)**((w[0]+w[3]+w[4])%2) for w in Z]
    val=[sum(k*O[r] for k,r in zip(c,ph))/T for ph in phases]
    for j in range(7):
        C=[[abs(sum(O[(g(i,j,x)-g(i,j,y))%p] for i in inds)/p)**2
            for y in X] for x in X]
        tr=sum(C[r][s]*M[r][s] for r,s in product(range(n),repeat=2))/(n*T)
        assert (sum(map(abs,val))/p)**12 <= tr+1.e-10
        for i,k in product(inds,repeat=2):
            cross=sum(O[(u-v)%p] for u,v in zip(phases[i],phases[k]))/T
            h={x:g(i,j,x)-g(k,j,x) for x in X}
            rhs=sum(m*O[(h[x]-h[y])%p] for (x,y),m in a.items())/T
            assert abs(rhs.imag)<1.e-10 and abs(cross)**6<=rhs.real+1.e-10
        M2=mul(M,M)
        M4=mul(M2,M2)
        assert tr**4<=sum(C[r][s]*M4[r][s] for r,s in
                          product(range(n),repeat=2))/(n*T**4)+1.e-10
    print("numerical seven-slot comparisons",7*p*p,"T",T)
    # Counterexample for the same-letter ratio; exact nonzero baseline.
    B=set(X[:n//2])
    hits=sum(1 for w in Z if w[0] in B and w[4] not in B)
    lag=Counter((w[0]*(w[0] not in B)+w[4]*(w[4] in B))%p for w in Z)
    assert lag[0]>=hits>0
    assert len(set(x%p for x in X))==n
    assert sum((x-y)%p==0 for x,y in product(X,repeat=2))==n


def rows(X,Z,q,p):
    C=Counter((balanced(w,1),balanced(w,2)%q,balanced(w,3)) for w in Z)
    S=Counter()
    for w in Z:
        S[balanced(w,1),balanced(w,2)%q,balanced(w,3)]+=(-1)**(w[3]%2)
    # Two true octets combined; keep the lower reading while applying
    # the same marking to both factors.
    C2,S2=Counter(),Counter()
    for (x,y,z),u in C.items():
        for (r,t,d),v in C.items():
            h=(x+r,(y+t)%q,z+d)
            C2[h]+=u*v
            S2[h]+=S[x,y,z]*S[r,t,d]
    T=len(Z)
    assert sum(C2.values())==T*T
    L=defaultdict(Counter)
    U=defaultdict(Counter)
    K=defaultdict(Counter)
    for (x,y,z),v in C2.items():
        assert abs(S2[x,y,z])<=v
        L[x,y][z]=v
        U[x,y][z%p]+=v
        K[x,y][z%p]+=S2[x,y,z]
    assert len(L)<=(16*max(X)+1)*q
    masses={r:sum(row.values()) for r,row in L.items()}
    def budget(A):
        return p*sum(Fraction(sum(v*v for v in row.values()),masses[r])
                     for r,row in A.items())
    assert budget(K)<=budget(U) and budget(L)<=budget(U)
    diff={z-z2 for row in L.values() for z in row for z2 in row if not (z-z2)%p}
    assert budget(U)<=len(diff)*budget(L)
    O=lambda v:exp(2j*pi*v)
    # Independently maximize over a grid of real linear phases.
    nsum=0
    for a in range(p):
        val=max(abs(sum(v*O(t*x/13+b*y/q+a*z/p)
                        for (x,y,z),v in S.items()))**4
                for t in range(13) for b in range(q))
        nsum+=val
    assert nsum<=float(budget(U)*T*T)*(1+1.e-9)
    print("integer row budgets + numerical maxima",p,q,len(L),len(diff))


def special(p):
    X=tuple(i+p*(i**3%p) for i in range(1,p+1))
    assert max(X)<=p*p and len({x%p for x in X})==p
    for a in range(p//100+1):
        assert all((a*p*x**3-a*x+a*i)%(p*p)==0 for i,x in enumerate(X,1))
    return p//100+1


def main():
    X=(1,2,3,5,6)
    Z=octets(X)
    gram(X,Z,11)
    for q,p in [(1,5),(5,5),(5,7),(7,49)]:
        rows(X,Z,q,p)
    print("all-root special residue checks",sum(special(p) for p in (101,307,1009)))
    T=moment([x**3 for x in range(1,10)])
    assert T==119369==moment([(9*x)**3 for x in range(1,10)])
    print("PASS true fifth-scale dilation",T)


if __name__=="__main__":
    main()
