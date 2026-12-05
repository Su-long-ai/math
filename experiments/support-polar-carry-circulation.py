"""True named-pole carry circulation, including a genuine depth-two graph."""
from cmath import exp,pi
from fractions import Fraction
from itertools import product
from math import prod

CASES=(
 (23,0,((99,302,54,299),(447,489,145,313),(289,170,268,29),(461,227,463,235)),1),
 (11,1,((99,302,54,299),(447,489,145,313),(461,227,463,235)),1),
 (11,0,((241,354,19,312),(547,176,541,50),(287,279,567,565)),2),
)

def val(z,p):
    z=abs(z);k=0
    assert z
    while z%p==0:
        z//=p;k+=1
    return k

def mod(A,p):
    return A.numerator*pow(A.denominator,-1,p)%p

def field(b,p):
    return exp(2j*pi*(b%p)/p)

def qpadic(A,p):
    e=val(A.denominator,p)
    return field(mod(A*p**e,p**e),p**e) if e else 1+0j

def fac(E,F):
    x,y=E;a,b=F
    Q=lambda x,y:x*x+x*y+y*y
    return (a**3-x**3,(x-y)*Q(a,b)-(a-b)*Q(x,y),
            (a-x)*Q(b,y)-(b-y)*Q(a,x))

def check(p,ax,rows,e):
    v=len(rows)
    assert len(set(sum(rows,())))==4*v
    G=[x**3-y**3 for x,y,u,w in rows]
    L=[u**3-w**3 for x,y,u,w in rows]
    assert all(g-z==126 for g,z in zip(G,L))
    J=[row[2*ax]-row[2*ax+1] for row in rows]
    K=[row[2-2*ax]-row[3-2*ax] for row in rows]
    j0=J[0]%p
    assert j0 and all((j-J[0])%p**e==0 for j in J)
    digit=[(j//p**e)*pow(j0,-1,p)%p for j in J]
    assert len(set(digit))==v
    d0=[(x-digit[0])%p for x in digit]
    scale=d0[1]
    shape=[x*pow(scale,-1,p)%p for x in d0]
    xi=[];H=[]
    for i in range(v):
        j=(i+1)%v
        A=rows[i];B=rows[j]
        assert all(z%p for f in (fac(A[:2],B[:2]),fac(A[2:],B[2:]),
                                 fac(A[:2],A[2:]),fac(B[:2],B[2:])) for z in f)
        assert val(J[i]-J[j],p)==e and (K[i]-K[j])%p
        D=G[i]-G[j]
        assert D%p
        h=D*(Fraction(J[i],J[i]-J[j])+Fraction(K[i],K[i]-K[j])-1)
        assert mod(p**e*h,p)==D*pow((digit[i]-digit[j])%p,-1,p)%p
        H.append(h)
        xi.append((shape[i]-shape[j])%p)
    assert all(xi)
    w=prod(qpadic(h*p**(e-1)*x,p) for h,x in zip(H,xi))
    assert abs(w-1)<1e-9
    pbase=p**e
    for j in J:
        assert abs(sum(field(a*(j-J[0]),pbase) for a in range(pbase))/pbase-1)<1e-9
    def proj(y):
        space=list(product(range(p),repeat=v-1))
        U=[a for a in space if sum(b*c for b,c in zip(a,shape[1:]))%p==0]
        dot=lambda a:sum(b*c for b,c in zip(a,y))
        return sum(field(dot(a),p) for a in U)/len(U)-sum(field(dot(a),p) for a in space)/len(space)
    assert abs(proj(d0[1:])-1)<1e-9
    off=d0[1:];off[-1]=(off[-1]+1)%p
    assert abs(proj(off))<1e-9 and abs(proj([0]*(v-1)))<1e-9
    good=[a for a in range(1,p) if (a+xi[0])%p]
    centered=sum(w*(1-qpadic(a*H[0]*p**(e-1),p)) for a in good)/len(good)
    assert abs(centered.real-1)<=2/(p-2)+1e-9
    assert abs(qpadic(Fraction(17,37)*p**(e-1),p)-1)<1e-9
    return e,v

if __name__=="__main__":
    R=[check(*case) for case in CASES]
    print(f"3 genuine physical circulations (upper, lower and depth two); "
          f"{sum(v for _,v in R)} true nonprincipal digit edges; Fourier state and centered checks.")
