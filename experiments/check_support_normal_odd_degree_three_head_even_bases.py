from fractions import Fraction
from itertools import product


def order_lower(m, e, own):
    if not own:
        return 2*m*e-1
    if e == 1:
        return m
    return 2*m*e-m-1


def main():
    exps = multiplicities = initial_order_cases = 0
    for m in range(2, 25):
        d = 2*m+1
        for loss in (0, 1):
            s = d-loss
            for k in range(1, s+1):
                if s % k:
                    continue
                E = min(1, Fraction(2,k))+Fraction(2*k,3*s)
                assert (E > 1+Fraction(2,3*(d-1))) == (k==2 and loss==1)
                exps += 1
        for a,b,c in product(range(1,d-1), repeat=3):
            if not (a<=b<=c and a+b+c<=d):
                continue
            p = m if a==1 else 2*m-(m+a)//a
            deg = d-2-p
            R = d-a-b
            assert R > deg >= 0
            assert min(order_lower(m,a,True)-p*a, order_lower(m,b,True)-p*b)>=0
            for e in range(1,R+1):
                assert order_lower(m,e,False)-p*e>=0
                for q in range(p,d-2):
                    assert order_lower(m,e,False)-q*e>=e
            multiplicities += 1
        for a,b in product(range(m+3), repeat=2):
            low,high = min(a,b),max(a,b)
            if low <= m-2:
                assert 2*low+1 < low+m
                if high >= m-1:
                    assert min(2*high+1, high+m) >= 2*m-1 > 2*low+1
                else:
                    assert (2*a+1==2*b+1)==(a==b)
                initial_order_cases += 1
        assert 3*(m-1)>3*(m-2)
    print(f'PASS: {exps} head exponents, {multiplicities} ordered multiplicity patterns, '
          f'{initial_order_cases} low-jet comparisons')


if __name__ == '__main__':
    main()
