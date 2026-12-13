"""Finite diagnostics of true p-cubed aliases; not a scalar moment estimate."""
from collections import Counter
from itertools import product


def f_value(coeffs, x):
    a, b, c, d = coeffs
    return ((a*x+b)*x+c)*x+d


def pick(coeffs, p):
    a, b, c, _ = coeffs
    choices = [dict() for _ in range(p)]
    p2, p3 = p*p, p*p*p
    collision_max = 0
    for r in range(1,p):
        B=(3*a*r+b) % p
        if not B:
            continue
        e0=f_value(coeffs,r) % p3
        e1=e0//p % p
        e2=e0//p2
        deriv=((3*a*r+2*b)*r+c) % p2
        d0,d1=deriv%p,deriv//p
        cs=[]
        for t in range(p):
            x=r+p*t
            digit=(e2+d1*t+B*t*t+(e1+d0*t)//p) % p
            assert digit == (f_value(coeffs,x) % p3)//p2
            choices[digit][r]=x
            cs.append(digit)
        for step in range(1,p):
            assert sum(cs[t]==cs[t+step] for t in range(p-step)) <= 2
        collision_max=max(collision_max,sum(k*k for k in Counter(cs).values()))
        assert collision_max<5*p
    digit,roots=max(enumerate(choices),key=lambda item:len(item[1]))
    selection={}
    for x in roots.values():
        selection[f_value(coeffs,x)%p]=x
    xs=tuple(selection.values())
    assert len(xs)*15>=p-2
    assert len({x%p for x in xs})==len(xs)
    assert len({f_value(coeffs,x)%p for x in xs})==len(xs)
    assert all(f_value(coeffs,x)%p3//p2==digit for x in xs)
    return xs,digit,collision_max


def fourth_sum_energy(values,mod=None):
    n=len(values)
    d=Counter(sum(s)%mod if mod else sum(s) for s in product(values,repeat=4))
    assert sum(d.values())==n**4
    return sum(n*n for n in d.values()),len(d)


def main():
    for p, coeffs in product((7,11,13,17,19,23,29,31,37),((1,0,0,0),(2,-6,4,1),(-2,5,7,-11),(5,9,-13,4))):
        if coeffs[0]%p==0:
            continue
        xs,digit,collisions=pick(coeffs,p)
        vals=[f_value(coeffs,x) for x in xs]
        true, _=fourth_sum_energy(vals)
        native, support=fourth_sum_energy(vals,p**3)
        assert support<=4*p*p
        assert native*4*p*p>=len(xs)**8
        assert native>=true
        print(f"p={p:2d} n={len(xs):2d} bucket={digit:2d} collisions={collisions:3d} "
              f"support={support:5d} actual={true:8d} modp3={native:8d}")


if __name__=="__main__":
    main()
