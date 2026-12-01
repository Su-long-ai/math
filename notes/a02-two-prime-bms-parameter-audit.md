# A02 — two-prime product-modulus large-sieve audit

**Status: denominator mismatch repaired, but the off-the-shelf sparse-moduli
large sieve is still quantitatively insufficient.**

The new A02 fan code

\[
(p_0,p_1,D_{01})
\]

suggests combining the two genuine first-prime additive characters by CRT.
This note checks the Baker--Munsch--Shparlinski (BMS) sparse-moduli scale
already formalized on A09.

## 1. The two-prime denominator is finally genuine

On a common inner pair \(V\), the two first-prime congruences are

\[
T(V)\equiv T(U_0)\pmod{p_0},
\qquad
T(V)\equiv T(U_1)\pmod{p_1}.
\]

After nonzero Fourier expansion, a pair of local frequencies
\(a_0\bmod p_0\), \(a_1\bmod p_1\) combines by CRT into

\[
e\!\left(
\frac{A\,T(V)}{q}
\right),
\qquad
q=p_0p_1,
\tag{1}
\]

for the unique numerator \(A\bmod q\) satisfying the two local residues.

Thus, unlike the older attempted resultant-modulus application, the
denominator in (1) is a **real physical Fourier denominator**.

At fixed ratio,

\[
p_i=M^{1-o(1)},
\qquad
q=M^{2-o(1)}.
\tag{2}
\]

The exact pair score has height

\[
|T(V)|\ll_P M^3.
\]

So the large-sieve sequence length and modulus scale are

\[
\boxed{
N=M^{3+o(1)},\qquad
R=M^{2+o(1)}.
}
\tag{3}
\]

In particular

\[
N\ge R,
\]

so the basic BMS range is now legitimate.

## 2. BMS coefficient at this scale

A09's arbitrary-dyadic version of BMS gives, schematically,

\[
\mathfrak S
\ll
N
\left(
E^+(\mathcal Q)^{1/4}
+
(1+R^2/N)^{1/4}
E_*^+(\mathcal Q)^{1/4}
\right)
\|c\|_2^2,
\tag{4}
\]

for a dyadic modulus set

\[
\mathcal Q\subset[R,2R].
\]

Here

\[
R^2/N
=
M^{1+o(1)},
\]

so

\[
\boxed{
(1+R^2/N)^{1/4}
=
M^{1/4+o(1)}
=
n^{1/2+o(1)}.
}
\tag{5}
\]

This factor is intrinsic to the present \(N,R\) placement.

Let

\[
K=|\mathcal Q|.
\]

Even in the optimistic near-Sidon energy regime

\[
E^+(\mathcal Q),E_*^+(\mathcal Q)
\le
K^{2+o(1)},
\tag{6}
\]

equation (4) gives

\[
\boxed{
\mathfrak S
\ll
M^{13/4+o(1)}K^{1/2}\|c\|_2^2.
}
\tag{7}
\]

Relative to the ideal \(N\|c\|_2^2=M^3\|c\|_2^2\), the unavoidable loss is

\[
M^{1/4}K^{1/2}.
\tag{8}
\]

## 3. Physical modulus support is not large enough to absorb the loss

A rich double fan contains

\[
n^{2-o(1)}
\]

physical inner pairs.

For one fixed outer edge, A01's rich-star theorem allows a single first prime
to support as many as

\[
n^{1+o(1)}
\]

neighbors.  Therefore the information currently proved forces only

\[
K\ge n^{1-o(1)}
=
M^{1/2-o(1)}
\tag{9}
\]

distinct prime-pair products \(q=p_0p_1\).

At that lower edge, even the optimistic bound (8) is

\[
M^{1/4}K^{1/2}
\ge
M^{1/2-o(1)}
=
n^{1-o(1)}.
\tag{10}
\]

So the best conceivable use of (4) with merely near-Sidon modulus energy
still loses essentially the **same full factor \(n\)** that remains in the
signed A01/A02 problem.

With only the trivial energy

\[
E^+,E_*^+\le K^3,
\]

the loss is worse.

## 4. Why the new resultant code does not repair equation (4) by itself

The A02 theorem

\[
V\mapsto(p_0,p_1,D_{01})
\]

has subpower fibre.  Equivalently,

\[
(q,D_{01})
\]

has at most a bounded orientation ambiguity and subpower physical fibre.

This is extremely strong provenance, but standard BMS sums over **all**
reduced numerators for every chosen modulus \(q\).  Its coefficient in (4)
depends on the additive energies of the moduli themselves, not on an
auxiliary Hilbert-space label attached to each physical occurrence.

Making the coefficients vector-valued in \(D_{01}\) preserves the BMS
operator bound; it does not remove the factor (5).

Thus the near-bijection is not visible to the off-the-shelf scalar theorem at
the exponent needed here.

## 5. Comparison with the classical large sieve

The classical denominator scale is

\[
N+R^2
=
M^{4+o(1)},
\]

so BMS can still improve that coefficient when \(K<M\).  This is a genuine
improvement as a sparse-moduli theorem.

But the A01/A02 residual needs a gain relative to the much smaller physical
row-normalized target, not merely an improvement over \(R^2\).  Equation
(10) shows that the available sparse-moduli gain stops exactly one power too
early in the minimally forced fan regime.

## 6. Strongest surviving successor

The denominator problem is repaired.  The remaining waste is that BMS treats
every reduced numerator modulo every \(q\) as available.

The physical system is much thinner:

* only row-coupled numerator pairs produced by two genuine first-prime
  conditionings occur;
* \((q,D_{01})\) is near-injective on the fan;
* the exact inner score \(T(V)\) itself has divisor-size binary fibres.

Therefore the next useful estimate must be a **selected-numerator or
vector-valued two-prime large sieve** that preserves this provenance.

A theorem with the same \(M^{1/4}\) reciprocal-energy loss as (4) cannot close
the current signed gap, even under optimal modulus energy.
