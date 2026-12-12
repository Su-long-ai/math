from collections import Counter, defaultdict
from itertools import product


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
    print("verified",sum(map(len,marks.values())), "true raw divisor marks, disjoint fold layers and genuine normalized conics")


if __name__ == "__main__":
    fixture(); main()
