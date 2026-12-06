"""Whole-octet trace folding and honest common raw-divisor scale.
Run with original-hadamard-internal-shape.py in the same directory.
"""
from pathlib import Path
from runpy import run_path
from fractions import Fraction as F
from math import gcd,lcm
from itertools import permutations
from collections import defaultdict
def check(chart, ab):
    for k in (0,1,7):
        A=range(1,12);G=defaultdict(list)
        for row in permutations(A,4):
            t=chart(row,k)
            if t:G[t[0]].append((row,t[1],t[2]))
        good=folded=agcd=0
        for s,rows in G.items():
            for row,X,proj in rows:
                for opp,Y,back in rows:
                    if row[0]>=opp[0] or set(row)&set(opp):continue
                    tr=[ab(X[i],Y[i]) for i in range(2 if not k else 3)]
                    if any(a is None or a in (0,1,-1) for a in tr):continue
                    good+=1
                    if not k:
                        h=lcm(*(v.denominator for v in proj))
                        raw=[int(h*x) for x in proj]
                        g=gcd(*raw);raw=[x//g for x in raw]
                        g12=gcd(row[0],row[1])
                        t=g12//gcd(raw[0],raw[1])
                        assert all(abs(a*t)==v for a,v in zip(raw,row))
                        if g12>1:agcd+=1
                    out=tr[0]
                    for v in tr[1:]:
                        eq=[]
                        for j in range(1,16):
                            r=v+j
                            if r in (0,1,-1):continue
                            y=ab(out,r)
                            if y is None or y in (0,1,-1):continue
                            eq.append(j)
                        assert len(eq)>=5
                        r=v+eq[0];out=ab(out,r)
                        folded+=1
                    assert out not in (0,1,-1)
        assert good and folded
        if k==0: assert agcd
        print('k=',k,'true 8-root rows=',good,'safe actual folds=',folded,'upper pair nontrivial gcd=',agcd)
if __name__=='__main__':
    lib=run_path(str(Path(__file__).with_name('original-hadamard-internal-shape.py')))
    check(lib['chart'],lib['ab'])