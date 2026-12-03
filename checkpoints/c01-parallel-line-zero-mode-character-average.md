# C01 checkpoint — character-averaged cofactor phase pays the parallel-line Jacobi zero mode

**Status: PROVED target-scale \(L^2_\chi\) bound for the exact cross-line zero mode. Scalar eighth remains OPEN.**

The previous checkpoint identifies the only obstruction to a naive
cross-potential-line \(TT^\ast\):

for one fixed non-axis potential-line slope
\[
\rho=s/r,
\]
the quadratic Jacobi kernel on distinct parallel lines has an additive
internal zero-frequency block which is constant across the line intercepts.
It is a genuine rank-one coherent mode.

The same checkpoint proves that after fixing the genuine cofactor phase
\[
\lambda_{\rm cof}=a-a^{-1},
\]
one \((\rho,\lambda_{\rm cof})\) cell contains only
\[
O(nM^{o(1)})
\]
physical records, hence only
\[
n^{-1+o(1)}
\]
genuine conditional mass.

This note uses multiplicative-character Parseval to pay the entire coherent
parallel-line zero mode, with **arbitrary complex physical coefficients**.

No pseudorandomness of the cofactor-phase set is assumed.

## 1. Physical cofactor-phase masses on one parallel family

Fix

- one good first prime \(p\);
- one exact nonzero scalar level \(t\);
- one generic potential-line slope
  \[
  \rho\ne0,1;
  \]
- all standard endpoint, axis, split-slope and zero-phase deletions.

Let
\[
\mathcal E_\rho
\]
be the retained physical records whose natural potential line has slope
\(\rho\).

For a record \(q\), write
\[
\lambda(q)
=
a(q)-a(q)^{-1}
\in\mathbf F_p^\times
\]
for the original A01/B01 cofactor phase.

Let
\[
w_q
\]
be its genuine positive conditional mass. On the first-prime conditional
walk,
\[
\boxed{
0\le w_q\le\frac1{n^2N_{g(q)}}\le n^{-2}.
}
\tag{1}
\]

Define
\[
\mu_\rho(\lambda)
=
\sum_{\substack{q\in\mathcal E_\rho\\\lambda(q)=\lambda}}
w_q
\]
and
\[
W_\rho=\sum_\lambda\mu_\rho(\lambda).
\]

The fixed-\((\rho,\lambda)\) physical count from the preceding checkpoint is
\[
O(nM^{o(1)}).
\]
Therefore
\[
\boxed{
\|\mu_\rho\|_\infty
\le
n^{-1+o(1)}.
}
\tag{2}
\]

Consequently
\[
\boxed{
\sum_\lambda\mu_\rho(\lambda)^2
\le
n^{-1+o(1)}W_\rho.
}
\tag{3}
\]

This is the exact positive diagonal estimate needed below.

## 2. Arbitrary complex physical coefficients

Let
\[
c_q\in\mathbf C
\]
be arbitrary physical coefficients satisfying only
\[
\boxed{|c_q|\le w_q.}
\tag{4}
\]

This allows all actual root phases, B09 unit multipliers, orientation signs
and bounded selectors to remain attached.

Push them to the cofactor phase:
\[
C_\rho(\lambda)
=
\sum_{\substack{q\in\mathcal E_\rho\\\lambda(q)=\lambda}}
c_q.
\tag{5}
\]

By (4),
\[
|C_\rho(\lambda)|
\le
\mu_\rho(\lambda).
\]
Hence
\[
\boxed{
\sum_\lambda|C_\rho(\lambda)|^2
\le
n^{-1+o(1)}W_\rho.
}
\tag{6}
\]

No sign condition is used.

## 3. Multiplicative-character Parseval

For every multiplicative character
\[
\chi:\mathbf F_p^\times\to\mathbf C^\times
\]
define
\[
\widehat C_\rho(\chi)
=
\sum_{\lambda\ne0}
C_\rho(\lambda)\chi(\lambda).
\tag{7}
\]

Character orthogonality gives the exact Parseval identity
\[
\boxed{
\frac1{p-1}
\sum_\chi
|\widehat C_\rho(\chi)|^2
=
\sum_{\lambda\ne0}|C_\rho(\lambda)|^2.
}
\tag{8}
\]

Combining (6) and (8),
\[
\boxed{
\frac1{p-1}
\sum_\chi
|\widehat C_\rho(\chi)|^2
\le
n^{-1+o(1)}W_\rho.
}
\tag{9}
\]

The same bound holds after omitting the principal character.

Thus the complete character family sees a full factor \(n\) of cancellation
on the dangerous parallel-line rank-one mode, even for adversarial complex
physical coefficients.

## 4. Bilinear zero-mode form

