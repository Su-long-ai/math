"""Complete CRT-typed F11 raw census (requires NumPy). Coefficient arrays ascend."""
import numpy as np
from itertools import product
from collections import Counter
P=11
iv=np.zeros(P,np.int64);iv[1:]=[pow(i,-1,P) for i in range(1,P)]
iv27=int(iv[27%P]);iv108=int(iv[108%P]);iv2=int(iv[2])
# F_p[omega]/(omega²+omega+1), p=2 mod 3
def mul(a,b):
 x,y=a;z,w=b
 return ((x*z-y*w)%P,(x*w+y*z-y*w)%P)
def ad(a,b):return ((a[0]+b[0])%P,(a[1]+b[1])%P)
def ng(a):return ((-a[0])%P,(-a[1])%P)
def conj(a):return ((a[0]-a[1])%P,(-a[1])%P)
def tr(a):return (2*a[0]-a[1])%P
def no(a):return (a[0]*a[0]-a[0]*a[1]+a[1]*a[1])%P
def cv(a,b):
 c=[0]*(len(a)+len(b)-1)
 for i,u in enumerate(a):
  for j,v in enumerate(b):c[i+j]=(c[i+j]+u*v)%P
 return c
def datagen():
 for B1,C,D,E,F in product(range(P),repeat=5):
  aa=D-2*C;A=(C,D);B=(E,F)
  AB=mul(A,B);A2=mul(A,A)
  A2mB=ad(A2,ng(B))
  det=(-B[1]*A2mB[1]+AB[1]*A[1])%P
  if not det:continue # R2,R3 intersection
  rv=(B1,0);tw=ad((aa%P,0),ng(A));to=ad(rv,ng(B));tm=ad(to,ng(mul(tw,A)))
  Delta=ad(mul(to,tm),mul(mul(tw,tw),B))
  n=no(Delta)
  if not n:continue # R1,R2 intersection
  Di=tuple(int(iv[n])*x%P for x in conj(Delta))
  Y0=mul((P-1,1),mul(tm,Di))
  Y1=mul((P-1,1),mul(ng(tw),Di))
  h2=(Y0[1]*A2mB[1]-AB[1]*Y1[1])*int(iv[det])%P
  h3=(-B[1]*Y1[1]+A[1]*Y0[1])*int(iv[det])%P
  h0=(Y0[0]+B[0]*h2-AB[0]*h3)%P
  h1=(Y1[0]+A[0]*h2-A2mB[0]*h3)%P
  R1=[B1,aa%P,1]
  R4=[no(B),tr(mul(A,conj(B))),(no(A)+tr(B))%P,tr(A),1]
  rr=cv(R1,R4)
  U0=cv(R1,[h0,h1,h2,h3]);U0[0]=(U0[0]+1)%P
  assert rr[5]==0
  yield rr,U0
JJ=np.arange(P,dtype=np.int64)
B0,C0=np.meshgrid(JJ,JJ,indexing='ij')
B0=B0.reshape((1,-1));C0=C0.reshape((1,-1))
allR=[];allU=[];st=Counter();sol=[]
def ncv(a,b):
 rows=len(a); X=np.zeros((rows,a.shape[1]+b.shape[1]-1),np.int64)
 for j in range(b.shape[1]):
  X[:,j:j+a.shape[1]]+=a*b[:,j:j+1]
 return X%P
def reduce(n,d):
 X=np.array(n,dtype=np.int64);Y=np.zeros(len(X)-len(d)+1,np.int64)
 e=int(iv[d[-1]%P])
 for j in range(len(Y)-1,-1,-1):
  Y[j]=X[j+len(d)-1]*e%P
  X[j:j+len(d)]=(X[j:j+len(d)]-Y[j]*d)%P
 return Y,X
