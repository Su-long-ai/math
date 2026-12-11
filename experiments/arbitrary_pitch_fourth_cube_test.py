"""Exact physical ordered-word and Fourier-cube regression for the fourth test."""
from collections import Counter
from itertools import product
from cmath import exp, pi

def conv(a, b):
    c = Counter()
    for x, vx in a.items():
        for y, vy in b.items():
            c[x+y] += vx*vy
    return c

def run(A3,B,C,rows,sign):
    f=lambda x:A3*x**3+B*x*x+C*x
    F,W=Counter(),Counter()
    H=rows[0][2]; P=8*H+1
    A={}; each=[]
    for r,d,h,holes in rows:
        assert h==H and d
        row={}
        for j in range(H):
            if j in holes: continue
            x=r+d*j
            assert x not in A
            A[x]=row[j]=(-1 if sign and (x+2*j)%5==2 else 1)
            W[f(x)]+=1; F[f(x)]+=A[x]
        each.append(row)
    qsum=[];absnon=0;present=0;rawcubes=0
    f2=conv(F,F); w2=conv(W,W)
    rev=lambda c:{-s:v for s,v in c.items()}
    v4=conv(w2,rev(w2)); t4=conv(f2,rev(f2))
    assert sum(v4.values())==len(A)**4
    f3=conv(f2,F); f6=conv(f3,f3)
    T12=sum(v*v for v in f6.values())
    T8=sum(v*v for v in conv(f2,f2).values())
    assert T8*T8<=T12*t4[0]
    for row,(r,d,h,holes) in zip(each,rows):
        q=6*A3*d**3
        cubes=Counter(); occ=Counter()
        for x in row:
            for a,b,c in product(range(1-H,H),repeat=3):
                V=[x,x+a,x+b,x+c,x+a+b,x+a+c,x+b+c,x+a+b+c]
                if not all(u in row for u in V):continue
                u=a*b*c
                fc=[f(r+d*j) for j in V]
                true=fc[7]-fc[6]-fc[5]-fc[4]+fc[3]+fc[2]+fc[1]-fc[0]
                assert true==q*u
                weight=1
                for j in V: weight*=row[j]
                occ[u]+=1; cubes[true]+=weight;rawcubes+=1
        assert occ[0]<=3*H**3
        for u,ct in occ.items():
            if not u:continue
            divs=sum(1 for a in range(1,H) if abs(u)%a==0
                       for b in range(1,H) if abs(u)%(a*b)==0 and abs(u)//(a*b)<H)
            assert ct<=4*H*divs
        contractions=sum(v*t4[-s] for s,v in cubes.items())
        maxc=max([abs(v) for s,v in cubes.items() if s] or [0])
        bound=occ[0]*v4[0]+maxc*sum(v4[q*u] for u in range(-H**3,H**3+1) if u)
        assert 0<=contractions<=bound
        present+=sum(v4[-s]>0 for s,v in cubes.items() if s and v)
        absnon+=sum(abs(v)*v4[-s] for s,v in cubes.items() if s)
        qsum.append(contractions)
        # Cyclic physical validation independently of exact convolution.
        for k in range(13):
            theta=k/13; sig=sum(w*exp(2j*pi*theta*f(r+d*j)) for j,w in row.items())/P
            cub=sum(v*exp(2j*pi*theta*s) for s,v in cubes.items()).real/P**4
            assert cub+1.e-9>=abs(sig)**8
    K=len(rows)
    assert K*P**4*T12 <= (K*P)**8 * sum(qsum)
    assert present>0 and absnon>0
    print(dict(n=len(A),pitches=[r[1] for r in rows],f=(A3,B,C),signed=sign,
               nonzero_kernel_hits=present,abs_nonzero=absnon,raw_cubes=rawcubes,
               T4=t4[0],T8=T8,T12=T12))



def curved():
    from fractions import Fraction
    from math import comb, factorial, prod
    H=15; P=8*H+1; D=6; f=lambda x:x**3+5*x
    rows=[({j:(j//2)**2 for j in range(0,H,2)},Fraction(1,64)),
          ({j:40+j*(j+1)//2 for j in range(H) if j not in {8,13}},Fraction(1,8))]
    weights=lambda x: -1 if x%11 in (0,3,5) else 1
    allroots=[x for row,_ in rows for x in row.values()]
    assert len(allroots)==len(set(allroots))
    score=Counter(f(x) for x in allroots); fs=Counter()
    for x in allroots: fs[f(x)]+=weights(x)
    p2=conv(score,score); p2w=conv(fs,fs)
    v4=conv(p2,{-k:v for k,v in p2.items()})
    t4=conv(p2w,{-k:v for k,v in p2w.items()})
    def positive(s,lim):
        if not s: yield ();return
        for h in range(1,lim-s+2):
            for rest in positive(s-1,lim-h):yield (h,)+rest
    for row,lc in rows:
        ledger=Counter(); true=Counter(); slope=factorial(D)*lc
        for s in range(D+1):
            for ds in positive(s,H-1):
                shifts=[0]; phases=[1]
                for h in ds:
                    shifts += [z+h for z in shifts]
                    phases = [-c for c in phases]+phases
                for j in range(H-sum(ds)):
                    if not all(j+k in row for k in shifts):continue
                    if s<D:
                        ledger[0]+=comb(D,s)*(2**s);continue
                    t=sum(c*f(row[j+k]) for c,k in zip(phases,shifts))
                    assert t==slope*prod(ds) and prod(ds)%slope.denominator==0
                    assert t%slope.numerator==0
                    w=prod(weights(row[j+k]) for k in shifts)
                    for a in (-t,t):
                        ledger[a]+=2**(D-1)*w;true[a]+=2**(D-1)
        assert true and sum(true.values())>0 and ledger[0]<=D*H**D
        exact=sum(v*t4[-s] for s,v in ledger.items())
        maxc=max(abs(ledger[t]) for t in true)
        supported={t for t in v4 if t and t%slope.numerator==0 and
                   abs(t//slope.numerator)<=H**D//slope.denominator}
        cap=ledger[0]*v4[0]+maxc*sum(v4[t] for t in supported)
        assert 0<=exact<=cap
        for k in (0,1,2,3):
            theta=k/7
            sig=sum(weights(x)*exp(2j*pi*theta*f(x)) for x in row.values())/P
            q=sum(v*exp(2j*pi*theta*t) for t,v in ledger.items()).real/P**(D+1)
            assert q+1.e-12>=abs(sig)**(2**D)
        print(dict(degree=D,slope=str(slope),actual_roots=len(row),
                   physical_nondegenerate_cubes=sum(true.values()),
                   frequency_steps=len(true),scalar_fourth_contraction=exact))



def erdos_turan():
    from collections import defaultdict
    from math import isqrt,comb
    for p in (97,257,1009,65537):
        L=isqrt(p);H=isqrt(L);A=lambda j:2*p*j+j*j%p
        if p<=257:
            pairs=Counter(A(i)+A(j) for i in range(1,p) for j in range(i,p))
            assert len(pairs)==p*(p-1)//2 and max(pairs.values())==1
        occupied=0;sup=0;sextic_windows=0;rows=0;allq=set()
        for j0 in range(1,p,L):
            diff=lambda q:abs(2*j0*q-p*((2*j0*q+p//2)//p))
            q=min(range(1,H+1),key=diff); a=(2*j0*q+p//2)//p;allq.add(q)
            assert abs(2*j0*q-a*p)*H<=p
            groups=defaultdict(lambda:defaultdict(dict))
            for j in range(j0,min(p,j0+L)):
                t,r=divmod(j-j0,q); chunk,u=divmod(t,H)
                b=j*j//p-a*t
                groups[r,chunk][b][u]=A(j)
            for (r,chunk),colors in groups.items():
                assert len(colors)<=4
                for b,values in colors.items():
                    rows+=1;occupied+=len(values);sup=max(sup,len(values))
                    t0=H*chunk
                    def x(u):
                        t=t0+u; j=j0+r+q*t
                        return j*j+2*p*j-p*(a*t+b)
                    assert all(x(u)==v for u,v in values.items())
                    for u in values:
                        if all(u+k in values for k in range(7)):
                            z=[x(u+k) for k in range(7)]
                            assert sum((-1)**(6-k)*comb(6,k)*(v**3+5*v)
                                       for k,v in enumerate(z))==720*q**6
                            sextic_windows+=1
        assert occupied==p-1 and rows*H<=12*p
        if p==65537:assert sextic_windows>0
        print(dict(Sidon_prime=p,true_roots=occupied,H=H,rows=rows,
                   capacity=rows*H,pitches=sorted(allq),largest_row=sup,
                   true_sextic_windows=sextic_windows))



def folded_rotations():
    from math import isqrt,factorial,prod
    from random import Random
    rng=Random(781927)
    for p,a0,u in ((1009,1,203),(65537,3,13107),(65537,-1,9363)):
        a=(a0*pow(u,-2,p))%p; b=235%p; c=71; bp=(b*u)%p
        K=32; R=isqrt(p//abs(a0)); accepted=rejected=nonzero=0; negatives=0
        def raw(t):
            j=u*t%p
            return 2*p*j+(a*j*j+b*j+c)%p
        def digits(t):
            return u*t//p,(a0*t*t+bp*t+c)//p
        def x2(t):
            v,w=digits(t)
            return a0*t*t+(2*p*u+bp)*t+c-2*p*p*v-p*w
        assert all(raw(t)==x2(t) for t in range(p))
        for trial in range(4500):
            baseblock=rng.randrange((p-1)//R)*R
            hlib=(1,-1,2,-2,3,-3,5,-5,7,-7)
            hs=([5,-5,5,-5,5,-5] if trial%4==0 else
                [rng.choice(hlib) for _ in range(6)])
            bot=sum(min(h,0) for h in hs);top=sum(max(h,0) for h in hs)
            if top-bot>=R:continue
            base=baseblock+rng.randrange(-bot,R-top)
            vs=digits(base)
            kv=[[z-y for z,y in zip(digits(base+h),vs)] for h in hs]
            st=[(base,vs[0],vs[1],1)]
            for h,(dv,dw) in zip(hs,kv):
                old=st
                st=[(t,v,w,-sg) for t,v,w,sg in old]+[(t+h,v+dv,w+dw,sg) for t,v,w,sg in old]
            acc=all((digits(t)[0]-v)%K==0 and (digits(t)[1]-w)%K==0 for t,v,w,_ in st)
            if not acc:
                rejected+=1; continue
            assert all(digits(t)==(v,w) for t,v,w,_ in st)
            coeff=sum(sg*(raw(t)**3+5*raw(t)) for t,_,_,sg in st)
            assert coeff==720*a0**3*prod(hs)
            accepted+=1;nonzero+=(coeff!=0);negatives+=(coeff<0)
        assert accepted and rejected and nonzero
        print(dict(rotated_sid=p,a=a,small_lead=a0,u=u,block=R,
                   tested_full_raw=p,full_64_vertex_accept=accepted,
                   rejected_on_actual_digits=rejected,negative_frequencies=negatives))
    # Here the lifted digit is not affine, but it is genuinely quadratic on the cube.
    K=32; hs=[3,6,-3,3,3,-3,3,6,-3];base=15
    v=lambda t:K*t*t+t//3
    x=lambda t:t**3+2*v(t)
    st=[(base,1)]
    for h in hs:
        st=[(t,-sg) for t,sg in st]+[(t+h,sg) for t,sg in st]
    assert all((v(t)-v(base)-(t-base)//3)%K==0 for t,_ in st)
    assert v(base+9)-v(base+3)-v(base+6)+v(base)==2*K*3*6
    assert sum(sg*(x(t)**3+5*x(t)) for t,sg in st)==factorial(9)*prod(hs)
    print(dict(nonaffine_quadratic_digit=True,actual_cube_vertices=len(st),
               true_lower_second_difference=2*K*3*6))



def folded_gate_and_product():
    from math import gcd
    # The integer floor congruence has its own gate, not a polynomial surrogate.
    for p,small,u,b in [(101,3,33,-11),(257,-1,92,107)]:
        K=8; modulus=K*p; coeff={}
        for dig in range(K):
            coeff[dig]=[sum(exp(-2j*pi*k*v/modulus) for v in range(dig*p,(dig+1)*p))/modulus
                        for k in range(modulus)]
        err=0; negative_tests=0
        for t in range(-12,14):
            for val in (u*t, small*t*t+b*t-3):
                negative_tests+=val<0
                d=(val//p)%K; v=val%modulus
                for target in (d,(d+1)%K):
                    via=sum(c*exp(2j*pi*k*v/modulus) for k,c in enumerate(coeff[target]))
                    err=max(err,abs(via-(d==target)))
                    assert (d==target)==(target*p<=v<(target+1)*p)
        assert err<1.e-9 and negative_tests>0
        print(dict(floor_gate_modulus=modulus,negative_integer_inputs=negative_tests,
                   exact_class_match=True,finite_Fourier_roundoff=round(err,12)))
    R=3
    prod=Counter(a*b for a in range(-R,R+1) for b in range(-R,R+1))
    D=conv(prod,{-x:w for x,w in prod.items()})
    assert sum(D.values())==(2*R+1)**4
    from itertools import product as cart
    boxes=[((1,0),(2,-1)),((-2,1),(1,2)),((2,2),(-1,1))]
    n_eval=0
    for chirp in ((1,3,0),(2,4,7)):
        diff=0
        for mask in cart(range(2),repeat=3):
            h=[v for i,m in enumerate(mask) for v in boxes[i][m]]
            x=h[0]*h[1]*h[2]*h[3]*h[4]*h[5]
            lower=chirp[0]*h[1]*h[4]+chirp[1]*h[5]**2+chirp[2]*h[0]
            diff+=(-1)**(3-sum(mask))*(x+lower);n_eval+=1
        expected=1
        for (a,b),(c,d) in boxes:expected*=c*d-a*b
        assert diff==expected
    print(dict(true_mixed_phases=n_eval,integer_three_box_difference=expected,
               short_product_support=len(prod),four_shift_difference_support=len(D)))

if __name__=="__main__":
    folded_gate_and_product()
    folded_rotations()
    erdos_turan()
    curved()
    rows=[(0,2,5,{4}),(31,6,5,{1}),(-47,10,5,{3}),(107,6,5,{2})]
    for f in [(1,0,0),(1,0,5)]:
        for w in (False,True):run(*f,rows,w)
