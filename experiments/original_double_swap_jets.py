"""Split four-source double swap. No external packages."""
from collections import defaultdict, Counter
from itertools import combinations, product
from original_source_curve_jet import add, scale, mul, powers, section, cube_sum
from original_adjacent_source_jet import lin, dot


def swap(x):
    return (x[1],x[0],x[3],x[2])


def scalevec(z,s,p):
    return tuple((t*s)%p for t in z)


def swapped(v,p):
    return scalevec(swap(v),pow(v[1],-1,p),p)


def solve(A,b,p):
    a=[list(row)+[v] for row,v in zip(A,b)]
    n=len(a)
    for i in range(n):
        j=next((k for k in range(i,n) if a[k][i]%p),None)
        if j is None:
            return
        a[i],a[j]=a[j],a[i]
        a[i]=scalevec(a[i],pow(a[i][i],-1,p),p)
        for j in range(n):
            if i!=j:
                t=a[j][i]
                a[j]=tuple((x-t*y)%p for x,y in zip(a[j],a[i]))
    return tuple(row[-1] for row in a)


def split(p):
    roots=defaultdict(list)
    for z in range(1,p):
        roots[z**3%p].append(z)
    dic=defaultdict(list)
    for y in range(1,p):
        u=(1-y**4)%p
        if not u:
            continue
        inv=pow(u,-1,p)
        for a in range(1,p):
            for b in roots[(-1-y**3-a**3)%p]:
                A=(a*a-b*b*y*y)*inv%p
                B=(b*b-a*a*y*y)*inv%p
                if A*B and (A+B)%p and (A-B)%p:
                    dic[A,B].append((1,y,a,b))
    for (a,b),vs in sorted(dic.items()):
        if len(vs)!=10:
            continue
        anti=[(1,-1,z,-z) for z in range(1,p) if (z*z-a-b)%p==0]
        if len(anti)!=2:
            continue
        if any((v[2]-v[3])%p==0 or
               ((1+v[1])**3+(v[2]+v[3])**3)%p==0 for v in vs):
            continue
        for h in range(2,12):
            P=((-a-h*b)%p,(-b-h*a)%p,1,h)
            if not all(P) or (P[0]-P[1])%p==0:
                continue
            if any((P[i]*swap(P)[j]-P[j]*swap(P)[i])%p==0
                   for i,j in combinations(range(4),2)):
                continue
            yield P,vs,anti


def jet(P,c,v,p):
    v2=[x*x for x in v]
    assert sum(x**3 for x in v)%p==0
    assert dot(P,v2)%p==dot(swap(P),v2)%p==0
    l=dot([x*x+c for x in P],v)%p
    m=dot([x*x+c for x in swap(P)],v)%p
    if not l*m:
        return
    A=[v2,[2*x*y for x,y in zip(P,v)],
       [2*x*y for x,y in zip(swap(P),v)],(1,0,0,0)]
    a=solve(A,[0,l,0,0],p)
    b=solve(A,[0,0,m,0],p)
    if a and b:
        return a,b


def good(P,c,vs,anti,p):
    J={v:jet(P,c,v,p) for v in vs+anti}
    if not all(J.values()):
        return
    for v in vs:
        w=swapped(v,p)
        a=v[2]+v[3]
        b=-(1+v[1])
        q=[a,a,b,b]
        # On a component supported on v,swapped(v), and the anti pair
        # the linear form q has no pole. Its tangential values must agree.
        l1,l2=[dot(q,B)%p for B in J[v]]
        m1,m2=[dot(q,B)%p for B in J[w]]
        assert (l1,l2)==(m2,m1)
        if l1==l2:
            return
        for u in anti:
            j1,j2=[dot(q,B)%p for B in J[u]]
            if (l1+l2-j1-j2)%p==0:
                return
    return J


def G(v,B,Z,p):
    def readings(Z):
        N=lin([w*w for w in v],Z)
        D=lin(v,[mul(z,z) for z in Z])
        J=lin([x*y for x,y in zip(v,B)],Z)
        E=lin(B,[mul(z,z) for z in Z])
        return mul(N,D),add(scale(mul(D,J),2),scale(mul(N,E),-1))
    r,s=readings(Z)
    u,t=readings(swap(Z))
    return {a:b%p for a,b in add(mul(r,t),scale(mul(s,u),-1)).items()}


def insert(B,row,p):
    row=[x%p for x in row]
    for i in range(len(row)):
        a=row[i]
        if not a:
            continue
        if i not in B:
            B[i]=scalevec(row,pow(a,-1,p),p)
            return True
        row=[(x-a*y)%p for x,y in zip(row,B[i])]
    return False


