"""Exact integer controls for independently marked head cuts; not an excess test."""
from collections import Counter, defaultdict
from fractions import Fraction
from itertools import product


def cosine2(v):  # twice cos(2 pi v/3)
    return 2 if v % 3 == 0 else -1


def check(n, p, qs, r, correction=0, offset=0):
    z = {x: x**3 + correction*x for x in range(offset+1, offset+n+1)}
    C, pairs = Counter(), defaultdict(list)
    diff = Counter(z[x]-z[y] for x, y in product(z, repeat=2))
    for v, a in diff.items():
        for w, b in diff.items():
            C[v-w] += a*b
    T = sum(a*a for a in C.values())
    assert 81*T >= n**5  # direct fifth-scale check, not a power excess
    for x, y in product(z, repeat=2):
        pairs[z[x]+z[y]].append((x,y))
    counts, charts = Counter(), {}
    stock = defaultdict(list)
    for q in qs:
        loads = Counter(x % (p*q) for x in z)
        chart = charts[q] = {x % (p*q): x for x in z if loads[x % (p*q)] == 1}
        cell = {(x % p, x % q):x for x in chart.values()}
        assert len(cell)==len(chart)
        chords = [(x, y, z[x]-z[y]) for x,y in product(chart.values(),repeat=2)
                  if x!=y and (x-y)%p==0]
        total, classes = 0, Counter()
        for x, y, g in chords:
            total += cosine2(g)
            classes[x%q,g%r] += cosine2(g)
        # Cauchy on the real components at the genuine frequency 1/3.
        assert q*r*sum(a*a for a in classes.values()) >= total*total
        wave, chamber = Counter(), defaultdict(list)
        for x,y,g in chords:
            chamber[x%q,g%r].append((x,y,g))
        for edges in chamber.values():
            for (x,y,g),(a,b,h) in product(edges,repeat=2):
                v = g-h
                wave[v] += 1
                assert v%(p*r)==0
                if not v:
                    continue
                if x==a:
                    assert (b-y)%p==0 and (z[b]-z[y])%r==0
                    continue
                assert (x-a)%p and len({x,y,a,b})==4
                assert cell[b%p,x%q]==a and cell[y%p,a%q]==x
                counts[v] += 1
                stock[v].append((q,x,y,a,b))
        # Compare direct signed integral through exact coefficients.
        assert all(wave[v]==wave[-v] for v in wave)
        assert sum(wave[v]*C[v]*cosine2(v) for v in wave) == sum(
            C[g-h]*cosine2(g-h) for edges in chamber.values()
            for (_,_,g),(_,_,h) in product(edges,repeat=2))
    qcount = len(qs)
    scale = p*min(qs)
    proper, distinct, contact, square, clipped, signed = 0,0,0,0,0,0
    for v, books in stock.items():
        R = Fraction(counts[v],qcount)
        assert R==Fraction(len(books),qcount) and R>0
        bstar = min(1,Fraction(C[v],scale)/R)
        assert 0<=R*C[v]-scale*bstar*R*R<=Fraction(C[v]**2,4*scale)
        clipped += bstar*R*R*cosine2(v)
        incident = Counter(x for rec in books for x in rec[1:])
        square += sum(k*k for k in incident.values())
        for left,right in product(books,repeat=2):
            q,x,y,a,b = left
            qq,X,Y,A,B = right
            assert z[x]+z[b]+z[A]+z[Y]==z[a]+z[y]+z[X]+z[B]
            if len(set(left[1:]+right[1:]))!=8:
                contact += 1
                continue
            proper += 1
            distinct += q!=qq
            # Decode from (x,b,A,Y) and the two global primes alone.
            a0 = next(k for k in charts[q].values() if (k-b)%p==(k-x)%q==0)
            X0 = next(k for k in charts[qq].values() if (k-Y)%p==(k-A)%qq==0)
            target = z[x]+z[b]+z[A]+z[Y]-z[a0]-z[X0]
            assert (a0,X0)==(a,X) and (y,B) in pairs[target]
            signed += bstar*cosine2(v)
    assert contact <= square
    assert abs(clipped-signed/(qcount*qcount))<=Fraction(2*contact,qcount*qcount)
    print('true n p Qpool r T proper pairs different-q contacts',
          n,p,qs,r,T,proper,distinct,contact)
    return proper,distinct,contact


if __name__=='__main__':
    trials = [check(21,5,[7,11,13],1),
              check(28,5,[7,11,13],3,3),
              check(27,7,[5,11,13],2,0,27),
              check(18,3,[5,7,11],2)]
    assert all(sum(col)>0 for col in zip(*trials))
    assert sum(x[0] for x in trials if x[1]>0)>0
    # Two genuine ordered tail lifts even with their raw rows fixed.
    assert 1**3+12**3==9**3+10**3 and (1-9)%2==(12-10)%2==0
    print('PASS two raw CRT head lifts, true linked tail sums, lag clipping, averaged contact squares')
