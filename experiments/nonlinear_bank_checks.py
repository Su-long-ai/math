"""Exact shifted product/quotient rewire, global t-lifts and weighted off-diagonal cap."""
from collections import Counter,defaultdict
from itertools import product
from math import gcd
from fractions import Fraction
def run():
    total=rehit=systems=0
    for a,b,c in ((1,0,0),(1,4,-3),(-2,3,-1),(3,-2,7)):
      for num,den in ((0,1),(-3,1),(3,2),(-13,3)):
        P=lambda x:a*x**3+b*x*x+c*x
        F=lambda X:a*X**3+(b*den-3*a*num)*X**2+(3*a*num*num-2*b*den*num+c*den**2)*X
        A=sorted({den*x+num for x in (1,2,4,5,7,9)})
        aa=a;bb=b*den-3*a*num;cc=3*a*num*num-2*b*den*num+c*den**2
        sums=defaultdict(list); ratios=defaultdict(list)
        for x,y in product(A,repeat=2):
            sums[x*y].append((x,y))
            if x*y:ratios[Fraction(x,y)].append((x,y))
        sum_counts=Counter();rat_counts=Counter()
        for p,row in sums.items():
            cnt=Counter(F(x)+F(y) for x,y in row)
            assert max(cnt.values())<=6
            for (x,y),(z,w) in product(row,repeat=2):
                t=F(x)+F(y)-F(z)-F(w);s=x+y;j=s-z-w;v=x-y
                if not t:continue
                assert j and t%j==0
                assert (3*aa*(3*s-2*j)+4*bb)**2+3*(3*aa*v)**2==36*aa*(t//j)+16*bb**2-12*aa*bb*j-36*aa*cc
                if x*y*z*w:sum_counts[t]+=1
                total+=1
        for slope,row in ratios.items():
            cnt=Counter(F(x)-F(y) for x,y in row)
            if slope!=1:assert max(cnt.values())<=3
            for (x,y),(z,w) in product(row,repeat=2):
                t=F(x)-F(y)-F(z)+F(w)
                if t:
                    assert x*w==y*z and t==F(x)+F(w)-F(y)-F(z)
                    rat_counts[t]+=1;rehit+=1
        assert sum_counts==rat_counts
        systems+=1
    print('PASS:',systems,'cubics/affine shifts;',total,'true nonzero product norm records;',rehit,'reversed nonzero quotient records and exact score histograms')
if __name__=='__main__':run()
