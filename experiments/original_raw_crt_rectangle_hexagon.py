"""Integer identities for clipped rectangles, including the unique CRT chart."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def check(p,q,n,offset=0):
    m = p*q
    a = range(offset+1, offset+n+1)
    z = {x: x*x*x for x in a}
    assert min(a) > 0
    cell = defaultdict(list)
    for x in a:
        cell[x%p,x%q].append(x)
    height = max(map(len,cell.values()))
    if m >= n:
        assert height == 1
    gaps = Counter(z[x]-z[y] for x,y in product(a,repeat=2))
    binary = max(mult for v,mult in gaps.items() if v)
    C = Counter()
    for x,u in gaps.items():
        for y,v in gaps.items():
            if (x+y)%m == 0:
                C[x+y] += u*v
    rhs = sum(v*v for w,v in C.items() if w)
    V = Counter(z[x]-z[y] for b in cell.values() for x,y in product(b,repeat=2))
    assert V[0] == n
    assert all(t<=binary for v,t in V.items() if v)
    R, proper, Roff = Counter(), defaultdict(list), Counter()
    pivot = Counter()
    hexagon = 0
    for i,j in product(range(p),range(q)):
        three = Counter()
        for k,l in product(range(p),range(q)):
            for b,c,d in product(cell[i,l],cell[k,l],cell[k,j]):
                t = z[b]-z[c]+z[d]
                three[t] += 1
                for x in cell[i,j]:
                    v = z[x]-t
                    assert not v%m
                    R[v] += 1
                    pivot[x,v] += 1
                    if j != l:
                        Roff[v] += 1
                    if v == 0 or len({x,b,c,d}) < 4:
                        continue
                    if height == 1:
                        assert i!=k and j!=l
                        assert cell[x%p,c%q]==[b] and cell[c%p,x%q]==[d]
                    h,g,s = b-x,d-x,x-b+c-d
                    assert h%p==g%q==s%m==0
                    u = x+h+g
                    assert v==3*h*g*(2*u-h-g)+s*(3*u*u+3*s*u+s*s)
                    if s:
                        assert (Fraction(h*g,s).denominator*v)%s==0
                    proper[v].append((x,b,c,d))
        hexagon += sum(t*t for t in three.values())
    rv = sum(t*V[-v] for v,t in R.items())
    assert hexagon <= rv <= n*R[0]+binary*sum(R.values())
    anchored = sum(x*x for x in pivot.values())
    assert anchored <= height*hexagon
    assert all(t==R[-v] for v,t in R.items())
    r = {v:len(t) for v,t in proper.items()}
    assert all(r[v]==r[-v] for v in r)
    assert all(r[v]<=C[v] for v in r)
    if height==1:
        assert all(v==0 or Roff[v]==r.get(v,0) for v in Roff)
    clean = Counter()
    carry = 0
    for v,quads in proper.items():
        for u,w in product(quads,repeat=2):
            if len(set(u+w))!=8:
                continue
            clean[v] += 1
            if all(qd[0]-qd[1]+qd[2]-qd[3] for qd in (u,w)):
                carry += 1
    collisions = sum(t*t for t in r.values())-sum(clean.values())
    assert collisions <= 16*anchored
    for k in (1,3,7):
        scale = k*m
        mask = {v:min(Fraction(1), Fraction(C[v],scale*r[v])) for v in r}
        assert all(mask[v]==mask[-v] for v in r)
        for j in (0,1,2):
            phase = lambda v:(1,0,-1,0)[j*v%4]
            mixed = sum(t*C[v]*phase(v) for v,t in r.items())
            clipped = sum(mask[v]*t*t*phase(v) for v,t in r.items())
            dec = sum(mask[v]*clean[v]*phase(v) for v in r)
            assert abs(mixed-scale*clipped)*4*scale <= rhs
            assert abs(dec-clipped)<=collisions
    print('rectangle p q n cap hex proper double_nonzero_carry',
          p,q,n,height,hexagon,sum(clean.values()),carry)
    return carry


if __name__=='__main__':
    assert check(5,3,30)>0
    assert sum(check(p,q,n) for p,q,n in ((5,3,15),(7,5,34),(11,5,51)))>0
    check(7,3,42,42)
    print('PASS exact CRT decoding, clipping error, six-cycle and carry qualifications')
