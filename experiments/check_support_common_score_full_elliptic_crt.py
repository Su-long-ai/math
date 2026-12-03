#!/usr/bin/env python3
"""Exact CRT test: full signed privacy and same high-order supersingular marks even if R divides t,h,DeltaK."""
from math import prod, isqrt
from itertools import combinations

A0=(23,94,63,84)
P=(1,2,1,2)
REF=(1,12,9,10)
C=842751
p,q,ordinary=1019,1031,101
ob=(3,19,21,99)
def prime(n):
    return n>=2 and all(n%d for d in range(2,isqrt(n)+1))
def row(xs):
    x,y,z,w=xs
    return (x+y-z-w,x*x+y*y-z*z-w*w,x**3+y**3-z**3-w**3,
            (x-z)*(x-w)*(y-z)*(y-w),x**3+y**3)
def base(c):
    return tuple(x+c*y for x,y in zip(A0,P))
def good_signed(xs,r):
    xs=[x%r for x in xs]
    return (all(xs) and len({min(x,r-x) for x in xs})==len(xs)
            and len({min(x**3%r,(-x**3)%r) for x in xs})==len(xs))
def point(xs,r):
    L,U,t,K,C=row(xs)
    assert (64*K**3+t**4)%r
    e=3*U;b=-12*L;c=-18*L*L;d=-12*L**3+12*t
    x=(d*d*pow((4*e*e)%r,-1,r)-2*c*pow(3,-1,r))%r
    y=(d**3*pow((8*e**3)%r,-1,r)-c*d*pow((2*e)%r,-1,r)+b*e)%r
    assert (y*y-x**3-432*K*x+432*t*t)%r==0
    return (x,y)
def add(x,y,a,r):
    if x is None:return y
    if y is None:return x
    u,v=x;s,t=y
    if u==s and (v+t)%r==0:return None
    slope=(((3*u*u+a)*pow(2*v%r,-1,r)) if u==s else
           (t-v)*pow((s-u)%r,-1,r))%r
    z=(slope*slope-u-s)%r
    return z,(slope*(u-z)-v)%r
def multiples(z,a,r,n):
    out=[];w=None
    for _ in range(n):
        w=add(w,z,a,r);out.append(w)
    return out
def alt(r):
    sq={j*j%r:j for j in range(r)}
    for S in range(r):
        if (S*S+98*S+24972)%r:continue
        a=(S-30)*pow(2,-1,r)%r;b=(S+30)*pow(2,-1,r)%r
        if not (a and b):continue
        da=(4*C-a**3)*pow(3*a%r,-1,r)%r;db=(4*C-b**3)*pow(3*b%r,-1,r)%r
        if da not in sq or db not in sq:continue
        B=((a+sq[da])*pow(2,-1,r)%r,(a-sq[da])*pow(2,-1,r)%r,
           (b+sq[db])*pow(2,-1,r)%r,(b-sq[db])*pow(2,-1,r)%r)
        if not good_signed(A0+B,r):continue
        assert tuple(x%r for x in row(A0))==tuple(x%r for x in row(B))
        assert point(A0,r)==point(B,r)
        if None not in multiples(point(A0,r),432*row(A0)[3],r,int(r**0.2)):
            return B
    return None
assert tuple(x%683 for x in row(A0))==tuple(x%683 for x in row((177,680,387,500)))
assert good_signed(A0+(177,680,387,500),683) and alt(683)
A1=base(1)
assert row(A1)[:4]==(-30,-1700,360,793600)
assert row(ob)[2:4][0]%ordinary==360%ordinary
assert row(ob)[3]%ordinary==793600%ordinary
PA,PB=point(A1,ordinary),point(ob,ordinary)
assert (PA,PB)==((45,55),(44,83)) and good_signed(A1+ob,ordinary)
MA=multiples(PA,432*793600,ordinary,12);MB=multiples(PB,432*793600,ordinary,12)
assert None not in MA and None not in MB
assert set(MB[:3]).isdisjoint(set(MA[:3])|{(x,-y%ordinary) for x,y in MA[:3]})
for r in (p,q):assert prime(r) and r%12==11
assert good_signed(A0+REF,p)
ci={x**3%q:x for x in range(q)}
qrow=()
for chunk in (A1[:2],A1[2:]):
    score=sum(x**3 for x in chunk)%q
    for a in range(1,q):
        b=ci[(score-a**3)%q]
        if good_signed(A1+qrow+(a,b),q):
            qrow+=(a,b);break
assert len(qrow)==4 and row(qrow)[2]%q==360%q
selected=[]
for r in range(683,18000,12):
    if prime(r) and r not in (p,q,ordinary):
        B=alt(r)
        if B:
            selected.append((r,B))
            if len(selected)==8:break
assert len(selected)==8
for k in (1,2,4,8):
    bank=selected[:k]
    labels=[(p,REF),(q,qrow),(ordinary,ob),(7,(0,0,0,3)),(360,(0,0,0,0))]+bank
    N=prod(r for r,_ in labels)
    def crt(i):
        return sum(row[i]*(N//r)*pow(N//r%r,-1,r) for r,row in labels)%N
    B=tuple(crt(i)+c*N for i,c in enumerate((10,11,1,2)))
    LB,UB,t,KB,CB=row(B)
    assert t>0 and t%360==0
    c=t//360;A=base(c);LA,UA,TT,KA,CA=row(A);h=CA-CB
    assert TT==t and t==360*c and KA==400*(c+61)*(c+31)
    assert len(set(A+B))==8 and min(A+B)>0 and KA!=KB and h!=0
    assert t%p==0 and h%p!=0 and t%q!=0 and h%q==0
    assert good_signed(A+B,p) and good_signed(A+B,q)
    assert (KA-KB)%ordinary==0 and point(A,ordinary)==PA and point(B,ordinary)==PB
    assert (t%7,KA%7,KB%7)==(1,3,0)
    assert (64*KA**3+t**4)%7==0 and (64*KB**3+t**4)%7==1
    for r,_ in bank:
        assert t%r==0 and h%r==0 and (KA-KB)%r==0
        assert (LA-LB)%r==0 and (UA-UB)%r==0 and good_signed(A+B,r)
        assert point(A,r)==point(B,r)==point(A0,r)
print('Four exact growing common-score supersingular CRT fixtures, independent native p/q, ordinary nonrelation and mod-7 nonisogeny verified.')
