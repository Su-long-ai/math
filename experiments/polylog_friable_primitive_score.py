"""Exact primitive score kernel and invertible cross-product transport."""
from collections import defaultdict
from fractions import Fraction as F
from itertools import product
from math import gcd, lcm, prod

from polylog_friable_owner_tilt import exact_psd, smooth, val

OLD = (2,3,5,7)
BANK = frozenset((3,5,7))


def part(n, alphabet):
    return prod(p**val(n,p) for p in alphabet)


def score(x, sign):
    return x[0]+sign*x[1]


def kernel_pair(x, y, sign):
    u, v = score(x,sign), score(y,sign)
    ru, rv = u//part(u,OLD), v//part(v,OLD)
    if ru != rv:
        return F(0)
    eu, ev = [val(u,p) for p in OLD], [val(v,p) for p in OLD]
    ar, tilt, conjugated = F(1), F(1), F(1)
    for p,e,f in zip(OLD,eu,ev):
        ar_p=F(1,p**((2-int(p in BANK))*abs(e-f)))
        ar *= ar_p
        tilt *= p**(2*e) if p in BANK and e == f else 1
        # gamma=2, use the exact diagonal correction after conjugation.
        cp = F(1) if e == f else ar_p*F(1,p**(e+f) if p in BANK else 1)
        assert cp <= F(1,p**(2*abs(e-f)))
        conjugated *= cp
    assert ar*tilt == conjugated*part(u,BANK)*part(v,BANK)
    l1,l2=F(max(x),u),F(max(y),v)
    arch=(min(l1,l2)/max(l1,l2))**2
    return ar*tilt*arch


def check_kernel():
    stock=[a for a in range(1,19) if smooth(a,OLD)]
    counts=defaultdict(int)
    for sign in (1,-1):
        cells=defaultdict(list)
        for x,y in product(stock,repeat=2):
            p=(x,y)
            u=score(p,sign)
            if gcd(x,y) == 1 and u > 0:
                cells[u//part(u,OLD)].append(p)
        for rough,pairs in cells.items():
            gram=[]
            for x in pairs:
                row=[]
                for y in pairs:
                    u,v=score(x,sign),score(y,sign)
                    h=gcd(u,v)
                    d1,d2=v//h,u//h
                    roots=[d1*x[0],d1*x[1],d2*y[0],d2*y[1]]
                    mx=max(roots)
                    s=lcm(u,v)
                    assert gcd(gcd(*roots[:2]),gcd(*roots[2:])) == 1
                    assert score(roots[:2],sign) == score(roots[2:],sign) == s
                    ku=kernel_pair(x,y,sign)
                    G=part(d1*d2,BANK)
                    U=prod(p**val(s,p) for p in BANK if all(a%p for a in roots))
                    assert ku*F(1,(max(x)*max(y))**2) == F(G*U**2,mx**4)
                    counts['unequal_max_shape'] += F(max(x),u)!=F(max(y),v)
                    counts['nontrivial_unit_score'] += U > 1
                    counts['physical_coprime_scales'] += d1!=1 or d2!=1
                    row.append(ku)
                gram.append(row)
            exact_psd(gram)
            counts['rough_cells'] += 1
            counts['primitive_words'] += len(pairs)**2
    assert all(counts[k]>0 for k in (
        'unequal_max_shape','nontrivial_unit_score','physical_coprime_scales'))
    print('primitive nonzero score, true height, exact PSD and strict unit tilt:',dict(counts))


def cross_transport(a,b,c,d):
    assert a+b == c+d and len({a,b,c,d}) == 4
    G1,G2=gcd(a,b),gcd(c,d)
    assert gcd(G1,G2)==1
    x,y,z,w=a//G1,b//G1,c//G2,d//G2
    u=(a+b)//(G1*G2)
    assert x+y==G2*u and z+w==G1*u
    gp,gpp=gcd(y,w),gcd(x,z)
    assert gcd(gp,gpp)==gcd(gp,u)==gcd(gpp,u)==1
    X,Y=x*w//(gp*gpp),y*z//(gp*gpp)
    D,B=d//gp,b//gp
    assert gcd(X,Y)==gcd(D,B)==1
    assert F(X-Y,D-B)==F(u,gpp)
    assert gcd(X,D)==w//gp and gcd(Y,B)==y//gp
    return (X,Y,D,B),(G1,G2,u,gp,gpp)


def cross_inverse(X,Y,D,B):
    w0,y0=gcd(X,D),gcd(Y,B)
    x0,z0=X//w0,Y//y0
    G1,G2=B//y0,D//w0
    r=F(G2*z0-G1*x0,G1*y0-G2*w0)
    assert r>0
    gp,gpp=r.numerator,r.denominator
    u=F(gpp*x0+gp*y0,G2)
    assert u.denominator==1
    return G1*gpp*x0,G1*gp*y0,G2*gpp*z0,G2*gp*w0


def check_cross():
    stock=[n for n in range(1,47) if smooth(n,OLD)]
    cells=defaultdict(list)
    counts=defaultdict(int)
    inv={}
    for a,b in product(stock, repeat=2):
        cells[a+b].append((a,b))
    for pairs in cells.values():
        for (a,b),(c,d) in product(pairs,repeat=2):
            if len({a,b,c,d})<4 or gcd(gcd(a,b),gcd(c,d))!=1:
                continue
            arr,(_,_,u,gp,gpp)=cross_transport(a,b,c,d)
            assert cross_inverse(*arr)==(a,b,c,d)
            assert arr not in inv
            inv[arr]=(a,b,c,d)
            counts['words'] += 1
            counts['rough_coeff'] += not smooth(u,OLD)
            counts['smooth_coeff'] += smooth(u,OLD)
            counts['two_secondary_edges'] += gp>1 and gpp>1
            counts['height_descents'] += max(arr) < max(a,b,c,d)
    assert all(counts[k]>0 for k in (
        'smooth_coeff','rough_coeff','two_secondary_edges','height_descents'))
    print('primitive real cross products and injective inverse:',dict(counts))



def sharp_cap_obstruction():
    # For fixture beta/2=a=1, old bank includes every score prime.
    # Thus the only normalized Gram factor inside the cap is the arch ratio.
    pairs=[(2,3),(1,5),(3,4)]
    rows=[]
    for x in pairs:
        row=[]
        for y in pairs:
            u,v=sum(x),sum(y)
            l,r=F(max(x),u),F(max(y),v)
            height=lcm(u,v)*max(l,r)
            row.append((min(l,r)/max(l,r)) if height<=25 else F(0))
        rows.append(row)
    assert rows==[[F(1),F(18,25),F(20,21)],
                  [F(18,25),F(1),F(0)],
                  [F(20,21),F(0),F(1)]]
    det=1-rows[0][1]**2-rows[0][2]**2
    assert det<0
    print('actual sharp primitive height cap is not PSD at permitted boundary:',det)


def rectangular_cap():
    for p,cap,beta,a in [(2,4,3,1),(3,5,2,1),(5,3,4,1)]:
        G=[]
        for i in range(cap+1):
            row=[]
            for j in range(cap+1):
                row.append(p**(a*abs(i-j))*sum(
                    (F(1,p**(beta*e)) for e in range(max(i,j),cap+1)),F(0)))
            G.append(row)
        exact_psd(G)
    print('un-tilted common-scale rectangular prime caps: checked')


if __name__ == '__main__':
    check_kernel()
    check_cross()
    sharp_cap_obstruction()
    rectangular_cap()
