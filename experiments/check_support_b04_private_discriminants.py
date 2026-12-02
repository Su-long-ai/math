from fractions import Fraction
from math import gcd,isqrt
p=20231;t=40462
f=lambda x:x**3+x
rows=[(25,79,87,52),(25,167,168,39),(143,167,140,99),(143,107,161,180),
      (48,107,105,14),(48,79,83,53),(240,167,15,209),(240,107,91,237)]
pr=[137,3048863,47,1213,208283,61,13,11156207]
v=[14305677,9146589,41833149,48948189,9997584,669597,1759251741,33468621]
S=[];jj=[]
for i,(d,c,a,b) in enumerate(rows):
    assert f(a)-f(b)-f(c)+f(d)==t
    assert gcd(a+d,b+c)==1 and gcd(a*a-a*d+d*d+1,b*b-b*c+c*c+1)==2
    assert f(a)%p+f(d)%p-f(b)%p-f(c)%p==0 and t//p==2
    J=c-d;S.append(a-b-c+d);jj.append(J)
    Q=a*a-b*b-c*c+d*d
    Delta=9*Q*Q+12*S[i]*S[i]-12*t*S[i]
    assert Delta==v[i]
    a0,L=Fraction(a-b,J),Fraction(b-d,J)
    A1=2*a0*L+a0*a0-1
    A2=3*a0*L*L+3*a0*a0*L+a0**3-1
    assert A2 and a0!=1 and A2-3*A1+3*(a0-1)
    assert (9*A1*A1-12*A2*(a0-1))*J**4==Delta
for i,q in enumerate(pr):
    assert all(q%d for d in range(2,isqrt(q)+1))
    assert v[i]%q==0 and v[i]%(q*q)
    assert all(x%q for j,x in enumerate(v) if j!=i)
for cyc,R in [
    ([0,1,2,3,4,5],Fraction(-5973213,134368)),
    ([0,1,6,7,4,5],Fraction(-29932197,956384)),
]:
    assert S[0]==-19 and jj[0]==54 and all(S[i]%19 for i in cyc[1:])
    assert sum(Fraction((-1 if j%2==0 else 1)*jj[i],S[i]) for j,i in enumerate(cyc))==R
print("eight exact native private-prime fields and both unity-branch denominator tests verified")
