#!/usr/bin/env python3
"""C01 regression: center negative pair-sum cuts the canonical live rank-two witness."""

P=23
J=[
    [1,14,4],
    [13,22,4],
    [10,7,7],
    [13,5,15],
]
gamma=[2,-1,-1]

def det3(rows):
    a=rows
    return (
        a[0][0]*(a[1][1]*a[2][2]-a[1][2]*a[2][1])
        -a[0][1]*(a[1][0]*a[2][2]-a[1][2]*a[2][0])
        +a[0][2]*(a[1][0]*a[2][1]-a[1][1]*a[2][0])
    )%P

vals=[]
for i in range(4):
    for j in range(i+1,4):
        vals.append(det3([J[i],J[j],gamma]))

assert vals == [2,10,14,18,18,10]
assert all(v!=0 for v in vals)
print("center_pair_sum_transversality=PASS")
print("augmented_minors=", vals)
