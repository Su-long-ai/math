#!/usr/bin/env python3
"""Combinatorial regression for the deterministic root-private strip -> common-boundary bridge."""

def lower(K):
    if K < 4:
        return 0.0
    return K*(K-1) * (((K-2)**2)/16 - (K-2))

def brute_partition_min(n, bins=16):
    # balanced partition minimizes sum m(m-1)
    q,r=divmod(n,bins)
    xs=[q+1]*r+[q]*(bins-r)
    return sum(x*(x-1) for x in xs)

def main():
    for K in range(4,200):
        n=K-2
        lhs=brute_partition_min(n)
        rhs=n*n/16-n
        assert lhs + 1e-12 >= rhs
        if K >= 40:
            assert lower(K) > 0
    print("root-private strip common-boundary amplification: PASS")

if __name__=="__main__":
    main()
