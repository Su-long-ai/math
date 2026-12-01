# A09 checkpoint 2 — finite-field expansion of the actual resultant rectangle kernel

## CLAIM

**PROVED.** Combine A04's exact rank-four rectangle identity
\[
\Delta_\square R=\Delta A\cdot\Delta B
\]
with the weighted finite-field dot-product incidence theorem in
\(\mathbf F_\ell^4\).

For every fixed nonzero exact integer \(\lambda\),
the number of physical pair quadruples with
\[
s_0\ne s_1,\qquad r_0\ne r_1,\qquad
\Delta_\square R=\lambda
\]
is
\[
\boxed{O(n^{32/5+o(1)})}.
\]

Consequently, after the \(O(n^7)\) exact sum-degenerate rectangles are
removed, A04's \(n^{8-o(1)}\) genuine rectangle reservoir satisfies the
dichotomy:

1. \(n^{8-o(1)}\) rectangles lie on the algebraic orthogonality locus
   \[
   \Delta A\cdot\Delta B=0;
   \]
   or
2. the nonzero mixed resultants attain at least
   \[
   \boxed{n^{8/5-o(1)}}
   \]
   distinct exact values.

The unrestricted scalar eighth remains OPEN.

## IMPACT

This is the first A09 external theorem in this workstream that attaches
directly to a newly forced root-level residual without an unproved modulus
transfer.

It turns A04's qualitative nondegenerate bilinear branch into a quantitative
expansion theorem. A high branch can no longer have both:
- power-many genuine root-pair rectangles; and
- a short menu of nonzero mixed resultant differences.

The only possible concentration left by this argument is the explicit
zero-dot-product algebraic branch.

## PROOF / MECHANISM

For
\[
A(U)=(p_0,-p_0s,s^2,-s),
\qquad
B(V)=(r^2-2v,r,v,rv),
\]
the difference maps are injective over \(\mathbf F_\ell\) whenever
\(s_0-s_1\not\equiv0\) and \(r_0-r_1\not\equiv0\), respectively.

For residue counts
\[
c_a=\#\{x\in A:x\equiv a\pmod\ell\},
\qquad S_2(\ell)=\sum_a c_a^2,
\]
the weighted difference functions \(f,g\) obey
\[
\|f\|_1,\|g\|_1\le n^4,\qquad
\|f\|_2,\|g\|_2\ll S_2(\ell)^2.
\]

Choose an auxiliary prime
\[
\ell\asymp n^{8/5}.
\]
Because \(\ell^2\gg M\asymp n^2\), a band-average gives simultaneously
\[
S_2(\ell)=n^{1+o(1)}
\]
and at most
\[
n^{12/5+o(1)}
\]
outer/inner pair-pairs whose exact nonzero pair-sum difference vanishes
modulo \(\ell\). For a fixed \(\lambda\ne0\), also choose
\(\ell\nmid\lambda\).

The weighted dot-product theorem in four dimensions gives
\[
\#\{\Delta A\cdot\Delta B=\lambda\bmod\ell\}
\ll
\frac{n^8}{\ell}
+
\ell^{3/2}n^{4+o(1)}
=
n^{32/5+o(1)}.
\]
The modularly degenerate outer or inner pair-pairs each contribute at most
\[
n^{12/5+o(1)}n^4=n^{32/5+o(1)}.
\]
Exact equality \(\Delta_\square R=\lambda\) is a subset of the congruence
count.

Full derivation:
- notes/a09-finite-field-dot-product-resultant-expansion.md

External theorem:
Hart--Iosevich--Koh--Rudnev finite-field dot-product / hyperplane incidence,
weighted form
\[
\nu_\lambda(f,g)
=
q^{-1}\|f\|_1\|g\|_1
+
O(q^{(d-1)/2}\|f\|_2\|g\|_2),
\quad \lambda\ne0.
\]

## EXPONENT LEDGER

Auxiliary prime:
\[
\ell=n^{8/5+o(1)}.
\]

Good incidence branch:
\[
n^8/\ell=n^{32/5+o(1)},
\]
\[
\ell^{3/2}n^4=n^{32/5+o(1)}.
\]

Bad pair-sum residue branch:
\[
(n^4/\ell)n^4=n^{32/5+o(1)}.
\]

Fixed nonzero fibre:
\[
n^{32/5+o(1)}.
\]

A04 rectangle reservoir:
\[
n^{8-o(1)}.
\]

Forced number of nonzero exact mixed-resultant values:
\[
n^{8-32/5-o(1)}=n^{8/5-o(1)}.
\]

Exact pair-sum-degenerate branches:
\[
E_+(A)n^4\le n^3n^4=n^7.
\]

## OBSTRUCTIONS

The theorem deliberately excludes \(\lambda=0\). The finite-field
dot-product estimate has an isotropic/orthogonality obstruction there and
does not give a useful target-scale bound.

Therefore the strongest surviving obstruction is now concrete:
\[
(A(U_0)-A(U_1))\cdot(B(V_0)-B(V_1))=0.
\]

## FILES

- notes/a09-finite-field-dot-product-resultant-expansion.md
- this checkpoint
- AGENT_LOG.md

## NEXT

Highest-yield successor:

1. classify the zero-dot-product locus using the explicit two-parameter
   forms of \(A\) and \(B\), rather than treating it as an arbitrary
   orthogonality graph;
2. search external bilinear incidence / polynomial partitioning results only
   if they improve that exact zero branch;
3. otherwise pass the zero branch to A02/A04 and use the new
   \(n^{8/5-o(1)}\) nonzero expansion together with A03's four-row additive
   normal form.

Do not spend another round on generic multiplicative energy or generic BSG:
A03 and checkpoint 1 already close those external avenues.
