"""Exact physical ordered-word and Fourier-cube regression for the fourth test."""
from collections import Counter
from itertools import product
from cmath import exp, pi

def conv(a, b):
    c = Counter()
    for x, vx in a.items():
        for y, vy in b.items():
            c[x+y] += vx*vy
    return c

def run(A3,B,C,rows,sign):
    f=lambda x:A3*x**3+B*x*x+C*x
    F,W=Counter(),Counter()
    H=rows[0][2]; P=8*H+1
    A={}; each=[]
    for r,d,h,holes in rows:
        assert h==H and d
        row={}
        for j in range(H):
            if j in holes: continue
            x=r+d*j
            assert x not in A
            A[x]=row[j]=(-1 if sign and (x+2*j)%5==2 else 1)
            W[f(x)]+=1; F[f(x)]+=A[x]
        each.append(row)
    qsum=[];absnon=0;present=0;rawcubes=0
    f2=conv(F,F); w2=conv(W,W)
    rev=lambda c:{-s:v for s,v in c.items()}
    v4=conv(w2,rev(w2)); t4=conv(f2,rev(f2))
    assert sum(v4.values())==len(A)**4
    f3=conv(f2,F); f6=conv(f3,f3)
    T12=sum(v*v for v in f6.values())
    T8=sum(v*v for v in conv(f2,f2).values())
    assert T8*T8<=T12*t4[0]
    for row,(r,d,h,holes) in zip(each,rows):
        q=6*A3*d**3
        cubes=Counter(); occ=Counter()
        for x in row:
            for a,b,c in product(range(1-H,H),repeat=3):
                V=[x,x+a,x+b,x+c,x+a+b,x+a+c,x+b+c,x+a+b+c]
                if not all(u in row for u in V):continue
                u=a*b*c
                fc=[f(r+d*j) for j in V]
                true=fc[7]-fc[6]-fc[5]-fc[4]+fc[3]+fc[2]+fc[1]-fc[0]
                assert true==q*u
                weight=1
                for j in V: weight*=row[j]
                occ[u]+=1; cubes[true]+=weight;rawcubes+=1
        assert occ[0]<=3*H**3
        for u,ct in occ.items():
            if not u:continue
            divs=sum(1 for a in range(1,H) if abs(u)%a==0
                       for b in range(1,H) if abs(u)%(a*b)==0 and abs(u)//(a*b)<H)
            assert ct<=4*H*divs
        contractions=sum(v*t4[-s] for s,v in cubes.items())
        maxc=max([abs(v) for s,v in cubes.items() if s] or [0])
        bound=occ[0]*v4[0]+maxc*sum(v4[q*u] for u in range(-H**3,H**3+1) if u)
        assert 0<=contractions<=bound
        present+=sum(v4[-s]>0 for s,v in cubes.items() if s and v)
        absnon+=sum(abs(v)*v4[-s] for s,v in cubes.items() if s)
        qsum.append(contractions)
        # Cyclic physical validation independently of exact convolution.
        for k in range(13):
            theta=k/13; sig=sum(w*exp(2j*pi*theta*f(r+d*j)) for j,w in row.items())/P
            cub=sum(v*exp(2j*pi*theta*s) for s,v in cubes.items()).real/P**4
            assert cub+1.e-9>=abs(sig)**8
    K=len(rows)
    assert K*P**4*T12 <= (K*P)**8 * sum(qsum)
    assert present>0 and absnon>0
    print(dict(n=len(A),pitches=[r[1] for r in rows],f=(A3,B,C),signed=sign,
               nonzero_kernel_hits=present,abs_nonzero=absnon,raw_cubes=rawcubes,
               T4=t4[0],T8=T8,T12=T12))

if __name__=="__main__":
    rows=[(0,2,5,{4}),(31,6,5,{1}),(-47,10,5,{3}),(107,6,5,{2})]
    for f in [(1,0,0),(1,0,5)]:
        for w in (False,True):run(*f,rows,w)
