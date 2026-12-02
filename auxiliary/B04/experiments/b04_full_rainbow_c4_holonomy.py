#!/usr/bin/env python3
"""Exact B04/A05 fully-rainbow C4 regression over F_43."""
from itertools import product
from math import gcd

p, t, eta = 43, -34228, -1
K = t // p
P = lambda x: x**3 + x
m = lambda x: x % p
iv = lambda x: pow(x % p, -1, p)
D_cubic = 3  # 3ac-b^2 for X^3+X
edges = ((12,32,6,15),(12,36,26,19),(28,36,31,34),(28,32,10,29))

def q(u,v): return u*u+u*v+v*v+1

def edge(e):
    D,C,A,B=e
    s,r=A+D,B+C
    a,b=A*A-A*D+D*D+1,B*B-B*C+C*C+1
    assert gcd(s,r)==gcd(a,b)==1 and all(z%p for z in (s,r,a,b))
    assert P(A)-P(B)-P(C)+P(D)==t
    carry=P(A)%p+P(D)%p-P(B)%p-P(C)%p
    lift=P(A)//p+P(D)//p-P(B)//p-P(C)//p
    assert (carry,lift)==(p*eta,K-eta)
    al=m((A-B)*iv(C-D)); L=m((B-D)*iv(C-D))
    A1=m(2*al*L+al*al-1)
    A2=m(3*al*L*L+3*al*al*L+al**3-1)
    W,Wp=m(3*D),m(3*C); de=m(Wp-W)
    conic=m(A2*de*de+3*A1*W*de+3*(al-1)*(W*W+D_cubic))
    c10=m(-2*A2*de+3*A1*(-W+de)+6*(al-1)*W)
    c01=m(2*A2*de+3*A1*W)
    assert conic==0 and c01 and c10
    mu0=m(Wp*iv(W)); Q=m(A2*(mu0-1)**2+3*A1*(mu0-1)+3*(al-1))
    Qp=m(2*A2*(mu0-1)+3*A1); ell=m(mu0-2*Q*iv(Qp))
    g=m(P(A)-P(B)); rho=m(P(C)-P(A))
    Om=(A-B)*q(C,D)-(C-D)*q(A,B)
    phase=m(Om*iv(g)); beta=m((L+al-1)*iv(L))
    h=A+D-B-C; Ac=(D-C)*(A-B); Bc=(D-B)*(A-C)
    Cc=(D+A)*(C+B); Rc=Ac*Bc
    Nc=(D-C)*(D+C)**2+(A-B)*(A+B)**2
    Cd=m(A1*A1-4*iv(3)*A2*(al-1)); E=m(A2-3*A1+3*(al-1))
    assert all((D_cubic,al-1,A2,Cd,E))
    return dict(e=e,al=al,L=L,A1=A1,A2=A2,ell=ell,g=g,rho=rho,phase=phase,beta=beta,
                h=h,A=Ac,B=Bc,C=Cc,R=Rc,Om=Om,N=Nc,c10=c10,c01=c01,
                c20=m(A2-3*A1+3*(al-1)),c11=m(-2*A2+3*A1),c02=A2)

def pmul(a,b):
    n=len(a)-1; out=[0]*(n+1)
    for i in range(n+1):
        for j in range(n+1-i): out[i+j]=m(out[i+j]+a[i]*b[j])
    return out

def compose(g,f):
    n=len(f)-1; out=[0]*(n+1); pw=[1]+[0]*n
    for k in range(n+1):
        for i in range(n+1): out[i]=m(out[i]+g[k]*pw[i])
        pw=pmul(pw,f)
    return out

def invseries(f):
    n=len(f)-1; assert f[1]; g=[0]*(n+1); g[1]=iv(f[1])
    for d in range(2,n+1): g[d]=m(-compose(f,g)[d]*iv(f[1]))
    return g

def germ(d):
    a=[0]*6; a[1]=m(-d['c10']*iv(d['c01']))
    for k in range(2,6):
        sq=sum(a[i]*a[k-i] for i in range(1,k))
        rhs=d['c20']*(k==2)+d['c11']*a[k-1]+d['c02']*sq
        a[k]=m(-rhs*iv(d['c01']))
    return a

def roots(d):
    al,A1,A2=d['al'],d['A1'],d['A2']
    z=[u for u in range(p) if m(A2*(u-1)**2+3*A1*(u-1)+3*(al-1))==0]
    assert len(z)==2 and z[0]!=z[1]
    return z

def lead(d,mu):
    qp=m(2*d['A2']*(mu-1)+3*d['A1']); assert qp
    nu=m(-3*(d['al']-1)*D_cubic*iv(qp))
    xi=m(-d['A2']*nu*nu*iv(qp))
    return mu,nu,xi

def inverse_laurent(c):
    mu,nu,xi=c
    return iv(mu),m(-nu),m(-nu*nu*mu-xi*mu*mu)

def MHJ(choice,ds):
    M,H,J=1,0,0
    for i,(d,mu) in enumerate(zip(ds,choice)):
        c=lead(d,mu)
        if i in (0,2): c=inverse_laurent(c)
        u,v,w=c
        Hn=m(u*H+v*iv(M))
        Jn=m(u*J-v*H*iv(M*M)+w*iv(M*M*M))
        M,H,J=m(u*M),Hn,Jn
    return M,H,J

