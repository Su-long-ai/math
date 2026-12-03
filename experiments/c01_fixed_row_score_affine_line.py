#!/usr/bin/env python3
"""Finite checks for affine-line intersections of live fixed row-score potential curves."""

from collections import defaultdict

def P(x,p,kappa):
    return (x**3+kappa*x) % p

def max_line_occupancy(p,kappa):
    rows=defaultdict(list)
    for x in range(p):
        for y in range(p):
            h=(P(x,p,kappa)-P(y,p,kappa))%p
            if h:
                rows[h].append((x,y))

    best=0
    witness=None

    for h,chords in rows.items():
        byD=defaultdict(set)
        for x,y in chords:
            for z,w in chords:
                D=(P(x,p,kappa)+P(w,p,kappa))%p
                if (P(y,p,kappa)+P(z,p,kappa))%p!=D:
                    continue
                A=(x*x+w*w)%p
                B=(y*y+z*z)%p
                byD[D].add((A,B))

        for D,pts in byD.items():
            for m in range(p):
                cnt=defaultdict(int)
                for A,B in pts:
                    cnt[(B-m*A)%p]+=1
                occ=max(cnt.values(),default=0)
                if occ>best:
                    b=max(cnt,key=cnt.get)
                    best=occ
                    witness=(h,D,len(pts),m,b)

            cnt=defaultdict(int)
            for A,B in pts:
                cnt[A]+=1
            occ=max(cnt.values(),default=0)
            if occ>best:
                a=max(cnt,key=cnt.get)
                best=occ
                witness=(h,D,len(pts),"vertical",a)

    assert best<=54
    return best,witness

for p in (11,23,47):
    # All are 11 mod 12.
    for kappa in (0,1,2):
        best,w=max_line_occupancy(p,kappa)
        print("p=",p,"kappa=",kappa,"max_line=",best,"witness=",w)

print("fixed_row_score_affine_line_fibre_le_54=PASS")
