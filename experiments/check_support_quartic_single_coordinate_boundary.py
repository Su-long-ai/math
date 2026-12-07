from fractions import Fraction
from itertools import product
from sympy import Matrix


def leading(support,slope):
    m=min(a+b*slope for a,b in support)
    return {(a,b) for a,b in support if a+b*slope==m}


def main():
    for signs in product((-1,1),repeat=3):
        s,t,u=signs
        A=Matrix([[1,s,t],[s,1,u],[t,u,1]])
        assert A.rank()==(1 if s*t*u==1 else 3)
        assert all(A.extract(S,S).rank()==1 for S in ((0,1),(0,2),(1,2)))
        if s*t*u==-1:
            # The missing-axis polar cannot vanish on the other 2-axis root.
            for h,(a,b) in enumerate(((1,2),(0,2),(0,1))):
                assert A[h,a]-A[a,b]*A[h,b]!=0
    shapes=[
      ([(0,4),(1,0),(1,1),(2,0)], Fraction(1,4), {(0,4),(1,0)}),
      ([(0,4),(1,1),(1,2),(2,0)], Fraction(1,3), {(0,4),(1,1)}),
      ([(0,4),(1,3),(1,2),(2,0)], Fraction(1,2), {(0,4),(1,2),(2,0)}),
      ([(0,4),(1,3),(2,2),(2,1),(3,0)], Fraction(2,3), {(0,4),(2,1)}),
      ([(0,4),(1,3),(2,2),(3,0)], Fraction(3,4), {(0,4),(3,0)}),
    ]
    for data,slope,target in shapes:
        assert leading(data,slope)==target
    print('PASS: exact signed rank-three polar table and five independent Newton supports')


if __name__=='__main__':
    main()
