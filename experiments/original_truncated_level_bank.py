"""Finite discrete analogue of the truncated positive level-bank mean."""
from cmath import exp
from math import tau


def phase(a,q):
    return exp(1j*tau*(a%q)/q)


P,C0,J=4,13,7
D=P*C0
N=D*J
A=(1,2,4,5,9,11,17,23,31)
scores=[x**3-2*x for x in A]
amplitudes=[abs(sum(phase(i*s,N) for s in scores)) for i in range(N)]
V=2.5
g0=[v**8 if V<=v<2*V else 0.0 for v in amplitudes]
assert any(g0) and any(x==0 for x in g0)
R=38
kernel=[abs(sum(phase(i*j,N) for j in range(R)))**2/R for i in range(N)]
assert abs(sum(kernel)/N-1)<1e-10
g=[sum(g0[(i-j)%N]*kernel[j] for j in range(N))/N for i in range(N)]
T=sum(g)/N
assert abs(T-sum(g0)/N)<1e-8*T
assert all(x>=0 for x in g)
assert sum(x*x for x in g)<=sum(x*x for x in g0)*(1+1e-12)
ghat=[sum(g[i]*phase(-h*i,N) for i in range(N))/N for h in range(N)]


def average(m,i):
    return sum(g[(i+a*(N//m))%N] for a in range(m))/m


for m in (C0,D):
    left=sum(average(m,i)**2 for i in range(N))/N
    right=sum(abs(ghat[h])**2 for h in range(0,N,m))
    assert abs(left-right)<1e-8*max(1,left)
coarse_square=sum(average(C0,i)**2 for i in range(N))/N
good_centers=0
for i in range(N):
    by_digit=[average(C0,i+b*(N//D)) for b in range(P)]
    fine=average(D,i)
    assert abs(fine-sum(by_digit)/P)<1e-9*max(1,fine)
    if fine>=T/2 and sum(x*x for x in by_digit)<=8*P*coarse_square:
        good_centers+=1
assert good_centers
print("PASS: literal cubic Fourier truncation, exact grid Parseval and common-center coarse control",
      len(A),T,good_centers)


def joint_shift_uniform_check():
    # Finite genuine levels on the same cubic sample: discrete Jensen/Cauchy.
    A=[v**4 if 2.0<=v<4.5 else 0.0 for v in amplitudes]
    B=[v**4 if 2.9<=v<6.0 else 0.0 for v in amplitudes]
    smooth=lambda U:[sum(U[(i-j)%N]*kernel[j] for j in range(N))/N
                     for i in range(N)]
    ar,br=smooth(A),smooth(B)
    ast,bst=smooth([v*v for v in A]),smooth([v*v for v in B])
    def avg(U,i,m=C0):
        return sum(U[(i+a*(N//m))%N] for a in range(m))/m
    ats=[avg(ast,i) for i in range(N)]
    bts=[avg(bst,i) for i in range(N)]
    bound=(sum(x*x for x in ats)*sum(x*x for x in bts))**.5
    for d in (0,3,8,29,71,N-1):
        gd=[ar[i]*br[(i+d)%N] for i in range(N)]
        vals=[avg(gd,i) for i in range(N)]
        assert all(v*v<=ats[i]*bts[(i+d)%N]+1e-7*max(1,v*v)
                   for i,v in enumerate(vals))
        assert sum(v*v for v in vals)<=1.0000000001*bound
        for start in (0,1,5,101):
            def bs(i):
                return sorted(avg(gd,(i+b*(N//D))%N) for b in range(P))
            old,new=bs(start),bs((start+N//D)%N)
            assert all(abs(x-y)<1e-8*max(1,abs(x)) for x,y in zip(old,new))
    return 6

print("PASS: uniform actual mixed phase bound and common-center fine-tooth invariance",
      joint_shift_uniform_check())


def support_and_strip():
    # Circular analogue uses a raw sample whose score diameter is below N.
    roots=(1,2,3,4,6,7)
    S=[x**3-2*x for x in roots]
    assert max(S)-min(S)<N
    def ft(v):
        return [sum(z*phase(-j*k,N) for j,z in enumerate(v))/N for k in range(N)]
    F=[sum(phase(t*s,N) for s in S) for t in range(N)]
    E={t for t,z in enumerate(F) if abs(z)>=2.4 and abs(F[(t+9)%N])>=1.4}
    G=[abs(z*F[(t+9)%N])**2*phase(t*t,N) if t in E else 0j
       for t,z in enumerate(F)]
    G3=[z/F[t] if t in E else 0j for t,z in enumerate(G)]
    nrm=lambda a: sum(abs(z)**2 for z in a)
    g,h=ft(G),ft(G3)
    assert nrm(h)*2.4**2 <= nrm(g)*(1+1e-10)
    assert all(abs(a-sum(h[(j-s)%N] for s in S))<1e-8 for j,a in enumerate(g))
    B=[(13*i+5)%N for i in range(11)]
    mu=[sum(phase(-t*k,N) for t in B)/len(B) for k in range(N)]
    C={j for j,r in enumerate(mu) if abs(r)>=.95}
    cap=max(sum((j+s)%N in C for s in S) for j in range(N))
    low=sum(abs(g[j])**2 for j in C)
    assert low <= len(S)*cap*nrm(h)*(1+1e-10)
    assert sum(abs(mu[j]*g[j])**2 for j in range(N))<=low+.95**2*(nrm(g)-low)+1e-9
    for tau0 in range(J):
        graph={}
        for i in range(D):
            if tau0+i*J in E:
                graph.setdefault(i%P,i)
        total=0
        for k in range(P):
            mapping={a:graph[(b+k)%P] for b,a in graph.items() if (b+k)%P in graph}
            assert len(mapping)==len(set(mapping.values()))
            for a,ap in mapping.items():
                assert (ap-a)%P==k and tau0+ap*J in E and tau0+a*J in E
            total+=len(mapping)
        assert total==len(graph)**2
    print('PASS: same-shift stripped Fourier identity, translated cap and partial permutations',
          len(E),len(C),cap)

support_and_strip()
