import itertools
import numpy as np

def invmod(a,p):
    return pow(a % p,-1,p)

def norm(M,p):
    vals=[x%p for x in M]
    for x in vals:
        if x:
            s=invmod(x,p)
            return tuple((y*s)%p for y in vals)
    raise ValueError

def mul(A,B,p):
    a,b,c,d=A
    e,f,g,h=B
    return norm((a*e+b*g,a*f+b*h,c*e+d*g,c*f+d*h),p)

def inv(A,p):
    a,b,c,d=A
    return norm((d,-b,-c,a),p)

def pgl2(p):
    G=set()
    for M in itertools.product(range(p),repeat=4):
        a,b,c,d=M
        if (a*d-b*c)%p:
            G.add(norm(M,p))
    return sorted(G)

for p in (5,7):
    G=pgl2(p)
    idx={g:i for i,g in enumerate(G)}
    C0=[g for g in G if (g[0]+g[3])%p==0]
    assert len(G)==p*(p*p-1)
    assert len(C0)==p*p

    N=norm((1,1,3,-1),p)
    Ni=inv(N,p)
    K=[mul(Ni,c,p) for c in C0]

    A=np.zeros((len(G),len(G)),dtype=float)
    for i,g in enumerate(G):
        for k in K:
            A[i,idx[mul(g,k,p)]]=1.0

    sv=np.linalg.svd(A,compute_uv=False)
    assert abs(sv[0]-p*p)<1e-8
    assert sv[1] <= p+1e-8
    print("p =",p,"|PGL2| =",len(G),"degree =",len(K),
          "top =",sv[0],"nontrivial max =",sv[1])

print("PGL2 Ceva involution spectrum regression: PASS")
