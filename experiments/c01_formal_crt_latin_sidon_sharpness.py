#!/usr/bin/env python3
"""Regression for the formal synchronized CRT Latin-Sidon sharpness model."""

def check(p,q,c,d):
    assert p != q
    # choose H with q*H == c-d (mod p)
    invq=pow(q,-1,p)
    H=((c-d)*invq)%p
    if H==0:
        H=p
    h=q*H
    a=c

    S=[a+p*j+p*q*(2**j) for j in range(q)]
    Sp=[x-h for x in S]

    assert all(x%p==c%p for x in S)
    assert all(x%p==d%p for x in Sp)
    assert all(S[j]-Sp[j]==h for j in range(q))
    assert len({x%q for x in S})==q
    assert all(S[j]%q==Sp[j]%q for j in range(q))

    # Oriented nonzero exact differences are unique.
    seen={}
    for i in range(q):
        for j in range(q):
            if i==j:
                continue
            D=S[i]-S[j]
            assert D not in seen, (D,seen[D],(i,j))
            seen[D]=(i,j)

    energy=q*q + q*(q-1)
    assert energy==2*q*q-q

    # Formal G_q labels restricted to the additive subgroup F_q x {1}.
    # For every additive shift t, i-j=t mod q is a perfect matching,
    # and its literal exact differences are all distinct.
    for t in range(1,q):
        edges=[]
        diffs=set()
        for j in range(q):
            i=(j+t)%q
            edges.append((i,j))
            diffs.add(S[i]-S[j])
        assert len(edges)==q
        assert len(diffs)==q

    return dict(p=p,q=q,h=h,K=q,energy=energy)

def main():
    out=[
        check(101,7,3,17),
        check(103,11,5,29),
        check(107,13,9,41),
    ]
    for row in out:
        print(row)
    print("formal_crt_latin_sidon_sharpness=PASS")

if __name__=="__main__":
    main()
