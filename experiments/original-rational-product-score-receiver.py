"""Run with Python 3. Inspect true cubic chords, not independent (U,g) samples."""
from math import gcd
from itertools import permutations
from collections import Counter
from fractions import Fraction

def main():
    counts=Counter(); signs=set(); multi=set(); witness={}
    for kap in (-2,0,3):
        f=lambda x:x**3+kap*x
        for x,y,u,v in permutations(range(1,12),4):
            j,k=x-y,u-v
            g,h=f(x)-f(y),f(u)-f(v)
            t,Z=g-h,j*k
            if not (t and g and h):continue
            d=gcd(k,g//j)
            assert d>0 and t%d==0 and gcd(Z,g)==abs(j)*d
            ds=gcd(j,h//k)
            assert t%ds==0 and gcd(Z,h)==abs(k)*ds
            common=gcd(Z,g)*(1 if Z>0 else -1)
            m,n=g//common,Z//common
            assert n>0 and gcd(m,n)==1
            counts['rows']+=1
            if d>1:counts['nontrivial source d']+=1
            # Every fit is an actual conic on the exact level; no assertion
            # that a conic fitted per record is a single bounded-cost menu.
            for A,B in [(1,2),(2,1),(-1,1)]:
                D=-g*h//Z-B*g-A*Z
                Q=m*m+B*m*n+A*n*n
                L=t*m-D*n
                resultant=D*D+B*t*D+A*t*t
                assert A*Z*Z+B*g*Z+g*h+D*Z==0
                assert L==common*Q
                if not resultant:continue
                assert Q and resultant%Q==0
                j2=Fraction(L,Q*d)
                assert abs(j2)==abs(j)
                assert (g*Q,Z*Q)==(m*L,n*L)
                counts['smooth conic lifts']+=1
                if B*B==4*A:counts['parabolic lifts']+=1
                signs.add((j>0,k>0)); multi.add((kap,t,A,B,D))
                witness.setdefault((A,B,d>1),(x,y,u,v,t,j,k,g,d,Q))
    # A three-infinity cubic chart: homogeneous quadratic H,
    # P=rH, S=sH, R=(s-r)(s-2r)(s-3r), no base points.
    # Choose the coefficient of s^2 using one true row to make a
    # projective cubic fixture with a nontrivial denominator evaluation.
    x,y,u,v=7,2,9,5
    j,k=x-y,u-v
    g=x**3-y**3; t=g-(u**3-v**3); Z=j*k
    common=gcd(Z,g); m,n=g//common,Z//common
    R=(m-n)*(m-2*n)*(m-3*n)
    # H(s,r)=a*s^2+b*r^2, with primitive integer chart after clearing.
    a=Fraction(common*R-n*n,m*m)
    A,B=a.numerator,a.denominator
    H=A*m*m+B*n*n; den=B*R
    assert R!=0 and abs(den)>1 and H!=0
    assert all(A*z*z+B!=0 for z in (1,2,3))
    assert (n*H,m*H)==(Z*den,g*den)
    assert abs(Fraction(H,den*gcd(k,g//j)))==abs(j)
    assert all(gcd(m-z*n,n)==1 for z in (1,2,3))
    assert len(signs)==4 and counts['parabolic lifts']>1000 and len(multi)>1000
    print(dict(counts), 'different conic labels:',len(multi))
    print('parabola true tuple:',witness[(1,2,True)],'three infinity cubic:',(x,y,u,v,t,m,n,R,A,B))
    print('PASS')
if __name__=='__main__':main()
