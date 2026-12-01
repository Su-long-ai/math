"""Exact finite genuine scores for conditional cell, adaptive list, and reverse-degree budgets."""
from itertools import product
from collections import Counter,defaultdict
from fractions import Fraction as F


def run(A,signs,k):
    idx=defaultdict(list)
    cell=defaultdict(Counter)
    step=[3,4,5,6][:k]
    for x in product(A,repeat=4):
        t=sum(s*i**3 for s,i in zip(signs,x))
        I=tuple((i+j)//step[j] for j,i in enumerate(x[:k]))
        idx[t].append((x,I))
        cell[t][I]+=1
    T=sum(len(v)**2 for v in idx.values())
    collision=0;listcost=0;hits=0;bilat=0
    for t,rows in idx.items():
        c=cell[t];n=len(rows)
        collision+=sum(v*v for v in c.values())
        for x,I in rows:
            # Genuine moving menu: depend on all roots of the independently drawn other tuple.
            h=(sum(x)+t)%5
            L={tuple(a+(h+j)%2 for j,a in enumerate(I))}
            if x[-1]%2==0:L.add(I)
            hits+=sum(c[J] for J in L)
            listcost+=len(L)*n
        # Cell equality is an identical bilateral degree-one relation.
        bilat+=sum(c[I] for x,I in rows)
    assert hits*hits<=listcost*collision and bilat==collision
    assert F(collision,T)<=1
    return T,collision,hits,listcost


if __name__=='__main__':
    A=[2,3,7,10,11,12,14,19]
    for s in ((1,1,1,1),(1,1,1,-1),(1,1,-1,-1)):
        for k in (1,2,4):print(s,k,run(A,s,k))
