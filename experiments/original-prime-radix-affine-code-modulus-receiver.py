from itertools import product


def mul(A,B):
    R=[0]*(len(A)+len(B)-1)
    for i,a in enumerate(A):
        for j,b in enumerate(B):
            R[i+j]+=a*b
    return R


def rem(A,B):
    A=list(A)
    assert B[-1]==1
    for i in range(len(A)-1,len(B)-2,-1):
        t=A[i]
        for j,b in enumerate(B):
            A[i-len(B)+1+j]-=t*b
        assert A[i]==0
    return (A+[0]*(len(B)-1))[:len(B)-1]


def rank(rows,p):
    M=[list(row) for row in rows]
    j=0
    for i in range(len(M[0])):
        v=next((t for t in range(j,len(M)) if M[t][i]%p),None)
        if v is None:
            continue
        M[j],M[v]=M[v],M[j]
        a=pow(M[j][i]%p,-1,p)
        M[j]=[a*x%p for x in M[j]]
        for t in range(j+1,len(M)):
            b=M[t][i]
            M[t]=[(x-b*y)%p for x,y in zip(M[t],M[j])]
        j+=1
        if j==len(M):
            break
    return j


def ev(a,q):
    n=0
    for z in reversed(a):
        n=n*q+z
    return n


def run():
    q,k,j,R=1009,5,3,19
    pivots=[0,2,5,6,10,12,16,18]
    V=[]
    for i,a in enumerate(pivots):
        v=[0]*R
        v[a]=1
        if 1<=a<15:
            v[a-1]=i+2
        if 4<=a<15:
            v[a-4]=3*i+1
        if a>=16:
            v[a-1]=i+2
        V.append(v)
    assert rank(V,q)==len(V)
    assert rank([rem(t,[0]*(3*k)+[1]) for t in V],q)<len(V)
    for cs in product(range(7),repeat=j):
        g=list(cs)+[0]*(k-j)+[1]
        g3=mul(mul(g,g),g)
        if rank([rem(t,g3) for t in V],q)==len(V):
            break
    else:
        raise AssertionError("small-grid g missing")
    d=ev(g,q)
    for b in (-3,-1,0,1,2,5):
        # Carry the top monomial into the previous coefficient at the actual radix.
        base_r=g3[:-1]
        base_r[-1]+=q
        T=[b*a for a in base_r]+[0]*(R-len(base_r))
        # Modify the actual polynomial without changing its physical evaluation.
        T[:4]=[a+c for a,c in zip(T[:4],[q,2*q-1,-q-2,1])]
        assert ev(T,q)==b*d**3
        U=rem(T,g3)
        S=[a-b*c for a,c in zip(U+[0],g3)]
        assert ev(S,q)==0
        carry=0
        for a,u,c in zip(S,U+[0],g3):
            assert (a+carry)%q==0
            assert u%q==(b*c-carry)%q
            carry=(a+carry)//q
        assert carry==0
    print("non-coordinate digit code, full remainder rank, signed carry reconstruction",len(V),q,g)


if __name__=="__main__":
    run()
