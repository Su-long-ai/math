# Run: python -B experiments/check_support_cm_complementary_hot_fifth_root.py
from itertools import product
from math import sqrt
from sympy import primerange, factorint

def row(r,kappa):
    x,y,u,v=r
    H=x*x+x*y+y*y+kappa
    K=u*u+u*v+v*v+kappa
    h,k=x-y,u-v
    G=h*H
    return G-k*K,k*H-h*K,G,h,k

def Kt(s,x,y,t):
    return s*s*(x-y)**2*t*t-2*s*(x+y)*(x*y-s*s)*t+(x*y+s*s)**2

def phi(s,x,t1,t2):
    B=(x*x+s*s)**2
    D=4*s*x*(x*x-s*s)
    return (t1-t2)**2*B*B-2*(t1+t2)*(t1*t2-1)*B*D+(t1*t2+1)**2*D*D

def arm(r,k,t):
    return r,9*k*t**3-k**4,9*t**4-3*k**3*t,9*t**4

cnt=0
for t,l in product(range(113,120),range(187,193)):
    E,F=arm(16,1,t),arm(1,2,l)
    s,x,*_=row(E,0)
    ss,y,*_=row(F,0)
    assert s==ss==4097 and len(set(E+F))==8
    for q in primerange(7,127):
        q=int(q)
        if s*x*y*(x-y)*(x*x-s*s)*(y*y-s*s)%q==0:continue
        roots=[z for z in range(q) if Kt(s,x,y,z)%q==0]
        if not roots:continue
        assert len(roots)==2 and phi(s,x,*roots)%q==phi(s,y,*roots)%q==0
        for B,NN in ((E,x),(F,y)):
            _,_,G,h,k=row(B,0)
            assert G*k*k-NN*h*k-(G-s)*h*h==0
            if (h*k)%q and G*(G-s)%q:
                a=NN*pow(s,-1,q)%q
                z=k*pow(h%q,-1,q)%q
                assert a not in (1,q-1)
                assert z not in (0,1,q-1)
                assert (G*(z*z-1)-s*(a*z-1))%q==0
                assert (4*G*(G-s)+NN*NN-(2*G*z-NN)**2)%q==0
            assert (G-s)%k==0
        cnt+=1
assert cnt>100

field=[]
all_checks=0
for q in (11,31,107,193,307,499,1009):
    worst=0
    for kap,s,a,x in ((0,7,0,1),(0,3,2,2),(2,5,0,3),(-3,2,4,2),(3,4,7,1)):
        assert s%q and a%q not in (1,q-1) and (3*x*x+kap)%q
        f=lambda u:(u**3+kap*u)%q
        cube=[[] for _ in range(q)]
        for y in range(q):cube[f(y)].append(y)
        sq=[[] for _ in range(q)]
        for S in range(q):sq[S*S%q].append(S)
        yn={}
        gs={}
        got=set()
        inv2=pow(2,-1,q)
        inv3=pow(3,-1,q)
        for z in range(2,q-1):
            G=s*(a*z-1)*pow((z*z-1)%q,-1,q)%q
            if G in (0,s%q):continue
            for y in cube[(f(x)-G)%q]:
                h=(x-y)%q
                k=z*h%q
                if not k:continue
                K=(G-s)*pow(k,-1,q)%q
                for S in sq[((4*K-k*k-4*kap)*inv3)%q]:
                    u,v=(S+k)*inv2%q,(S-k)*inv2%q
                    vals=row((x,y,u,v),kap)
                    assert vals[0]%q==s%q and vals[1]%q==(a*s)%q
                    got.add((y,u,v))
                    yn[y]=yn.get(y,0)+1
                    gs[G]=gs.get(G,0)+1
        assert len(got)==sum(yn.values())==sum(gs.values())
        assert max(yn.values(),default=0)<=4 and max(gs.values(),default=0)<=12
        worst=max(worst,abs(len(got)-q)/sqrt(q))
        assert abs(len(got)-q)<=24*sqrt(q)
        if q>=499: assert len(yn)>(q//8)
        if q<=107:
            # Independent direct exact input F_q enumeration with the same exclusions.
            pairs=[[] for _ in range(q)]
            for u,v in product(range(q),repeat=2):
                if u!=v:pairs[(f(u)-f(v))%q].append((u,v))
            expected=set()
            for y in range(q):
                G=(f(x)-f(y))%q
                if G in (0,s%q):continue
                h=(x-y)%q
                for u,v in pairs[(G-s)%q]:
                    k=(u-v)%q
                    z=k*pow(h,-1,q)%q
                    if z in (1,q-1):continue
                    if (G*k*k-a*s*h*k-(G-s)*h*h)%q==0:
                        expected.add((y,u,v))
            assert expected==got
        all_checks+=len(got)
    field.append((q,round(worst,5)))
print(dict(actual_complementary_checks=cnt,complete_field_rows=all_checks,
           worst_relative_to_sqrt_q=field))
