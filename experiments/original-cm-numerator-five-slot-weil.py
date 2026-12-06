"""Exact finite-field graph identities, numerical op norms, true five-slot forecast accounting."""
from itertools import combinations,permutations
from collections import defaultdict
from math import sqrt
import numpy as np
def inv(x,p):return pow(int(x)%p,-1,p)
def chi(x,p):
    v=pow(int(x)%p,(p-1)//2,p)
    return -1 if v==p-1 else v
def f(c,x,y):
    if not c:return 2*(x+y)*(x*y-1)
    return (x+y+2*c)*(2*x*y-c*(x+y))
def mat(c,p):
    return np.array([[chi(f(c,a,b),p) for b in range(p)] for a in range(p)],dtype=np.float64)
def frac(n,d,p):return None if d%p==0 else n*inv(d,p)%p
def maps(c,u,p):
    if c==0:return (-u)%p,frac(1,u,p)
    return (-u-2*c)%p,frac(c*u,2*u-c,p)
def proj(x,root1,root2,p):
    if x is None:return 1
    return frac(x-root1,x-root2,p)
def testtorus(p):
    res=[];ms=[];branches=0
    for c in (0,1,-1):
        m=mat(c,p);ms.append(m)
        # graph coincidences finite; choose source / target coordinate maps independently
        roots=[x for x in range(p) if maps(c,x,p)[0]==maps(c,x,p)[1]]
        assert len(roots)==2
        i,j=roots;I,J=maps(c,i,p)[0],maps(c,j,p)[0]
        c1=[];c2=[]
        for u in range(p):
            z=proj(u,i,j,p)
            if z in (0,None):continue
            A,B=maps(c,u,p);w1=proj(A,I,J,p);w2=proj(B,I,J,p)
            if w1 is None or w2 is None:continue
            c1.append(w1*inv(z,p)%p);c2.append(w2*inv(z,p)%p);branches+=1
        assert len(set(c1))==len(set(c2))==1 and c1[0]!=c2[0]
        eig=np.linalg.svd(m,compute_uv=False)[0]
        assert eig<=5*sqrt(p)
        res.append(round(eig,3))
    mixed=[]
    for t in [2,3]:
        for idx in combinations(range(3),t):
            m=np.prod([ms[i] for i in idx],axis=0)
            ev=np.linalg.svd(m,compute_uv=False)[0]
            assert ev<=6*p**.75;mixed.append(round(ev,3))
    return branches,res,mixed
def raw(kk,p):
    rs=defaultdict(list);pp=range(1,14)
    for x,v,y,u in permutations(pp,4):
        b=[x,v,-y,-u];l=sum(b);s=sum(z**3+kk*z for z in b)
        N=s-l*(sum(z*z for z in b)+2*kk-b[0]*b[1]-b[2]*b[3])
        if s and l and N not in (0,s,-s) and s%p:rs[s].append((N,x))
    P=T=0;signed=[0]*3;sup=[0]*3;zeros=[0]*3
    for s,rows in rs.items():
        w=defaultdict(int);a=defaultdict(lambda:defaultdict(int))
        for N,r in rows:w[N%p]+=1;a[r][N%p]+=1
        T+=len(rows)**2;P+=sum(m*m for m in w.values())
        for i,c in enumerate((0,1,-1)):
            for x,n in w.items():
                for sub in a.values():
                    V=0
                    for y,k in sub.items():
                        aa=2*(x+y)*(x*y-s*s)-c*s*(x-y)**2
                        sign=chi(aa,p)
                        assert sign==chi(s**3,p)*chi(f(c,x*inv(s,p)%p,y*inv(s,p)%p),p)
                        V+=sign*k;zeros[i]+=(sign==0)*n*k
                    signed[i]+=V*n;sup[i]+=abs(V)*n
    assert all(abs(z)<=v<=T for z,v in zip(signed,sup))
    assert all(h<=2*P for h in zeros)
    return T,P,signed,sup,zeros
if __name__=='__main__':
    for p in (17,41,73,97,113):
        print('p',p,'torus / singles / joint singular values:',testtorus(p))
    for p in (17,41):
        print('actual k2 p',p,'T,atom, signed, five-bit max (no lower gauge), zeros:',raw(2,p))
