import sympy as S
p=101;E=(19,21,6,14);F=(97,45,99,53)
def mul(a,b):return S.Matrix([x%p for x in a])*b
def coord(x,i,off):
 v=[0]*6;v[i+off]=1;return S.Matrix([x]+v)
def coord4(R,off):
 x,y,u,v=R
 D=[(-x*x)*pow(v*v,-1,p)%p,y*y*pow(v*v,-1,p)%p,u*u*pow(v*v,-1,p)%p]
 return [coord(x,0,off),coord(y,1,off),coord(u,2,off),S.Matrix([v]+([0]*off)+D+[0]*(3-off))]
def prod(a,b):return S.Matrix([(a[0]*b[0])%p]+[(a[i]*b[0]+b[i]*a[0])%p for i in range(1,7)])
def inv(a):
 d=pow(int(a[0]),-1,p);return S.Matrix([d]+[-a[i]*d*d%p for i in range(1,7)])
def cube(a):return prod(prod(a,a),a)
def key(R):
 x,y,u,v=R;j=x-y;k=u-v;return j,k,cube(x)-cube(y),prod(j,k)
def H(E,F):
 j,k,g,p0=key(E);r,s,g1,p1=key(F);return prod(prod((g-g1),(p0-p1)),inv(prod(j-r,k-s)))
x,y,u,v=coord4(E,0);f=coord4(F,3)
cuts=[[x,y,u,v],[x,u,y,v],[v,u,y,x],[v,y,u,x]]
h=[H(cut,f) for cut in cuts]
A=S.Matrix([list(s)[1:] for s in h]);print('h',[s[0] for s in h],'A',A)
from itertools import combinations
print('full',[(a,int(A[:,a].det())%p) for a in combinations(range(6),4) if int(A[:,a].det())%p][:3])
print('target',[(i,int(A[i,3:6].det())%p) for i in combinations(range(4),3)])
print('source',[(i,int(A[i,0:3].det())%p) for i in combinations(range(4),3)])
assert [s[0] for s in h]==[87,100,64,46]
assert int(A[:,(0,1,2,3)].det())%101==69
assert int(A[(0,1,2),0:3].det())%101==23
assert int(A[(0,1,2),3:6].det())%101==11
