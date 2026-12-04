"""Regression for exact native displacement Radon and the literal CP22 mixed port."""
from itertools import product
import numpy as np

def e(q,x):
    return np.exp(2j*np.pi*(x%q)/q)

def phase_table(q,kappa,xi,chi_power):
    inv2=pow(2,-1,q)
    inv4=pow(4,-1,q)
    P=lambda x:x**3+kappa*x
    Q=lambda a,b:a*a+a*b+b*b+kappa
    # Use the first primitive root to allow both quadratic and higher-order twists.
    g=next(x for x in range(2,q) if len({pow(x,k,q) for k in range(q-1)})==q-1)
    char=np.zeros(q,complex)
    for i in range(q-1):
        char[pow(g,i,q)]=e(q-1,chi_power*i)
    rng=np.random.default_rng(q+chi_power)
    roots=lambda: rng.normal(size=q)+1j*rng.normal(size=q)
    U,W,A,C=[roots() for _ in range(4)]
    tuples=list(product(range(q),repeat=2))
    Fx=np.array([U[x]*W[y].conjugate() for x,y in tuples])
    Fy=np.array([A[a]*C[c].conjugate() for a,c in tuples])
    weight=np.array([[0 if (v+d)%7==0 else e(q,v*v*d) for d in range(q)] for v in range(q)])
    weight[:,0]=0
    raw=np.zeros((q*q,q*q),complex)
    mixed=np.zeros_like(raw)
    add2=np.zeros_like(raw)
    lB,lN=3,4
    for i,(x,y) in enumerate(tuples):
        for k,(a,c) in enumerate(tuples):
            j,r=x-y,a-c
            d=(r-j)%q
            if not d: continue
            v=(a-x)*pow(d,-1,q)%q
            zeta=(a-x)*(P(x)-P(y)-P(a)+P(c))*pow((-d)%q,-1,q)
            w=weight[v,d]
            raw[i,k]=w*e(q,xi*zeta)
            B=(a-x)*Q(c,y)-(c-y)*Q(a,x)
            N=j*Q(a,c)-r*Q(x,y)
            G=P(x)-P(y)
            U0=P(a)-P(x)
            X=(a+x)*inv2%q
            Y=(c+y)*inv2%q
            b=(3*((1-v)*X*X+v*Y*Y)+kappa+v*(1-v)*d*d*inv4)%q
            n=((3*v-2)*X*X+(1-3*v)*Y*Y-2*X*Y-kappa-(1-3*v+3*v*v)*d*d*inv4)%q
            assert (B-d*b)%q==0 and (N-d*n)%q==0
            score=P(a)-P(c)-P(x)+P(y)
            xquad,yquad=Q(a,x),Q(c,y)
            assert (B-d*((1-v)*xquad+v*yquad))%q==0
            assert (score-d*(v*xquad+(1-v)*yquad))%q==0
            add2[i,k]=raw[i,k]*e(q,(lB*B+lN*score)*pow(d,-1,q))
            if (B*G)%q!=0:
                mixed[i,k]=raw[i,k]*char[(U0*N*pow((G*B)%q,-1,q))%q]
    # Independent Fourier-Radon evaluation of the raw displacement-weighted action.
    ccoef=np.fft.fft(weight,axis=1)/q
    lhs=0j
    for v in range(q):
        for al,be in tuples:
            omega=(v*al+(1-v)*be)%q
            WS=lambda u,sign,l: sum(u[x]*e(q,sign*xi*v*P(x)+l*x) for x in range(q))
            a0=WS(U,1,al).conjugate()*WS(A,1,al)
            b0=WS(W,1,be)*WS(C,1,be).conjugate()
            lhs+=ccoef[v,omega]*a0*b0/q
    assert abs(lhs-np.vdot(Fx,raw@Fy))<1e-8
    rhs=0j
    for v in range(q):
        for d in range(1,q):
            dx,dy=v*d,(v-1)*d
            for X,Y in tuples:
                x,y=(X-dx*inv2)%q,(Y-dy*inv2)%q
                a,c=(X+dx*inv2)%q,(Y+dy*inv2)%q
                b=(3*((1-v)*X*X+v*Y*Y)+kappa+v*(1-v)*d*d*inv4)%q
                n=((3*v-2)*X*X+(1-3*v)*Y*Y-2*X*Y-kappa-(1-3*v+3*v*v)*d*d*inv4)%q
                G=(P(x)-P(y))%q
                if not b or not G:continue
                zeta=v*(P(a)-P(x)-P(c)+P(y))
                U0=(P(a)-P(x))%q
                rhs+=U[x].conjugate()*W[y]*A[a]*C[c].conjugate()*weight[v,d]*e(q,xi*zeta)*char[U0*n*pow(b*G%q,-1,q)%q]
    assert abs(rhs-np.vdot(Fx,mixed@Fy))<1e-8
    norms=np.linalg.norm(Fx)*np.linalg.norm(Fy)
    assert abs(np.vdot(Fx,raw@Fy))<=5*q*norms+1e-8
    assert abs(np.vdot(Fx,add2@Fy))<=5*q*norms+1e-8
    assert abs(np.vdot(Fx,mixed@Fy))<=20*q**1.75*norms+1e-8

def physical_fixture():
    f=lambda x:x**3
    Q=lambda a,b:a*a+a*b+b*b
    p,q=41,23
    x,w,y,z=1,2,3,4
    a,b,c,d=8,12,5,13
    assert f(x)+f(w)-f(y)-f(z)==f(a)+f(b)-f(c)-f(d)==-82
    assert (f(x)+f(w)-f(a)-f(b))%q==0 and -82%p==0 and -82%q!=0
    j,r=x-y,a-c
    oldN=j*Q(a,c)-r*Q(x,y)
    score=(f(a)-f(c))-(f(x)-f(y))
    oldB=(a-x)*Q(c,y)-(c-y)*Q(a,x)
    oldG=f(x)-f(y)
    oldU=f(a)-f(x)
    actual=oldU*oldN*pow(oldG*oldB%q,-1,q)%q
    false=oldU*score*pow(oldG*oldB%q,-1,q)%q
    assert (oldN%q,oldB%q,actual,false)==(2,13,8,19), (oldN%q,oldB%q,actual,false)
    print("true p=41,q=23 CP phase vs incorrect score-numerator phase:", actual,false)
    
if __name__=="__main__":
    phase_table(11,0,3,5)
    phase_table(13,2,4,3)
    phase_table(17,5,0,2)
    physical_fixture()
    print("raw-displacement Radon and literal normalized mixed-port regression PASS")
