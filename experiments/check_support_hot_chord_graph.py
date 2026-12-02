from collections import defaultdict,Counter
from fractions import Fraction

def run(P,N):
 A=tuple(range(1,N+1))
 chord=defaultdict(list)
 for x in A:
  for y in A:
   if x!=y:chord[P(x)-P(y)].append((x,y))
 r=Counter({d:len(rs) for d,rs in chord.items()});r[0]=N
 V={};Vc={}
 for d in chord:
  V[d]=sum(w*r.get(d-t,0) for t,w in r.items())
  Vc[d]=sum(len(set(c+e))==4 for t,rs in chord.items() if d-t in chord
            for c in rs for e in chord[d-t])
 # Sixth moment by literal ordered triple sums.
 tr=Counter(P(x)+P(y)+P(z) for x in A for y in A for z in A)
 E6=sum(w*w for w in tr.values())
 assert E6==N*(sum(w*w for w in r.values()))+sum(r[d]*V[d] for d in chord)
 F={d for d in Vc if d>0 and Vc[d]>=8}
 G=defaultdict(dict); rawI=0; privateI=0
 for d in F:
  for e in F:
   if d==e:continue
   cd,ce=chord[d][0],chord[e][0]
   witnesses=chord.get(d-e,())
   rawI+=len(witnesses)
   clean=[x for x in witnesses if len(set(cd+ce+x))==6]
   privateI+=len(clean)
   if clean:G[d][e]=clean[0]
 lhs=sum(Vc[d] for d in F)**2
 assert lhs<=E6*(N*len(F)+rawI)
 assert rawI-privateI<=9*N*len(F)*max(r[d] for d in chord)
 def gowalk(path,edges,used):
  s=path[-1]
  if len(path)==4:
   e=G[s].get(path[0])
   if e and not set(e)&used:return path,edges+(e,)
   return None
  for t,e in G[s].items():
   if t in path:continue
   fresh=set(chord[t][0]+e)
   if fresh&used:continue
   out=gowalk(path+(t,),edges+(e,),used|fresh)
   if out:return out
 out=None
 for d in sorted(G):
  out=gowalk((d,),(),set(chord[d][0]))
  if out:break
 if out:
  path,edges=out
  roots=[x for d in path for x in chord[d][0]]+[x for e in edges for x in e]
  assert len(set(roots))==16
  assert all(P(e[0])-P(e[1])==x-y for (x,y),e in zip(zip(path,path[1:]+path[:1]),edges))
  ratios=[]
  for (d,s),(e,f) in zip(zip(path,path[1:]+path[:1]),edges):
   a,b=chord[d][0]; cc,dd=chord[s][0]
   src,dst=(b,cc,e),(a,dd,f)
   shifts=tuple(t-z for z,t in zip(src,dst))
   A3=sum(z**3 for z in shifts);B3=3*sum(z*t*t for z,t in zip(src,shifts))
   assert A3!=0 and sum(P(z) for z in src)==sum(P(z) for z in dst)
   rho=-Fraction(B3,A3)-1
   ratios.append(min(rho,1-rho))
  assert len(set(ratios))==len(ratios)
  print('scores',path,'bridges',edges,'heat',tuple(Vc[d] for d in path),'secant representatives',ratios)
 print('N',N,'hot vertices, arcs (all, private), E6',len(F),(rawI,privateI),E6)
 return out
assert run(lambda x:x**3+6*x,44)
