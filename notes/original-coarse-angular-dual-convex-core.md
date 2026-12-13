# A coarsely proper angular chart forces a compact true score core

**Conditional receiver.** This uses positive true score-lag weights under
the critical near-sixth low-fold hypothesis. It excludes a large,
coarsely proper multidirectional angular chart carrying a substantial
mean Fourier value, even when the corresponding physical lattice strip
has deficient rank. It does not supply such a chart from the residual
row labels, small doubling alone, or the original eighth-moment excess.

Write \(S=f(X)\), \(|X|=n,\ M=n^{C+o(1)}\) with \(C\) fixed.
Assume every fixed-fold true score set used below has cardinality
at most \(Ln^2\), with \(L=n^{o(1)}\). Let \(\mu\) be a probability
on one such true set, supported in \([-H_0,H_0]\) with
\(H_0\asymp M^3\), and with \(\|\mu\|_\infty\le L/n^2\).
An example is the normalized squared four-slot lag coefficient
of the masked uncut moment in the critical near-sixth model,
when that mask retains \(n^6/L\) fourth-power energy.
All sums and differences below are literal integer score lags.

Suppose there are actual tested angular pitches
\(\delta_i\in\mathbb R/\mathbb Z\), an offset \(\theta_0\),
and integer lengths \(J_i\ge1\), \(1\le i\le d\), with
\[
  d\log(2+d)=o(\log n),\qquad
  V=\prod_i J_i\ \ge\ (H_0/n^3)n^\eta
                                                        \tag{1}
\]
for fixed \(\eta>0\).
On the parameter box \(|j_i|\le J_i\), assume:
1. any angular interval of length \(1/H_0\) contains at most \(L\)
   of these parameters, counting multiplicity;
2. the mean of
   \(\left|\widehat\mu(\theta_0+\sum_i j_i\delta_i)\right|^2\)
   is at least \(1/L\).

These hypotheses are inconsistent. In the critical \(C=2\)
case the forbidden chart volume is \(n^{3+\eta}\).
The multiplicity condition is at **physical** resolution:
exact injectivity of a tuple over a huge rational denominator
does not suffice.

## 1. Positive product Fejér, with only one dyadic loss

