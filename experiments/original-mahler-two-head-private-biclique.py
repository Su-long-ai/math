"""Two disjoint Mahler shores on one score and two fixed genuine heads, exact integer checks."""
from itertools import product
from math import isqrt
def triple(h,t):
    v,y,u=9*t**4,9*h*t**3-h**4,9*t**4-3*h**3*t
    assert min(v,y,u)>0 and v**3-y**3-u**3==h**12
    return v,y,u
def nval(R):
    z,v,y,u=R;h=z-y;k=u-v;H=z*z+z*y+y*y;K=u*u+u*v+v*v
    s=z**3+v**3-y**3-u**3;assert h*H-k*K==s
    return k*H-h*K
def square(x):return x>=0 and isqrt(x)**2==x
def run(k):
    es=[(k**4,*triple(2*k,t)) for t in range(20*k,21*k)]
    fs=[((2*k)**4,*triple(k,t)) for t in range(2*k,3*k)]
    score=k**12+(2*k)**12
    for a in es+fs:
        assert len(set(a))==4 and a[0]**3+a[1]**3-a[2]**3-a[3]**3==score
    assert set(sum((tuple(e) for e in es),())).isdisjoint(set(sum((tuple(f) for f in fs),())))
    d=len(set().union(*map(set,es+fs)));M=max(map(max,es+fs))
    xs=list(map(nval,es));ys=list(map(nval,fs));assert len(set(xs))==len(set(ys))==k
    for c in (0,-1,1):
        A=[[2*(x+y)*(x*y-score**2)-c*score*(x-y)**2 for y in ys]for x in xs]
        assert all(v for row in A for v in row)
        best=0;nf=0
        for i in range(k):
            for j in range(k):
                n=sum(square(A[i][j]*A[i][l]*A[h][j]*A[h][l])for h,l in product(range(k),repeat=2))
                best=max(best,n);nf+=n
        print('k, n, M, c, true octets, flat windows, largest one anchored template:',k,d,M,c,k*k,nf,best)
if __name__=='__main__':
    for k in (3,8,15):run(k)
