#!/usr/bin/env python3
"""Exact Q-level no-identity proof for the B08 critical-height C10.

The degree-243 product-polynomial gcd is certified modulo three auxiliary
primes. Monicity and q-integrality make a degree-one modular gcd an exact
upper bound for the rational gcd. All score, lift, height, and jet data are
recomputed with the Python standard library.
"""
from fractions import Fraction as F
from functools import reduce
from math import gcd, isqrt

P = lambda x: x*x*x+x
p,t = 20231,40462
EDGES = (
    (117,165,151,80),(400,165,771,803),(400,549,497,277),
    (743,549,752,875),(743,784,517,405),(633,784,1367,1325),
    (633,669,364,134),(947,669,1097,1232),(947,890,368,579),
    (117,890,972,599),
)

def is_prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))

def inv_mod(a,m):
    return pow(a % m,-1,m)

def height(num,den):
    a=num*inv_mod(den,p)%p
    best=p
    for k in range(1,isqrt(p)+2):
        r=k*a%p
        if r>p//2: r-=p
        r=abs(r)
        if r and gcd(k,r)==1: best=min(best,max(k,r))
    return best

def qform(u,v):
    return u*u+u*v+v*v+1

def edge_data(edge):
    D,C,A,B=edge
    assert P(A)-P(B)-P(C)+P(D)==t
    s,r=A+D,B+C
    aa=A*A-A*D+D*D+1
    bb=B*B-B*C+C*C+1
    assert gcd(s,r)==1 and gcd(aa,bb)==2
    assert all(v%p for v in (s,r,aa,bb))
    assert P(A)%p+P(D)%p-P(B)%p-P(C)%p==0
    assert P(A)//p+P(D)//p-P(B)//p-P(C)//p==2

    alpha=F(A-B,C-D)
    L=F(B-D,C-D)
    A1=2*alpha*L+alpha*alpha-1
    A2=3*alpha*L*L+3*alpha*alpha*L+alpha**3-1
    W,Delta=3*D,3*(C-D)
    assert A2*Delta**3+3*A1*W*Delta**2+3*(alpha-1)*(W*W+3)*Delta==27*t
    Bq=-2*A2+3*A1
    Cq=A2-3*A1+3*(alpha-1)
    assert A2 and Bq*Bq-4*A2*Cq and Cq+Bq+A2
    # Monic cubic f(mu)=(mu-1)Q(mu)/A2, ascending coefficients.
    f=[-Cq/A2,(Cq-Bq)/A2,(Bq-A2)/A2,F(1)]
    delta=F(9*t,1)/(alpha-1)
    FW=3*A1*Delta*Delta+6*(alpha-1)*W*Delta
    FDelta=3*A2*Delta*Delta+6*A1*W*Delta+3*(alpha-1)*(W*W+3)
    assert FDelta
    lam=1-F(FW,FDelta)

    # Critical-height ratios and the B04 palette.
    H1=height(A-B,C-D)
    H2=height(A-C,B-D)
    am=(A-B)*inv_mod(C-D,p)%p
    Lm=(B-D)*inv_mod(C-D,p)%p
    A1m=(2*am*Lm+am*am-1)%p
    A2m=(3*am*Lm*Lm+3*am*am*Lm+am**3-1)%p
    Wm,Wpm=3*D%p,3*C%p
    mu=Wpm*inv_mod(Wm,p)%p
    Qm=(A2m*(mu-1)**2+3*A1m*(mu-1)+3*(am-1))%p
    Qpm=(2*A2m*(mu-1)+3*A1m)%p
    ell=(mu-2*Qm*inv_mod(Qpm,p))%p
    g=(P(A)-P(B))%p
    rho=(P(C)-P(A))%p
    Omega=(A-B)*qform(C,D)-(C-D)*qform(A,B)
    phase=Omega*inv_mod(g,p)%p
    beta=(Lm+am-1)*inv_mod(Lm,p)%p

    h=D-C-B+A
    AA=(D-C)*(A-B)
    BB=(D-B)*(A-C)
    CC=(D+A)*(C+B)
    RR=AA*BB
    NN=(D-C)*(D+C)**2+(A-B)*(A+B)**2
    return {
        "edge":edge,"f":f,"alpha":alpha,"L":L,"delta":delta,"lam":lam,
        "H1":H1,"H2":H2,"g":g,"rho":rho,"phase":phase,"beta":beta,
        "ell":ell,"Omega":Omega,"h":h,"A":AA,"B":BB,"C":CC,"R":RR,"N":NN,
    }

