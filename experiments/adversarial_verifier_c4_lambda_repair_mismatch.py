# Exact regression: native and endpoint-repaired fixed-D transitions
# need not have the same B09 lambda ratio.

p = 5

def P(x):
    return x**3

def score(ch):
    x, y = ch
    return P(y) - P(x)

def lam(ch):
    x, y = ch
    j = (x - y) % p
    Q = (x*x + x*y + y*y) % p
    assert j != 0
    assert Q != 0
    return Q * pow(j, -1, p) % p

a0, a1, x0, x1 = 0, 1, 2, 4

native_source = (a0, a1)
native_target = (x0, x1)

repaired_source = (a0, x0)
repaired_target = (a1, x1)

D_native = score(native_target) - score(native_source)
D_repaired = score(repaired_target) - score(repaired_source)

assert D_native == D_repaired == 55
assert D_native % p == 0

native_scores = [score(native_source) % p, score(native_target) % p]
repaired_scores = [score(repaired_source) % p, score(repaired_target) % p]

assert native_scores == [1, 1]
assert repaired_scores == [3, 3]

l_ns = lam(native_source)
l_nt = lam(native_target)
l_rs = lam(repaired_source)
l_rt = lam(repaired_target)

Lambda_native = l_nt * pow(l_ns, -1, p) % p
Lambda_repaired = l_rt * pow(l_rs, -1, p) % p

assert (l_ns, l_nt, l_rs, l_rt) == (4, 1, 3, 3)
assert Lambda_native == 4
assert Lambda_repaired == 1
assert Lambda_native not in {
    Lambda_repaired,
    pow(Lambda_repaired, -1, p),
}

print({
    "p": p,
    "roots": (a0, a1, x0, x1),
    "D": D_native,
    "native_lambda_pair": (l_ns, l_nt),
    "repaired_lambda_pair": (l_rs, l_rt),
    "native_ratio": Lambda_native,
    "repaired_ratio": Lambda_repaired,
})
