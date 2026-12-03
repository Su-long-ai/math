from fractions import Fraction
import math

DIM = 6
N = 17
R = 595077871104
C2 = 2447046271655496000
C1 = 531322718689246773312
C0 = -22623767861041715487209

class Dual:
    __slots__ = ("v", "g")
    def __init__(self, v, g=None):
        self.v = v if isinstance(v, Fraction) else Fraction(v)
        self.g = list(g) if g is not None else [Fraction(0)] * DIM
    def __add__(self, other):
        other = dual(other)
        return Dual(self.v + other.v, [a+b for a,b in zip(self.g, other.g)])
    __radd__ = __add__
    def __neg__(self):
        return Dual(-self.v, [-x for x in self.g])
    def __sub__(self, other):
        return self + (-dual(other))
    def __rsub__(self, other):
        return dual(other) - self
    def __mul__(self, other):
        other = dual(other)
        return Dual(self.v * other.v,
                    [a*other.v + self.v*b for a,b in zip(self.g, other.g)])
    __rmul__ = __mul__
    def inv(self):
        return Dual(1/self.v, [-a/(self.v*self.v) for a in self.g])
    def __truediv__(self, other):
        return self * dual(other).inv()
    def __rtruediv__(self, other):
        return dual(other) / self
    def __pow__(self, n):
        if n == 0:
            return Dual(1)
        if n < 0:
            return (self.inv()) ** (-n)
        out, base = Dual(1), self
        while n:
            if n & 1:
                out = out * base
            base = base * base
            n //= 2
        return out

def dual(x):
    return x if isinstance(x, Dual) else Dual(x)

def basis(value, i):
    g = [Fraction(0)] * DIM
    g[i] = Fraction(1)
    return Dual(value, g)

def edge_coeffs(B, L, K, Dc):
    alpha = B + 1
    A1 = (L + alpha)**2 - L**2 - 1
    A2 = (L + alpha)**3 - L**3 - 1
    ds = {}
    for m in range(2, N+1):
        e = 2-m
        known = Dual(0)
        items = list(ds.items())
        for i, di in items:
            for j, dj in items:
                for k, dk in items:
                    if -(i+j+k) == e:
                        known += A2 * di * dj * dk
        for i, di in items:
            for j, dj in items:
                if 1-i-j == e:
                    known += 3 * A1 * di * dj
        for i, di in items:
            if -i == e:
                known += 3 * B * Dc * di
        rhs = Dual(3*K) if e == 0 else Dual(0)
        ds[m] = (rhs-known)/(3*B)
    return ds

def poly_mul(a, b, maxdeg):
    out = {}
    for i, ai in a.items():
        for j, bj in b.items():
            if i+j <= maxdeg:
                out[i+j] = out.get(i+j, Dual(0)) + ai*bj
    return out

def neg_binom(m, k):
    return Fraction(((-1)**k) * math.comb(m+k-1, k))

def compose_edge(current, ds):
    out = dict(current)
    u = {e+1:c for e,c in current.items()}
    for m, dm in ds.items():
        series = {0:Dual(1)}
        upow = {0:Dual(1)}
        for k in range(1, (N-m)//3 + 2):
            upow = poly_mul(upow, u, N-m)
            if not upow:
                break
            coeff = neg_binom(m, k)
            for e, v in upow.items():
                if e <= N-m:
                    series[e] = series.get(e, Dual(0)) + coeff*v
        for e, v in series.items():
            if m+e <= N:
                out[m+e] = out.get(m+e, Dual(0)) + dm*v
    return out

def det_fraction(M):
    A = [row[:] for row in M]
    det = Fraction(1)
    n = len(A)
    for i in range(n):
        pivot = next((r for r in range(i,n) if A[r][i]), None)
        if pivot is None:
            return Fraction(0)
        if pivot != i:
            A[i], A[pivot] = A[pivot], A[i]
            det = -det
        p = A[i][i]
        det *= p
        for j in range(i+1,n):
            A[i][j] /= p
        A[i][i] = Fraction(1)
        for r in range(i+1,n):
            q = A[r][i]
            if q:
                for j in range(i+1,n):
                    A[r][j] -= q*A[i][j]
                A[r][i] = 0
    return det

def jacdet(signs, Dc, Kabs=1):
    BL = [
        (basis(1,0), basis(1,1)),
        (basis(2,2), basis(1,3)),
        (basis(3,4), basis(1,5)),
    ]
    current = {}
    for i, (B,L) in enumerate(BL):
        ds = edge_coeffs(B, L, Fraction(signs[i]*Kabs), Fraction(Dc))
        current = compose_edge(current, ds)
    exps = (2,5,8,11,14,17)
    J = [[current[e].g[j] for j in range(DIM)] for e in exps]
    return det_fraction(J)

def formula(Dc, Kabs=1):
    return Fraction(
        Kabs**17 * (
            C2*Dc**6 + C1*Dc**3*Kabs**2 + C0*Kabs**4
        ),
        R,
    )

def main():
    for Dc in range(31):
        assert jacdet((1,-1,1), Dc) == formula(Dc)
        assert jacdet((-1,1,-1), Dc) == -formula(Dc)
    for Dc in (-5,-2,-1,31,37):
        assert jacdet((1,-1,1), Dc) == formula(Dc)
        assert jacdet((-1,1,-1), Dc) == -formula(Dc)
    for Kabs in (2,3):
        for Dc in (0,1,2,5):
            assert jacdet((1,-1,1), Dc, Kabs) == formula(Dc, Kabs)
            assert jacdet((-1,1,-1), Dc, Kabs) == -formula(Dc, Kabs)

    disc = C1*C1 - 4*C2*C0
    expected = (
        2**8 * 3**8 * 785240021 * 301367714623 * 1267375882860823
    )
    assert disc == expected
    assert math.isqrt(disc)**2 != disc
    print("alternating three-edge Jacobian certificate: PASS")
    print("discriminant =", disc)

if __name__ == "__main__":
    main()
