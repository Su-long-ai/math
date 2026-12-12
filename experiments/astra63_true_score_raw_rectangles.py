"""Verify the actual same-residue rectangle identities and the no-wrap hypothesis."""
from collections import defaultdict
from itertools import combinations_with_replacement, product
from math import gcd


def f(y):
    return y**3+2*y*y+3*y+1


def table(H, d, residue):
    X = {residue+d*h for h in H}
    remainders = defaultdict(set)
    exact = defaultdict(list)
    for x,y,z in product(X,repeat=3):
        w = y+z-x
        if w in X and y != x and z != x:
            h,k = y-x,z-x
            value = f(w)-f(y)-f(z)+f(x)
            assert value == h*k*(3*(2*x+h+k)+4) and value and value%(d*d) == 0
            remainders[value%d**3].add(value)
            exact[value].append((x,h,k))
    assert all(len({base for base,i,j in rows if (i,j)==steps}) == 1
               for rows in exact.values() for steps in {(i,j) for _,i,j in rows})
    return remainders,exact


def no_wrap():
    H, d, r = (0,1,11,12), 65537, 2
    assert gcd(3*r*r+4*r+3,d)==gcd(3*r+2,d)==1
    X = [r+d*h for h in H]
    for k in range(1,9):
        sums = {sum(t) for t in combinations_with_replacement([f(x) for x in X],k)}
        assert len({y%d**3 for y in sums}) == len(sums)
    residue, exact = table(H,d,r)
    assert all(len(s)==1 for s in residue.values())
    return len(exact),sum(map(len,exact.values())),len(residue)


def false_wrap():
    H,d,r = tuple(range(5)),65537,2
    rem,exact = table(H,d,r)
    repeated = [x for x in rem.values() if len(x)>1]
    assert repeated
    one = f(r+3*d)-f(r+d)-f(r+2*d)+f(r)
    two = f(r+4*d)-f(r+2*d)-f(r+3*d)+f(r+d)
    assert two-one==12*d**3
    return len(exact),len(rem),len(repeated),(two-one)//(d**3)

if __name__ == "__main__":
    print("true fit: exact readings, ordered rectangles, residues:",no_wrap())
    print("failure when no-wrap is removed: exact readings, residues, colliding residue groups, collision difference over d^3:",false_wrap())