def trim_mod(a,q):
    while len(a)>1 and a[-1]%q==0: a.pop()
    return [v%q for v in a]

def pmul_mod(a,b,q):
    out=[0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b): out[i+j]=(out[i+j]+x*y)%q
    return trim_mod(out,q)

def padd_mod(a,b,q):
    out=[0]*max(len(a),len(b))
    for i,v in enumerate(a): out[i]=(out[i]+v)%q
    for i,v in enumerate(b): out[i]=(out[i]+v)%q
    return trim_mod(out,q)

def pscale_mod(a,c,q):
    return trim_mod([c*x%q for x in a],q)

def prem_mod(a,b,q):
    a,b=trim_mod(a[:],q),trim_mod(b[:],q)
    while len(a)>=len(b) and any(a):
        c=a[-1]*inv_mod(b[-1],q)%q
        shift=len(a)-len(b)
        for i in range(len(b)): a[i+shift]=(a[i+shift]-c*b[i])%q
        a=trim_mod(a,q)
    return a

def resultant_mod(a,b,q):
    a,b=trim_mod(a[:],q),trim_mod(b[:],q)
    m,n=len(a)-1,len(b)-1
    if n==0: return pow(b[0],m,q)
    if m==0: return pow(a[0],n,q)
    r=prem_mod(a,b,q)
    if not any(r): return 0
    dr=len(r)-1
    return ((-1)**(m*n)*pow(b[-1],m-dr,q)*resultant_mod(b,r,q))%q

def product_eval_mod(f,g,z_value,q):
    n=len(g)-1
    h=[g[n-j]*pow(z_value,n-j,q)%q for j in range(n+1)]
    return resultant_mod(f,h,q)

def interpolate_mod(values,q):
    degree=len(values)-1
    differences=values[:]
    basis=[1]
    out=[0]
    for k in range(degree+1):
        out=padd_mod(out,pscale_mod(basis,differences[0],q),q)
        if k<degree:
            differences=[(differences[i+1]-differences[i])%q
                         for i in range(len(differences)-1)]
            basis=pscale_mod(pmul_mod(basis,[(-k)%q,1],q),
                             inv_mod(k+1,q),q)
    return trim_mod(out,q)

def product_polynomial_mod(f,g,q):
    degree=(len(f)-1)*(len(g)-1)
    assert degree<q
    values=[product_eval_mod(f,g,k,q) for k in range(degree+1)]
    out=interpolate_mod(values,q)
    assert len(out)==degree+1 and out[-1]==1
    return out

def gcd_mod(a,b,q):
    a,b=trim_mod(a[:],q),trim_mod(b[:],q)
    while any(b): a,b=b,prem_mod(a,b,q)
    return pscale_mod(a,inv_mod(a[-1],q),q)

def derivative_at_one_mod(a,q):
    return sum(i*a[i] for i in range(1,len(a)))%q

