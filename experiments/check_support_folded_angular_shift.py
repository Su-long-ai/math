# Run: python -B experiments/check_support_folded_angular_shift.py
from collections import Counter, defaultdict
from itertools import product
from cmath import exp, pi

def f(x,k): return x*x*x+k*x
def c(x,y,k): return x*x+x*y+y*y+k
def row(r,k):
    x,y,u,v=r
    return (f(x,k)-f(y,k)-f(u,k)+f(v,k),
            (u-v)*c(x,y,k)-(x-y)*c(u,v,k))
def char(x,p):
    a=pow(x%p,(p-1)//2,p)
    return -1 if a==p-1 else a

primes=(7,11,19,23,31)
actual_windows=0
live_carries=0
literal_branches=[0,0]
primitive_checks=0
reverse_carries=0
example=None
for k in (0,2,-3):
    cells=defaultdict(list)
    for r in product(range(2,16),repeat=4):
        if len(set(r))!=4: continue
        s,a=row(r,k)
        if s: cells[s].append((a,r))
    for s,B in sorted(cells.items(),key=lambda u:-len(u[1]))[:24]:
        for p in primes:
            if s%p==0: continue
            q=p*p;step=1+p
            R=min(19,q//2-1)
            weights=[(x,v,1+(v[0]%3)) for x,v in B if 4 not in v]
            if not weights: continue
            mu=Counter()
            for x,v,w in weights:mu[x*pow(s,-1,q)%q]+=w
            rhs=sum(sum(mu[(a+i*step)%q] for i in range(R+1))**2 for a in range(q))
            lhs=sum((R+1-abs(j))*sum(w*mu[(a+j*step)%q] for a,w in mu.items())
                    for j in range(-R,R+1))
            assert lhs==rhs and q*lhs>=(R+1)**2*sum(mu.values())**2
            actual_windows+=1
            for (x,r1,_),(y,r2,_) in product(weights,repeat=2):
                d=y-x
                if d==0:
                    assert not any((d-j*step*s)%q==0 for j in range(-R,R+1) if j)
                    continue
                j0=d*pow(step*s,-1,q)%q
                j0=j0-q if j0>q//2 else j0
                if abs(j0)>R: continue
                if j0%p==0:
                    assert d%p==0
                    continue
                if len(set(r1+r2))!=8: continue
                j=j0
                if j<0: x,y,r1,r2,j=y,x,r2,r1,-j
                delta=y-x-j*s
                G=x*(y-j*s)+s*s
                I=2*delta*G
                target=2*j*s*(x*x+s*s)
                assert delta!=0 and delta%p==0 and (delta//p)%p==j*s%p!=0
                assert I%p==0 and (I//p)%p==target%p!=0
                assert char(I//p,p)*char(target,p)==1
                live_carries+=1
                if primitive_checks < 64:
                    plus=delta-j*p*s; minus=delta+j*p*s
                    e=lambda a: exp(2j*pi*(a%q)/q)
                    assert all(abs(e(t*plus)-e(t*minus))<1e-10 for t in range(0,q,p))
                    av=sum(e(t*plus)-e(t*minus) for t in range(q) if t%p)/q
                    assert abs(av-1)<1e-9
                    primitive_checks+=1
                m=(y-x)*pow((1-p)*s,-1,q)%q
                if 0<m<=R and m%p:
                    dm=y-x-m*s
                    Im=2*dm*(x*(y-m*s)+s*s)
                    tm=2*m*s*(x*x+s*s)
                    assert dm%q==(-m*p*s)%q and char(Im//p,p)*char(tm,p)==-1
                    reverse_carries+=1
                if example is None: example=(k,s,r1,r2,x,y,j,p,delta,I,(I//p)%p)
                # Check both complete first-digit branches, independently of the hit.
                for l in range(1,min(p,8)):
                    a,x1=x%p,x//p;b,y1=y%p,y//p
                    d0=b-a-l*s; g0=a*(b-l*s)+s*s
                    if d0%p==0:
                        assert g0%p!=0
                        D=d0//p+y1-x1
                        I2=2*(y-x-l*s)*(x*(y-l*s)+s*s)
                        assert (I2//p)%p==2*g0*D%p
                        literal_branches[0]+=1
                    if g0%p==0:
                        assert d0%p!=0 and a%p!=0 and (b-l*s)%p!=0
                        G1=g0//p+a*y1+(b-l*s)*x1
                        I2=2*(y-x-l*s)*(x*(y-l*s)+s*s)
                        assert (I2//p)%p==2*d0*G1%p
                        literal_branches[1]+=1
assert actual_windows>100 and live_carries>50 and min(literal_branches)>100 and example
print({"true_weighted_p2_windows":actual_windows,"actual_nonzero_carries":live_carries,
       "literal_two_branch_digits":literal_branches,"primitive_mode_checks":primitive_checks,"opposite_actual_carries":reverse_carries,"physical_example":example})


# Higher native powers: all dimensions are actual folded N residues.
deep=0
deep_primitive=0
deep_sample=None
for k in (0,2,-3):
    cells=defaultdict(list)
    for r in product(range(2,14),repeat=4):
        if len(set(r))!=4: continue
        s,x=row(r,k)
        if s: cells[s].append((x,r))
    for s,B in sorted(cells.items(),key=lambda i:-len(i[1]))[:12]:
        for p,h in ((7,2),(7,3),(11,3)):
            if s%p==0: continue
            H=p**h;modulus=H*p;R=H//2
            minv=pow(s*(1+H),-1,modulus)
            for (x,E),(y,F) in product(B,repeat=2):
                if len(set(E+F))!=8: continue
                j=(y-x)*minv%modulus
                if j>modulus//2:j-=modulus
                if not j or abs(j)>R or j%p==0: continue
                if j<0:x,y,E,F,j=y,x,F,E,-j
                delta=y-x-j*s
                I=2*delta*(x*(y-j*s)+s*s)
                target=2*j*s*(x*x+s*s)
                assert delta%H==0 and (delta//H)%p==j*s%p!=0
                assert I%H==0 and (I//H)%p==target%p!=0
                deep+=1
                if h==3 and deep_sample is None: deep_sample=(k,s,E,F,p,h,j,delta,(I//H)%p)
                if h==3 and deep_primitive<8:
                    plus=delta-j*H*s;minus=delta+j*H*s
                    e=lambda a:exp(2j*pi*(a%modulus)/modulus)
                    assert all(abs(e(t*plus)-e(t*minus))<1e-10 for t in range(0,modulus,p))
                    av=sum(e(t*plus)-e(t*minus) for t in range(modulus) if t%p)/modulus
                    assert abs(av-1)<1e-8
                    deep_primitive+=1
assert deep>100 and deep_primitive==8 and deep_sample
print({"higher_prime_power_actual_carries":deep,"higher_primitive_checks":deep_primitive,"one_deep_physical_example":deep_sample})
