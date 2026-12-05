from fractions import Fraction as Fr
from math import isqrt
def lin(e,f):
 x,y,u,v=e;X,Y,U,V=f;j=x-y;k=u-v;r=X-Y;s=U-V
 return Fr((x**3-y**3-X**3+Y**3)*(j*k-r*s),(j-r)*(k-s))
def phi(a,b,c,d):
 Q=lambda x,y:x*x+x*y+y*y
 return Fr((c**3-a**3)*((a-b)*Q(c,d)-(c-d)*Q(a,b)),(c-a)*Q(d,b)-(d-b)*Q(c,a))
def mel(e,f):
 x,y,u,v=e;X,Y,U,V=f
 return phi(x,y,X,Y)*phi(u,v,U,V)/phi(*e)/phi(*f)
def ac(m,p):
 a,b=m.numerator,m.denominator
 if not a:return 0
 while not a%p:a//=p
 while not b%p:b//=p
 return a*pow(b,-1,p)%p
def sq(v):return v>=0 and isqrt(v.numerator)**2==v.numerator and isqrt(v.denominator)**2==v.denominator
p=t=17
E,R,F,G=(59,39,78,69),(80,79,32,24),(23,27,12,21),(29,42,31,43)
rows=[E,R,F,G]
assert len(set(sum(rows,())))==16 and all(x%p for x in sum(rows,()))
assert all(x**3-y**3-u**3+v**3==t for x,y,u,v in rows)
assert len({tuple(sorted(x%p for x in w)) for w in rows})==4
tr=lambda a:(a[0],a[2],a[1],a[3])
es=[(E,tr(F)),(E,tr(G)),(R,tr(F)),(R,tr(G))]
assert all(((e[0]-e[1]-f[0]+f[1])*(e[2]-e[3]-f[2]+f[3]))%p for e,f in es)
h=[lin(e,f) for e,f in es];v=[mel(e,f) for e,f in es]
assert all(h) and all(v)
curl=h[0]-h[1]-h[2]+h[3];hol=v[0]*v[3]/v[1]/v[2]
assert curl==Fr(23692662,55) and curl.numerator%p==0 and curl.denominator%p
assert not sq(hol) and ac(hol,p)==8 and pow(ac(hol,p),(p-1)//2,p)==1
# Both unary source and target additions cancel before reducing.
assert sum(i*(a+b+c) for i,a,b,c in zip((1,-1,-1,1),h,(Fr(1,7),Fr(1,7),3,3),(9,11,9,11)))==curl
print("16 distinct roots at genuine t=p=17, ungauged rational curl",curl,"is nonzero; integral numerator divisible by 17; rational non-square has square angular unit 8 mod 17.")
