#!/usr/bin/env python3
"""Regression: A04 cross-lift Parseval equality does not force B04 voltage equality."""

P=lambda x:x**3+x
p=11

g=3
h=5
delta=(g-h)%p

c=(1,2)
cp=(4,13)
d=(17,3)
dp=(19,16)

def row_lift(ch,row):
    x,y=ch
    val=P(x)-P(y)
    assert val%p==row
    return (val-row)//p

kc=row_lift(c,g)
kcp=row_lift(cp,g)
kd=row_lift(d,h)
kdp=row_lift(dp,h)

assert len(set(c+cp+d+dp))==8
assert kc-kcp == kd-kdp == 194
assert kc-kd == kcp-kdp == -446

def zeta(src,tgt):
    js=(src[0]-src[1])%p
    jt=(tgt[0]-tgt[1])%p
    alpha=js*pow(jt,-1,p)%p
    assert alpha!=1
    return delta*pow((alpha-1)%p,-1,p)%p

z1=zeta(c,d)
z2=zeta(cp,dp)

assert z1==7
assert z2==6
assert z1!=z2

print("eight_distinct=PASS")
print("A04_within_row_carry_equality=PASS")
print("A04_cross_lift_m_equality=PASS")
print("B04_voltage_equality=REFUTED")
print("zeta_values",z1,z2)
