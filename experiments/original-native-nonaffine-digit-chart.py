from cmath import exp
from math import pi, sqrt

p = 101
chart = []
plain = []
roots = {r+p*t for r in (2, 9, 18, 34, 54, 78) for t in (0, 2, 9, 19, 43)}
f = lambda x: 2*x**3 + 5*x*x + 7*x + 11
e = lambda a, b: exp(2j*pi*((a % b)/b))


def bfun(t):
    return ((t*t+7)*pow((t+3) % p, -1, p)) % p


def cfun(t):
    return (t**3+2*t*t+t+1) % p


for j in range(1, 67):
    t = (18+7*j) % p
    if (t+3) % p:
        b, c = bfun(t), cfun(t)
        assert 0 <= b < p and 0 <= c < p
        chart.append((b, c, (t**5+7*j*j) % p))
        plain.append((b, c))

pairs = [(x, y, f(x)-f(y)) for x in roots for y in roots if x % p == y % p]
assert len(pairs) == 6*25
seen = {((v//p) % (p*p)) for _, _, v in pairs}
assert len(seen) > 50
assert any((f(x)-f(y)) % p for x in roots for y in roots)
max_error = 0.0
for w in sorted(seen)[::4]:
    v, z = w % p, w//p
    direct = 0j
    reconstructed = 0j
    nl = [sum(e(b*(v-p*l), p*p) for b in range(p))/p for l in range(p)]
    assert sum(map(abs, nl)) < 6
    for b, c, d in chart:
        native = e(w*(b+p*c+p*p*d), p*p)
        simple = e(c*v+b*z, p)*e(b*v, p*p)
        assert abs(native-simple) < 3e-13
        assert abs(native-e(w*(b+p*c+p*p*(d+29)), p*p)) < 3e-13
        direct += native
        reconstructed += sum(nl[l]*e(c*v+b*(z+l), p) for l in range(p))
    max_error = max(max_error, abs(direct-reconstructed))
assert max_error < 2e-10

# The exceptional locus is tested as a rational-function identity on
# degree-two polynomial fixtures. Sampling at >=3 distinct residues is exact here.
for b, c, relation in (
    (lambda t: t*t, lambda t: 2*t+1, lambda v, u: u % p == 0),
    (lambda t: t*t, lambda t: -3*t*t+1, lambda v, u: (u-3*v) % p == 0),
):
    line = []
    for v in range(p):
        for u in range(p):
            z0, z1, z2 = (v*c(t)+u*b(t) for t in range(3))
            is_aff = (z2-2*z1+z0) % p == 0
            assert is_aff == relation(v, u)
            if is_aff:
                line.append((v,u))
    assert len(line) == p

bad = 0
max_complete = 0.0
for v, u, ell in ((1, 0, 0), (3, 18, 72), (0, 4, 13), (0, 1, 5), (6, 11, 7)):
    assert (v,u) != (0,0)
    full = sum(e(v*cfun(t)+u*bfun(t)+ell*t,p) for t in range(p) if (t+3) % p)
    max_complete = max(max_complete, abs(full))
    bad += abs(full) > 7*sqrt(p)
assert not bad
print(f"real native chords={len(pairs)}, exact two-digit labels={len(seen)}, "
      f"curve samples={len(chart)}, carry Fourier error={max_error:.3g}, "
      f"completed finite fixture max={max_complete:.3g}, exceptional loci=2x{p}")


# Complete genuinely geometric (non-rationalized) curve and the true
# two-nonzero-chord convolution; not a scalar-moment asymptotic test.
curve = [(b, c) for c in range(p) for b in range(p) if (b*b-c**3-2) % p == 0]
assert len(curve) > 70
curve_sum = max(abs(sum(e(v*c+u*b, p) for b,c in curve))
                for v in range(p) for u in range(p) if v or u)
assert curve_sum < 5*sqrt(p)
true_chords = [v for _, _, v in pairs if v]
conv = {}
for x in true_chords:
    for y in true_chords:
        key = ((x+y)//p) % (p*p)
        conv[key] = conv.get(key,0j)+e(x+y, 683)
lhs = 0.0
for b,c in curve:
    d = ((b+c**5)**2) % p
    expr = sum(e(v,683)*e(v*(b+p*c+p*p*d),p**3) for v in true_chords)
    assert abs(expr.imag) < 5e-13
    lhs += abs(expr)**2
rhs = sum(weight*sum(e(w*(b+p*c),p*p) for b,c in curve)
          for w, weight in conv.items())
assert abs(lhs-rhs) < 1e-8*max(1,lhs)
assert conv[0].real > 0 and abs(conv[0].imag) < 1e-10
print(f"elliptic chart={len(curve)} genuine points, nonconstant complete max={curve_sum:.4g}, "
      f"marked squared-moment two-chord discrepancy={abs(lhs-rhs):.4g}")


# Retain exact unwrapped physical score values to form the marked autocorrelation.
rho = {}
for v1 in true_chords:
    for v2 in true_chords:
        L = v1+v2
        rho[L] = rho.get(L,0)+1
nonzero_k3 = [coef for L,coef in rho.items() if not L%(p**3)]
assert nonzero_k3 and sum(coef**2 for coef in nonzero_k3) <= sum(nonzero_k3)**2
base = 197
h_dir = 0j
h_split = 0j
for b,c in curve:
    g = b+p*c+p*p*((b*b+c**4) % p)
    for L,coef in rho.items():
        w = (L//p) % (p*p)
        v,z = w % p,w//p
        base_phase = coef*coef*e(base*L,337)
        h_dir += base_phase*e(L*g,p**3)
        h_split += base_phase*e(c*v+b*z,p)*e(b*v,p*p)
assert abs(h_dir-h_split) < 1e-9*max(1,abs(h_dir))
assert abs(h_dir.imag) < 1e-8*max(1,h_dir.real) and h_dir.real > 0
print(f"marked exact correlation uses {len(rho)} physical two-chord lags; "
      f"native carry discrepancy={abs(h_dir-h_split):.4g}")


# General d triangular carry, including a one-dimensional constant-form space.
def carry_coeff(p0, A_num, A_den, ell):
    return sum(e(b*(A_num-ell*A_den), p0*A_den) for b in range(p0))/p0

p0,d0=11,4
for w in (1, 20, 347, 877, p0**d0-15):
    for digits in ((1, 2, 3, 4), (4, 4, 4, 4), (10, 2, 9, 5), (10,10,10,10)):
        g = sum(b*p0**i for i,b in enumerate(digits))
        prod = 1+0j
        for i,b in enumerate(digits):
            j = d0-1-i
            v = w//p0**j % p0
            A_num = w % p0**j
            sub = sum(carry_coeff(p0,A_num,p0**j,ell)*e(b*(v+ell),p0)
                      for ell in range(p0))
            prod *= sub
        assert abs(prod-e(g*w,p0**d0)) < 1e-12

# A proper affine span: digits (t, t², 2t+3t²+5, 4t−t²+8), rank 2.
# Dummy low fields p0 tiny enough to exhaust the true triangular normal space.
L = []
for y in range(p0):
    for z in range(p0):
        eta = ((-2*y-4*z)%p0,(-3*y+z)%p0,y,z)
        assert len({(eta[0]*t+eta[1]*t*t+eta[2]*(2*t+3*t*t+5)+
                     eta[3]*(4*t-t*t+8))%p0 for t in range(p0)}) == 1
        L.append(eta)
assert len(set(L))==p0**2
cache={}
max_wt=0
for eta in ((0,0,0,0),L[1],L[-1]):
    mass=0.0
    for w in range(p0**d0):
        weight=1.0
        for j in range(d0):
            num,den=w%p0**j,p0**j
            v=w//den%p0
            ell=(eta[d0-1-j]-v)%p0
            key=(num,den,ell)
            if key not in cache:
                cache[key]=abs(carry_coeff(p0,num,den,ell))
            weight*=cache[key]
        mass+=weight
    max_wt=max(max_wt,mass)
    assert mass < 81
    if eta==(0,0,0,0):
        assert abs(mass-1)<1e-10
print(f"deep native digits={d0}; rank-two constant spectra={len(L)}; tested carry masses ≤{max_wt:.5g}")
