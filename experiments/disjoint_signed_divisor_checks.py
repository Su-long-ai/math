"""Actual all-positive eight-root collisions with signed-only divisor marks."""
A,B,C,D = 88,94,106,8
assert 12**3+1**3==9**3+10**3
assert 12*A*A+B*B==9*C*C+10*D*D
for p in (2_000_003, 2_000_029, 2_000_039):
    plus=(12*p+A,12*p-A,p+B,p-B)
    minus=(9*p+C,9*p-C,10*p+D,10*p-D)
    assert min(plus+minus)>0 and len(set(plus+minus))==8
    assert sum(x**3 for x in plus)==sum(x**3 for x in minus)
    for x,y in ((plus[0],plus[1]),(plus[2],plus[3])):
        assert (x**3+y**3)%p==0
        assert x**3+y**3==x**3-(-y)**3!=0
    assert all((x**3-y**3)%p for x in plus for y in minus)
print("true eight-root signed score divisors and odd reflection pass")
