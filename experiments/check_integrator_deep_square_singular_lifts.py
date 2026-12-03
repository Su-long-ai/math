from itertools import product

def count_solutions(kappa,q,s,y,K):
    Q=q*q
    S=s*s
    good=[]
    for k in range(-K,K+1):
        z=y+k*Q
        if (3*z*z+kappa)%s==0:
            continue
        for ell in range(-K,K+1):
            if ell==k:
                continue
            m=ell-k
            D=3*z*z+3*m*Q*z+m*m*Q*Q+kappa
            if (m*D)%S==0:
                good.append((k,ell))
    return good

tests=[
    (0,5,7,3,8),
    (1,5,7,4,8),
    (7,7,11,5,12),
    (-3,11,13,2,15),
]
for kappa,q,s,y,K in tests:
    sol=count_solutions(kappa,q,s,y,K)
    L=2*K+1
    assert len(sol) <= 8*(L+s)
print('deep-square non-equal scalar-attached escapes are linear in lift range on test fixtures')