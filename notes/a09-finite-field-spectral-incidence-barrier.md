# A09 — modern finite-field spectral incidence reaches exactly the already-known \(n^{-1}\) barrier

Status: **REJECTED external candidate class after exact spectral-scale audit.**

This note audits the strongest recent finite-field spectral incidence results
against A02's current signed endpoint.

The relevant recent inputs are:

- Yao Zhi, *Spectral Incidence Bounds over Finite Fields* (2026), which
  proves a \(q^{5/8}\) centered discrepancy for a bilinearly coupled
  two-parameter polynomial family and improves to the Vinh scale
  \(q^{1/2}\) when the intrinsic coefficient curve has degree at most two;
- Arala--Chow, *Incidence geometry and polynomial expansion over finite
  fields* (2026), which gives a \(q^{5/6}\) spectral error for a different
  symmetric non-diagonal polynomial family.

A02's physical quadratic cofactors and centered potentials fit the
low-degree algebraic complexity these theorems are designed for.  The issue is
not degree.  It is the endpoint spectral scale.

## 1. A02 has already reached the pure-incidence spectral barrier

Inside one exact \((p,t)\) cell A02 has a three-code physical incidence
object
\[
(C,A,B)
\]
with point cap
\[
K\le 36n^{-2},
\]
total positive mass at most one, and centered switching coordinates
\[
\tau=\Delta C,\qquad
W_\square=-\Delta A\,\Delta B.
\]

Its direct incidence argument proves
\[
\boxed{
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\ll n^{-1+o(1)}.
}
\tag{1}
\]
The final signed target is
\[
\boxed{
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\ll n^{-2+o(1)}.
}
\tag{2}
\]

So the remaining problem is exactly one full factor \(n^{-1}\) beyond a
positive/spectral incidence bound.

## 2. Yao Zhi's strongest theorem is the Vinh scale

For the family
\[
C_{a,b}
=
\{(x,t):
t=J(x)+aF(x)+bG(x)+\lambda ab\},
\]
Yao Zhi proves
\[
\left|
I(\mathcal P,\Omega)
-\frac{|\mathcal P||\Omega|}{q}
\right|
\ll
q^{5/8}\sqrt{|\mathcal P||\Omega|}.
\]
When the intrinsic coefficient curve has degree at most two, this sharpens to
\[
\boxed{
O\!\left(q^{1/2}\sqrt{|\mathcal P||\Omega|}\right).
}
\tag{3}
\]

The physical A02 coefficient maps are quadratic, so (3), not the weaker
\(q^{5/8}\), is the optimistic benchmark.

But the genuine first-prime scale is
\[
q=p=n^{2-o(1)}.
\]
Hence the spectral coefficient is
\[
\boxed{q^{1/2}=n^{1-o(1)}.}
\tag{4}
\]

That is precisely the one factor by which (1) misses (2).

Therefore even a perfect embedding of the live A02 incidence into Yao Zhi's
quadratic family would, at best, recover the already-known positive-incidence
barrier rather than cross it.

## 3. Arala--Chow is still farther from the endpoint

Arala--Chow's structured non-diagonal theorem has centered error
\[
q^{5/6}\sqrt{|\mathcal P||\mathcal Q|}.
\tag{5}
\]

The physical cofactor polynomial
\[
F(x,w)=x^2-xw+w^2+\kappa
\]
is indeed symmetric and non-diagonal, so the algebraic hypothesis is
compatible.

However (5) is nontrivial relative to the random main term only when
\[
|\mathcal P||\mathcal Q|
\gg q^{11/3}.
\]
The natural physical pair sets have size at most
\[
n^2\asymp q,
\]
so their product is only \(q^2\), far below the spectral-mixing threshold.

Thus Arala--Chow does not even reach the A02 positive-incidence scale in the
live sparse regime.

## 4. Why a better parametrization cannot fix the exponent

Yao Zhi's intrinsic Lüroth theorem is important: a high raw polynomial degree
can still enjoy the \(q^{1/2}\) discrepancy when its coefficient curve is
intrinsically quadratic.  This removes a possible algebraic obstruction.

But it also shows the remaining limitation is genuinely spectral.  Once the
operator is at the Vinh scale, no reparametrization of the same low-degree
coefficient curve improves the factor
\[
q^{1/2}=n.
\]

A02 needs signed cancellation **inside** the physical row weights before
absolute values, not a sharper description of the same positive incidence
graph.

## 5. Consequence for A09

The following direct external routes are now closed:

- Arala--Chow non-diagonal polynomial incidence;
- Yao Zhi fixed-degree \(q^{5/8}\) incidence;
- Yao Zhi intrinsic quadratic/Vinh-scale \(q^{1/2}\) incidence;
- any generic spectral incidence theorem whose optimal centered eigenvalue is
  of order \(q^{1/2}\).

A useful external theorem must beat the Vinh scale on the **specific signed
physical coefficient family**, or exploit exact integer shift / row
normalization / shared-root provenance before applying a spectral estimate.

This matches A02's own conclusion that the missing theorem is signed
cross-prime row-weight cancellation, not another positive marker or local
incidence refinement.

## NEXT

Search only for:

1. signed/bilinear incidence bounds with cancellation in the coefficients;
2. sparse Fourier restriction for the actual physical cubic row graph;
3. arithmetic large-sieve estimates retaining exact \(\tau\) and reciprocal
   row weights before absolute values.

Do not restart generic finite-field incidence theory unless it has an
eigenvalue strictly smaller than \(q^{1/2}\) for the relevant physical
subspace.
