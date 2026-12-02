#!/usr/bin/env python3
"""Exact Q-level lift of the B04 fully-rainbow C4: no identity component."""
from fractions import Fraction as F

P=lambda x:x**3+x
edges=((12,32,6,15),(12,36,26,19),(28,36,31,34),(28,32,10,29))
t=-34228
a=1

def trim(f):
    while len(f)>1 and f[-1]==0: f.pop()
    return f

def pmul(f,g):
    out=[F(0)]*(len(f)+len(g)-1)
    for i,x in enumerate(f):
        for j,y in enumerate(g): out[i+j]+=x*y
    return trim(out)

def pscale(f,c): return trim([c*x for x in f])

def prem(f,g):
    f=f[:]
    while len(f)>=len(g) and any(f):
        c=f[-1]/g[-1]; shift=len(f)-len(g)
        for i in range(len(g)): f[i+shift]-=c*g[i]
        trim(f)
    return f

def pgcd(f,g):
    while g!=[0]: f,g=g,prem(f,g)
    return pscale(f,1/f[-1])

def pair_product(Si,Pi,Sj,Pj):
    return [Pi*Pi*Pj*Pj,
            -Pi*Pj*Si*Sj,
            Pj*Si*Si+Pi*Sj*Sj-2*Pi*Pj,
            -Si*Sj,F(1)]

def eval_poly(f,x):
    v=F(0)
    for c in reversed(f): v=v*x+c
    return v

rows=[]; Qs=[]; SP=[]; deltas=[]; derivs=[]
for D,C,A,B in edges:
    alpha=F(A-B,C-D); L=F(B-D,C-D)
    A1=2*alpha*L+alpha**2-1
    A2=3*alpha*L**2+3*alpha**2*L+alpha**3-1
    W,Wp=3*D,3*C; Delta=Wp-W
    residual=(A2*Delta**3+3*A1*W*Delta**2
              +3*(alpha-1)*(W**2+3)*Delta-27*a*a*t)
    assert residual==0
    Bq=-2*A2+3*A1; Cq=A2-3*A1+3*(alpha-1)
    Q=[Cq,Bq,A2]
    assert A2 and eval_poly(Q,F(1))==3*(alpha-1)!=0
    disc=Bq*Bq-4*A2*Cq
    assert disc!=0
    S=-Bq/A2; Pr=Cq/A2
    dFdW=3*A1*Delta**2+6*(alpha-1)*W*Delta
    dFdDelta=3*A2*Delta**2+6*A1*W*Delta+3*(alpha-1)*(W**2+3)
    lam=1-dFdW/dFdDelta
    assert dFdDelta and lam
    delta=9*a*a*t/(alpha-1)
    rows.append((alpha,L,A1,A2,S,Pr,disc,lam,delta))
    Qs.append(Q); SP.append((S,Pr)); deltas.append(delta); derivs.append(lam)

Pi13=pair_product(*SP[0],*SP[2])
Pi24=pair_product(*SP[1],*SP[3])
zminus1=[F(-1),F(1)]
Qmonic=[[SP[i][1],-SP[i][0],F(1)] for i in range(4)]
full13=pmul(pmul(pmul(zminus1,Qmonic[0]),Qmonic[2]),Pi13)
full24=pmul(pmul(pmul(zminus1,Qmonic[1]),Qmonic[3]),Pi24)
full_gcd=pgcd(full13,full24)
assert full_gcd==zminus1
assert all(eval_poly(Q,F(1))!=0 for Q in Qs)
assert eval_poly(Pi13,F(1))!=0 and eval_poly(Pi24,F(1))!=0

delta_cycle=-deltas[0]+deltas[1]-deltas[2]+deltas[3]
assert delta_cycle==F(6483878496,124729) and delta_cycle!=0
return_derivative=derivs[1]*derivs[3]/(derivs[0]*derivs[2])
assert return_derivative==F(2569818270805357,689277897337)
assert return_derivative!=1
bezout_bound=2*3**4
assert bezout_bound==162

print('PASS exact Q-level cubic lift')
print('exact shapes:',[(r[0],r[1]) for r in rows])
print('quadratics Q_i ascending:',Qs)
print('nontrivial pair-product quartic gcd:',pgcd(Pi13,Pi24))
print('full degree-nine pair-product gcd:',full_gcd)
print('mu=1 branch deltas:',deltas)
print('cycle W^-2 coefficient:',delta_cycle)
print('exact finite-point return derivative:',return_derivative)
print('no identity component; geometric closed-cycle bound:',bezout_bound)
