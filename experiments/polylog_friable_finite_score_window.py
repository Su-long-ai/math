"""Exact finite padded primitive score Cauchy on real height."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, lcm

from polylog_friable_owner_tilt import exact_psd, smooth
from polylog_friable_primitive_score import OLD, kernel_pair, part, score


def pad(q,Q,k):
    assert 0<=q<=Q<1
    if k:
        return (1-Q)/(1-q)*(Q-q)*Q**(k-1)
    return (1-Q)/(1-q)


def check_padding():
    for q,Q in [(F(0),F(1,5)),(F(1,11),F(1,4)),(F(1,9),F(1,9))]:
        for k in range(14):
            coefficient=sum((1-q)*q**j*pad(q,Q,k-j) for j in range(k+1))
            assert coefficient==(1-Q)*Q**k
    print("primitive absent/strict-diagonal/active modes pad to the SAME geometric law")


def window(H,T):
    # beta=4. Independent padded geometric slack Q_p=p^-2 at each actual p.
    # The final exponential slack contributes 1-(H*scale/T)^4.
    def visit(j,mass,scale):
        if H*scale>=T:
            return F(0)
        if j==len(OLD):
            return mass*(1-F(H*scale,T)**4)
        p=OLD[j]
        Q=F(1,p*p)
        total=F(0)
        mass*=1-Q
        while H*scale<T:
            total+=visit(j+1,mass,scale)
            mass*=Q
            scale*=p
        return total
    return visit(0,F(1),1)


def check_cap():
    stock=[i for i in range(1,13) if smooth(i,OLD)]
    counts=defaultdict(int)
    for sign in (1,-1):
        cells=defaultdict(list)
        saved={}
        for x,y in product(stock,repeat=2):
            pair=(x,y)
            s=score(pair,sign)
            if gcd(*pair)==1 and s>0:
                cells[s//part(s,OLD)].append(pair)
        for T in (18,32,61):
            for pairs in cells.values():
                M=[]
                for x in pairs:
                    row=[]
                    for y in pairs:
                        u,v=score(x,sign),score(y,sign)
                        g=gcd(u,v)
                        H=max(v//g*max(x),u//g*max(y))
                        z=saved.setdefault((H,T),window(H,T)) if (H,T) not in saved else saved[(H,T)]
                        value=kernel_pair(x,y,sign)*z
                        assert (value>0)==(H<T)
                        counts['positive']+=value>0
                        counts['hard_zero_past_T']+=H>=T
                        counts['nontrivial_scales_inside']+=(u!=v and H<T)
                        row.append(value)
                    M.append(row)
                exact_psd(M)
                counts['cells']+=1
    assert all(counts[k]>0 for k in ('positive','hard_zero_past_T','nontrivial_scales_inside'))
    print("same padded finite window, exact rational PSD including genuine scaled books:",dict(counts))


if __name__=='__main__':
    check_padding()
    check_cap()
