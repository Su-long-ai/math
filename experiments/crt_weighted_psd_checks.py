from itertools import permutations, product
import numpy as np
import random, cmath, math
rng=random.Random(152904)
def err(x,y):
    assert abs(x-y) < 2e-8 * max(abs(x),abs(y),1),(x,y)
def trial(P,Q,mode):
    masses = np.zeros((P,Q),int)
    U=np.zeros((P,Q),complex)
    for r,s in product(range(P),range(Q)):
        m=(rng.randint(1,4) if mode<2 else rng.randint(0,4) if rng.random()<.65 else 0)
        masses[r,s]=m
        U[r,s]=sum(1 if mode==0 else cmath.exp(2j*math.pi*rng.random()) for i in range(m))
    Dp=max(masses.sum(axis=1))
    Dq=max(masses.sum(axis=0))
    if Dp>Dq:
        U=U.T
        masses=masses.T
        Dp,Dq=Dq,Dp
        P,Q=Q,P
    B=masses.max()
    cols=list(permutations(range(Q),4))
    rows=list(product(range(P),repeat=4))
    got=np.zeros(16,complex)
    exact=0j
    for ss in cols:
        for rs in rows:
            eqmask=sum(1<<j for j in range(4) if rs[j]==rs[(j+1)%4])
            w=math.prod(U[rs[j],ss[j]].conjugate()*U[rs[j],ss[(j+1)%4]] for j in range(4))
            if eqmask==0: exact+=w
            t=eqmask
            while True:
                got[t]+=w
                if not t: break
                t=(t-1)&eqmask
    Abs2=abs(U)**2
    dr=Abs2.sum(axis=1); ds=Abs2.sum(axis=0)
    G=U.conj().T@U
    C=G-np.diag(G.diagonal()); C2=C@C
    Phi=lambda H: np.trace(H@C2)-sum(H.diagonal()*C2.diagonal())
    V=U*Abs2
    Q4=sum(Abs2[r,s]*(abs(sum(U[r,t].conjugate()*C[s,t] for t in range(Q)))**2
                    -sum(Abs2[r,t]*abs(C[s,t])**2 for t in range(Q)))
             for r,s in product(range(P),range(Q)))
    single=Phi(U.conj().T@(dr[:,None]*U))-Phi(V.conj().T@U)-Phi(U.conj().T@V)-Q4
    def double(disjoint):
        ans=0
        for r,rp in product(range(P),repeat=2):
            for k,l in permutations(range(Q),2):
                mass=Abs2[r,k]*Abs2[rp if disjoint else r,l]
                rem=[U[r,s].conjugate()*U[rp,s] for s in range(Q) if s not in (k,l)]
                ans+=mass*(abs(sum(rem))**2-sum(abs(z)**2 for z in rem))
        return ans
    dsame=sum(math.prod(Abs2[r,s] for s in ss) for r in range(P) for ss in cols)
    zbase=np.trace(C2@C2)-2*sum(C2.diagonal()**2)+sum((abs(C)**4).flat)
    rhs=[]
    for mask in range(16):
        m=mask.bit_count()
        rhs.append(zbase if m==0 else single if m==1 else double(mask in (5,10)) if m==2 else dsame)
        err(got[mask],rhs[-1])
    err(exact,sum((-1)**m.bit_count()*rhs[m] for m in range(16)))
    # Explicit generous constants in the proved weighted pointwise estimate.
    lpos=np.maximum(np.linalg.eigvalsh(C),0)
    K=Dp*B; D=Dq*B
    assert single.real <= 3*K*sum(lpos**3)+8*D**2*np.trace(C2).real+1e-6
    assert min(double(True),double(False)) >= -K**2*sum(ds**2)-1e-6
    assert dsame <= K**2*sum(dr**2)+1e-6
    assert exact.real + 1e-6 >= .5*np.trace(C2@C2).real - 200*D**2*np.trace(C2).real - 6*K**2*sum(ds**2)-3*K**2*sum(dr**2)
for mode in range(3):
    for _ in range(20):
        trial(rng.randrange(1,6),rng.randrange(1,7),mode)
print('PASS 60 weighted multi-edge cases (complete all-ones, complete complex phases, irregular complex phases); all 16 inclusion-exclusion terms, exact final trace, and pointwise bounds.')
