"""Exact potential recovery and mixed tensors on a true prime-square grid."""
from collections import defaultdict, deque

q,s=29,31
pitches=(q*q,s*s)
base=3763
slot={(0,0),(0,1),(1,0),(1,1),(1,2),(2,2),(2,3),(3,1),(3,3)}
val=lambda i,j:base+s*s*i+q*q*j
actual=[val(i,j) for i,j in slot]
M=max(actual)
assert len(actual)==len(set(actual))
graph=defaultdict(dict)
for x in actual:
    a,b=(0,x%(q*q)),(1,x%(s*s))
    assert b not in graph[a]
    graph[a][b]=graph[b][a]=x
origin=next(v for v in graph if v[0]==0)
z={origin:0}
distance={origin:0}
queue=deque([origin])
while queue:
    u=queue.popleft()
    for v,x in graph[u].items():
        if v not in z:
            z[v]=x-z[u]
            distance[v]=distance[u]+1
            queue.append(v)
        else:
            assert z[u]+z[v]==x
assert len(z)==len(graph)
assert (2*max(distance.values())+2)*M < (q*s)**2
t=next(z[v] for v in z if v[0]==1)
assert all(z[v]%(s*s)==0 for v in z if v[0]==0)
assert all((z[v]-t)%(q*q)==0 for v in z if v[0]==1)
assert {(z[a]+z[b]) for a in graph if a[0]==0 for b in graph[a]}==set(actual)

for walk in (
    [(0,0),(0,1),(1,1),(1,0)],
    [(1,1),(1,2),(2,2),(2,3),(3,3),(3,1)],
):
    assert set(walk)<=slot
    eps=[1,-1]*(len(walk)//2)
    assert sum(c*val(*a) for c,a in zip(eps,walk))==0
    s11=sum(c*i*j for c,(i,j) in zip(eps,walk))
    s21=sum(c*i*i*j for c,(i,j) in zip(eps,walk))
    s12=sum(c*i*j*j for c,(i,j) in zip(eps,walk))
    defect=sum(c*(val(*a)**3-5*val(*a)) for c,a in zip(eps,walk))
    assert defect==3*q*q*s*s*(2*base*s11+s*s*s21+q*q*s12)
    if len(walk)==4:
        assert defect != 0
print('Real q²/s² grid potentials, bounded cycles, and cubic mixed tensors pass.')
