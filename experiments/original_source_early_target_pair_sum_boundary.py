"""Integer identity/calibration for the target pair-sum divisor receiver."""
from itertools import product
from collections import defaultdict


def determinant(a):
    """Bareiss determinant over the integers."""
    a = [list(row) for row in a]
    n = len(a)
    den = sign = 1
    for j in range(n-1):
        piv = next((i for i in range(j,n) if a[i][j]),None)
        if piv is None:
            return 0
        if piv != j:
            a[piv], a[j] = a[j], a[piv]
            sign = -sign
        v = a[j][j]
        for i in range(j+1,n):
            for k in range(j+1,n):
                value = v*a[i][k] - a[i][j]*a[j][k]
                assert value % den == 0
                a[i][k] = value//den
        for i in range(j+1,n):
            a[i][j] = 0
        den = v
    return sign*a[-1][-1]


def resultant(a,b):
    """Coefficients in descending powers; fixed degrees at specialization."""
    m,n = len(a)-1,len(b)-1
    rows = []
    for i in range(n):
        rows.append([0]*i + a + [0]*(n-i-1))
    for i in range(m):
        rows.append([0]*i + b + [0]*(m-i-1))
    return determinant(rows)


def polynomial(a,t):
    ans=0
    for c in a:
        ans = ans*t+c
    return ans


def tabulate(A,g):
    scores={x:g(x) for x in A}
    C=defaultdict(list)
    for xywt in product(A,repeat=4):
        C[sum(scores[x] for x in xywt)].append(xywt)
    return C


def calibrate(A, kappa):
    g=lambda x:x**3+kappa*x
    S=tabulate(A,g)
    cells=sorted(S,key=lambda z:(-len(S[z]), z))[:72]
    z0=sum(map(g,(3,4,5,11)))
    if kappa==0:
        assert (3,4,5,11) in S[z0]
        if z0 not in cells:
            cells.append(z0)
    seen=defaultdict(int)
    for z in cells:
        for own in S[z][::max(1,len(S[z])//4)][:5]:
            a,b,c,d=own
            probes=(
                ("pair-root line", lambda U,w,t: w+U-a-b-c,
                 lambda t: [1,-a-b-c]),
                ("pair-root quadratic", lambda U,w,t: (w-a)**2-U,
                 lambda t: [1,-2*a,a*a]),
                ("vertical line", lambda U,w,t: (U-a-b)*(w-c),
                 lambda t: [-a-b,(a+b)*c]),
                ("two pair sums", lambda U,w,t: U+w+t-a-b-c-d,
                 lambda t: [1,t-a-b-c-d]),
                ("moving vertical sheet", lambda U,w,t: (U-t)*(w+t-2*U-c+d),
                 lambda t: [-t, -t*(t-c+d)]),
                ("two pairs through origin", lambda U,w,t: (c+d)*U-(a+b)*(w+t),
                 lambda t: [-a-b,-(a+b)*t]),
                ("nonseparable transverse", lambda U,w,t: (w-c)*(t-d)+(U-a-b),
                 lambda t: [t-d, -c*(t-d)-a-b]),
                ("exact exceptional score", lambda U,w,t: 7*(w-6)+U,
                 lambda t: [7,-42]),
            )
            for name,C,C0 in probes:
                def read(t):
                    return resultant(C0(t),[1,0,kappa,g(t)-z])
                vals={t:read(t) for t in A}
                assert any(read(t) for t in range(-15,16)),(name,own,z)
                for x,y,w,t in S[z]:
                    U=x+y
                    assert (g(x)+g(y))%U==0
                    if C(U,w,t):
                        continue
                    r=vals[t]
                    assert r%U==0,(name,own,(x,y,w,t),r)
                    if x not in own and y not in own and w not in own and t not in own:
                        seen["disjoint selected words"]+=1
                    seen[name]+=1
                    if r==0:
                        seen["literal exceptional resultant"]+=1
                    if name=="moving vertical sheet" and U==t:
                        seen["moving W-zero sheet"]+=1
                    if name=="vertical line" and U==a+b:
                        seen["true vertical line"]+=1
                    if name=="two pairs through origin":
                        V=w+t
                        assert ((a+b)*z)%U==0
                        assert 3*U*(x-y)**2+3*V*(w-t)**2==4*z-U**3-V**3-4*kappa*(U+V)
    assert seen["moving W-zero sheet"] and seen["true vertical line"]
    assert seen["disjoint selected words"]
    if not kappa:
        assert seen["literal exceptional resultant"]
        assert g(3)+g(4)+g(5)==g(6)
    print("kappa",kappa,"n",len(A),"true score sectors",len(cells),dict(seen))


if __name__=="__main__":
    assert resultant([1,-4],[1,0,0,-63])==1
    assert resultant([1,0,0,-63],[1,-4])==-1
    assert resultant([3],[1,0,0,-63])==27
    assert abs(resultant([0,3],[1,0,0,-63]))==27
    calibrate(tuple(range(1,23)),0)
    calibrate(tuple(range(4,25)),9)
    calibrate(tuple(range(5,27)),-8)
