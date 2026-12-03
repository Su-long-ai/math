#!/usr/bin/env python3
"""Regression for the zero-curl heavy-strip inverse.

Checks the deterministic inequalities
  Z = sum m(m-1),
  W = sum m,
  max m >= Z/W,
and that buckets m >= Z/(4W) carry at least 3Z/4 whenever Z>0.
"""

def check(ms):
    W = sum(ms)
    Z = sum(m*(m-1) for m in ms)
    if Z == 0:
        return
    assert max(ms) * W >= Z
    T = Z / (4*W)
    low = sum(m*(m-1) for m in ms if m < T)
    assert low <= Z/4 + 1e-12
    high = Z-low
    assert high >= 3*Z/4 - 1e-12

def main():
    tests = [
        [1,1,1,1],
        [2,1,1],
        [3,2,1],
        [10,1,1,1,1],
        [8,7,6,2,1],
        [100,40,25,5,4,3,2,1],
    ]
    for ms in tests:
        check(ms)
    for a in range(1,20):
        for b in range(1,20):
            for c in range(1,8):
                check([a,b,c])
    print("zero-curl heavy-strip inverse: PASS")

if __name__ == "__main__":
    main()