def audit_cycle():
    assert is_prime(p)
    rows=[edge_data(e) for e in EDGES]
    physical={x for e in EDGES for x in e}
    endpoints={x for D,C,A,B in EDGES for x in (D,C)}
    companions={x for D,C,A,B in EDGES for x in (A,B)}
    assert len(physical)==30 and len(endpoints)==10 and len(companions)==20
    assert not endpoints.intersection(companions)
    assert len(set(EDGES))==10

    H1=[r["H1"] for r in rows]
    H2=[r["H2"] for r in rows]
    assert H1==[71,85,59,73,112,107,115,82,81,127]
    assert H2==[37,54,123,73,114,59,112,83,83,112]
    assert 16*min(H1)**2>=p and 16*min(H2)**2>=p
    for color in ("g","rho","phase","beta","ell"):
        assert len({r[color] for r in rows})==10
    for color in ("A","B","C","R","Omega","N"):
        assert len({r[color] for r in rows})==10
    h=[r["h"] for r in rows]
    assert h==[23,203,71,71,71,-109,194,143,-154,-400]
    assert len(set(h))==8

    # True A05 traversal: odd-numbered edges forward, even-numbered backward.
    traversal=[]
    for i,(D,C,A,B) in enumerate(EDGES):
        traversal.append((C,D,A,B) if i%2 else (D,C,B,A))
    levels=[P(x)-P(y)-P(c)+P(d) for x,y,c,d in traversal]
    assert levels==[t,-t,t,-t,t,-t,t,-t,t,-t]
    sigma=[P(x)+P(y)-P(c)-P(d) for x,y,c,d in traversal]
    turns=[P(traversal[i][3])-P(traversal[(i+1)%10][2])
           for i in range(10)]
    assert [sigma[(i+1)%10]-sigma[i] for i in range(10)]==[2*v for v in turns]
    assert reduce(gcd,turns)==2 and all(v%p for v in turns)

    # Exact coefficient of W^-2 on the unique all-mu=1 branch.
    delta_cycle=sum((1 if i%2==0 else -1)*r["delta"]
                    for i,r in enumerate(rows))
    assert delta_cycle==F(528230386923288152787,100241253312200)
    return_derivative=(
        rows[0]["lam"]*rows[2]["lam"]*rows[4]["lam"]
        *rows[6]["lam"]*rows[8]["lam"]
        /(rows[1]["lam"]*rows[3]["lam"]*rows[5]["lam"]
          *rows[7]["lam"]*rows[9]["lam"])
    )
    assert return_derivative==F(
        745879374553684677864682161097661588052829239655442494167050213966666813,
        713633404906717813028924186148511488935155207974581172182485026060068375
    )
    assert return_derivative!=1

    # The degree-243 product polynomials are q-integral and monic.
    # A modular gcd z-1 at any good q bounds their rational gcd by degree 1.
    modular_certificates=[]
    for q in (1013,1031,1039):
        assert is_prime(q) and q>243
        fmod=[]
        for row in rows:
            f=[]
            for c in row["f"]:
                assert c.denominator%q!=0
                f.append(c.numerator%q*inv_mod(c.denominator,q)%q)
            assert f[-1]==1
            fmod.append(trim_mod(f,q))

        odd=fmod[0]
        for i in (2,4,6,8): odd=product_polynomial_mod(odd,fmod[i],q)
        even=fmod[1]
        for i in (3,5,7,9): even=product_polynomial_mod(even,fmod[i],q)
        common=gcd_mod(odd,even,q)
        dodd,deven=derivative_at_one_mod(odd,q),derivative_at_one_mod(even,q)
        assert len(odd)==len(even)==244
        assert common==[q-1,1]
        assert dodd and deven
        modular_certificates.append((q,dodd,deven))

    assert modular_certificates==[(1013,877,361),(1031,811,575),(1039,345,797)]
    return {
        "physical_roots":30,"high_height_minima":(min(H1),min(H2)),
        "B04_colors_rainbow":True,"A05_six_colors_rainbow":True,
        "A05_h_values":h,"turn_gcd":2,"delta_W_minus_2":delta_cycle,
        "return_derivative":return_derivative,
        "modular_gcd_certificates":modular_certificates,
        "geometric_bound":2*3**10,
    }

def main():
    print("PASS exact cubic C10 all-branch no-identity regression")
    print(audit_cycle())
    print("Only M=1 branch is all ten mu_i=1; its W^-2 coefficient is nonzero.")
    print("Exact rational composite has no identity component; bound=118098.")
    print("Scope: one finite high-high C10; A05 h-color repeats on edges 3,4,5; no aggregate saving.")

if __name__=="__main__":
    main()
