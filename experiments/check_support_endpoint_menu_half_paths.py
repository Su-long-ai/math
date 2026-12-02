#!/usr/bin/env python3
from fractions import Fraction as F
from itertools import combinations

def eye(n):
    return [[F(i==j) for j in range(n)] for i in range(n)]
def mul(A,B):
    return [[sum(a*b for a,b in zip(row,c)) for c in zip(*B)] for row in A]
def T(A):
    return list(map(list,zip(*A)))
def power(A,j):
    B=eye(len(A))
    for _ in range(j): B=mul(B,A)
    return B
def trace(A):
    return sum(row[i] for i,row in enumerate(A))
def norm2(A):
    return sum(a*a for row in A for a in row)
def maxrow(A):
    return max(map(sum,A))
def cap(A):
    return max(maxrow(A),maxrow(T(A)))
def sum_mats(mats):
    return [[sum(r) for r in zip(*rows)] for rows in zip(*mats)]
def edge_masks(A):
    n=len(A)
    # Each edge token receives two simultaneous, possibly overlapping labels.
    return [[[A[i][j]*int(r in ((i+j)%5,(i*j+1)%5)) for j in range(n)]
             for i in range(n)] for r in range(5)]
def inner_masks(A,B):
    # Overlapping literal anchor labels, each vertex appears in at most two masks.
    n=len(A)
    return [mul(mul(A,[[F(i==j and r in (i%4,(i+1)%4))
                        for j in range(n)] for i in range(n)]),B)
            for r in range(4)]
def left_end_right(A,B,start,length):
    P=eye(len(A)); xs=(A,B)
    for j in range(length): P=mul(P,xs[(start+j)%2])
    return P
def actual_menu_bound(P,terms,L,bound2):
    n=len(P); seen=0; menus=set()
    for x in range(n):
        for y in range(n):
            # An adversarial menu after the pair is revealed, not a fixed palette.
            take=tuple(sorted(range(len(terms)),
                              key=lambda r:(terms[r][x][y],(r+x+2*y) % len(terms)),
                              reverse=True)[:L])
            menus.add(take)
            seen+=P[x][y]*sum(terms[r][x][y] for r in take)
    assert seen*seen <= bound2
    return menus

N,k,L=6,6,2
A=[[F(i!=j and (i+j)%5 not in (0,)) for j in range(N)] for i in range(N)]
ordinary=0; colors=set()
for l,ms in [(1,edge_masks(A)),(2,inner_masks(A,A))]:
    D=max(map(cap,ms)); V=cap(sum_mats(ms))
    for a in range(k-l+1):
        b=k-l-a
        terms=[mul(mul(power(A,a),B),power(A,b)) for B in ms]
        assert sum(map(norm2,terms)) <= D*V*trace(power(A,2*(a+b)))
        colors |= actual_menu_bound(power(A,k),terms,L,
                           L*trace(power(A,2*k))*D*V*trace(power(A,2*(a+b))))
        ordinary+=1
assert len(colors)>1

P=[[F(x,10) for x in r] for r in ((3,1,2,0),(1,4,1,1),(2,1,4,1),(0,1,1,5))]
Q=[[F(x,10) for x in r] for r in ((4,0,1,1),(0,5,1,1),(1,1,4,1),(1,1,1,4))]
assert mul(P,Q)!=mul(Q,P)
for X in (P,Q):
    assert X==T(X) and maxrow(X)<=1
    assert all(X[i][i]>=sum(X[i])-X[i][i] for i in range(len(X)))
U=mul(P,Q); alt=0
for c in (0,1):
    for l in (1,2):
        for a in range(k-l+1):
            b=k-l-a
            X,Y=(P,Q) if (c+a)%2==0 else (Q,P)
            ms=edge_masks(X) if l==1 else inner_masks(X,Y)
            D=max(map(cap,ms)); V=cap(sum_mats(ms))
            A0=left_end_right(P,Q,c,a)
            A1=left_end_right(P,Q,c+a+l,b)
            terms=[mul(mul(A0,B),A1) for B in ms]
            e=max(a-1,0)+max(b-1,0)
            assert sum(map(norm2,terms))<=D*V*trace(power(U,e))
            R=T(left_end_right(P,Q,c+k,k))
            assert norm2(R)<=trace(power(U,k-1))
            actual_menu_bound(R,terms,L,L*D*V*trace(power(U,e))*trace(power(U,k-1)))
            alt+=1

# A true pure-cubic pair of physical endpoints with three whole two-edge halves.
# Roles and stored levels agree; different halves do not meet anywhere except their hubs.
p,t,hub=131,-8253,(9,16)
bank=(((9,12,23,17),(16,12,22,3)),
      ((9,21,4,7),(16,21,18,14)),
      ((9,37,41,48),(16,37,10,34)))
allroots=set(hub)
for pair in bank:
    roots=set(q for e in pair for q in e)
    assert len(roots)==7 and roots&allroots==set(hub)
    allroots |= roots
    assert pair[0][0]==hub[0] and pair[1][0]==hub[1] and pair[0][1]==pair[1][1]
    for x,y,z,w in pair:
        assert x**3-y**3-z**3+w**3==t
assert len(allroots)==17 and len({x**3%p for x in allroots})==17 and t%p==0
assert len({(x**3-y**3)%p for pair in bank for x,y,z,w in pair})==6
for A,B in combinations(bank,2):
    r=lambda e:(e[1],e[0],e[3],e[2])
    cyc=(A[0],r(A[1]),B[1],r(B[0]))
    assert all(cyc[i][1]==cyc[(i+1)%4][0] for i in range(4))
    assert len(set(q for e in cyc for q in e))==12
    assert [x**3-y**3-z**3+w**3 for x,y,z,w in cyc]==[t,-t,t,-t]
print("ok:",ordinary,"ordinary and",alt,"weighted alternating endpoint-menu tests;",
      "3 private actual half-arcs and 3 switched integer cycles with common p,t")
