"""Search over rational binary cubic identities; verify all true balanced recuts."""
from collections import defaultdict
from itertools import combinations, product
from math import gcd


def T(f):
    a,b=f
    return b,-a-b


def neg(f):
    return tuple(-x for x in f)


def add(f,g):
    return f[0]+g[0],f[1]+g[1]


def det(f,g):
    return f[0]*g[1]-f[1]*g[0]


def tag(f):
    a,b=f
    return a**3-b**3,b**3+(a+b)**3


def C(f):
    a,b=f
    return a**3,3*a*a*b,3*a*b*b,b**3


def dot(f,w):
    return sum(a*b for a,b in zip(f,w))


def coefficients(X,Y):
    return tuple(sum(C(f)[j] for f in X)-sum(C(f)[j] for f in Y) for j in range(4))


def classify(L):
    U=list(map(T,L))
    if len({min(f,neg(f)) for f in L+U})!=8:
        return
    ways=sorted(product(range(-3,4),repeat=2),key=lambda w:abs(w[0])+abs(w[1]))
    for w in ways:
        evaluated=[dot(f,w) for f in L+U]
        if 0 in evaluated or len(set(map(abs,evaluated)))<8:
            continue
        X=[f for f in L if dot(f,w)>0]+[neg(f) for f in U if dot(f,w)<0]
        Y=[f for f in U if dot(f,w)>0]+[neg(f) for f in L if dot(f,w)<0]
        if len(X)!=4 or len(Y)!=4:
            continue
        ds=[add(f,neg(g)) for f,g in product(X,Y)]
        if not all(det(r,s) for r,s in combinations(ds,2)):
            continue
        if tuple(sum(f[i] for f in X)-sum(f[i] for f in Y) for i in (0,1))==(0,0):
            continue
        if coefficients(X,Y)!=(0,0,0,0):
            raise AssertionError("invalid tag reduction")
        signed=X+[neg(f) for f in Y]
        if any(all(sum(C(f)[j] for f in subset)==0 for j in range(4))
               for k in range(1,8) for subset in combinations(signed,k)):
            continue
        q=(0,1) if w[0] else (1,0)
        X1=[(dot(f,w),dot(f,q)) for f in X]
        Y1=[(dot(f,w),dot(f,q)) for f in Y]
        return X1,Y1,L,w,q


def search():
    for H in (7,11,16,21,26):
        dat=[f for f in product(range(-H,H+1),repeat=2) if f!=(0,0)]
        sig={f:tag(f) for f in dat}
        seen={}
        collisions=0
        for a,b in combinations(dat,2):
            if a==neg(b):
                continue
            s=add(sig[a],sig[b])
            if s in seen:
                collisions+=1
                c,d=seen[s]
                found=classify([a,b,neg(c),neg(d)])
                if found:
                    print("search",dict(radius=H,collisions_checked=collisions))
                    return found
            else:
                seen[s]=(a,b)
        print("search",dict(radius=H,collisions_checked=collisions,found=False))
    raise AssertionError("no no-proportional-gap affine model found")


def sf(n):
    n=abs(n)
    p=2
    while p*p<=n:
        while n%(p*p)==0:
            n//=p*p
        p+=1
    return n


def signed_sf(x):
    return (1 if x>0 else -1)*sf(x)


def dual_match(U,V,I,J):
    a,b=(U[i] for i in I)
    x,y=(V[j] for j in J)
    r,s,u,v=a-x,b-y,a-y,b-x
    assert r+s==u+v and r*s-u*v==(a-b)*(x-y)
    D,E=signed_sf(r*s),signed_sf(u*v)
    g=gcd(abs(D),abs(E))
    H=signed_sf(r*s*u*v)
    assert D*E//(g*g)==H and ((a-b)*(x-y))%g==0
    return D,E,H,g,{
        (i,j) for i,j in product(I,J)
    }


def verify(found):
    X,Y,L,w,q=found
    assert coefficients(X,Y)==(0,0,0,0)
    gaps={(i,j):add(x,neg(y)) for (i,x),(j,y) in product(enumerate(X),enumerate(Y))}
    assert len(gaps)==16
    minmax=[]
    dual_tests=0
    for t in (10,17,61,143):
        U=[a*t+b for a,b in X]
        V=[a*t+b for a,b in Y]
        assert len(set(U+V))==8 and min(U+V)>0 and sum(U)!=sum(V)
        assert sum(z**3 for z in U)==sum(z**3 for z in V)
        vals={(i,j):U[i]-V[j] for i,j in gaps}
        for g,h in combinations(gaps,2):
            assert det(gaps[g],gaps[h]) and det(gaps[g],gaps[h])%gcd(abs(vals[g]),abs(vals[h]))==0
        worst_g,smallest_D=0,10**100
        recuts=0
        cross_ratio_stats=[]
        for I,J in product(combinations(range(4),2),repeat=2):
            Ic=[i for i in range(4) if i not in I]
            Jc=[i for i in range(4) if i not in J]
            assert sum(U[i]**3 for i in I)-sum(V[j]**3 for j in J)
            first=dual_match(U,V,I,J)
            other=dual_match(U,V,Ic,Jc)
            assert not first[-1]&other[-1]
            cross_ratio_stats.append((abs(first[2]),abs(other[2]),gcd(abs(first[2]),abs(other[2]))))
            dual_tests+=1
            for XJ,YJ in product((J,J[::-1]),(Jc,Jc[::-1])):
                a,b=(vals[p] for p in zip(I,XJ))
                c,d=(vals[p] for p in zip(Ic,YJ))
                D,E=sf(a*b),sf(c*d)
                worst_g=max(worst_g,gcd(D,E))
                smallest_D=min(smallest_D,D,E)
                recuts+=1
        assert recuts==144
        if t==143:
            assert all(g*g<min(a,b) for a,b,g in cross_ratio_stats)
        minmax.append((t,worst_g,smallest_D,min(min(a,b) for a,b,_ in cross_ratio_stats),
                       max(g for _,_,g in cross_ratio_stats)))
    print("exact-affine-model",dict(plus=X,minus=Y,invariant_outer_forms=L,projection=(w,q),
          distinctCrossDeterminants=120,matchedRecutsWithOrientations=144,
          twoMatchPluckerAndClassChecks=dual_tests,
          sample_t_maxCommon_minField_minCrossClass_maxCrossCommon=minmax))


if __name__=="__main__":
    verify(search())
