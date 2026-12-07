from itertools import combinations_with_replacement
from fractions import Fraction


def main():
    candidates=[]
    for ell in range(3,13):
        for e in range(ell//2+1):
            for c in range(1,7):
                if ell+(ell%2)>e+c:
                    continue
                for D in combinations_with_replacement(range(2,13),c):
                    if sum(D)+ell!=12 or max(D)<4:
                        continue
                    if sum(x>=4 for x in D)<2 and max(D)<5:
                        continue
                    candidates.append((ell,e,D))
    assert candidates==[(3,1,(2,2,5)),(4,2,(2,6)),(4,2,(3,5)),(4,2,(4,4))]
    assert (12-5)**2>4*Fraction(16,3)
    print('PASS: exact line/conductor combinatorics leaves four Hodge/conic-pencil cases')


if __name__=='__main__':
    main()
