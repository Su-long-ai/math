# Run: python -B experiments/check_support_growing_fixed_shift_packet.py
from collections import defaultdict, Counter
from fractions import Fraction as Q
from itertools import combinations, product
from math import gcd, prod

def f(x,k): return x**3+k*x
def cof(a,b,k): return a*a+a*b+b*b+k
def data(v,k):
    x,y,u,w=v
    return f(x,k)-f(y,k)-f(u,k)+f(w,k),(u-w)*cof(x,y,k)-(x-y)*cof(u,w,k)

def packet(v, t, s, R, bank):
    return [prod(q for q in bank if s%q and (t-v-j*s)%q==0)
            for j in range(1,R+1)]

bank=(13,17,19,23,29,31,37,41,43,47,53,59)
R=4
native=0
packets=0
coprime=0
composite=0
example=None
for k in (0,2,-3):
    rosters=defaultdict(list)
    for v in product(range(2,15),repeat=4):
        if len(set(v))<4: continue
        s,N=data(v,k)
        if not s: continue
        rosters[s].append((N,v))
    n=0
    for s,B in sorted(rosters.items(),key=lambda i:-len(i[1]))[:12]:
        if not B: continue
        for d in (11,13,35,55,77,143):
            if gcd(s,d)!=1 or 2*R>=d: continue
            # Nonnegative unary weights and an actual deterministic root mask.
            Rst=[(N,v,1+(v[0]%3)) for N,v in B if 4 not in v]
            if not Rst: continue
            mu=Counter()
            for N,v,w in Rst: mu[N*pow(s,-1,d)%d]+=w
            lhs=sum((R+1-abs(j))*sum(w*mu[(a+j)%d] for a,w in mu.items())
                    for j in range(-R,R+1))
            rhs=sum(sum(mu[(a+i)%d] for i in range(R+1))**2 for a in range(d))
            assert lhs==rhs and lhs*d >= (R+1)**2*sum(mu.values())**2
            jpart=sum(2*(R+1-j)*sum(w*z for a,v,w in Rst for b,u,z in Rst
                                    if (b-a-j*s)%d==0)
                        for j in range(1,R+1))
            assert jpart==lhs-(R+1)*sum(w*w for w in mu.values())
            native+=1
    for s,B in sorted(rosters.items(),key=lambda i:-len(i[1])):
        if len(B)<12: break
        for (a,X),(b,Y) in product(B,repeat=2):
            if len(set(X+Y))<8 or any(b-a-j*s==0 for j in range(1,13)): continue
            P=packet(a,b,s,12,bank)
            for i,j in combinations(range(12),2):
                assert gcd(P[i],P[j])==1
                coprime+=1
            for j,D in enumerate(P,1):
                assert (b-a-j*s)%D==0
                if sum(D%q==0 for q in bank)>=3:
                    composite+=1
                    # If the eventual integer shift is divisible by some old factors,
                    # dropping these factors remains an actual smaller true divisor.
                    smaller=D//gcd(D,j)
                    assert (b-a-j*s)%smaller==0 and gcd(smaller,j)==1
            if sum(D>1 for D in P)>=3: packets+=1
            if example is None and sum(D>1 for D in P)>=4 and sum(sum(D%q==0 for q in bank)>=3 for D in P)>=1:
                example=(k,s,X,Y,a,b,[(j,D) for j,D in enumerate(P,1) if D>1])
            n+=1
            if n>=5000: break
        if n>=5000: break

# Exact reciprocal selection bound over real distinct primes.
family=list(combinations(bank,4))
W=sum(Q(1,prod(D)) for D in family)
for p in bank:
    Wp=sum(Q(1,prod(D)) for D in family if p in D)
    assert Wp/W <= Q(4*max(bank),(len(bank)-4)*p)

assert native>150 and packets>1000 and coprime>100000 and composite>10 and example
print({"true_weighted_fejer_charts":native,"multiple_shift_packets":packets,
       "same_pair_coprime_comparisons":coprime,"three_prime_composite_marks":composite,
       "physical_example":example})
