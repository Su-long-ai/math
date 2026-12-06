# Run: python -B experiments/check_support_named_depth_kummer_rectangle.py
from collections import defaultdict
from fractions import Fraction as Q
from itertools import combinations, product
from math import isqrt
from sympy import factorint

def f(x,k): return x**3+k*x
def cof(a,b,k): return a*a+a*b+b*b+k
def row(r,k):
    x,y,u,v=r
    return f(x,k)-f(y,k)-f(u,k)+f(v,k),(u-v)*cof(x,y,k)-(x-y)*cof(u,v,k)
def vp(a,p):
    assert a
    n=0
    while a%p==0:
        a//=p;n+=1
    return n
def val(z,p): return vp(z.numerator,p)-vp(z.denominator,p)
def square(z):
    return z>=0 and isqrt(z.numerator)**2==z.numerator and isqrt(z.denominator)**2==z.denominator
def I(x,y,s,j): return 2*(y-x-j*s)*(x*(y-j*s)+s*s)

# All classes below belong to one actual named depth-three orbit.
E=(5,8,10,9);F=(6,2,13,11);p=11;h=3;j=101;ell=2
s,x=row(E,0);s1,y=row(F,0)
assert s==s1==-658 and s%p!=0
classes=[Q(y-x-(j-i**ell)*s,s) for i in range(6)]
assert val(classes[0],p)==h and h%ell
for i,z in enumerate(classes[1:],1):
    assert val(z,p)==0 and z.numerator*pow(z.denominator,-1,p)%p==i**ell%p
columns=[]
for z in classes:
    col={-1:1} if z<0 else {}
    for q,a in factorint(abs(z.numerator)).items():col[int(q)]=col.get(int(q),0)+a
    for q,a in factorint(z.denominator).items():col[int(q)]=col.get(int(q),0)-a
    columns.append({q for q,a in col.items() if a%2})
rank={}
for col in columns:
    while col:
        pivot=min(col)
        if pivot not in rank:rank[pivot]=col;break
        col=col^rank[pivot]
assert len(rank)==len(classes)

figures=[]
for k in (0,2,-3):
    levels=defaultdict(list)
    for r in product(range(2,28),repeat=4):
        if len(set(r))!=4: continue
        s,x=row(r,k)
        if s: levels[s].append((x,r))
    count=0
    for s,S in sorted(levels.items(),key=lambda kv:-len(kv[1]))[:240]:
        p=7;h=1;H=p**h;D=H*p
        if s%p==0: continue
        C=defaultdict(list)
        for x,r in S:C[x%D].append((x,r))
        pockets=[a for a in C if len(C[a])>=2]
        for a,b in product(pockets,repeat=2):
            j=(b-a)*pow(s*(1+H),-1,D)%D
            if j%p==0: continue
            for (x,E),(xp,Ep) in combinations(C[a],2):
                if x==xp or len(set(E+Ep))!=8: continue
                for (y,F),(yp,Fp) in combinations(C[b],2):
                    if y==yp or len(set(E+Ep+F+Fp))!=16: continue
                    ints=[I(x,y,s,j),I(xp,yp,s,j),I(x,yp,s,j),I(xp,y,s,j)]
                    assert all(vp(u,p)==h for u in ints)
                    assert all((I(z,w,s,j)//H)%p==(2*j*s*(z*z+s*s))%p
                               for z,w in ((x,y),(xp,yp),(x,yp),(xp,y)))
                    ratio=Q(ints[0]*ints[1],ints[2]*ints[3])
                    assert ratio!=1 and val(ratio-1,p)==vp(xp-x,p)+vp(yp-y,p)-2*h
                    assert val(ratio-1,p)>=2
                    if square(ratio): continue
                    for q in (11,13,17,19,23,29):
                        if s%q==0: continue
                        ja=(xp-x)*pow(s,-1,q)%q
                        jb=(yp-y)*pow(s,-1,q)%q
                        if not ja or not jb or xp-x-ja*s==0 or yp-y-jb*s==0: continue
                        assert (xp-x-ja*s)%q==(yp-y-jb*s)%q==0
                        figures.append((k,s,p,h,j,q,ja,jb,E,Ep,F,Fp,val(ratio-1,p)))
                        count+=1
                        break
                    if count>=5:break
                if count>=5:break
            if count>=5:break
        if count>=5:break
    assert count>=2, k
print({"named_depth_class_rank":len(rank),"actual_private_nonsquare_rectangles":len(figures),
       "representative_rectangles":figures[::5]})
