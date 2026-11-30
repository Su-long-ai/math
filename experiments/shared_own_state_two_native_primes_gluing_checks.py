#!/usr/bin/env python3
"""Actual 8-distinct glue at two independent square primes and a fixed cubic."""
from math import gcd
p,q,s,M,k=3,5,7,595,93921
x,u=87,384
qblock=(62,184,485,385)
sblock=(38,188,329,35)
f=lambda z:z**3+k*z
data={}
for r,block in ((q,qblock),(s,sblock)):
    y,c,v,d=block
    assert len({x,u,y,c,v,d})==6
    assert f(x)+f(c)+f(v)==f(y)+f(u)+f(d)
    assert all(h and h%r**2==0 and h%r**3 for h in (x-y,c-u,v-d))
    assert all(h and h%p==0 for h in (x-u,y-v,c-d))
    native={ (3*z*z+k)%r for z in (x,u,v) }
    assert len(native)==3 and 0 not in native
    data[r]=((c-u)//r**2,(y-x)//r**2,x+c+v-y-u-d)
assert len(set(qblock+sblock))==8
Qy,Qc,Qv,Qd=qblock
Sy,Sc,Sv,Sd=sblock
Ypos=(Qc,Qv,Sy,Sd)
Yneg=(Qy,Qd,Sc,Sv)
assert sum(map(f,Ypos))==sum(map(f,Yneg))
assert sum(Ypos)-sum(Yneg)==data[q][2]-data[s][2]!=0
assert (abs(Qy-Sy),abs(Qc-Sc))==(24,4)
assert gcd((Qv-Qd)//q**2,(Sv-Sd)//s**2)==2
assert q**2*s**2>2*M
assert [z for z in range(1,M+1) if (z-Qy)%q**2==(z-Sy)%s**2==0]==[x]
assert [z for z in range(1,M+1) if (z-Qc)%q**2==(z-Sc)%s**2==0]==[u]
aq,bq,_=data[q]
as_,bs,_=data[s]
D=aq*bs-bq*as_
assert D==4
assert (Qc-Sc)*bs-(Qy-Sy)*as_==q*q*D
assert (Qc-Sc)*bq-(Qy-Sy)*aq==s*s*D
print("PASS: actual two-prime 8-distinct glue, nonzero defect, true approaching mates and CRT recovery")