def conic(d,W,Wp,reverse=False):
    if reverse: W,Wp=Wp,W
    X,Z=(1,0) if W is None else (W,1)
    Xp,Zp=(1,0) if Wp is None else (Wp,1)
    return m(d['A2']*(Xp*Z-X*Zp)**2+3*d['A1']*X*(Xp*Z-X*Zp)*Zp+
             3*(d['al']-1)*(X*X+D_cubic*Z*Z)*Zp*Zp)==0


def poly_trim(a):
    while len(a)>1 and a[-1]%p==0: a.pop()
    return a

def poly_remainder(a,b):
    a=a[:]
    while len(a)>=len(b) and a!=[0]:
        c=m(a[-1]*iv(b[-1])); shift=len(a)-len(b)
        for i in range(len(b)): a[i+shift]=m(a[i+shift]-c*b[i])
        poly_trim(a)
    return a

def poly_gcd(a,b):
    while b!=[0]: a,b=b,poly_remainder(a,b)
    lead=iv(a[-1])
    return [m(c*lead) for c in a]

def pair_product_poly(d1,d2):
    def sum_product(d):
        a2=d['A2']
        b=m(-2*a2+3*d['A1'])
        c=m(a2-3*d['A1']+3*(d['al']-1))
        return m(-b*iv(a2)),m(c*iv(a2))
    s1,p1=sum_product(d1); s2,p2=sum_product(d2)
    return [
        m(p1*p1*p2*p2),
        m(-p1*p2*s1*s2),
        m(p2*s1*s1+p1*s2*s2-2*p1*p2),
        m(-s1*s2),
        1,
    ]

def main():
    ds=[edge(e) for e in edges]
    assert len({(d['h'],d['A'],d['B'],d['C'],d['R'],d['Om'],d['N']) for d in ds})==4
    for lab in ('g','rho','beta'): assert len({d[lab] for d in ds})==4
    assert len({(d['al'],d['L']) for d in ds})==4
    assert len({(d['phase'],d['ell']) for d in ds})==4
    tr=((32,12,6,15),(12,36,19,26),(36,28,31,34),(28,32,29,10))
    lev=[P(x)-P(y)-P(c)+P(d) for x,y,c,d in tr]
    assert lev==[-t,t,-t,t]
    sig=[P(x)+P(y)-P(c)-P(d) for x,y,c,d in tr]
    turns=[P(tr[i][3])-P(tr[(i+1)%4][2]) for i in range(4)]
    half=[(sig[(i+1)%4]-sig[i])//2 for i in range(4)]
    assert turns==half and gcd(gcd(abs(turns[0]),abs(turns[1])),gcd(abs(turns[2]),abs(turns[3])))==4
    assert all(v%p for v in turns)
    verts={12,28,32,36}; comps={z for e in edges for z in e[2:]}
    assert len(comps)==8 and not verts&comps and len(verts|comps)==12
    gs=[germ(d) for d in ds]
    assert [g[1] for g in gs]==[6,15,37,5]
    F=[0,1,0,0,0,0]
    for i,g in enumerate(gs): F=compose(invseries(g) if i in (0,2) else g,F)
    assert F==[0,23,5,23,1,4]
    rs=[roots(d) for d in ds]
    # M=1 iff a product of roots from Q1,Q3 equals one from Q2,Q4.
    pi13=pair_product_poly(ds[0],ds[2])
    pi24=pair_product_poly(ds[1],ds[3])
    common=poly_gcd(pi13,pi24)
    assert pi13==[21,21,42,35,1] and pi24==[21,4,26,22,1]
    assert common==[28,1]  # z-15 over F_43
    assert [(u,w) for u in rs[0] for w in rs[2] if m(u*w)==15]==[(20,33)]
    assert [(v,z) for v in rs[1] for z in rs[3] if m(v*z)==15]==[(4,36)]
    table=[(choice,MHJ(choice,ds)) for choice in product(*rs)]
    special=[(u,v) for u,v in table if v[0]==1]
    assert len(table)==16 and special==[((20,4,33,36),(1,10,24))]
    assert not any(M==1 and H==0 and J==0 for _,(M,H,J) in table)
    P1=list(range(p))+[None]; adjs=[]
    for i,d in enumerate(ds):
        adjs.append({W:[Wp for Wp in P1 if conic(d,W,Wp,i in (0,2))] for W in P1})
    fixed=[]
    for w0 in P1:
        for w1 in adjs[0][w0]:
            for w2 in adjs[1][w1]:
                for w3 in adjs[2][w2]:
                    if w0 in adjs[3][w3]: fixed.append((w0,w1,w2,w3))
    physical=(m(3*32),m(3*12),m(3*36),m(3*28))
    assert len(fixed)==5 and physical in fixed
    print('PASS selectors=(43,-34228,1,1,-34228,-1), lift=(-43,-795)')
    print('A05 full rainbow; B04 rooted colors full rainbow; roots=12; turns=',turns,'gcd=4')
    print('return germ=',F)
    print('pair-product quartics=',pi13,pi24,'gcd=',common)\n    print('leading roots=',rs,'M=1 branch=',special[0])
    print('F_43 projective cycles=',fixed)
    print('Bezout geometric bound=32; no identity component')

if __name__=='__main__': main()