Take two coefficient families \(c_q,d_q\) on the same fixed potential-line
slope \(\rho\), with
\[
|c_q|\le w_q,\qquad
|d_q|\le w'_q.
\]
Let their total positive masses be
\[
W_\rho,\qquad W'_\rho.
\]

The rank-one parallel-line zero mode after inserting the cofactor character
has the form
\[
Z_\chi
=
\widehat C_\rho(\chi)\,
\overline{\widehat D_\rho(\chi)}
\]
up to a fixed unit scalar coming from the quadratic Jacobi zero-frequency
multiplier
\[
-\chi_2(\rho).
\]

By Cauchy over the character group and (9),
\[
\begin{aligned}
\frac1{p-1}\sum_\chi |Z_\chi|
&\le
\left(
\frac1{p-1}\sum_\chi|\widehat C_\rho(\chi)|^2
\right)^{1/2}
\left(
\frac1{p-1}\sum_\chi|\widehat D_\rho(\chi)|^2
\right)^{1/2}\\
&\le
\boxed{
n^{-1+o(1)}
\sqrt{W_\rho W'_\rho}.
}
\end{aligned}
\tag{10}
\]

In particular, for the same coefficient family,
\[
\boxed{
\frac1{p-1}\sum_\chi |Z_\chi|
\le
n^{-1+o(1)}W_\rho.
}
\tag{11}
\]

This is exactly the normalized missing-power scale.

## 5. Why the character average is legitimate in the existing proof architecture

This average is not an artificial randomization.

### B09 phase line

B09's paired cofactor-phase bridge explicitly works with arbitrary
multiplicative characters:
\[
\chi(\lambda)\overline{\chi(\mu)}
\]
on its affine phase line, and its monomial-unitary/Bessel estimate is uniform
in the character.

### A03 residue inversion

For every nonzero assigned-prime centered residue \(w\),
A03 proves the exact multiplicative inversion
\[
\boxed{
1_{\{W_\square=w\}}
=
\frac1{p-1}
\sum_\chi
\chi(W_\square)\overline{\chi(w)}.
}
\tag{12}
\]

Therefore the natural norm for recovering a residue coefficient is an
\(L^2\) or \(L^4\) average over the full character family; a uniform bound
for every individual nonprincipal character is stronger than necessary.

Equation (9) is exactly of this admissible averaged form.

The cofactor phase here is the original equal-row B09/A01 phase
\[
\lambda_{\rm cof}=\Omega/g=a-a^{-1}.
\]
It is the same multiplicative phase coordinate used by B09 before the A04
cross switch.

## 6. Relation to the character-averaged holonomy \(C_4\) theorem

C01's character-averaged holonomy checkpoint proves a sparse-mask fourth
moment:
\[
\frac1{p-1}\sum_{\chi\ne1}
\|M_\chi\|_{S_4}^4
\ll
\alpha^4 m\,n^{1+o(1)}
\]
on the equal-voltage physical graph.

The present theorem is complementary:

- the holonomy \(C_4\) theorem controls sparse **nonzero trace geometry**;
- equations (9)--(11) control the exact **rank-one zero-frequency mode**
  across parallel natural potential lines.

Thus the two places where a sparse mask could evade the complete Jacobi
Weil bound now have different physical controls.

## 7. What is actually paid

For one fixed generic potential-line slope \(\rho\), the dangerous internal
zero-frequency component of the quadratic Jacobi line operator is paid at
\[
\boxed{n^{-1+o(1)}}
\]
after the cofactor character is retained in its natural averaged norm.

Therefore the remaining parallel-line problem may assume nonzero internal
additive frequency, where every fixed line-pair Jacobi convolution already
has square-root Gauss/Weil cancellation.

This removes the exact rank-one counterexample that invalidated a plain
cross-line \(TT^\ast\).

## 8. What remains

Two integration steps remain before this becomes a global C01 closure:

1. verify that the current beta-zero / potential-line decomposition retains
   the cofactor-character average **before** the potential-line slope
   \(\rho\) is scalarized;
2. control aggregation over many distinct potential-line slopes \(\rho\).

The first issue is an operator-ordering ledger; the second is a genuine
cross-slope problem.

No claim is made that fixed-\(\rho\) character averaging alone closes the
entire gamma-zero residual.

## 9. Successor

Separate the natural-line operator into

- internal additive zero frequency: paid by (10);
- internal nonzero frequencies: each line-pair has the existing
  \(O(\sqrt p)\) Jacobi multiplier.

For the latter, compute the operator in the line-slope variable \(\rho\).
The next useful theorem should show either:

1. nonzero internal frequency introduces a nontrivial character/Gauss phase
   in \(\rho\), giving cross-slope almost orthogonality; or
2. its only coherent slope resonance is a fixed cofactor-phase cell, already
   paid by the same fibre bound (2).

No global STATUS.md or HANDOFF.md edit is made.
