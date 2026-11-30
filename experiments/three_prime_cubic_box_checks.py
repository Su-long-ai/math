"""Exact checks of a proper three-prime cube with nonzero ordinary defect."""
from itertools import product


def main():
    primes = (11, 17, 23)
    R = 11*17*23
    X, A, B, C, D = 3225, 93058, 104742, 211871, -6*R
    z = {v: X+A*v[0]+B*v[1]+C*v[2]+D*v[0]*v[1]*v[2]
         for v in product((0,1), repeat=3)}
    sign = lambda v: (-1)**sum(v)
    W = X+A+B+C
    assert W == 96*R and W**3-(W+D)**3 == 6*A*B*C
    assert min(z.values()) > 0 and len({x%R for x in z.values()}) == 8
    assert sum(sign(v)*x**3 for v,x in z.items()) == 0
    assert sum(sign(v)*x for v,x in z.items()) == 6*R
    for j,p in enumerate(primes):
        r = []
        h = []
        for u in (0,1):
            face = [v for v in z if v[j] == u]
            residues = {z[v]%p for v in face}
            assert len(residues) == 1
            r.append(residues.pop())
            for k in (1,2,3):
                assert sum(sign(v)*z[v]**k for v in face) % R == 0
            h.append(sum(sign(v)*z[v] for v in face)//R)
        assert r[0] != r[1]
        assert sum(c*c*d for c,d in zip(r,h)) % p == 0
    print("3 proper prime faces, 8 distinct actual roots, exact cube equality, "
          f"nonzero ordinary defect {6*R}, and all first carry congruences PASS")


if __name__ == '__main__':
    main()
