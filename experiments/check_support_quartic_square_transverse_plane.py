from itertools import product


def rank(rows, p):
    A = [[x%p for x in row] for row in rows]
    r = 0
    for c in range(len(A[0])):
        a = next((i for i in range(r,len(A)) if A[i][c]),None)
        if a is None:
            continue
        A[r], A[a] = A[a], A[r]
        j = pow(A[r][c],-1,p)
        A[r] = [(x*j)%p for x in A[r]]
        for i in range(r+1,len(A)):
            z = A[i][c]
            A[i] = [(x-z*y)%p for x,y in zip(A[i],A[r])]
        r += 1
        if r == len(A):
            break
    return r


def points(p):
    for lead in range(4):
        for coords in product(range(p),repeat=3-lead):
            yield (0,)*lead+(1,)+coords


def test_contacts(p):
    F = [x for x in points(p) if sum(a**3 for a in x)%p==0]
    D = [[x for x in F if x[i]==0] for i in range(4)]
    passed = shared = 0
    for L in points(p):
        if L[0]==L[3]==0:
            continue
        triads = [[x for x in D[j] if sum(a*b for a,b in zip(L,x))%p==0] for j in (1,2)]
        if any(len(T)!=3 or any(x[0]==0 for x in T) for T in triads):
            continue
        M = [[x[a]*x[b] for a in range(4) for b in range(a,4)] for T in triads for x in T]
        assert rank(M,p)==5
        passed+=1
        shared += bool(set(triads[0])&set(triads[1]))
    return passed,shared


if __name__=='__main__':
    q=[test_contacts(p) for p in (7,13,19,31)]
    assert any(s for _,s in q)
    print(f'PASS: {sum(s for s,_ in q)} actual transverse split planes, {sum(s for _,s in q)} shared-triad fixtures')
