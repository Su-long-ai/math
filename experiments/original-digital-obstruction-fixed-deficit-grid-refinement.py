from collections import defaultdict
from fractions import Fraction as Rat
from itertools import product
from math import ceil, prod
from random import Random


def circle_distance(x):
    x %= 1
    return min(x, 1-x)


def choose_crt(residues, moduli):
    q=prod(moduli)
    return sum(b*(q//m)*pow(q//m,-1,m) for b,m in zip(residues,moduli))%q


def digital_regression():
    r,L,s=6,3,2
    qs=(47**3,53**3)
    beta=((37,91),(71,113))
    Q=prod(qs)
    w=[choose_crt([row[i%s] for row in beta],qs)+Q*32**(i+1)
       for i in range(r)]
    for q,bs in zip(qs,beta):
        assert all(w[i]%q==bs[i%s] for i in range(r))
    addresses=list(product(range(L),repeat=r))
    scores={tuple(k):sum(x*a for x,a in zip(k,w)) for k in addresses}
    assert len(set(scores.values()))==L**r
    rng=Random(28653)
    Y=rng.sample(list(scores.values()),43)
    eps=Rat(1,8)
    J=ceil(r*L/eps)
    for q,bs in zip(qs,beta):
        buckets=defaultdict(list)
        for a in range(q):
            buckets[tuple(J*((a*b)%q)//q for b in bs)].append(a)
        row=max(buckets.values(),key=len)
        actual=[(a-row[0])%q for a in row]
        assert len(actual)>q/J**s>=4
        for a in actual:
            assert all(circle_distance(Rat(a*y,q))<eps for y in Y)
        # An exact, narrow arc collision check with a genuinely separated
        # first digit; the full asymptotic all-slope statement is analytic.
        found=False
        for a in (1,5,11,29,47,81,123):
            rho=Rat(1,10000)
            t=Rat(a*w[0],q)
            if min(circle_distance(k*t) for k in range(1,L))<=4*rho:
                continue
            fibres=defaultdict(list)
            for k,y in scores.items():
                fibres[k[1:]].append(Rat(a*y,q)%1)
            assert all(len(v)==L and all(circle_distance(x-y)>4*rho
                       for i,x in enumerate(v) for y in v[i+1:]) for v in fibres.values())
            found=True
            break
        assert found
        print("strict grid fibre, body, rounded common bound",q,len(actual),len(scores),len(Y))


if __name__=="__main__":
    digital_regression()
