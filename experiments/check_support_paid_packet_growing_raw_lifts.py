# Run: python -B experiments/check_support_paid_packet_growing_raw_lifts.py
from sympy import Symbol, Poly, resultant, gcd, nextprime
from math import prod

T=Symbol('T')
def sc(F):
    a,b,u,v=F
    return a**3-b**3-u**3+v**3
def N(F,cut=1):
    a,b,u,v=F
    if cut==2:b,u=u,b
    return (u-v)*(a*a+a*b+b*b)-(a-b)*(u*u+u*v+v*v)
def h(F):
    a,b,u,v=F
    return a-b-u+v
def K(s,x,y,t):
    return s*s*(x-y)**2*t*t-2*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2
def phi(s,x,t1,t2):
    B=(x*x+s*s)**2; D=4*s*x*(x*x-s*s)
    return (t1-t2)**2*B*B-2*(t1+t2)*(t1*t2-1)*B*D+(t1*t2+1)**2*D*D
def valone(z,p):
    return z%p==0 and z%(p*p)!=0
def inv(a,q):return pow(a%q,-1,q)
def lifts(bs,p,cond):
    return next(bs+i*p for i in range(p) if cond(bs+i*p))

# Critical-height fixed early-five physical wedge.
p=29;base=14
E=lambda y:(8*y,9*y,5,6*y)
F=lambda y:(3,y,6,4)
Fp=lambda y:(40,y,45,30)
s=sc(F(T));N0,N1,NE=N(F(T)),N(Fp(T)),N(E(T))
P=N1-N0
assert s==-125-T**3
assert Poly(P-13*T*T-4793*T+146790,T).is_zero
for z in (s,N0,NE,N0-s,N0+s,NE-s,NE+s,NE-N0,*[K(s,N0,NE,k) for k in (0,1,-1)]):
    assert gcd(P,z,T)==1
assert all(Poly(sc(r(T))-s,T).is_zero for r in (E,F,Fp))
assert int(P.subs(T,base))%p==0
qcal=[i for i in range(p) if int(K(s,N0,NE,i).subs(T,base))%p==0]
assert qcal==[9,20]
def okA(t):
    return all(valone(K(sc(E(base)),N(E(base)),N(R(base)),t),p) for R in (F,Fp))
t1,t2=[lifts(v,p,okA) for v in qcal]
A=phi(s,N0,t1,t2)
assert resultant(P,A,T)%p==0
res=0
for k in range(7):
    A=phi(s,N0,t1,t2+k*p*p)
    res=int(resultant(P,A,T))
    if res:
        t2+=k*p*p
        break
assert res and res%p==0 and t1!=t2
passed1=[]
for j in range(5,120):
    y=base+j*p
    M=E(y); L=F(y); R=Fp(y)
    assert len(set(M+L))==len(set(M+R))==8
    assert sc(M)==sc(L)==sc(R)
    if all(valone(K(sc(M),N(M),N(I),t),p) for t in (t1,t2) for I in (L,R)):
        assert all(phi(sc(M),N(I),t1,t2)%p==0 for I in (M,L,R))
        passed1.append((y,h(M)-h(L)))
assert len(passed1)>90

# Fixed original five inputs, general n^3 height, real two cuts.
p2=293;base2=3
E0=(3,25,50,52)
Ft=lambda t:(2,6*t**3-1,6*t*t,1+6*t**3)
assert sc(E0)==10 and Poly(sc(Ft(T))-10,T).is_zero
ta,tb,tc=30,246,39
ta=lifts(ta,p2,lambda a:valone(K(10,N(E0),N(Ft(base2)),a),p2))
tb=lifts(tb,p2,lambda a:valone(K(10,N(E0),N(Ft(base2)),a),p2))
tc=lifts(tc,p2,lambda a:valone(K(10,N(E0,2),N(Ft(base2),2),a),p2))
passed2=[]
for j in range(1,107):
    t=base2+j*p2
    F0=Ft(t)
    assert len(set(E0+F0))==8
    assert all((a-b)%p2==0 for a,b in zip(F0,Ft(base2)))
    assert sc(F0)==10 and F0[0]==2
    if valone(K(10,N(E0),N(F0),ta),p2) and valone(K(10,N(E0),N(F0),tb),p2) and valone(K(10,N(E0,2),N(F0,2),tc),p2):
        assert (N(F0)-N(F0,2))%p2
        passed2.append((t,h(E0)-h(F0)))
assert len(passed2)>100

# One common fractional shift can mark different actual d's at distinct above-height primes.
for passed,rows,oldp in ((passed1,lambda y:E(y)+F(y),p),
                         (passed2,lambda t:E0+Ft(t),p2)):
    seq=passed[:4]
    height=max(abs(v) for u,d in seq for v in rows(u))
    pp=[int(nextprime(100*height+q*1000)) for q in range(4)]
    assert len(set(pp))==4 and all(p>8*height and p!=oldp for p in pp)
    a=1+prod(p*p for p in pp)
    j=0;d0=1
    for (_,d),r in zip(seq,pp):
        # exact unit first digit of a*d+j
        j+=d0*(((r-a*d)-j)*inv(d0,r*r)%(r*r))
        d0*=r*r
    assert 0<j<a
    assert all(valone(a*d+j,p) for (u,d),p in zip(seq,pp))
    assert all((a*d+j)%p for i,(u,d) in enumerate(seq) for k,p in enumerate(pp) if i!=k)
print(dict(critical_actual_wedge_completions=len(passed1),fixed_five_two_recut_completions=len(passed2),
           finite_small_packets=(29,293),late_distinct_prime_fixtures=8))
