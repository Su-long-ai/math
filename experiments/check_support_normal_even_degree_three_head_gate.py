from fractions import Fraction
from itertools import combinations
from random import Random


def add(A, B, p):
    return [((A[i] if i < len(A) else 0) + (B[i] if i < len(B) else 0)) % p
            for i in range(max(len(A), len(B)))]


def mul(A, B, p):
    C = [0]*(len(A)+len(B)-1)
    for i, a in enumerate(A):
        for j, b in enumerate(B):
            C[i+j] = (C[i+j]+a*b) % p
    return C


def prod_roots(roots, p):
    F = [1]
    for a in roots:
        F = mul(F, [-a, 1], p)
    return F


def choose_r(r, k, p):
    c = 1
    for j in range(k):
        c = c * (r-j) * pow(j+1, -1, p) % p
    return c


def main():
    base_cases = trials = 0
    for m in range(3, 71):
        d = 2*m
        for loss in (0, 1):
            s = d-loss
            for k in range(1, s+1):
                if s % k:
                    continue
                E = min(1, Fraction(2, k))+Fraction(2*k, 3*s)
                assert (E > 1+Fraction(2, 3*(d-1))) == (loss == 0 and k == 2)
                base_cases += 1
    rng = Random(13)
    for m, p in ((3,7), (6,13), (9,19), (12,73), (15,31), (18,37), (24,97), (30,61)):
        roots = [i for i in range(p) if pow(i, 2*m, p) == 1]
        split = [i for i in roots if pow(i, 3, p) == p-1]
        rest = [i for i in roots if i not in split]
        assert len(split)==3 and len(rest)==2*m-3
        if m <= 6:
            choices = list(combinations(rest, m-2))
        else:
            choices = [rng.sample(rest, m-2) for _ in range(60)]
        for subset in choices:
            A = prod_roots(subset, p)
            B = prod_roots([i for i in rest if i not in subset], p)
            lhs = mul([1,0,0,1],mul(A,B,p),p)
            target = [p-1] + [0]*(2*m-1) + [1]
            assert lhs==target
            for w0 in split:
                w = [0]*m
                for t in range((m-1)//3 + 1):
                    w[3*t] = w0*choose_r(pow(3,-1,p),t,p) % p
                assert mul(mul(w,w,p),w,p)[:m] == [p-1,0,0,p-1][:m]+[0]*max(0,m-4)
                scale = -w0*A[0]*pow(B[0],-1,p) % p
                # Scale B to impose coincidence at this chosen flex.
                # The resulting U=A*w²+scale*B*w still cannot vanish to order m.
                assert any(add(mul(A,w,p),[scale*b % p for b in B],p)[:m])
                trials += 1
    print(f'PASS: {base_cases} price exponents, {trials} actual split mixed flex lifts')


if __name__ == "__main__":
    main()