def quotient(h,p):
    Z=section(h)
    F=cube_sum(Z)
    index={m:j for j,m in enumerate(powers(13))}
    def mult(A,d):
        for i,j,k in powers(13-d):
            out=[0]*105
            for (x,y,z),a in A.items():
                out[index[x+i,y+j,z+k]]=a%p
            yield out
    piv={}
    for row in mult(F,3):
        assert insert(piv,row,p)
    free=[j for j in range(105) if j not in piv]
    assert len(free)==39
    def columns(A):
        assert all(sum(k)==6 for k in A)
        out=[]
        for row in mult(A,6):
            for j,B in sorted(piv.items()):
                a=row[j]
                if a:
                    row=[(x-a*y)%p for x,y in zip(row,B)]
            out.append([row[j] for j in free])
        return out
    return Z,columns


def uniform(A,B,p,rank=37):
    # Choose rank rows with a pivot minor at [1:0], then row- and
    # column-normalize the pencil to [I+tH | tC].
    r=len(A); n=len(A[0]); assert r==39 and n==72
    piv={}
    for a,b in zip(A,B):
        z=list(a)+list(b)
        for j,row in piv.items():
            d=z[j]
            if d:
                z=[(x-d*y)%p for x,y in zip(z,row)]
        j=next((k for k in range(n) if z[k]),None)
        if j is not None:
            z=scalevec(z,pow(z[j],-1,p),p)
            for i in piv:
                d=piv[i][j]
                if d:
                    piv[i]=[(x-d*y)%p for x,y in zip(piv[i],z)]
            piv[j]=z
        if len(piv)==rank:
            break
    if len(piv)<rank:
        return False
    ind=list(piv)
    assert all(piv[i][j]==int(i==j) for i in ind for j in ind)
    H=[[piv[i][n+j] for j in ind] for i in ind]
    free=[j for j in range(n) if j not in piv]
    span={}
    queue=[]
    for j in free:
        a=[piv[i][j] for i in ind]
        b=[piv[i][n+j] for i in ind]
        v=[(x-dot(row,a))%p for x,row in zip(b,H)]
        if insert(span,v,p):
            queue.append(v)
    while queue and len(span)<rank:
        v=queue.pop()
        w=[dot(row,v)%p for row in H]
        if insert(span,w,p):
            queue.append(w)
    return len(span)==rank


def check(P,c,vs,anti,p,J):
    req={(i,j) for i,j in combinations(range(10),2) if swapped(vs[i],p)!=vs[j]}
    assert len(req)==40
    hits=Counter()
    for h in [(2,3,5)]:
        Z,cols=quotient(h,p)
        jets=[[cols(G(v,B,Z,p)) for B in J[v]] for v in vs]
        for i,j in list(sorted(req)):
            A,B=[list(zip(*(jets[i][k]+jets[j][k]))) for k in (0,1)]
            if uniform(A,B,p):
                req.remove((i,j))
                hits[h]+=1
        if not req:
            break
    print("CERT",p,c,P,vs,anti,"hits",dict(hits),"missing",sorted(req),flush=True)
    return not req


def fixed(c):
    p=227
    P,vs,anti=next((P,v,w) for P,v,w in split(p) if P==(34,54,1,2))
    J=good(P,c,vs,anti,p)
    assert J and check(P,c,vs,anti,p,J)


def physical(n,c):
    rows=defaultdict(list)
    for P in product(range(1,n+1),repeat=4):
        rows[sum(x**3+3*c*x for x in P)].append(P)
    T=defined=eight=0
    for D,members in rows.items():
        T+=len(members)**2
        for P in members:
            for Y in members:
                good=True
                for Z in (P,swap(P)):
                    l=sum((x*x+c)*(y-x) for x,y in zip(Z,Y))
                    q=sum(x*y*y-(x*x-c)*y-c*x for x,y in zip(Z,Y))
                    assert -3*q==sum((y-x)**3 for x,y in zip(Z,Y))
                    good=good and l!=0
                if good:
                    defined+=1
                    eight+=int(len(set(P+Y))==8)
    assert T>=defined>=eight>0
    print("PASS actual double",n,c,"T,n5,defined,eight",T,n**5,defined,eight)


def anti_identity(c):
    # Work modulo a prime only in this finite identity check; the proof
    # uses true affine equalities. Exercise k != 0,1 explicitly.
    p=31
    count=0
    for P in [(1,2,3,5),(2,4,6,10),(4,1,8,6)]:
        D=sum(x**3+3*c*x for x in P)
        for k in range(1,p):
            for a,b in product(range(p),repeat=2):
                Y=(a,k*(P[0]+P[1])-a,b,k*(P[2]+P[3])-b)
                if (sum(x**3+3*c*x for x in Y)-D)%p:
                    continue
                l=sum((x*x+c)*(y-x) for x,y in zip(P,Y))
                q=sum(x*y*y-(x*x-c)*y-c*x for x,y in zip(P,Y))
                assert (12*k*(q-(k-1)*l)-4*D*(1-k)**3)%p==0
                count+=int(k!=1 and D%p!=0)
    assert count
    print("PASS anti identity",c,count,flush=True)


if __name__=="__main__":
    for c in (0,1):
        fixed(c)
        anti_identity(c)
        physical(12,c)
    print("PASS uniform opposite-pair tangents")
