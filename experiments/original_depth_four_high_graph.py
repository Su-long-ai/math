"""Literal cubic score Gram, true cyclic aliases, and joint grid witnesses."""
from cmath import exp
from collections import Counter,defaultdict
from itertools import product
from math import tau


def pe(x):
    return exp(1j*tau*(x%1))


def powers(A,kap):
    vals=tuple(x**3+kap*x for x in A)
    pair=Counter(a+b for a,b in product(vals,repeat=2))
    return vals,pair


def H(pair,d):
    acc=defaultdict(complex)
    for s,t in product(pair,repeat=2):
        acc[s+t]+=pair[s]*pair[t]*pe(d*s)
    return sum(abs(z)**2 for z in acc.values())


def coarse_counts(p,pair,m,h=4):
    base={0}
    for _ in range(m):
        base={x+y for x in base for y in pair}
    # m is the number of binary pieces. Use actual sign-fold differences.
    grid=defaultdict(list)
    D=p**h
    for z in base:
        grid[z%D].append(z)
    return len({a-b for A in grid.values() for a,b in product(A,repeat=2)})


def actual_test(A,kap,p,theta,d,h=4):
    vals,pair=powers(A,kap)
    N=p**h
    char=[pe(a/N) for a in range(N)]
    weight0=[pe(theta*z) for z in vals]
    weight1=[pe((theta+d)*z) for z in vals]
    F0=[sum(w*char[(a*z)%N] for w,z in zip(weight0,vals)) for a in range(N)]
    F1=[sum(w*char[(a*z)%N] for w,z in zip(weight1,vals)) for a in range(N)]
    G=[abs(x*y)**4 for x,y in zip(F0,F1)]
    U=[sum(G[b::p])/p**(h-1) for b in range(p)]
    modes=[sum(U[b]*pe(-m*b/p) for b in range(p))/p for m in range(p)]
    assert abs(sum(abs(u)**2 for u in U)/p-sum(abs(v)**2 for v in modes))<1e-5*max(U)**2
    assert abs(sum(U)/p-modes[0])<1e-6*max(U)
    E=tuple(max(range(b,N,p),key=lambda a:G[a]) for b in range(p))
    assert len({a%p for a in E})==p
    r=Counter()
    coeff=defaultdict(complex)
    for z,count in pair.items():
        r[z%N]+=count
        coeff[z%N]+=count*pe(theta*z)
    assert sum(abs(coeff[s])**2/r[s] for s in r)<=len(A)**2+1e-7
    for a in E:
        direct=sum(coeff[s]*char[(a*s)%N] for s in r)
        assert abs(direct-F0[a]**2)<1e-6
    Gram=lambda a,b: sum(r[s]*char[((a-b)*s)%N] for s in r)
    Fplain=lambda d: sum(char[(d*z)%N] for z in vals)
    for a,b in product(E,repeat=2):
        assert abs(Gram(a,b)-Fplain((a-b)%N)**2)<1e-6
    trace=sum(abs(Gram(a,b))**2 for a,b in product(E,repeat=2))
    lam=sum(abs(F0[a])**4 for a in E)/len(A)**2
    assert trace+1e-4>=lam**2
    diff=Counter((a-b)%N for a,b in product(E,repeat=2))
    assert all(sum(c for v,c in diff.items() if v%p==b)<=p for b in range(p))
    # Compare the true unfiltered continuous H and the actual whole finite comb.
    L=coarse_counts(p,pair,2,h)
    cases=[]
    for dd,k in diff.most_common(min(len(diff),4)):
        if not dd:
            continue
        pairs=[(a,b) for a,b in product(E,repeat=2) if (a-b)%N==dd]
        assert len(pairs)==k and dd%p
        for eta,i0,i1,reverse in [(dd/N,F0,F0,False),(d+dd/N,F0,F1,False),
                                  (d-dd/N,F0,F1,True)]:
            shift=(-dd)%N if reverse else dd
            actual=[(a if reverse else b) for a,b in pairs]
            witness=sum(abs(i0[b]*i1[(b+shift)%N])**4 for b in actual)/N
            fine=sum(abs(i0[b]*i1[(b+shift)%N])**4 for b in range(N))/N
            h=H(pair,eta)
            assert 0<witness<=fine+1e-6
            assert fine<=L*h+1e-4*max(1,h)
            cases.append((dd,k,round(witness,2),round(h,2)))
    # True multi-shift array, not claiming all tests pass a large-n threshold.
    shifts=(0,d,E[0]/N,(E[1]-E[0])/N)
    arrays=[[sum(pe(ds*z)*w*char[(a*z)%N] for w,z in zip(weight0,vals))
             for a in range(N)] for ds in shifts]
    many=[abs(arrays[0][a]*arrays[1][a]*arrays[2][a]*arrays[3][a])**2 for a in range(N)]
    Eu=[max(range(b,N,p),key=lambda a:many[a]) for b in range(p)]
    assert len(set(a%p for a in Eu))==p and all(many[a]>0 for a in Eu)
    print("native high graph true Gram",len(A),kap,p,h,"aliases",L,
          "Frobenius square",round(trace,2),"literal H cases",cases,
          "four-shift positive checks",len(Eu))



def finite_joint_dual():
    """Use the true positive H measure, not a product of independent score copies."""
    vals,pair=powers(tuple(range(2,10)),2)
    raw=Counter()
    for u,v in product(pair,repeat=2):
        raw[u-v]+=pair[u]*pair[v]
    T=sum(m*m for m in raw.values())
    assert abs(H(pair,0)-T)<1e-8
    nu={x:m*m/T for x,m in raw.items()}

    # Two genuine rational grids, with variable multiplicities in the first digit.
    banks=[]
    for p,h in [(3,5),(5,4)]:
        D=p**h
        bank=list(range(p))+[p+b for b in range(0,p,2)]
        assert len(set(bank))==len(bank)
        for t in [0,1,17,34,D//p-1]:
            fourier=[sum(pe(a*(t+w*D//p)/D) for a in bank)/len(bank)
                     for w in range(p)]
            first=defaultdict(complex)
            for a in bank:
                first[a%p]+=pe(a*t/D)/len(bank)
            lhs=sum(abs(v)**2 for v in fourier)
            rhs=p*sum(abs(v)**2 for v in first.values())
            assert abs(lhs-rhs)<1e-8
        banks.append((D,bank))
    (D,A),(E,B)=banks
    joint=sum(H(pair,a/D+b/E)/T for a,b in product(A,B))/(len(A)*len(B))
    byscore=sum(m*(sum(pe(a*x/D) for a in A)/len(A))
                 *(sum(pe(b*x/E) for b in B)/len(B)) for x,m in nu.items())
    assert abs(joint-byscore)<1e-9 and joint>0
    print("literal joint dual measure",len(nu),"score gaps with mass",
          len(A)*len(B),"true combined H tests",round(joint,9))


if __name__=="__main__":
    actual_test(tuple(range(1,12)),0,5,1/17117,1/17143)
    actual_test((3,4,5,6,8,10,11,13,14),-8,5,2/22109,1/22123)
    actual_test(tuple(range(2,12)),4,7,1/24593,2/24631)

    actual_test(tuple(range(1,9)),1,3,1/16763,1/16811,5)
    finite_joint_dual()
