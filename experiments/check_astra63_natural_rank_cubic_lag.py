"""Actual sparse raw ranks versus exact lag, for four integral cubics."""
def f(poly,x):
    a,b,c,d=poly
    return ((a*x+b)*x+c)*x+d

def run(poly,k=160):
    a,b,c,d=poly
    C=1+3*abs(a)
    D=(1 if a>0 else -1)*b
    L=next(L for L in (1,2,3) if
           a*(C**6-1)*L**2+c*(C**2-1)-3*a*D*D-2*b*D)
    ell=2*L*(a*(C**6-1)*L**2+c*(C**2-1)-3*a*D*D-2*b*D)
    start=100*k*k
    step=k+2*C*C*L+1
    boards=[]
    for j in range(k):
        u=start+j*step
        boards.append((u+C*C*L,C*u+D-L,u-C*C*L,C*u+D+L))
    A=sorted(x for r in boards for x in r)
    assert all(x>0 for x in A) and len(A)==len(set(A))==4*k
    rank={x:i+1 for i,x in enumerate(A)}
    for x,y,z,w in boards:
        assert f(poly,x)+f(poly,y)-f(poly,z)-f(poly,w)==ell!=0
        assert rank[x]+rank[y]==rank[z]+rank[w]
        assert x+y-z-w==2*(C*C-1)*L!=0
    print(poly,'roots=',len(A),'height=',A[-1],'lag=',ell,'actual rank-equal boards=',k)

if __name__=='__main__':
    for poly in ((1,0,0,0),(1,2,-1,6),(7,-11,29,14),(-3,8,2,9)):
        run(poly)
