from collections import Counter, defaultdict

def modinv(a,p):
    return pow(a % p, -1, p)

def check_prime(p,a,b,c,d):
    assert p > 3 and a % p
    def P(x):
        return (a*x**3+b*x**2+c*x+d) % p
    def phi(x):
        return (3*a*x*x+2*b*x) % p

    fibres=Counter()
    score=Counter()
    for x in range(p):
        for y in range(p):
            T=(P(x)+P(y))%p
            L=(phi(x)+phi(y))%p
            fibres[(T,L)]+=1
            score[T]+=1

    assert max(fibres.values()) <= 6
    assert max(score.values()) <= 3*p

    # Verify the cubic-in-S elimination for every residue pair.
    for (T,L),cnt in fibres.items():
        roots=0
        for S in range(p):
            poly=(
                3*a*a*S**3
                +6*a*b*S**2
                +(4*b*b-6*a*c-3*a*L)*S
                +(6*a*T-2*b*L-12*a*d)
            )%p
            if poly==0:
                roots+=1
        assert roots <= 3
        assert cnt <= 2*roots

    # Complete-state all-delta union count for each (C,K):
    # pairs U,V with T(U)=T(V)=C and Phi(U)Phi(V)=K.
    pairs_by_T=defaultdict(list)
    for x in range(p):
        for y in range(p):
            pairs_by_T[(P(x)+P(y))%p].append((x,y,(phi(x)+phi(y))%p))
    max_union=0
    for C, pairs in pairs_by_T.items():
        byL=Counter(L for _,_,L in pairs)
        for K in range(p):
            total=0
            for L,m in byL.items():
                if K:
                    if L:
                        total += m*byL[(K*modinv(L,p))%p]
                else:
                    # count ordered (U,V) with L_U L_V=0
                    pass
            if K==0:
                z=byL[0]
                N=len(pairs)
                total=2*z*N-z*z
            max_union=max(max_union,total)
            # Over the full field this is O(p), the analogue of O(n)
            # when the physical root set has one representative per residue.
            assert total <= 36*p
    return max(fibres.values()), max_union

fixtures=[
    (47,1,0,1,0),
    (59,2,3,5,7),
    (71,4,9,2,11),
]

for args in fixtures:
    f,u=check_prime(*args)
    print("p =",args[0],"max(T,Phi) fibre =",f,"max union =",u)

print("pair-score/potential fibre and all-delta union regression: PASS")
