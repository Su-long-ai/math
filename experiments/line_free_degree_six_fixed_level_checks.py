from itertools import product
from fractions import Fraction
from decimal import Decimal, localcontext

checks=0
for r,p in [((1,3,4,5),5),((1,2,3,4),23),((2,3,5,7),17),((3,4,5,6),23)]:
    for j in range(4):
        for tail in product(range(p),repeat=3-j):
            v=[0]*j+[1]+list(tail)
            assert not all(sum(e*ri**(3-k)*vi**k for e,ri,vi in zip((1,1,-1,-1),r,v))%p==0
                           for k in (1,2,3))
            checks+=1
with localcontext() as ctx:
    ctx.prec=40
    gamma=Decimal('0.5')+1/Decimal(6).sqrt()
    limit=(3+2*gamma)/(2+3*gamma)
    assert Decimal('1.019')<limit<Decimal('1.020')
    assert Decimal(2)/Decimal(6).sqrt()<gamma<1
print(f"PASS: {checks} exact projective finite-field exclusions across four templates, and exponent checks")