def proc(R,U):
 R=np.asarray(R,dtype=np.int64);U=np.asarray(U,dtype=np.int64)
 st['crt']+=len(R)
 r1,r2,r3,r4=[R[:,j:j+1] for j in (1,2,3,4)]
 u3,u4,u5=[U[:,j:j+1] for j in (3,4,5)]
 # The first impossible coefficient of the ordered degree-three section.
 C=(21*B0**5+280*B0**3*C0+160*B0**3*r4+432*B0**2*r3+720*B0*C0**2+
    1152*B0*C0*r4+1152*B0*r2+1728*C0*r3+3456*r1)%P
 D=((720*B0**2+1728*C0-1152*r4)*u5+1728*B0*u4+3456*u3)%P
 V=-C*iv[D]%P
 i,j=np.nonzero((D!=0)&(V!=0));vv=V[i,j]
 k,l=np.nonzero((D==0)&(C==0))
 if len(k):
  i=np.concatenate([i,np.repeat(k,P-1)]);j=np.concatenate([j,np.repeat(l,P-1)])
  vv=np.concatenate([vv,np.tile(np.arange(1,P,dtype=np.int64),len(k))])
 st['gap13']+=len(i)
 if not len(i):return
 b=B0[0,j];c=C0[0,j];s=vv
 R=R[i];U=U[i]
 ZZ=np.zeros((len(i),9),dtype=np.int64)
 ZZ[:,:7]=R*c[:,None]
 ZZ[:,1:8]+=R*b[:,None]
 ZZ[:,2:9]-=3*R
 ZZ[:,:6]+=U*s[:,None]
 ZZ%=P
 n0=-ncv(ncv(ZZ,ZZ),ZZ)*iv27
 n0[:,:19]-=iv108*ncv(ncv(R,R),R)
 n0[:,0]+=iv27*s**3
 F=np.zeros((len(i),19),dtype=np.int64)
 for j in range(18,-1,-1):
  F[:,j]=(n0[:,j+6]-sum(R[:,t0]*F[:,j+6-t0] for t0 in range(max(0,j+6-18),6)))%P
 assert (F[:,18]==1).all()
 W=np.zeros((len(i),10),dtype=np.int64);W[:,9]=1
 for j in range(8,-1,-1):
  ss=sum(W[:,k]*W[:,j+9-k] for k in range(j+1,9) if j+9-k<=8)
  W[:,j]=(F[:,j+9]-ss)*iv2%P
 for q0 in [8,7,6,5,4,3,2,1,0]:
  value=(sum(W[:,t0]*W[:,q0-t0] for t0 in range(q0+1))-F[:,q0])%P
  inds=np.flatnonzero(value==0);st[f'W{q0}']+=len(inds)
  if not len(inds):return
  R,ZZ,W,s,F=[d0[inds] for d0 in [R,ZZ,W,s,F]]
 QW=(6*W)%P
 for jj in range(len(R)):
  rr,zz,ww=R[jj],ZZ[jj],QW[jj]
  Y=np.array(cv(ww,ww),np.int64)-36*np.array(cv(cv(rr,rr),rr),np.int64)
  rec=[]
  for f in [cv(zz,ww),cv(zz,zz),cv(rr,ww),cv(rr,zz),cv(rr,rr),list(ww),list(zz),list(rr),[1]]:
   f=np.array(f,np.int64);cc=Y[len(f)-1]*int(iv[f[-1]])%P
   Y[:len(f)]-=cc*f
   rec.append(int(cc))
  st['pure']+=1
  g1=np.array([j*rr[j]%P for j in range(1,len(rr))],np.int64)
  g2=np.array([j*zz[j]%P for j in range(1,len(zz))],np.int64)
  g3=np.array([j*ww[j]%P for j in range(1,len(ww))],np.int64)
  assert g1[-1]!=0
  def gd(a,b):
   a=np.trim_zeros(a,'b');b=np.trim_zeros(b,'b')
   while len(b):
    if len(a)>=len(b):_,r0=reduce(a,b)
    else:r0=a
    a,b=b,np.trim_zeros(r0,'b')
   return a
  g=gd(gd(g1,g2),g3);cus=len(g)>1
  if not np.any(Y%P):
   sol.append((rr.tolist(),zz.tolist(),ww.tolist(),int(s[jj]),rec,cus))
   st['section']+=1;st['cusps']+=int(cus)
for rr,U in datagen():
 allR.append(rr);allU.append(U)
 if len(allR)==750:
  proc(allR,allU);allR=[];allU=[]
  if st['crt']%15000==0:print(st,flush=True)
if allR:proc(allR,allU)
print(st,flush=True)

assert st==Counter({'gap13':16099900,'W8':1464256,'W7':146568,'crt':145320,
 'W6':13449,'W5':2321,'W4':326,'W3':122,'W2':34,'W1':32,'W0':3,
 'pure':3,'section':1,'cusps':0})
assert sol==[
 ([2,0,5,0,0,0,1],[0,0,10,0,6,0,9,0,8],[0,10,0,0,0,1,0,6,0,6],
  7,[0,8,0,9,4,0,1,7,1],False)]
print("PASS: complete actual F11 pure D9 raw cubic-section residue is immersive")
