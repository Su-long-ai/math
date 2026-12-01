"""Exact honest-axis and affine-resultant checks, no external dependencies."""
from fractions import Fraction
from itertools import permutations
from math import gcd

def main():
    count=0
    for a,b,c,d in permutations(range(1,14),4):
        h=a+b-c-d;k=a*a+b*b-c*c-d*d;X=a+b+c+d
        l=a**3+b**3-c**3-d**3;V=c*c+d*d;S=a+b;T=c+d
        R=(a-c)*(a-d)*(b-c)*(b-d)
        assert 12*R==h**4+3*k*k-4*h*l
        assert 2*l==3*V*h+3*k*S-(S**3-T**3)
        count+=1
        if h==0:continue
        assert (4*l-3*k*X)%h==0
        assert (2*l)%gcd(h,k)==0
        for slope,pitch in ((-2,3),(4,-1),(0,0)):
            intercept=k-slope*h;total_intercept=X-pitch*h
            assert (4*l-3*intercept*total_intercept)%h==0
            affine_beta=R-slope*h
            assert 3*k*k==-h**4+4*(l+3*slope)*h+12*affine_beta
        for kap in (-9,4):
            score=l+kap*h
            assert (4*score-3*k*X)%h==0
            assert (2*score)%gcd(h,k)==0
    print(f"PASS honest-axis, depressed and affine-resultant identities on {count} ordered distinct blocks")
if __name__=="__main__":
    main()
