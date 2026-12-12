"""Finite exact-algebra and signed-phase checks; not an asymptotic test."""
from collections import Counter, defaultdict
from fractions import Fraction
from cmath import exp
from math import tau
from random import Random


def e(x):
    return exp(1j * tau * ((x + 0.5) % 1.0 - 0.5))


def close(a, b, units):
    assert abs(a-b) < 2e-8 * max(1, units), (a, b, units)


def eligible(xs, q, r):
    groups = defaultdict(list)
    for x in xs:
        groups[x % q, x % r].append(x)
    return {k: v[0] for k, v in groups.items() if len(v) == 1}, groups


def rectangles(cells, q, r):
    res = []
    for a in range(q):
        for u in range(q):
            if a == u:
                continue
            cols = [b for b in range(r) if (a, b) in cells and (u, b) in cells]
            for b in cols:
                for v in cols:
                    if b != v:
                        res.append((cells[a,b], cells[u,b], cells[u,v], cells[a,v]))
    return res


def pair_shores(word, cells, q, r):
    a, b, c, d = word
    assert len(set(word)) == 4
    assert cells[(c % q, a % r)] == b and cells[(a % q, c % r)] == d
    assert cells[(d % q, b % r)] == a and cells[(b % q, d % r)] == c
    for m in (q, r):
        assert sorted([a % m, c % m]) == sorted([b % m, d % m])
        assert (a*c-b*d) % m == 0
    assert (a-b+c-d) % (q*r) == 0


def labels(word, f):
    a,b,c,d=map(f,word)
    return a-b+c-d, a-b


def trace_test(xs, q, r, f, angles):
    cells, groups = eligible(xs, q, r)
    rec = rectangles(cells, q, r)
    la=(f(3)-3*f(2)+3*f(1)-f(0))//6
    lb=(f(2)-2*f(1)+f(0)-6*la)//2
    for word in rec:
        pair_shores(word, cells, q, r)
        x,y,z,w=word
        h,k,b0=y-x,w-x,x-y+z-w
        v=labels(word, f)[0]
        assert v % (q*r) == 0
        assert v-(f(x)-f(x-b0)) == (h+b0)*(k+b0)*(3*la*(2*x+h+k)+2*lb)
    nr = Counter(b for _, b in cells)
    removed = sum(v*(v-1) for v in nr.values())
    brute = Counter(labels(x, f)[0] for x in rec)
    eval_units = max(1, len(rec)+removed)
    for th in angles:
        mat = {(a,b):e(th*f(x)) for (a,b),x in cells.items()}
        Z = {(a,c):sum(mat.get((a,b),0)*mat.get((c,b),0).conjugate()
                         for b in range(r))
             for a in range(q) for c in range(q) if a != c}
        hs = sum(abs(w)**2 for w in Z.values())
        expected = sum(count*e(th*k) for k,count in brute.items())
        close(hs-removed, expected, eval_units)
        F = sum(e(th*f(x)) for x in cells.values())
        assert (q*r)**2 * hs + 1e-8 * (q*r)**2 * eval_units >= (
            max(0, abs(F)**2-r*len(xs)))**2
    return rec, len(groups)-len(cells)


def test():
    rng = Random(791878)
    xs = [12, 17, 54, 59, 20, 30, 41, 51]
    X, Y = (12,54,59,17), (20,41,51,30)
    rec_total = rejects = nonzero_carry = n_cells = 0
    for b,c in ((0,0),(1,2)):
        f=lambda x: x**3+b*x*x+c*x
        vals=[f(x) for x in xs]
        cp=Counter(x-y for x in vals for y in vals)
        rv=Counter()
        for x,kx in cp.items():
            for y,ky in cp.items():
                rv[x+y]+=kx*ky
        dct={}
        rr={}
        size=4
        for q,r in ((5,7),(5,13),(11,7),(11,13)):
            rec, rejected = trace_test(xs,q,r,f,[0,0.19,0.471,0.127434])
            rec_total += len(rec)
            rejects += rejected
            dct[q,r]=Fraction((q*r)**2,size)
            rr[q,r]=rec
        assert X in rr[5,7] and Y in rr[5,7]
        V,t = labels(X,f)
        assert len(set(X+Y))==8 and labels(Y,f)[0]==V!=0
        if b==c==0:
            assert V==44730 and (t-labels(Y,f)[1])%43==0
        for p in (1,3,43):
            C=Counter()
            for (q,r),rec in rr.items():
                for w in rec:
                    v,t0 = labels(w,f)
                    if v:
                        C[q,r,v,t0%p]+=dct[q,r]
            for K in (1,5):
                L1=1
                for q,r,v,t0 in C:
                    acts=sum(1 for d in rr if all(v%j==0 for j in d))
                    L1=max(L1,acts)
                pre=Counter()
                pos=Counter()
                explicit=Counter()
                for (q,r,v,t0),cm in C.items():
                    A=min(Fraction(K),Fraction(rv[v],p)/cm)
                    pre[v]+=cm*rv[v]
                    pos[v]+=p*A*cm*cm
                    arr=[x for x in rr[q,r] if labels(x,f)[0]==v
                         and labels(x,f)[1]%p==t0]
                    explicit[v]+=sum((p*A*dct[q,r]**2 for _ in arr for __ in arr), Fraction())
                    assert 0 <= cm*rv[v]-p*A*cm**2 <= Fraction(rv[v]**2,4*K*p)
                    n_cells+=1
                assert pos==explicit
                for d in (0,0.3213,0.013771):
                    lhs=sum(k*e(d*v) for v,k in pos.items()).real
                    rhs=sum(k*e(d*v) for v,k in pre.items()).real
                    assert lhs+float(Fraction(L1*sum(m*m for m in rv.values()),4*K))+1e-6>=rhs
        for _ in range(15):
            q,r=5,7
            pts=[cell+rng.randrange(-5,6)*q*r for cell in range(q*r)
                 if rng.randrange(5)!=0]
            # Inject physical aliases at occupied cells on purpose.
            pts=pts+[pts[0]+(100+_)*q*r]
            rec,Rj=trace_test(pts,q,r,f,[0,rng.random(),rng.random()])
            rec_total+=len(rec)
            rejects+=Rj
            nonzero_carry+=sum(x-y+z-w!=0 for x,y,z,w in rec)
    assert rejects>=30 and nonzero_carry>1000
    # A real mixed alias while raw-q/r cells are distinct. The modulo-p
    # score guard (strictly stronger) must discard both affected vertices.
    f=lambda x: x**3
    assert (12%7,f(12)%43)==(313%7,f(313)%43)
    assert (12%5,12%7)!=(313%5,313%7)
    for p in (11,17,43):
        rs=[12,17,54,59,20,30,41,51,313]
        mixed=Counter((x%7,f(x)%p) for x in rs)
        valid={x for x in rs if mixed[x%7,f(x)%p]==1}
        for x in valid:
            for sign in (-1,1):
                for y in valid:
                    if y%7==x%7:
                        native=(sign*(f(x)-f(y)))%p
                        sols=[z for z in rs if z%7==x%7 and f(z)%p==(f(x)-sign*native)%p]
                        assert sols==[y]
    print(f"rectangles={rec_total} rejected_crt_cells={rejects} nonzero_true_raw_carries={nonzero_carry} cap_cells={n_cells}")


if __name__ == "__main__":
    test()
