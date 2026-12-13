"""Exact cross-bank factorization and numerical signed quadratic-grid checks."""
from cmath import exp
from collections import Counter
from itertools import product
from math import pi

def phase(t):
    return exp(2j*pi*t)

def calc(x,y,h,f,g):
    a,b,c,d=f
    A,B,C=g
    u=x-y
    v=x+y
    t=A*v+B
    hz=lambda z:a*z**3+b*z**2+c*z+d+h*(A*z*z+B*z+C)
    dstar=hz(x)-hz(y)
    R=None
    if u:
        assert dstar%u==0
        R=4*A*A*(dstar//u)-A*A*a*u*u-3*a*B*B+4*b*A*B-4*c*A*A
        assert R==t*(3*a*t-6*a*B+4*b*A+4*A*A*h)
    return dstar,u,t,R

def inventory():
    roots=list(range(-17,18,2))+[16,46,53,124]
    hs=[h for h in range(-40,50) if h%7 != 2]+[10**4,10**4+1,10**5]
    cnt=Counter()
    for f,g in [((1,0,0,0),(1,0,0)),((2,-7,4,13),(-2,3,-8)),
                ((1,3,-5,7),(1,-2,2)),((-8,1,21,2),(3,0,1))]:
        obs=set()
        xexc=Counter()
        hexc=Counter()
        for x,y,h in product(roots,roots,hs):
            d,u,t,R=calc(x,y,h,f,g)
            cnt["all"]+=1
            if not d or not t:
                cnt["zero/reflection"]+=1
            elif not R:
                xexc[x,y]+=1
                hexc[h]+=1
                assert 4*g[0]**2*h==-3*f[0]*t+6*f[0]*g[1]-4*f[1]*g[0]
                cnt["exception"]+=1
            else:
                key=(d,u,t)
                assert key not in obs
                obs.add(key)
                assert d%u==0 and R%t==0
                assert (t-g[1])%g[0]==0
                v=(t-g[1])//g[0]
                assert v+u==2*x and v-u==2*y
                cnt["divisor"]+=1
        assert max(xexc.values(),default=0)<=1
        assert max(hexc.values(),default=0)<=len(roots)
    assert cnt["exception"] and cnt["divisor"]
    print("original integer triples, disjoint cases:",dict(cnt))

def aperture():
    caps=0
    for p,M,gA,gB,k,num in product([5,7,11], [37,61], [1,2], [-2,3], range(3),[1,2,3]):
        D=p*(p*p+2)
        assert num%p and gA%p
        theta0=1/97
        for stretch in [0,0.05,0.13]:
            xi=stretch/(M*M*D*3)
            theta=theta0+num/D+xi
            raw=list(range(-M,M+1,3))
            scores=[x*x*x-2*x for x in raw]
            Q=[gA*x*x+gB*x-2 for x in raw]
            assert len({(gA*x*x+gB*x-2)%p for x in range(p)})==(p+1)//2
            w=[phase(theta*f) for f in scores]
            cell=Counter(u%p for u in Q)
            vv=[sum(z for z,u in zip(w,Q) if u%p==r) for r in range(p)]
            ZZ=[]; WW=[]
            for j in range(p):
                h=(k*p+j)*D//p
                assert (k*p+j)*D%p==0
                z=sum(zz*phase(num*j*r/p) for r,zz in enumerate(vv))
                direct=sum(zz*phase(num*j*(u%p)/p) for zz,u in zip(w,Q))
                assert abs(z-direct)<1.e-9
                ZZ.append(z)
                WW.append(sum(zz*phase(num*j*(u%p)/p+xi*h*u) for zz,u in zip(w,Q)))
            fourier=sum(abs(z)**2 for z in ZZ[1:])/p
            assert abs(fourier-(sum(abs(z)**2 for z in vv)-abs(sum(w))**2/p))<1.e-8
            assert fourier+1.e-9>=(p-1)/(p+1)*abs(sum(w))**2/p
            err=(sum(abs(z-w)**2 for z,w in zip(ZZ,WW))/p)**0.5
            B0=max(abs(u) for u in Q)
            major=(exp(2*pi*abs(xi)*D*3*B0).real-1)*sum(v*v for v in cell.values())**0.5
            assert err<=major+1.e-8
            caps+=1
    print("finite signed derivative-comb and true aperture tests:",caps)


def finite_rows():
    from collections import defaultdict
    books=0
    calls=0
    for roots,f,g,p,q,D in [
        ((-5,-3,0,4,7,13),lambda x:x**3-2*x,lambda x:x*x+3*x+1,5,7,21),
        ((-2,-1,1,5,14,24),lambda x:2*x**3+x*x+2,lambda x:2*x*x-x+3,7,11,55),
        ((1,2,3,4,5,6),lambda x:x**3,lambda x:x*x,7,5,35)
    ]:
        by=defaultdict(list)
        for P in product(roots,repeat=4):
            by[sum(map(f,P)),(f(P[0])+f(P[1]))%p].append(P)
        pairs=Counter(f(x)+f(y) for x,y in product(roots,repeat=2))
        T4=sum(k*k for k in pairs.values())
        B=sum(k*k for k in Counter(x%p for x in roots).values())
        counts=Counter((P[0],Q[0]) for row in by.values() for P,Q in product(row,repeat=2))
        assert max(counts.values())<=3*B*T4
        vv=[g(x)%q for x in range(q)]
        centre=[r for r in set(vv) if vv.count(r)==1]
        assert len(centre)==1
        critical=centre[0]
        good=set(vv)-{critical}
        chi=lambda r: (0 if r==critical else (1 if r in good else -1))
        W=sum(len(row)**2 for row in by.values())
        for a,k in product(range(1,q),[0,1,3]):
            cj=[sum(chi(r)*phase(-a*j*r/q) for r in range(q))/q for j in range(q)]
            assert abs(cj[0])<1.e-9
            assert all(abs(abs(cj[j])-q**-0.5)<1.e-8 for j in range(1,q))
            cs=0
            columns=[0]*q
            for row in by.values():
                modes=[x for x in row if g(x[0])%q!=critical]
                for P in row:
                    V=[0j]*q
                    for Q in modes:
                        # A fixed old, non-aligned weight of each actual record.
                        V[g(Q[0])%q]+=phase((f(P[1])+f(P[2])-f(Q[1])-f(Q[2]))/419)
                    cs+=abs(sum(V))
                    zz=[sum(z*phase(a*j*r/q) for r,z in enumerate(V)) for j in range(q)]
                    assert abs(sum(c*Z for c,Z in zip(cj,zz))-sum(V))<1.e-8
                    for j in range(1,q):
                        columns[j]+=abs(zz[j])
                    calls+=1
            assert sum(columns[1:])/q/W+1.e-8>=cs/(q**0.5*W)
            books+=1
    print("old row Gauss recovery on fixed real weights:",books,calls)

def curved_paths():
    tests=0
    exceptional=0
    roots=range(-11,14)
    for la,nu in [
        (lambda t:t,lambda t:0),
        (lambda t:t*t,lambda t:7*t+3),
        (lambda t:3*t*t,lambda t:3*t**4+3*t*t)
    ]:
        for h in range(-13,19):
            v_exception=set()
            for x,y in product(roots,repeat=2):
                if x==y: continue
                a=1;b=0;c=0
                u=x-y;v=x+y
                L=la(h);N=nu(h)
                F=lambda z:z**3+L*z*z+N*z
                d=F(x)-F(y)
                assert d%u==0
                S=L*L-3*N
                constant=-3*u*u+12*(d//u)
                assert (3*v+2*L)**2==4*S+constant
                if constant==0:
                    v_exception.add(v)
                    exceptional+=1
                tests+=1
            assert len(v_exception)<=2
    assert exceptional
    print("curved true deformations and one fixed square shift:",tests,exceptional)


def physical_combs():
    # Integer Fourier coefficients for |F|^4 |F(.+1/2)|^4 on the actual interval.
    A = range(1, 15)
    f = lambda x: x**3
    c = Counter(f(a)+f(b)-f(r)-f(s) for a,b,r,s in product(A, repeat=4))
    T = sum(v*v for v in c.values())
    H = sum((1-2*(u%2))*v*v for u,v in c.items())
    assert T == 1000514 and H > 0 and H < T
    R = max(c)
    # Exact nonnegative convolutions in base 2^48; no digit may carry.
    assert 14**8 < 2**48
    def packed(coeff):
        return int.from_bytes(b''.join(coeff(u).to_bytes(6,"little")
                    for u in range(-R,R+1)), "little")
    c0, co = packed(lambda u:c[u]), packed(lambda u:c[u]*(u%2))
    def unpack(n):
        b = n.to_bytes(6*(4*R+1), "little")
        return [int.from_bytes(b[j:j+6],"little") for j in range(0,len(b),6)]
    data = [u-2*v for u,v in zip(unpack(c0*c0), unpack(c0*co))]
    assert data == data[::-1] and data[2*R] == H
    b = Counter({i-2*R:z for i,z in enumerate(data) if z})
    assert sum(abs(z) for z in data) <= 14**8 and min(data)<0
    for m in [-R,-100,11,0,2*R]:
        assert b[m] == sum(c[m-u]*v*(1-2*(u%2)) for u,v in c.items())
    divs = [[] for _ in range(2*R+1)]
    roof = []
    for d in range(1,2*R+1):
        roof.append(2*sum(abs(b[u]) for u in range(d,2*R+1,d)))
        for u in range(d,2*R+1,d):
            divs[u].append(d)
    assert sum(roof) == sum(abs(z)*len(divs[abs(u)]) for u,z in b.items())
    K, J = 29, 31
    for pure in (False, True):
        direct = aliased = off = absolute = 0
        for x,y in product(A, repeat=2):
            a, g = (0 if pure else f(x)-f(y)), x*x-y*y
            sign = (1-2*((x-y)%2))
            # W_h is K times the normalized Fejer kernel, with a half-period
            # displacement for odd h. Coefficients are signed integers.
            for h in range(-J,J+1):
                if not h: continue
                for k in range(1-K,K):
                    v = sign*(K-abs(k))*(1-2*((k*h)%2))*b[-a-h*(k+g)]
                    direct += v
                    if k == -g: aliased += v
                    else: absolute += abs(v)
            # Independent progression reconstruction, including negative h.
            for l in range(1-K+g,K+g):
                if not l: continue
                k = l-g
                for m in range(a+abs(l), a+(J+1)*abs(l), abs(l)):
                    v = sign*(K-abs(k))*(1-2*((k*((m-a)//l))%2))
                    off += v*(b[-m]+b[m-2*a])
        assert direct == aliased+off and abs(off)<=absolute
        assert absolute <= 2*K*14**2*max(map(len,divs))*sum(map(abs,data))
        assert aliased != 0
        print('PASS: true combs',T,H,'pure',pure,'direct/alias/rest',direct,aliased,off)

if __name__=="__main__":
    physical_combs()
    inventory()
    aperture()
    finite_rows()
    curved_paths()
