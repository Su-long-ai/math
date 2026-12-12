"""Finite actual Hamiltonian phase and conductor checks for moving rational lifts."""
from cmath import exp
from collections import Counter
from itertools import product
from math import gcd,pi,sqrt


def e(t,q):
    return exp(2j*pi*((t%q)/q))


def rational_parts(P,w,q,u,t):
    v=w*q
    assert gcd(u,v)==1 and gcd(w,q)==1
    for m in range(P+1,2*P+1):
        if gcd(m,v)>1:
            continue
        a=u*pow(v,-1,m**3)%m**3
        assert (a*v-u)%m**3==0
        reci=e(t*u,v*m**3)*e(-t*u*pow(m,-3,v),v)
        assert abs(e(a*t,m**3)-reci)<1.e-12
    g=gcd(t,q)
    s=q//g
    if s==1:
        return
    pairs=[(w*(b[0]+3*b[1]),(-1)**(2-sum(b))) for b in product((0,1),repeat=2)]
    assert len(set(h%s for h,sg in pairs))==len(pairs)
    coeff=(-t*u*pow(w,-1,q))//g
    err=0.0
    for m in range(P+1,2*P+1):
        args=[m+h for h,sg in pairs]
        if any(gcd(a,v)>1 for a in args):
            continue
        phase=e(sum(-t*u*sg*pow(m+h,-3,v) for h,sg in pairs),v)
        main=e(sum(coeff*sg*pow(m+h,-3,s) for h,sg in pairs),s)
        err=max(err,abs(phase-main))
    assert err<1.e-12
    print('moving integer phase',P,w,q,u,t,'effective s',s,'CRT error',err)


def prime_square_stationary(p):
    q=p*p
    h=((0,1),(1,-1),(4,-1),(5,1))
    for beta in (0,1,3,4,10):
        coeff=3
        def raw(x):
            return beta*x+sum(coeff*sg*pow(x+a,-3,q) for a,sg in h)
        def slope(x):
            return (beta-3*sum(coeff*sg*pow(x+a,-4,p) for a,sg in h))%p
        complete=sum(e(raw(x),q) for x in range(q)
                     if all((x+a)%p for a,sg in h))
        stationary=[x for x in range(p) if all((x+a)%p for a,sg in h) and slope(x)==0]
        pred=p*sum(e(raw(x),q) for x in stationary)
        assert abs(complete-pred)<1.e-9
        print('prime-square full correlation',p,beta,'actual stationary roots',len(stationary),
              'absolute sum',abs(complete),'error',abs(complete-pred))


def prime_only(P,w,q,u,f):
    v=w*q
    scores=[f(P*P-2*i*i-3*i) for i in range(12)]
    two=Counter(x+y for x,y in product(scores,repeat=2))
    four=Counter()
    for x,a in two.items():
        for y,b in two.items():
            four[x-y]+=a*b
    w_br=sum(z*z for k,z in four.items() if k%q==0)
    modular_raw=sum(z for k,z in four.items() if k%q==0)
    assert w_br<=modular_raw*four[0]
    def direct(m):
        b=u*pow(v,-1,m**3)%m**3
        return sum(z*z*e((3*m**3+11*b)*k,11*m**3) for k,z in four.items())
    def phase(m,t):
        return e(3*t,11)*e(t*u,v*m**3)*e(-t*u*pow(m,-3,v),v)
    ints=[i for i in range(P+1,2*P+1) if gcd(i,v)==1]
    H=[direct(m) for m in ints]
    expected=sum(z*z*sum(phase(m,k) for m in ints) for k,z in four.items())
    assert all(x.real>0 and abs(x.imag)<1.e-7 for x in H)
    assert abs(sum(H)-expected)<1.e-6
    print('genuine physical positive H',P,w,q,'real integer lags',len(four),
          'true modulo exception mass',w_br,'total H phase error',abs(sum(H)-expected))



def nonlinear_owner():
    old=17
    den=5*29*31
    qstar=29*31
    xs=[900-3*i*i-i for i in range(9)]
    scores=[x**3+2*x for x in xs]
    cells={}
    for x,y,z,w in product(scores,repeat=4):
        B=x+y
        S=B+z+w
        U=B*B+(S%19)*B
        cells.setdefault((S,B%old),Counter())[U]+=1
    full=sum(sum(c.values())**2 for c in cells.values())
    ex=0
    for c in cells.values():
        red=Counter()
        for u,a in c.items():
            red[u%qstar]+=a
        ex+=sum(a*a for a in red.values())
    errors=[]
    for m in (19,23,37,42):
        Vinv=pow(den,-1,m**3)
        assert gcd(m,den)==1 and m!=old
        G=sum(abs(sum(a*e(u*Vinv,m**3) for u,a in row.items()))**2 for row in cells.values())
        alt=0j
        for row in cells.values():
            for u,a in row.items():
                for v,b in row.items():
                    s=u-v
                    alt+=a*b*e(s,den*m**3)*e(-s*pow(m,-3,den),den)
        assert G>=0 and abs(G-alt)<1.e-7
        errors.append(abs(G-alt))
    print('nonlinear true old-mark owner Gram',old,'real native stock',full,
          'qstar exceptional count',ex,'CRT errors',errors)

if __name__=='__main__':
    for t in (1234567,1234567*29,1234567*31):
        rational_parts(41,5,29*31,3,t)
    for t in (1234567,1234567*17):
        rational_parts(23,3,17**2,5,t)
    prime_square_stationary(41)
    prime_only(29,2,367,5,lambda x:x**3)
    prime_only(47,5,29*41,13,lambda x:x**3+2*x)
    prime_only(31,3,23**2,17,lambda x:2*x**3+3*x*x-5*x+7)
    nonlinear_owner()
