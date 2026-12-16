"""Independent finite checks for primitive lifted Mellin and signed Heilbronn gates."""
from cmath import exp, pi


def e(n, x):
    return exp(2j * pi * (x % n) / n)


def tame_table(p):
    for g in range(2, p):
        vals = {pow(g, k, p): k for k in range(p - 1)}
        if len(vals) == p - 1:
            return vals
    raise AssertionError(p)


def teich(p, j, r):
    return pow(r % p, p**(j-1), p**j)


def wild(p, j, v):
    m = p**j
    u = ((v * pow(teich(p, j, v), -1, m) - 1) % m) // p
    return (u-p*u*u*pow(2,-1,p**(j-1))) % (p**(j-1))


def inner(p, lam, nu, ti, tj, tab, vals):
    p2, p3 = p*p, p**3
    actual = p2 * sum(e(p-1,-ti*tab[(w+1)%p]-tj*tab[w%p])
                      * e(p2,-lam*vals[(w+1)%p3]-nu*vals[w])
                      for w in range(1,p3) if w%p and (w+1)%p)
    found = [r for r in range(1,p-1)
             if (lam*pow(r+1,-1,p)+nu*pow(r,-1,p))%p==0]
    assert len(found)<=1
    if not found:
        assert abs(actual)<1e-5
        return 0
    r, = found
    assert nu%p and (lam+nu)%p
    linear = (lam*pow(r+1,-1,p2)+nu*pow(r,-1,p2))%p2
    assert not linear%p
    quadratic = (-lam*pow(2*r*(r+1)**2,-1,p))%p
    tail = sum(e(p,quadratic*a*a-(linear//p)*a) for a in range(p))
    expected = (p**3 * e(p-1,-ti*tab[r+1]-tj*tab[r])
                * e(p2,-lam*vals[r+1]-nu*vals[r])*tail)
    assert abs(actual-expected)<1e-5
    assert abs(abs(actual)-p**3.5)<1e-5
    return 1


def exterior(p, lam, nu, tau, te, tab, vals):
    p2 = p*p
    assert (lam+nu)%p
    a = 2*(lam+nu)%p2
    v = (lam+nu)*4*pow(2,-1,p)%p
    actual = sum(e(p2,a*z+p*v*z*z)*e(p-1,-te*tab[z%p])
                 * e(p,-tau*vals[z]) for z in range(1,p2) if z%p)
    if not tau:
        assert abs(actual)<1e-6
        return 0
    raw = tau*pow(a,-1,p)%p
    rawz = teich(p,2,raw)
    assert (a*rawz-teich(p,2,tau)-p*tau*vals[a%p2])%p2==0
    expected = p*e(p2,a*rawz+p*v*raw*raw)*e(p-1,-te*tab[raw])
    assert abs(actual-expected)<1e-6
    assert abs(abs(actual)-p)<1e-6
    m = (lam+nu)%p
    sigma = (nu//p+tau)%p
    assert ((nu//p)*tau*pow(m,-1,p) + tau*tau*pow(2*m,-1,p)
            -(sigma*sigma-(nu//p)**2)*pow(2*m,-1,p))%p==0
    return 1


def hs(p, x, y, k, tab):
    p2 = p*p
    a,b = wild(p,2,x),wild(p,2,y)
    def H(t,z):
        return sum(e(p-1,-t*tab[u])*e(p2,teich(p,2,u))*e(p,z*u)
                   for u in range(1,p))
    actual = sum(e(p-1,t*(tab[x%p]-tab[y%p]))*H(t,k+a)
                 * H(t,k+b).conjugate() for t in range(p-1))/(p-1)
    r = y*pow(x,-1,p)%p
    parameter = (1-teich(p,2,r)+p*((k+a)-r*(k+b)))%p2
    expected = sum(e(p2,parameter*teich(p,2,u)) for u in range(1,p))
    assert abs(actual-expected)<1e-7
    if r==1:
        assert abs(actual-(p-1 if x%p2==y%p2 else -1))<1e-7
    else:
        assert parameter%p


def main():
    itotal=etotal=hs_total=0
    for p in (5,7,11):
        assert p>=5
        tab = tame_table(p)
        p2,p3=p*p,p**3
        vals3={w:wild(p,3,w) for w in range(1,p3) if w%p}
        vals2={w:wild(p,2,w) for w in range(1,p2) if w%p}
        for lam in (1,p+1,p2-1):
            for nu in (0,*range(1,p),p,p+2,p2-lam):
                itotal+=inner(p,lam,nu,1,2,tab,vals3)
                if (lam+nu)%p:
                    for tau in range(p):
                        etotal+=exterior(p,lam,nu,tau,2,tab,vals2)
        for x in range(1,min(2*p,p2)):
            if x%p==0:
                continue
            for y in range(1,min(2*p,p2)):
                if y%p:
                    hs(p,x,y,2,tab)
                    hs_total+=1
    assert itotal and etotal and hs_total
    print("PASS: primitive inner / exterior / joint signed HS cases:",
          itotal, etotal, hs_total)


if __name__=="__main__":
    main()
