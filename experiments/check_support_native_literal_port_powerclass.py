"""Exact private-conic and real old four-edge regression for both literal ports."""
from fractions import Fraction as F

ROWS = ((204,1039,1041,4), (208,1079,1081,8),
        (239,1389,1391,39), (260,1599,1601,60))
EDGES = ((0,2), (1,2), (1,3), (0,3))
MARKS = (151,19391,617,1571)
P = 101
KAPPA = -1


def f(x):
    return x**3 + KAPPA*x


def s(x, y):
    return x*x + x*y + y*y + KAPPA


def port(row, rev):
    x,u,y,v = row
    return (v,u) if rev else (x,y)


def theta(source, target, rev):
    x,y = port(source, rev)
    a,b = port(target, rev)
    j,q = x-y,a-b
    G = f(x)-f(y)
    D = f(a)-f(b)
    c = F(G,j*j)
    n = j*s(a,b)-q*s(x,y)
    den = (a-x)*s(b,y)-(b-y)*s(a,x)
    assert min(map(abs,(j,q,G,D,n,den,f(a)-f(x)))) > 0
    a0 = F((f(a)-f(x))*n,G*den)
    a1 = F(j,G)*(f(a)-f(x))*(s(a,b)-c*(a-b))/den
    assert a0 == a1
    params = (a-x,b-y,j,q,j-q,G,D,G-D,n,den,f(a)-f(x))
    return a0, params


def valuation(a, p):
    def vi(n):
        a = 0
        while n % p == 0:
            n //= p
            a += 1
        return a
    assert a
    return vi(a.numerator)-vi(a.denominator)


def gdeg(a, b):
    def trim(u):
        while u and not u[-1]:
            u.pop()
        return u
    a,b=trim(list(a)),trim(list(b))
    while b:
        while len(a) >= len(b):
            c = a[-1]/b[-1]
            k = len(a)-len(b)
            for i,x in enumerate(b):
                a[k+i] -= c*x
            trim(a)
        a,b=b,a
    return len(a)-1


def polys(row, a, rev):
    x,y = port(row, rev)
    j=x-y
    c=F(s(x,y),j)
    n=(a*a+KAPPA-c*a,a+c,F(1))
    z=s(a,x)
    den=((a-x)*(y*y+KAPPA)+y*z,(a-x)*y-z,F(a-x))
    assert n[1]**2-4*n[0] == -3*(a-c)**2+4*(c*c-KAPPA)
    return n,den


def main():
    assert len({a for row in ROWS for a in row}) == 16
    rr=[a for row in ROWS for a in row]
    for vals in (rr,list(map(f,rr))):
        assert 0 not in {a%P for a in vals}
        assert len({(e*a)%P for a in vals for e in (1,-1)}) == 32
    def top(r):
        return f(r[0])+f(r[1])
    def t(r):
        x,u,y,v=r
        return top(r)-f(y)-f(v)
    assert {t(r) for r in ROWS} == {1999800}
    for (i,j),q in zip(EDGES, MARKS):
        assert q not in (P,) and all(q % d for d in range(2,int(q**0.5)+1))
        h=top(ROWS[i])-top(ROWS[j])
        assert h and h%q == 0 and h%P and t(ROWS[i])%q
        pair=ROWS[i]+ROWS[j]
        assert all((3*a*a+KAPPA)%q for a in pair)
        for vals in (pair,tuple(map(f,pair))):
            assert 0 not in {a%q for a in vals}
            assert len({(e*a)%q for a in vals for e in (1,-1)}) == 16
    hol=[]
    count=0
    for rev in (False,True):
        c=[F(s(*port(r,rev)),port(r,rev)[0]-port(r,rev)[1]) for r in ROWS]
        assert len(set(c)) == 4 and all(zz*zz != KAPPA for zz in c)
        for a in range(1,51):
            ns,ds=zip(*(polys(r,a,rev) for r in ROWS))
            private=all(gdeg(ni,(ni[1],F(2)))==0
                        and all(gdeg(ni,nj)==0 for j,nj in enumerate(ns) if i!=j)
                        and all(gdeg(ni,dj)==0 for dj in ds)
                        for i,ni in enumerate(ns))
            assert private == (not rev or a not in (4,8,39)), (rev,a)
            count+=1
        values=[]
        for (i,j),q in zip(EDGES, MARKS):
            th,pars=theta(ROWS[i],ROWS[j],rev)
            assert all(a%P for a in pars),(i,j,rev,'orig',pars)
            x,u,y,v=ROWS[i]
            a,w,b,z=ROWS[j]
            crossed,cpars=theta((x,u,a,w),(y,v,b,z),rev)
            assert all(e%q for e in cpars), (i,j,rev,q)
            if not rev:
                assert crossed*th == 1,(i,j,rev,crossed,th)
            values.append(th)
        hol.append(values[0]*values[2]/values[1]/values[3])
    vv=[tuple(valuation(a,p) for a in hol) for p in (2,11)]
    assert vv==[(-3,-2),(1,1)]

    print(f"PASS: {count} private-conic specializations; p={P}, t=1999800, "
          f"actual q marks {MARKS}, valuation rows {vv}")

if __name__ == "__main__":
    main()
