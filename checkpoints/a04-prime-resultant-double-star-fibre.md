# A04 checkpoint: genuine first prime + row resultant difference is constant-fibre

**PROVED.**

Fix two distinct outer pairs (U_0,U_1).  Let (pasymp n^2/D) be the
genuine first-prime mark on ((U_0,V)), using the standard (p)-injective
root core, and fix
[
d=R(U_0,V)-R(U_1,V).
]

Except when the depressed pair sum of (U_0) is (0mod p), the prime
condition puts (V=(y,z)) on an absolutely irreducible cubic
[
P(y)+P(z)=T(U_0)pmod p.
]
The fixed row-resultant difference is a degree-(le3) curve whose cubic
leading form is a multiple of (yz(y+z)), so it has no common component
with the pair-sum cubic, whose leading form is (a(y^3+z^3)).
Bézout gives at most nine residue pairs, and the (p)-injective core gives
at most nine actual (V)'s.

For fixed (U_0), exceptional first primes divide one nonzero
polynomial-height integer and together account for only (O(n)) neighbors.

Combining this with the (n^{8-o(1)}) marked rectangle count yields
(n^{4-o(1)}) rich outer-pair pairs with (n^{2-o(1)}) common inner
neighbors.  On each such double star,
[
Vmapsto (p_0(V),R(U_0,V)-R(U_1,V))
]
has (n^{2-o(1)}) distinct values, while each coordinate separately has
support (n^{1-o(1)}).

A02's determinant-zero cut further leaves (n^{4-o(1)}) nondegenerate
rectangles inside each rich fan.

**Impact.**  The surviving graph inverse now carries an almost-injective
two-dimensional arithmetic code consisting of a real first prime and an
achieved resultant difference.  What is still absent is an actual
divisibility/modulus-transfer relation between those two coordinates.

Proof: [note](../notes/a04-prime-resultant-double-star-fibre.md).
Finite-field regression:
[experiment](../experiments/a04_prime_resultant_fibre.py).
