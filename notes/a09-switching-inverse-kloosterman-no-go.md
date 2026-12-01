# A09 — the switching inverse is algebraically tautological, not Kloosterman oscillation

Status: **PROVED no-go.**
This closes the direct Pascadi/Kloosterman-fraction interpretation of the
A02 switching recovery formulas.

Use the arbitrary-level rectangle notation
\[
\alpha=T(U_1)-T(U_0),\qquad
\beta=T(V_1)-T(V_0).
\]
The exact identity is
\[
6\Delta_\square R
=
abK(h,a,b)+2a\beta-2b\alpha+3cd.
\tag{1}
\]

## 1. The apparent variable inverse cancels identically

Solving (1) for \(\alpha\) gives
\[
\alpha
\equiv
\bigl(
abK+2a\beta+3cd-6\Delta_\square R
\bigr)(2b)^{-1}
\pmod p.
\tag{2}
\]
Define the apparent Kloosterman numerator
\[
N_b
=
abK+2a\beta+3cd-6\Delta_\square R.
\]
But (1) is an **exact integer identity**, so on every physical rectangle
\[
\boxed{
N_b=2b\alpha
}
\tag{3}
\]
over the integers.

Therefore, whenever \(p\nmid2b\),
\[
\boxed{
N_b(2b)^{-1}\equiv\alpha\pmod p.
}
\tag{4}
\]

Any additive phase obtained by substituting (2) is consequently
\[
e_p(rN_b(2b)^{-1})
=
e_p(r\alpha),
\tag{5}
\]
with no residual reciprocal oscillation in \(b\).

The numerator and inverse variable are maximally correlated: the numerator
contains the denominator as an exact factor.

## 2. The other one-sided recovery is equally tautological

Solving for \(\beta\),
\[
\beta
\equiv
\bigl(
6\Delta_\square R-abK+2b\alpha-3cd
\bigr)(2a)^{-1}
\pmod p.
\]
The numerator is exactly
\[
\boxed{
2a\beta.
}
\tag{6}
\]
Thus the inverse \(a^{-1}\) cancels identically as well.

## 3. The same-level A02 inverse has the same issue

If
\[
\alpha=\beta=\Delta,
\]
then (1) becomes
\[
6\Delta_\square R-abK-3cd
=
2(a-b)\Delta.
\tag{7}
\]
Hence the apparent balanced numerator in A02 is exactly divisible by
\(a-b\):
\[
\boxed{
\bigl(6\Delta_\square R-abK-3cd\bigr)(2(a-b))^{-1}
\equiv
\Delta
\pmod p.
}
\tag{8}
\]

Again, this inverse is useful for **coordinate recovery**, but it does not
create a Kloosterman fraction with independent numerator and denominator.

## 4. Consequence for external Kloosterman-fraction theorems

Pascadi 2026 and Bettin--Chandee type results gain cancellation from genuine
oscillation of
\[
e(a\overline m/n)
\]
as the numerator/reciprocal denominator variables move with sufficiently
independent coefficient structure.

The A02 switching formulas do not provide such a phase by direct
substitution.  On the physical variety the putative numerator is exactly
the inverse variable times the recovered score shift.

Thus even perfect factorization of the coefficient weights would not make
the direct switching substitution a nontrivial Kloosterman-fraction sum.

This is stronger than the earlier coefficient-separation objection.

## 5. What would make Pascadi relevant again

A Kloosterman theorem could become relevant only after a further operation
which breaks the exact factor relation, for example:

1. compare two **different** switching identities so that the numerator of
   one is paired with the denominator of the other;
2. take a finite difference / cross-ratio in which the recovered
   \(\alpha\) or \(\beta\) cancels but the reciprocals do not;
3. introduce an independent prime or independent rectangle before the
   reciprocal substitution.

Without such a cross-coupling, the inverse is algebraic bookkeeping, not an
analytic oscillation source.

## 6. Updated external target

The rich triple fan already supplies the required independent objects:
three outer rows, three distinct genuine first primes and a shared inner
vertex.

The next high-value calculation is therefore not another direct application
of (2).  It is to form **crossed switching identities between different
outer rows / different first primes** and test whether a true reciprocal
cross-ratio survives after exact cancellations.

If every such reciprocal again cancels algebraically, the Kloosterman
family can be removed entirely from the active A09 target list.
