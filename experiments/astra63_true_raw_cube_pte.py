"""Check true lifting, repeated vertices, moment cancellation and no-wrap boundary."""
from collections import Counter
from itertools import product


def residue_cubes(H, q):
    lifts = {x % q: x for x in H}
    assert len(lifts) == len(H)
    for points in product(lifts, repeat=4):
        x, v, w, z = points
        steps = (v-x, w-x, z-x)
        residues = [ (x + sum(t*b for t,b in zip(steps,mask)))%q
                     for mask in product((0,1), repeat=3) ]
        if all(y in lifts for y in residues):
            yield [lifts[y] for y in residues], tuple(lifts[y]-lifts[x] for y in (v,w,z))


def true_sample(H, q):
    assert {x+y-u-v for x,y,u,v in product(H,repeat=4)
            if (x+y-u-v)%q == 0} == {0}
    hist = Counter()
    degenerate = 0
    for corners, steps in residue_cubes(H,q):
        for mask,value in zip(product((0,1), repeat=3),corners):
            assert value == corners[0]+sum(s*b for s,b in zip(steps,mask))
        sums = [sum((-1)**(3-sum(mask))*value**k
                    for mask,value in zip(product((0,1),repeat=3),corners))
                for k in range(4)]
        a,b,c = steps
        assert sums[:3] == [0,0,0] and sums[3] == 6*a*b*c
        if not all(steps):
            degenerate += 1
        else:
            assert sums[3]
            hist[sums[3]] += 1
    m = len(H)
    true_num = sum(hist.values())
    assert (true_num+degenerate)*(q**4) >= m**8
    assert degenerate <= 3*m**3
    for d,num in hist.items():
        assert num <= m*sum(6*a*b*c==d for a,b,c in
                            product({x-y for x,y in product(H,repeat=2)},repeat=3))
    return m,q,true_num,degenerate,len(hist)


def bad_sample():
    H = [0,1,2,6,7,8,9,10]
    q = 11
    fails = 0
    for corners,steps in residue_cubes(H,q):
        if all(steps) and any(value != corners[0]+sum(s*b for s,b in zip(steps,mask))
                              for mask,value in zip(product((0,1),repeat=3),corners)):
            fails += 1
    assert fails
    return fails


if __name__ == "__main__":
    print("dense no-wrap: m,q,true cubes,degenerate,distinct:",true_sample(
          [1037+x for x in range(24) if x%7 not in (2,5)], 50))
    binary_box = [sum(3**i*b for i,b in enumerate(bits))
                  for bits in product((0,1),repeat=4)]
    assert all(a == b or 2*b != a+c for a,b,c in product(binary_box,repeat=3))
    print("3AP-free true sample:",true_sample(binary_box, 128))
    print("false raw lifts when no-wrap dropped:",bad_sample())
