from collections import Counter, defaultdict
from itertools import product
from cmath import exp as cexp
from math import pi


def f(x,k):
    return x**3+k*x


def chord(q,j,u,k):
    v = u-q*j
    s = u+v
    z = 4*(f(u,k)-f(v,k))//q
    assert q*z == 4*(f(u,k)-f(v,k))
    assert z == j*(3*s*s+q*q*j*j+4*k)
    return v,s,z


def conic(q,j,l,u,v,k):
    _,s1,z1 = chord(q,j,u,k)
    _,s2,z2 = chord(q,l,v,k)
    t = z1-z2
    A = 4*j**3-l**3
    C = 48*j*(l**3-j**3)*u*u+4*A*(t-4*k*(j-l))
    assert (2*A*q-12*j*j*u)**2-12*l*A*s2*s2 == C
    if j==l:
        assert t == 3*j*(s1-s2)*(s1+s2)
    return t, C, s2


def fixture():
    # Exact nonzero t and zero norm, with the accepted signed root branch s_2=0.
    assert conic(24,2,1,31,12,0)==(5208,0,0)


def main():
    roots = {-11,-8,-6,-2,0,1,4,7,8,11,14}
    m = 2
    X = [(x,y) for x in roots for y in roots if x>y]
    marks = defaultdict(list)
    for j in range(m,2*m+1):
        jclass = Counter(x%j for x in roots)
        bank = [(x,y) for x,y in X if (x-y)%j==0]
        assert 2*len(bank)==sum(t*t for t in jclass.values())-len(roots)
        for x,y in bank:
            marks[(x-y)//j].append((j,x,y))
    for k in (-8,0,3,19):
        for theta in (0.0,0.07,1/11,0.387):
            sums = {r:cexp(2j*pi*theta*f(r,k)) for r in roots}
            chord_side = 2*sum((cexp(2j*pi*theta*(f(x,k)-f(y,k)))).real
                               for q,edges in marks.items() for j,x,y in edges)
            residue_side = 0.0
            for j in range(m,2*m+1):
                row = defaultdict(complex)
                for x in roots:
                    row[x%j] += sums[x]
                residue_side += sum(abs(s)**2 for s in row.values())-len(roots)
            assert abs(chord_side-residue_side) < 2e-10
        all_nonzero = Counter()
        sum_energies = 0
        for q,edges in marks.items():
            scores = [chord(q,j,u,k)[2]//4 for j,u,y in edges]
            phase_sq = Counter(a-b for a,b in product(scores, repeat=2))
            sum_energies += sum(v*v for v in phase_sq.values())
            for t,v in phase_sq.items():
                if t:
                    all_nonzero[q*t] += v
        divisors_cap = max((sum(1 for q in marks if s%q==0)
                            for s in all_nonzero),default=1)
        assert sum(v*v for v in all_nonzero.values()) <= divisors_cap*sum_energies
        S = {4*f(x,k) for x in roots}
        B = {x+y for x,y in product(S,repeat=2)}
        Y = {a-b for a,b in product(B,repeat=2)}
        W = {a+b-c for a,b,c in product(B,B,B)}
        for q, edges in marks.items():
            d = {chord(q,j,u,k)[2] for j,u,y in edges}
            assert {q*t for t in d} <= Y
            R = {a%q:a for a in B}
            labels = {a+q*(b-c) for a,b,c in product(R.values(),d,d)}
            assert len(labels)==len(R)*len({b-c for b,c in product(d,repeat=2)})
            assert labels <= W
            for (j,u,y),(l,v,w) in product(edges,repeat=2):
                conic(q,j,l,u,v,k)
    for m0 in (7,11,17):
        q0=m0**3
        scale=[]
        for j in range(m0,2*m0+1):
            for s in range(q0*j,q0*j+8):
                t=j*(3*s*s+q0*q0*j*j+4)
                A=t+0.5
                near=((A/j-q0*q0*j*j-4)/3)**0.5
                assert abs(near-s) < 1.0/(q0*m0*m0)
                scale.append(t)
        assert len(scale)>m0
    inert = [5,11,17,23,29,41,47]
    kept = 0
    for q,j,u in product(range(20,40),inert,range(-300,301,3)):
        y,s,z = chord(q,j,u,0)
        if not u or not y or q%j==0 or any(u%p==y%p==0 for p in inert):
            continue
        assert z%j==0 and z%(j*j)!=0
        assert all(z%p for p in inert if p!=j)
        kept+=1
    assert kept>100
    print("verified",sum(map(len,marks.values())), "true raw divisor marks, disjoint fold layers and genuine normalized conics")


if __name__ == "__main__":
    fixture(); main()
