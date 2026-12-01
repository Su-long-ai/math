"""Arithmetic checks for the balanced ramification pitch identity."""
from itertools import product

checks=0
for e in range(1,9):
    for d in range(e+1):
        b=max(d,e-d)
        assert b >= (e+1)//2
        assert 2*b-e == abs(2*d-e)
        checks+=1

# Multiplicative identity on synthetic prime powers.
primes=[5,7,11]
for exps in product(range(1,4), repeat=3):
    for ds in product(*[range(e+1) for e in exps]):
        D=1; g=1; Q=1; dev=1
        for p,e,d in zip(primes,exps,ds):
            D*=p**e
            g*=p**d
            Q*=p**max(d,e-d)
            dev*=p**abs(2*d-e)
        assert Q>=g and Q>=D//g
        assert Q*Q == D*dev
        checks+=1

print(f"PASS: {checks} balanced-ramification pitch checks")
