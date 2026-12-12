"""Finite regressions only: dual homogeneous powers, noncoprime hash,
actual cubic integer labels and the binomial/centered change of columns."""
from fractions import Fraction as Q
from itertools import product
from math import factorial, exp, pi, comb, sqrt, gcd


def det(X):
    X=[[Q(y) for y in x] for x in X]
    d=Q(1)
    for i in range(len(X)):
        j=next((j for j in range(i,len(X)) if X[j][i]),None)
        if j is None:
            return Q(0)
        if i!=j:
            X[i],X[j]=X[j],X[i]
            d=-d
        v=X[i][i]
        d*=v
        for j in range(i+1,len(X)):
            w=X[j][i]/v
            for k in range(i,len(X)):
                X[j][k]-=w*X[i][k]
    return d


def choose(x,j):
    out=Q(1)
    for k in range(j):
        out*=Q(x-k,j-k)
    return out


def dot(a,b):
    return sum(x*y for x,y in zip(a,b))


def hermite_sampling():
    # Gaussian sampling on L=Z^2 at moderate scale; P takes both signs.
    # Compare against exact Gaussian moments before and after periodization.
    def moment(a,t):
        if a%2: return 0
        v=t
        for j in range(a//2):
            v*=t*t*(2*j+1)/(2*pi)
        return v
    for j in range(1,10):
        # Powers of (1,k) have the true Vandermonde span at degree j.
        rows=[[comb(j,i)*k**i for i in range(j+1)] for k in range(j+1)]
        assert det(rows)!=0
        c=[(1+i*i)*(-1)**(i+j) for i in range(j+1)]
        t=3*sqrt(j+2)
        true=sum(c[i]*c[l]*moment(2*j-i-l,t)*moment(i+l,t)
                 for i in range(j+1) for l in range(j+1))
        grid=0
        for x,y in product(range(-90,91),repeat=2):
            P=sum(v*x**(j-i)*y**i for i,v in enumerate(c))
            grid+=P**2*exp(-pi*(x*x+y*y)/(t*t))
        assert abs(grid/true-1)<2.e-10
        print("real Gaussian polynomial on the integer dual",j,"ratio",round(grid/true,12))


def noncoprime_hash():
    # Lambda={(q*i,j)}; pi(z)=z[0]. The prime hash modulus Q coincides
    # with the prime d, so extension into a circle, not the finite target,
    # is essential. Horizontal norm is scaled on the first axis.
    for d in [13,17,19,23]:
        q=d**3
        prime=d
        H=2
        scale=Q(3,q*2)
        short=[(q*i,j) for i,j in product(range(-3,4),repeat=2)
               if (scale*q*i)**2+j*j<=H*H]
        assert len(short)<prime
        b=next(j for j in range(prime)
               if all((x//q+j*y)%prime for x,y in short if (x,y)!=(0,0)))
        def vert(x,y):
            return H*((Q(x,q)+b*y)%prime)
        for x,y in short:
            if (x,y)!=(0,0):
                assert min(vert(x,y),H*prime-vert(x,y))>=H
        raw=range(-8,9)
        hits=[[] for _ in range(H*prime)]
        for x in raw:
            s=x**3+2*x
            cells=[int(vert(s,j)) for j in [-1,0,1]]
            assert len(set(cells))==3
            for v in cells: hits[v].append(x)
        best=max(hits,key=len)
        assert len(best)*H*prime>=len(raw)*3
        print("noncoprime lifted hash","d=Q",d,"Z",len(short),"b",b,
              "true best hit count",len(best))


def binomial_columns():
    # Unmixed root equation with a genuine second auxiliary label x^4.
    # pi(z)=a*z_1. The degree-three replacement is still exact.
    for d,a in [(3,1),(4,2),(5,10),(6,18),(8,-16)]:
        q=d**3
        m=gcd(q,a)
        order=q//m
        k=pow(a//m,-1,order) if order>1 else 0
        # A basis for Lambda is (order,0),(0,1).
        for jmax in [1,2,3]:
            basis=[]
            for deg in range(3*jmax+3):
                for j in range(deg//3,-1,-1):
                    exp0=deg-3*j
                    for lam in range(j+1):
                        basis.append((j,lam,exp0))
            x0=7
            f=lambda x:a*(x**3-3*x*x+2*x-4)
            def row(h):
                x=x0+d*h
                g=(Q(f(x)-f(x0),a),x**4-x0**4)
                F2=f(x)-f(x0)-a*q*h**3
                assert F2%m==0
                Y=(g[0]-k*Q(F2,m),g[1])
                assert Y[0]%order==0 and a*g[0]==F2+a*q*h**3
                return g,Y
            old=[]
            centered=[]
            for j,lam,exp0 in basis:
                u=(Q(1,order),lam)
                v=[]; w=[]
                for h in range(-4,7):
                    g,Y=row(h)
                    z=dot(u,Y)
                    assert Q(z).denominator==1
                    v.append(h**exp0*choose(z,j))
                    w.append(h**exp0*dot(u,g)**j/factorial(j))
                # use exact matrix rank by updating echelon
                candidate=old+[v]
                if det([[dot(x,y) for x in candidate] for y in candidate])==0: continue
                assert exp0<=2
                old.append(v); centered.append(w)
                if len(old)==11: break
            if jmax==3:
                assert len(old)==11
                A=det(old)
                assert A!=0 and A.denominator==1 and A==det(centered)
                print("genuine signed centered integer determinant","d",d,"a",a,
                      "m",m,"digits",len(str(abs(A.numerator))))

if __name__=="__main__":
    hermite_sampling()
    noncoprime_hash()
    binomial_columns()
