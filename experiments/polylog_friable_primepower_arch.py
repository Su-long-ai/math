"""Exact residue-torus checks for the prime-power scalar Gauss tensor.

The vector sums are independently evaluated in a small finite field
containing every needed root of unity (no numerical Fourier rounding).
The finite-field identity is a regression, not the integer-energy proof.
"""
from itertools import product
from math import gcd


def prime(q):
    return q > 1 and all(q % k for k in range(2, q) if k*k <= q)


def test_ring(p,m,generators,orders,tests):
    q = p**m
    exponent = max(q, max(orders))
    least_common = q*max(orders)//gcd(q,max(orders))
    ell = next(1+j*least_common for j in range(1,100)
               if prime(1+j*least_common))
    def root_of_unity(d):
        return next(a for a in range(1,ell) if pow(a,d,ell) == 1
                    and all(pow(a,k,ell) != 1 for k in range(1,d)))
    additive = root_of_unity(q)
    orders_roots = [root_of_unity(k) for k in orders]
    units = {}
    for row in product(*[range(k) for k in orders]):
        v=1
        for b,k in zip(generators,row):
            v = v*pow(b,k,q)%q
        assert v not in units
        units[v] = row
    assert set(units)=={v for v in range(1,q) if gcd(v,q)==1}
    assert exponent >= q
    char_rows = tuple(product(*[range(k) for k in orders]))
    vals = {
        idx:{
            v: _mul([pow(b,i*j,ell) for b,i,j in zip(orders_roots,idx,row)],ell)
            for v,row in units.items()
        }
        for idx in char_rows
    }
    powers = [pow(additive,j,ell) for j in range(q)]
    omega_stock = []
    for x,a,b,c in product(units,repeat=4):
        h=a+b-c-x
        u=x*a*b*c
        omega_stock.append((x,a,b,c,h,h*pow(u,-1,q)%q))
    count=0
    nonzero=0
    vanish=0
    for slots,ranges in tests:
        eta = tuple((sum(row[i] for row in slots)*pow(3,-1,k))%k
                    for i,k in enumerate(orders))
        shifted = [tuple((v-w)%k for v,w,k in zip(row,eta,orders)) for row in slots]
        gs=[sum(vals[row][v]*powers[v] for v in units)%ell for row in shifted]
        shared_sign=vals[slots[0]][q-1]*vals[slots[3]][q-1]
        for r in ranges:
            low = all(vals[eta][v] == 1 for v in units if v%p**(m-r)==1)
            for numerator in [1,2 if p!=2 else 3]:
                left=sum(vals[slots[0]][x]*vals[slots[1]][a]*
                         vals[slots[2]][b]*vals[slots[3]][c]*
                         powers[(numerator*w)%q]
                         for x,a,b,c,h,w in omega_stock if h%p**r==0)%ell
                right=(_mul(gs,ell)*shared_sign*vals[eta][numerator])%ell if low else 0
                assert left==right, (q,r,slots,eta,numerator,left,right)
                count+=1
                nonzero+=right!=0
                vanish+=right==0
    assert nonzero and vanish
    print("exact gate tensor q/range checks/nonzero/zero/auxiliary field",q,count,nonzero,vanish,ell)


def _mul(a,ell):
    result=1
    for x in a:
        result=x*result%ell
    return result


if __name__ == "__main__":
    test_ring(5,2,[2],[20],[
        (((0,),(0,),(0,),(0,)),[1]),
        (((1,),(1,),(1,),(1,)),[1]),
        (((1,),(2,),(3,),(4,)),[1]),
        (((1,),(1,),(1,),(2,)),[1]),
        (((7,),(9,),(16,),(8,)),[1]),
        (((6,),(11,),(12,),(16,)),[1]),
    ])
    test_ring(2,3,[7,5],[2,2],[
        (((0,0),)*4,[1,2]),
        (((0,1),)*4,[1,2]),
        (((1,1),(0,1),(1,1),(0,1)),[1,2]),
        (((1,1),(0,0),(1,1),(0,1)),[1,2]),
        (((1,1),(0,1),(0,1),(0,1)),[1,2]),
        (((1,1),(0,1),(0,1),(1,1)),[1,2]),
    ])
