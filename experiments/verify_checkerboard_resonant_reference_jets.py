#!/usr/bin/env python3
"""Exact literal jets and physical reference fixtures on a fixed old recut."""
from itertools import permutations, product
from sympy import Poly, Rational, cancel, expand, symbols

def symbolic():
    A,j,J,u,r,k,L,H,g,g1,s = symbols("A j J u r k L H g g1 s")
    x,y=(A+j)/2,(A-j)/2
    z,w=(u+r)/2,(u-r)/2
    f=lambda v:v**3+k*v
    Q=lambda a,b:a*a+a*b+b*b+k
    n=Poly(expand((f(z)-f(x))*(j*Q(z,w)-r*Q(x,y))),u)
    d=Poly(expand((z-x)*Q(w,y)-(w-y)*Q(z,x)),u)
    assert n.degree()==5 and d.degree()==2
    assert cancel(n.nth(5)/d.nth(2)+3*j/(8*(2*j+r)))==0
    first=n.nth(4)/n.nth(5)-d.nth(1)/d.nth(2)
    assert cancel(first-(3*r+2*A-6*A*j/(r+2*j)))==0
    log2=n.nth(3)/n.nth(5)-(n.nth(4)/n.nth(5))**2/2 \
          -d.nth(0)/d.nth(2)+(d.nth(1)/d.nth(2))**2/2
    P0=-r*r/6-7*j*r/3+4*j*j-9*j**3/(r+2*j)
    Pk=Rational(28,3)-r*4/(3*j)-12*j/(r+2*j)
    PA=-r/j+(j+2*r)/(r+2*j)+2*(r-j)**2/(r+2*j)**2
    assert cancel(log2-P0-k*Pk-A*A*PA)==0
    scale=lambda v:v.subs({j:L*j,r:L*r}, simultaneous=True)
    assert cancel(scale(P0)-L*L*P0)==0
    assert cancel(scale(Pk)-Pk)==0
    assert cancel(scale(PA)-PA)==0
    B1=r/(j-r)+L*J/(L*J-s)
    B2=r/(J-r)+L*j/(L*j-s)
    B0=(j*J-r*r)/((j-r)*(J-r))
    Ds=(J-j)*(r*r-j*J)/(L*(j-r)**2*(J-r)**2)
    assert cancel(B1.subs(s,L*r)-B0)==0
    assert cancel(B2.subs(s,L*r)-B0)==0
    assert cancel((B1-B2).diff(s).subs(s,L*r)-Ds)==0
    Q0=2*(j-r)**2*(J-r)**2/((r+2*j)*(r+2*J)*(r*r-j*J))
    assert cancel((1/(L*r+2*L*j)-1/(L*r+2*L*J))/Ds-Q0)==0
    assert Q0.subs(r,0)==-Rational(1,2)
    assert cancel(B0.subs(r,0)-1)==0
    R=(3*r/4)*((1-L**3)*(P0-P0.subs(j,J))+(1-L)*k*(Pk-Pk.subs(j,J)))
    # Divide by r^2, then evaluate r=∞ by replacing r with 1/r.
    top=cancel((R/r**2).subs(r,1/r)).subs(r,0)
    target=(1-L)*(j-J)/4*(-7*(L*L+L+1)+4*k/(j*J))
    assert cancel(top-target)==0
    assert cancel((top.subs(J,-j)).subs(k,-j*j*(L*L+L+1)/4)
                  -(1-L)*(2*j)/4*(-6*(L*L+L+1)))==0

def menu(p,kap):
    f=lambda x:(x*x*x+kap*x)%p
    checked=0
    in_menu=0
    # Fix first raw row with x,y,z,w natively and exactly test all first-jet compatible sums.
    for x,y,z,w in product(range(min(p,6)),repeat=4):
        j,k,A,B=(x-y)%p,(z-w)%p,(x+y)%p,(z+w)%p
        if not j or not k or j*j%p==k*k%p or f(x)-f(y)-f(z)+f(w) not in (0,p,-p):
            continue
        eligible=set()
        for J,c in product(range(1,p),repeat=2):
            L=k*pow(J,-1,p)%p
            K=L*j%p
            if J==j or K==k or c*c%p!=L:
                continue
            AA,BB=c*B%p,A*pow(c,-1,p)%p
            h1=J*(3*AA*AA+J*J+4*kap)%p
            h2=K*(3*BB*BB+K*K+4*kap)%p
            quart=(J*J+k*J+k*k)*(j*j-j*J+J*J)+4*kap*J*J
            assert (h1==h2)==(J==k or J==(-j)%p or quart%p==0)
            if h1==h2:
                eligible.add((J,K,AA,BB))
            checked+=1
        assert len(eligible)<=12
        in_menu+=len(eligible)
    return checked,in_menu

def old_fixture():
    p,t=83,-5229
    r1=(5,26,23,29)
    r2=(27,6,40,34)
    f=lambda z:z**3
    Q=lambda z,w:z*z+z*w+w*w
    def parts(c,d):
        x,y=c
        z,w=d
        return ((z-x)*Q(w,y)-(w-y)*Q(z,x))%p,\
               ((x-y)*Q(z,w)-(z-w)*Q(x,y))*(f(z)-f(x))%p
    a,b,A1,B1=r1[:2],r1[2:],r2[:2],r2[2:]
    assert p%3==2 and len({(s*f(x))%p for s,x in product((-1,1),range(1,42))})==82
    assert len(set(r1+r2))==8 and t%p==0
    assert f(a[0])-f(a[1])-f(b[0])+f(b[1])==t
    assert f(A1[0])-f(A1[1])-f(B1[0])+f(B1[1])==t
    for c,d in ((a,b),(A1,B1),(a,A1),(b,B1)):
        assert all(parts(c,d))
    j,k,J,K=[(x-y)%p for x,y in (a,b,A1,B1)]
    A,B,C,D=[(x+y)%p for x,y in (a,b,A1,B1)]
    L,c=59,15
    assert j!=J and k!=K and j*j%p!=k*k%p
    assert L*j%p==K and L*J%p==k and c*c%p==L
    assert c*B%p==C and c*D%p==A
    assert (f(a[0])-f(a[1])-f(A1[0])+f(A1[1]))%p

def sample_53():
    p,t=53,1855
    chords={}
    for x,y in permutations(range(1,27),2):
        chords.setdefault(x**3-y**3,[]).append((x,y))
    rows=[]
    for g,cs in chords.items():
        for (x,y),(z,w) in product(cs,chords.get(g-t,[])):
            if len({x,y,z,w})==4 and (x-y)**2%p!=(z-w)**2%p:
                rows.append(((x-y)%p,(z-w)%p,(x+y)%p,(z+w)%p))
    assert len(rows)==52
    resonance=0
    for (j,k,A,B),(J,K,C,D) in product(rows,repeat=2):
        if j==J or k==K or j*k%p!=J*K%p:
            continue
        resonance+=1
        L=k*pow(J,-1,p)%p
        assert not any(c*c%p==L and c*B%p==C and c*D%p==A for c in range(1,p))
    assert resonance==116
    return resonance

if __name__=="__main__":
    symbolic()
    old_fixture()
    checks=[menu(p,k) for p,k in product((11,13,17,19),(0,2,7))]
    print("checkerboard resonant jets PASS:",sum(a for a,b in checks),
          "finite menu comparisons;",sum(b for a,b in checks),
          "potential native candidates;",sample_53(),"actual first-jet eliminations;",
          "one actual eight-root first-jet survivor rejected by the second jet")