Use each Fejér weight on \(|j_i|\le2J_i\), bounded below by
an absolute constant on the tested \(|j_i|\le J_i\).
Expanding the square, normalizing by the product of the
weight masses, and taking absolute values of the common
offset factor gives, for \(k=z-z'\) with \(z,z'\) independent
under \(\mu\),
\[
 {\mathbb E}_{z,z'}\prod_{i=1}^d
            \min\big(1,C_1(1+J_i\|k\delta_i\|)^{-2}\big)
                  \ge (C_2^d L)^{-1}.
                                                        \tag{2}
\]
This step does not take absolute values of individual
coefficients of an unrelated phase: the product kernel
itself is the ordinary positive Fejér kernel, and \(\mu\)
is one fixed nonnegative measure.

Bin each \(1+J_i\|k\delta_i\|\) dyadically. In (2) the total
of the resulting nonnegative bin indices exceeding
\(C_3(d+\log L)\) is negligible by the product decay.
There are at most \(\exp(O(d)) L^{O(1)}\) bins with sum
below that threshold, by stars and bars. Thus one product
box \(u=(u_i)_{i=1}^d\) captures at least \(1/L'\) actual
pair mass, with \(L'=n^{o(1)}\):
\[
       |k|\le 2H_0,\qquad
       \|k\delta_i\|\le \min(1/2,C_4 2^{u_i}/J_i),\qquad
                \sum_i u_i=O(d+\log L).
                                                        \tag{3}
\]
Using a separate loss \(L\) in every coordinate would
give \(L^d\), which is not needed. No independence of
the physical lags and digit bins was assumed.

## 2. Coarse properness pays the rank defect of the strip

Let \(D=d+1\), and use the unimodular real lattice
\[
 \mathcal L=\{(k,k\delta_1-m_1,\ldots,k\delta_d-m_d):
                              k,m_1,\ldots,m_d\in\mathbb Z\}.
\]
Let \(Q\) be the symmetric rectangle whose first half-width
is \(2H_0\) and whose other half-widths are
\(C_4 2^{u_i}/J_i\) (using the larger bound if this exceeds
\(1/2\)). The physical strip of (3) lies in the projection
of \(Q\cap\mathcal L\).
The dual lattice has vectors
\[
       (a_0+\textstyle\sum_i a_i\delta_i,-a_1,\ldots,-a_d),
                        \qquad a_0,\ldots,a_d\in\mathbb Z.
\]
Every dual point in the polar \(Q^\circ\) has
\(|a_i|\le J_i\) (choose \(C_4\ge1\)) and
\(|a_0+\sum_i a_i\delta_i|\le1/(2H_0)\).
For a fixed parameter tuple there is at most one such
\(a_0\). By the tested coarse multiplicity, this gives
\[
                         \#(Q^\circ\cap\mathcal L^*)\le L .
                                                        \tag{4}
\]
Exact distinctness of the angular tuples without this
coarse statement would give no such dual count.

For clarity the standard geometry-of-numbers estimate
used here is
\[
 \#(2Q\cap\mathcal L)
   \le \exp(O(D\log(2+D)))\,\operatorname{vol}(Q)\,
                                    \#(Q^\circ\cap\mathcal L^*).
                                                        \tag{5}
\]
Indeed, if \(\lambda_i,\lambda_i^*\) are successive
minima for \(Q,\mathcal L\) and \(Q^\circ,\mathcal L^*\),
their reciprocal products obey
\(\lambda_i\lambda_{D+1-i}^*\le D^{3/2}\).
This follows from the Euclidean successive-minima
transference theorem of
[Banaszczyk](https://doi.org/10.1007/BF01445125):
send \(Q\) by a linear map to a cube, use the Euclidean
ball inside the cube and the Euclidean ball of radius
\(D^{-1/2}\) inside its polar. Minkowski's second theorem
gives \(\operatorname{vol}(Q)\asymp_D 1/\prod_i\lambda_i\)
with factors at most exponential in \(O(D\log(2+D))\).
The usual lattice-point minima bounds imply
\[
 \#(2Q\cap\mathcal L)\le C^D\!\prod_i\max(1,\lambda_i^{-1}),
 \qquad
 \prod_i\max(1,(\lambda_i^*)^{-1})
   \le (CD)^D\#(Q^\circ\cap\mathcal L^*).
\]
The lower counting bound follows by taking integer
combinations of independent minima vectors with
coefficients \(|c_i|\le1/(D\lambda_i^*)\).
For an elementary upper bound use a lattice basis
adapted to a flag through the successive minima.
Choose decreasing dyadic moduli \(m_i\asymp
\max(1,1/\lambda_i)\) with \(m_i>4/\lambda_i\) whenever
needed. If two lattice points of \(2Q\) share those
coordinate residues, divide their difference by
\(m_j\) at the largest nonzero coordinate \(j\).
Dyadic divisibility gives a lattice vector outside
the preceding flag with norm below \(\lambda_j\).
Thus the residue map is injective. Combining these
bounds with transference pays
\(\prod_i\max(1,\lambda_i)\) by the one dual count
in (4), proving (5). In particular (5) does not assume
that the strip contains a full lattice basis.

Since \(\operatorname{vol}(Q)\le
H_0\exp(O(d))L^{O(1)}/V\), the projection of
\(2Q\cap\mathcal L\) has at most
\[
                          H_0\,n^{o(1)}/V                   \tag{6}
\]
distinct integer points.

## 3. Return to the original cubic scores

Fix one actual \(z'\) for the captured mass in (3).
There are at least \(n^2/L'\) actual \(z\)'s in its
translated projected strip, by the atom bound on
\(\mu\). Call this true set \(B\); it lies in the one
fixed score fold under consideration. Both \(|S+B|\le
Ln^2\) and \(|B|\ge n^2/L'\) hold. Ruzsa covering gives
\(S\subset X_0+B-B\) with \(|X_0|\le L''\).
Moreover \(B-B\) lies in the projection of
\(2Q\cap\mathcal L\), a centered convex progression of
rank at most \(d+1\); use any basis of \(\mathcal L\)
and its integer first-coordinate projection.
By (6) and (1) its cardinality is at most
\(n^{3-\eta+o(1)}\).
The [cubic occupancy bound for all sublogarithmic-rank
convex progressions](../checkpoints/original-all-sublog-rank-and-fixed-near-unit-width.md)
then allows at most \(n^{1-\eta/3+o(1)}\) of the genuine
roots in each translated progression, a contradiction.

The argument can also handle a high subset of fractional
density \(n^{-\delta}\) in the supplied chart: if the mean is
\(n^{-\delta-o(1)}\) and the coarse loss remains subpower,
choose the dyadic total cutoff at
\((\delta/2)\log_2 n+o(\log n)\), with a slowly vanishing
margin (the number of boxes is subpower since
\(d\log(2+d)=o(\log n)\)). The retained true core then
has \(n^{2-\delta-o(1)}\) points, Ruzsa covering pays
\(n^{\delta+o(1)}\) translates, and the dual progression
volume is at most \(H_0 n^{\delta/2+o(1)}/V\). Thus a
sufficient volume is \(V\ge (H_0/n^3)n^{7\delta/2+\eta}\).
The main statement (1) uses subpower mean and coarse losses. Obtaining a large
coarsely proper chart of the required volume inside
the **actual** common angular bank is the missing
supplier, not a conclusion of the Fejér or lattice
steps above.
