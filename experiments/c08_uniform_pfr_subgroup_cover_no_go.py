#!/usr/bin/env python3
"""Elementary regression for the uniform-PFR subgroup-cover no-go."""

def check(m, p, C):
    assert 2*m < p
    size = m*m
    sum_size = (2*m-1)**2
    assert sum_size < 4*size
    # If p > 4^C |X| then every subgroup with allowed size is trivial.
    assert p > (4**C)*size
    # At most 4^C singleton cosets cannot cover X.
    assert size > 4**C
    return size, sum_size

def main():
    # A concrete witness for C=3.
    size, sum_size = check(m=100, p=1000003, C=3)
    print("PASS", size, sum_size, sum_size/size)

if __name__ == "__main__":
    main()
