"""Check cross-gap Bézout and quadratic elimination on exact signed blocks."""
from random import Random


def det(a):
    a = [row.copy() for row in a]
    n = len(a)
    d, sign = 1, 1
    for j in range(n - 1):
        k = next((k for k in range(j, n) if a[k][j]), None)
        if k is None:
            return 0
        if j != k:
            a[j], a[k] = a[k], a[j]
            sign *= -1
        pivot = a[j][j]
        for k in range(j+1,n):
            for l in range(j+1,n):
                value = a[k][l]*pivot-a[k][j]*a[j][l]
                assert value % d == 0
                a[k][l] = value//d
        for k in range(j+1,n):
            a[k][j] = 0
        d = pivot
    return sign*a[-1][-1]


def resultant(f,g):
    m,n = len(f)-1,len(g)-1
    a = [[0]*(m+n) for _ in range(m+n)]
    for i in range(n):
        a[i][i:i+m+1] = f
    for i in range(m):
        a[n+i][i:i+n+1] = g
    return det(a)


def check(x,y,z,u,v,rs,rt,w,coef):
    a,b,c,d = coef
    P = lambda z: ((a*z+b)*z+c)*z+d
    h = x-z
    K=(v-u)
    Kp=(w-rs)*(w-rt)
    assert K and Kp and h
    # W encoded by the signed equality; it serves as the known anchor scalar.
    W=P(y)-P(x)+P(z)
    RB = K*h*(x-u)*(v-z)
    RBp = Kp*(y-rs)*(y-rt)
    D = RB-RBp
    f = [a,b,c,d-W]
    g = [Kp,-Kp*(rs+rt),D+Kp*rs*rt]
    S = resultant(f,g)
    assert S % h == 0
    if not S:
        return False
    zcoeff=K*h*(3*a*(v+u)+2*b)
    if not zcoeff:
        return False
    const=3*a*K*h*(h-u)*v+K*(a*h**3+b*h*h+c*h)
    f_y=P(y)-W
    g_y=D+Kp*(y-rs)*(y-rt)
    assert (3*a*g_y+K*f_y-const)//zcoeff == z
    assert (3*a*g_y+K*f_y-const)%zcoeff == 0
    return True


def main():
    rng = Random(1979)
    completed=0
    for _ in range(100):
        roots=rng.sample(range(1,3000),8)
        coeffs = (rng.choice((-3,-1,1,2,5)),
                  rng.randrange(-50,50),rng.randrange(-50,50),rng.randrange(-500,500))
        completed+=check(*roots,coeffs)
    assert completed >= 90
    print(f"{completed} exact cubic cross-gap Bézout and quadratic eliminations PASS")


if __name__=="__main__":
    main()
