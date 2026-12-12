"""Exact CRT and real-width regression for short-parent frequency boxes."""
from fractions import Fraction
from itertools import product
from math import lcm


def cubic(x):
    return x**3 - 7*x


def nearest(v):
    return (v + Fraction(1, 2)).numerator // (v + Fraction(1, 2)).denominator


def exact_cases():
    M = 180
    # Build a reduced a/Q with large absolute Q and small modular inverse d.
    d,b = 17,7
    q = M**3 + ((-pow(b, -1, d)-M**3) % d)
    a = (b*q+1)//d
    single = (b,d,Fraction(1,d*q),173)
    assert Fraction(a,q) == Fraction(b,d) + single[2]
    assert (a*d-b*q) == 1
    cases = [
        (single,),
        ((7,29,Fraction(1,29*M**3),53),
         (8,31,Fraction(-1,31*(M**3+1)),71)),
        ((5,18,Fraction(1,18*(M**3+11)),41),
         (7,45,Fraction(0),74)),
        ((1,1,Fraction(1,M**3),151),),
    ]
    anchors = (-100,-33,2,81,159)
    targets = (-147,-56,-2,1,31,101,144,179)
    n_checks = 0
    n_true_matches = 0
    n_adaptive_residues = 0
    for parents in cases:
        D = lcm(*(d for _,d,_,_ in parents))
        for x, y0 in product(anchors,targets):
            phases = tuple(Fraction(b,d)+eps for b,d,eps,_ in parents)
            centers = tuple((alpha*(cubic(y0)-cubic(x))+
                             Fraction((-1)**i,9*H))%1
                            for i,(alpha,(_,_,_,H)) in enumerate(zip(phases,parents)))
            lanes = {}
            found_target = False
            for y in range(-M,M+1):
                h = cubic(y)-cubic(x)
                ks = []
                live = True
                for alpha,center,(b,d,eps,H) in zip(phases,centers,parents):
                    m = nearest(alpha*h-center)
                    residual = alpha*h-center-m
                    k = d*m-b*h
                    assert d*residual == d*eps*h-d*center-k
                    assert (b*h+k)%d == 0
                    n_checks += 1
                    if abs(residual) > Fraction(1,H):
                        live = False
                    ks.append(k)
                if not live:
                    continue
                n_true_matches += 1
                found_target |= (y == y0)
                key = tuple(ks)
                if key in lanes:
                    assert (h-lanes[key])%D == 0
                else:
                    lanes[key] = h
                for k,center,(b,d,eps,H) in zip(ks,centers,parents):
                    assert abs(d*eps*h-d*center-k) <= Fraction(d,H)
                    if eps:
                        assert abs(h-(d*center+k)/(d*eps)) <= 1/(H*abs(eps))
            assert found_target
            n_adaptive_residues += len({h%D for h in lanes.values()})
    assert n_true_matches >= len(cases)*len(anchors)*len(targets)
    print(f"exact phase tests={n_checks}; true matches={n_true_matches}; "
          f"simultaneous admissible residues={n_adaptive_residues}")


if __name__ == "__main__":
    exact_cases()
