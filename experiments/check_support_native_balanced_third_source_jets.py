"""Check the CP47 balanced infinity jets and finite-source residue fixture."""
from fractions import Fraction as F
from itertools import product


def add(*seqs):
    out = [0]*max(map(len,seqs))
    for s in seqs:
        for i,a in enumerate(s):
            out[i] += a
    return out


def scale(s,n):
    return [n*a for a in s]


def mul(*seqs):
    out=[1]
    for s in seqs:
        v=[0]*(len(out)+len(s)-1)
        for i,a in enumerate(out):
            for k,b in enumerate(s):
                v[i+k]+=a*b
        out=v
    return out


def S(a,b,k):
    return add(mul(a,a),mul(a,b),mul(b,b),[k])


def vjet(A,B,dA,dB,x,y,k):
    a,b=[dA,A],[dB,B]
    j=x-y
    G=j*(x*x+x*y+y*y+k)
    c=F(G,j*j)
    ap=add(a,[-x]);bp=add(b,[-y]);qm=add(a,scale(b,-1))
    N=add(S(a,b,k),scale(qm,-c))
    den=add(mul(ap,S(b,[y],k)),scale(mul(bp,S(a,[x],k)),-1))
    fA=add(mul(a,a,a),scale(a,k),[-x**3-k*x])
    num=mul(fA,N)
    # Normalized coefficient of T^{-1} after the common T^2 leading term.
    Q=F(num[-2],num[-1])-F(den[-2],den[-1])
    q=A-B
    l=F(A*y-B*x,q*q)
    u=F(j,q)
    dL=F(dA*y-dB*x,q*q)-F(2*(dA-dB)*(A*y-B*x),q**3)
    K=F((A+B)*q,A*B)
    E=A**3-B**3
    z1=(dA-x)/F(-q)+F(A*(dA-dB-j),q*q)
    # Expand z=N/D through second correction by recurrence in T^{-1}.
    d0,d1=-q,j-dA+dB
    z0=F(A,d0)
    z1check=F(dA-x-z0*d1,d0)
    z2=F(-z1check*d1,d0)
    assert z1 == z1check
    midpoint=q*l
    assert x==u*A+midpoint and y==u*B+midpoint
    assert G==E*u**3+3*q*q*(A+B)*u*u*l+3*q**3*u*l*l+k*q*u
    return Q,z1,z2,K*l-F(q*q,E)*c,l,u*l+dL


def mod(z,p):
    z=F(z)
    return (z.numerator*pow(z.denominator,-1,p))%p


def model(p,t,params):
    A,B,C,D=12,10,9,1
    E=A**3-B**3; q=A-B; r=C-D
    a1,b1=3*q*q*(A+B),3*q**3
    a2,b2=3*r*r*(C+D),3*r**3
    K=F((A+B)*q,A*B);L=F((C+D)*r,C*D)
    slots=range(1,p)
    inv=[0]+[pow(a,-1,p) for a in slots]
    d,al,ar,beta,gamma,nu,kappa=params
    out=0
    for u,v in product(slots,slots):
        coeff=(u-v+beta)%p
        rhs=(gamma-al*u-ar*v)%p
        if coeff:
            ls=[rhs*inv[coeff]%p]
        elif rhs:
            ls=[]
        else:
            ls=range(p)
        for l in ls:
            lp=l-d
            G=(E*u**3+a1*u*u*l+b1*u*l*l+kappa*q*u)%p
            Gp=(E*v**3+a2*v*v*lp+b2*v*lp*lp+kappa*r*v)%p
            test=(mod(K,p)*l+mod(L,p)*lp-inv[E%p]*(G*inv[u]**2+Gp*inv[v]**2))%p
            if (G-Gp-t)%p==0 and test==nu%p:
                out+=1
    return out


def main():
    A,B,C,D=12,10,9,1
    p0=A**3-B**3
    assert p0==C**3-D**3==728
    q=A-B; qp=C-D
    a1,b1=3*q*q*(A+B),3*q**3
    a2,b2=3*qp*qp*(C+D),3*qp**3
    w=F(a2-a1,b1-b2)
    Fw=(F((A+B)*q,A*B)+F((C+D)*qp,C*D))*w - 2-F(a1+a2,p0)*w-F(b1+b2,p0)*w*w
    assert Fw==F(-1057771,92610), Fw
    n=0
    for aa,bb in ((A,B),(C,D),(3,-5),(-8,2),(4,3)):
        for da,db,k in product(range(-2,3),range(-2,3),(-3,0,1)):
            js=[vjet(aa,bb,da,db,x,y,k) for x,y in ((2,1),(5,-2),(7,3))]
            for cur in js[1:]:
                for z in range(3):
                    assert cur[z]-js[0][z]==cur[3+z]-js[0][3+z]
                    n+=1
    params=((0,0,0,0,0,0,0),(3,0,1,2,-4,0,1),(4,1,-1,0,0,5,-1),
            (5,-9,4,7,7,5,0),(1,2,3,5,8,13,-3))
    samples=[model(p,t,parm) for p in (101,131,191) for t in (0,31) for parm in params]
    assert max(samples)<32 and max(samples)>0, samples
    print("PASS:",n,"exact Laurent checks; direction obstruction",Fw,
          "candidate-source census maximum",max(samples))


if __name__=="__main__":
    main()
