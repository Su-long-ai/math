"""A05 exact checks: carry-cycle telescoping and cofactor non-cocycle."""

def P(x, a=1, b=0, c=0, d=0):
    return a*x**3 + b*x**2 + c*x + d

def cofactor(u, v, a=1, b=0, c=0):
    return a*(u*u + u*v + v*v) + b*(u+v) + c

def omega(x, y, z, w, a=1, b=0, c=0):
    j = x-y
    jp = z-w
    return j*cofactor(z, w, a, b, c) - jp*cofactor(x, y, a, b, c)

def mixed_unit_difference(x, y, z, w, a=1, b=0, c=0):
    return (omega(x+1,y,z+1,w,a,b,c)
            - omega(x+1,y,z,w,a,b,c)
            - omega(x,y,z+1,w,a,b,c)
            + omega(x,y,z,w,a,b,c))

def check_carry_cycle(xs, p):
    assert len(xs) >= 3 and xs[0] == xs[-1]
    scores = [P(xs[i])-P(xs[i+1]) for i in range(len(xs)-1)]
    residues = [s % p for s in scores]
    carries = [(s-r)//p for s,r in zip(scores,residues)]
    assert sum(scores) == 0
    assert sum(carries) == -sum(residues)//p
    return sum(residues), sum(carries)

def run():
    # Mixed finite difference is independent of lower coefficients.
    for a in (1,2,3,-1):
        for b,c in ((0,0),(2,-3),(-4,5)):
            x,y,z,w = 2,1,7,3
            got = mixed_unit_difference(x,y,z,w,a,b,c)
            expected = a*(2*z+w-2*x-y)
            assert got == expected
            assert got != 0

    # The carry sum is fixed by the row residues on every closed root cycle.
    for p in (101, 103, 107):
        residues, carries = check_carry_cycle([2,5,9,4,2],p)
        assert carries == -residues//p

    # A concrete cofactor determinant is not invariant under a companion
    # endpoint change, unlike the carry sum on a closed root cycle.
    base = omega(2,5,7,11)
    assert omega(2,5,8,11) != base
    print("A05 phase checks PASS")

if __name__ == "__main__":
    run()
