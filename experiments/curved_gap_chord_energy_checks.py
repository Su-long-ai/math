"""Exact finite checks for the actual curved-gap chord lift."""
from collections import Counter
from itertools import product


def chord_labels():
    a = (1,3,5,8,14,22,31,45)
    for k in (-31,0,4,45):
        records = []
        for x,y in product(a,repeat=2):
            if x==y:
                continue
            h,s = x-y,x+y
            v = x**3-y**3+k*h
            l = h*s*s
            g = h**3+4*k*h
            assert 4*v == g+3*l
            records.append((h,s,v,l))
        energy = Counter()
        for (h,s,v,l),(h2,s2,v2,l2) in product(records,repeat=2):
            dv,dl = v2-v,l2-l
            dg = 4*dv-3*dl
            if h2!=h:
                assert dg % (h2-h) == 0
            if not dg and h2!=h:
                assert h*h+h*h2+h2*h2 == -4*k
            if dl:
                assert h2*dl == (h2*s2)**2-(h*h2)*s*s
            energy[dv,dl] += 1
        assert sum(energy.values()) == len(records)**2
        assert energy[0,0] <= 3*len(records)
        assert max(energy[t] for t in energy if t[1]) <= 32


def c4_free():
    for p in (3,5,7,11,13,23,43):
        counts = Counter()
        for x in range(p):
            rows = {}
            for y in range(p):
                l = ((x-y)*(x+y)**2)%p
                if l:
                    for yp in rows.get(l,()):
                        key=(l,yp,y)
                        counts[key] += 1
                        assert counts[key] == 1
                    rows.setdefault(l,[]).append(y)


if __name__ == "__main__":
    chord_labels()
    c4_free()
    print("verified cubic-gap difference and norm algebra and no nonzero projected C4")
