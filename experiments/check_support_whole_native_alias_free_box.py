"""Two different checks: pure native greedy selection and a true whole integer box."""
from cmath import exp,pi
from itertools import permutations,product
from math import gcd
from random import Random


def G(E,f):
    return f(E[0])-f(E[1])


def C(E,f):
    return G(E,f)-G(E[2:],f)


def label(E,F,p,f):
    x,y,u,v=E
    X,Y,U,V=F
    a,b,c,d=(x-X,y-Y,u-U,v-V)
    D=(a-c)*(b-d)%p
    N=(a*b-c*d)*(f(x)-f(X)-f(u)+f(U))%p
    j,r,k,s=x-y,u-v,X-Y,U-V
    I=C(E,f)*(j-r)*k*s*(k-s)*(j*k-r*s)%p
    if D and N and I:
        return N*pow(D,-1,p)%p,I
    return None


def cert_rows(rows,p,f):
    a=G(rows[0],f)%p
    d=G(rows[0][2:],f)%p
    roots=[x for R in rows for x in R]
    assert all(G(R,f)%p==a and G(R[2:],f)%p==d for R in rows)
    for form in (lambda x:x,f):
        signed={min(form(x)%p,(-form(x))%p) for x in roots}
        assert len(signed)==len(roots) and 0 not in signed
    wanted={(R[0],R[1],a) for R in rows}|{(R[2],R[3],d) for R in rows}
    got={(x,y,(f(x)-f(y))%p) for x,y in product(roots,repeat=2)
                            if (f(x)-f(y))%p in (a,d)}
    assert got==wanted
    for E in rows:
        labels=[label(E,F,p,f) for F in rows if F!=E]
        assert all(labels) and len({h for h,I in labels})==len(labels)
    return roots,a,d,wanted


def greedy_pure():
    p=1019
    f=lambda x:x**3
    a,d=-6643%p,-6517%p
    cube={f(x)%p:x for x in range(p)}
    assert len(cube)==p
    rng=Random(411227)
    rows=[]
    trials=0
    while len(rows)<12:
        trials+=1
        assert trials<5000
        x,u=rng.randrange(p),rng.randrange(p)
        F=(x,cube[(f(x)-a)%p],u,cube[(f(u)-d)%p])
        j,r=F[0]-F[1],F[2]-F[3]
        if not j*r*(j-r)*(pow(j,3,p)*d-pow(r,3,p)*a)*(pow(j*d,3,p)-pow(r*a,3,p))%p:
            continue
        try:
            cert_rows(rows+[F],p,f)
        except AssertionError:
            continue
        rows.append(F)
    print("pure native greedy",p,len(rows),trials)


def integer_box():
    p,q=307,17
    f=lambda z:z**3-111*z
    def row(t):
        return (140*t*t+118*t+17,140*t*t+108*t+17,70*t*t+59*t+10,70*t*t+19*t-10)
    rows=[row(t) for t in (7991,13992,19270,22959,30031)]
    groups=(0,0,1,1,1)
    assert set(map(lambda R:C(R,f),rows))=={220}
    assert len({G(R,f) for R in rows})==5
    roots,a,d,wanted=cert_rows(rows,p,f)
    assert a==56
    exact={(x,y,u,v) for ((x,y,_),(u,v,_)) in product(
        [(x,y,t) for x,y,t in wanted if t==a],[(x,y,t) for x,y,t in wanted if t==d])
        if C((x,y,u,v),f)==220}
    assert exact==set(rows)
    assert len({G(R,f)%q for R in rows})==1
    def logs(p):
        for g in range(2,p):
            out={pow(g,i,p):i for i in range(p-1)}
            if len(out)==p-1:
                return out
        raise AssertionError
    lq,lp=logs(q),logs(p)
    def phase(x):
        return exp(2j*pi*x)
    tot=oldoff=self0=0
    for i,E in enumerate(rows):
        es=[]
        for j,F in enumerate(rows):
            A=label(E,F,q,f)
            N=label(E,F,p,f)
            if groups[i]==groups[j]:
                assert A is None
                continue
            assert A and N and (G(E,f)-G(F,f))%(p*q)==0
            es.append((j+1,A,N))
        assert len({A for _,A,_ in es})==1
        D=sum(w*w for w,_,_ in es)
        oldoff+=sum(w for w,_,_ in es)**2-D
        self0+=D
        tot+=len(es)
        for b in (0,1,2,5,17,51):
            fun=lambda k:sum(w*phase(A[0]/q+lq[A[1]]/(q-1)+k*N[0]/p+(b*lp[N[1]]%(p-1))/(p-1))
                             for w,A,N in es)
            actual=[abs(fun(k))**2 for k in range(p)]
            assert abs(sum(actual)/p-D)<1e-8
            assert abs(sum(actual[1:])/(p-1)-(p*D-actual[0])/(p-1))<1e-8
    print("whole exact integer box: roots, rows, live edges, weighted source self, old offdiag",
          len(roots),len(rows),tot,self0,oldoff)



def integer_vertical():
    p,q=1061,17
    f=lambda z:z**3-111*z
    def row(t):
        return (140*t*t+118*t+17,140*t*t+108*t+17,70*t*t+59*t+10,70*t*t+19*t-10)
    E,F,T=rows=[row(t) for t in (31859,45739,57112)]
    roots=sum(rows,())
    assert len(roots)==12
    for form in (lambda x:x,f):
        got={min(form(x)%p,-form(x)%p) for x in roots}
        assert len(got)==12 and 0 not in got
    a=G(E,f)%p
    d=G(E[2:],f)%p
    want={(U[0],U[1],a) for U in rows}|{(U[2],U[3],d) for U in rows}
    got={(x,y,(f(x)-f(y))%p) for x,y in product(roots,repeat=2)
         if (f(x)-f(y))%p in (a,d)}
    assert got==want
    assert len({G(U,f) for U in rows})==3
    assert {C(U,f) for U in rows}=={220}
    assert len({G(U,f)%(p*q) for U in rows})==1
    assert [label(E,U,p,f) for U in (F,T)]==[(738,630),(738,73)]
    assert [label(E,U,q,f) for U in (F,T)]==[(2,16),(2,16)]
    assert label(F,T,q,f) is None and label(T,F,q,f) is None
    gen=next(g for g in range(2,p) if len({pow(g,i,p) for i in range(p-1)})==p-1)
    LG={pow(gen,i,p):i for i in range(p-1)}
    e=(LG[630]-LG[73])%(p-1)
    assert min(e,p-1-e)==90
    v=abs(exp(2j*pi*LG[630]/(p-1))+exp(2j*pi*LG[73]/(p-1)))**2
    assert v>3.7
    print("whole exact integer vertical box: p, primitive order, ratio order, V/self",p,p-1,(p-1)//gcd(e,p-1),v/2)


if __name__=="__main__":
    greedy_pure()
    integer_box()
    integer_vertical()
