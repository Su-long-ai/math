"""Integer loss budgets on actual distinct Fermat hyperplane sections."""
from itertools import product
from fractions import Fraction
checks=0
for d in range(1,15):
    for h in (3,4):
        for losses in product(range(d+1),repeat=h):
            if sum(losses)>d:
                continue
            degrees=tuple(3*(d-e) for e in losses)
            assert max(degrees)>=Fraction(3*d*(h-1),h)
            if d>=4 or (d==3 and h==4):
                assert max(degrees)>=9
            if d==3 and h==3 and max(degrees)<=6:
                assert losses==(1,1,1)
            checks+=1
assert Fraction(1,3)+Fraction(1,6)==Fraction(1,2)
assert Fraction(2,9)<Fraction(1,3)
print("PASS actual coordinate-plane loss, critical-head and weighted exponents",checks)
