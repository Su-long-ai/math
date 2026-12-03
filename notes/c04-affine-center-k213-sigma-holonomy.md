# C04 checkpoint 20 — fixed affine-center-difference graph: \(K_{2,13}\) and exact \(\Sigma\)-Jacobi \(C_4\) holonomy

**Status.** PROVED on the natural-coordinate live branch.  
This is the multi-bucket successor to checkpoint 19.

Fix one scalar level \(D\), one exact
\[
z=\Delta\Tau,
\]
and one nonzero affine-center difference
\[
\eta:=\Theta_{\mathbf Q}-\tau.
\]

Build the physical directed graph whose edges are same-level record pairs
\[
q_0\to q_1
\]
satisfying
\[
\Tau_1-\Tau_0=z,
\qquad
\frac{3\bigl((k_1-k_0)^2-z^2\bigr)}
     {8(\Sigma_1-\Sigma_0)}
=\eta,
\qquad
\Sigma_1\ne\Sigma_0.
\]

Then:

1. after collapsing the at-most-\(12\) physical lifts of one natural source triple
   \[
   (\Sigma,\Tau,k),
   \]
   two distinct source classes have at most \(12\) common physical targets;
2. the same statement holds in reverse;
3. the Jacobi phase on every edge is, up to a fixed scalar,
   \[
   \chi_p(\Sigma_1-\Sigma_0);
   \]
4. on a physical \(C_4\), the multiplicative holonomy equals \(1\) iff the two source \(\Sigma\)-coordinates coincide or the two target \(\Sigma\)-coordinates coincide.

Consequently a full multiplicative-character average of the weighted fourth trace kills every genuinely cross-\(\Sigma\)-bucket rectangle **exactly**.

## 1. Edge equation

Write a natural record as
\[
q=(\Sigma,h,\Tau,k)
\]
on fixed scalar level \(D\).

For an edge \(q_0\to q_1\), put
\[
u=\Sigma_1-\Sigma_0,
\qquad
y=k_1-k_0.
\]

Checkpoint 19 gives
\[
W_\square=6u\eta
\]
and the affine-center relation is
\[
\boxed{
y^2-z^2=\frac{8\eta}{3}u.
}
\tag{1}
\]

Set
\[
c:=\frac{8\eta}{3}.
\]

Thus
\[
\boxed{
(k_1-k_0)^2-c(\Sigma_1-\Sigma_0)=z^2.
}
\tag{2}
\]

The edge also has
\[
\Tau_1=\Tau_0+z.
\tag{3}
\]

## 2. Common-target fibre for two sources

Take two source records
\[
q_0=(\Sigma_0,h_0,\Tau_0,k_0),
\]
\[
q_0'=(\Sigma_0',h_0',\Tau_0',k_0').
\]

Suppose one target \(q_1\) is adjacent to both.

Equation (3) immediately forces
\[
\boxed{\Tau_0=\Tau_0'.}
\tag{4}
\]

Now apply (2) for the two sources:
\[
(k_1-k_0)^2-c(\Sigma_1-\Sigma_0)=z^2,
\]
\[
(k_1-k_0')^2-c(\Sigma_1-\Sigma_0')=z^2.
\]

Subtracting gives
\[
-2k_1(k_0-k_0')
+(k_0^2-k_0'^2)
-c(\Sigma_0'-\Sigma_0)
=0.
\tag{5}
\]

### Case \(k_0\ne k_0'\)

Equation (5) determines \(k_1\) uniquely:
\[
\boxed{
k_1=
\frac{
k_0^2-k_0'^2-c(\Sigma_0'-\Sigma_0)
}{
2(k_0-k_0')
}.
}
\tag{6}
\]

Then either equation (2) determines \(\Sigma_1\) uniquely because
\[
c\ne0.
\]

The target values
\[
(\Sigma_1,\Tau_1,k_1)
\]
are fixed.  The natural level equation
\[
8D
=
-h_1^3
-3h_1\Sigma_1^2
+6h_1\Tau_1
+6k_1\Sigma_1
+8\kappa h_1
\]
is cubic in \(h_1\), hence has at most three values.

For each
\[
(\Sigma_1,h_1,\Tau_1,k_1)
\]
the natural-coordinate physical lift is at most four.

Therefore
\[
\boxed{
\#\{\text{common physical targets}\}\le12.
}
\tag{7}
\]

### Case \(k_0=k_0'\)

Equation (5) reduces to
\[
c(\Sigma_0'-\Sigma_0)=0.
\]

Since \(c\ne0\),
\[
\Sigma_0=\Sigma_0'.
\]

Together with (4), the two sources have the same natural triple
\[
(\Sigma_0,\Tau_0,k_0).
\]

For this fixed triple, the source defect \(h_0\) satisfies one cubic level
equation, and each natural quadruple has at most four physical lifts.
Hence one common-component source cluster contains at most
\[
\boxed{12}
\tag{8}
\]
physical records.

So after collapsing those constant clusters, the source-to-target physical
graph is
\[
\boxed{K_{2,13}\text{-free}.}
\tag{9}
\]

## 3. Reverse codegree

Reverse an edge.  Then
\[
z\mapsto-z,
\qquad
u\mapsto-u,
\qquad
y\mapsto-y,
\qquad
\eta\mapsto-\eta.
\]

The same calculation applies verbatim.  Thus the target-side common-neighbor
statement and cluster bound are also
\[
\boxed{12.}
\tag{10}
\]

## 4. The edge character is a genuine \(\Sigma\)-difference character

Checkpoint 19 gives
\[
\chi_p(W_\square)
=
\chi_p(6)\chi_p(u)\chi_p(\eta).
\]

At fixed \(\eta\), the factors
\[
\chi_p(6)\chi_p(\eta)
\]
are global constants.  Therefore the physical edge phase is exactly
\[
\boxed{
\chi_p(\Sigma_1-\Sigma_0)
}
\tag{11}
\]
up to one harmless scalar.

This phase depends on both endpoints and is **not** a mere column unitary
when the graph is kept on physical source/target records.

## 5. Exact \(C_4\) holonomy

Take a physical rectangle with source records
\[
a,b
\]
and target records
\[
c,d.
\]

Write their natural sum coordinates as
\[
S_a,S_b,S_c,S_d.
\]

Assume every edge lies on the live
\[
u\ne0
\]
branch.

The multiplicative character accumulated around the rectangle is the
character of the cross ratio
\[
\boxed{
R(a,b;c,d)
=
\frac{
(S_c-S_a)(S_d-S_b)
}{
(S_c-S_b)(S_d-S_a)
}.
}
\tag{12}
\]

Now
\[
\begin{aligned}
&(S_c-S_a)(S_d-S_b)
-(S_c-S_b)(S_d-S_a)\\
&=
(S_a-S_b)(S_c-S_d).
\end{aligned}
\tag{13}
\]

Therefore
\[
\boxed{
R=1
\iff
S_a=S_b
\quad\text{or}\quad
S_c=S_d.
}
\tag{14}
\]

There is no other algebraic holonomy-one branch.

This is much cleaner than the rational Jacobi \(d\)-kernel from the
equal-voltage theta route.

## 6. Equality of \(\Sigma\) automatically means equality of the full endpoint bucket inside a \(C_4\)

All four edges have the same fixed
\[
z=\Tau_{\rm target}-\Tau_{\rm source}.
\]

If sources \(a,b\) share one target, then
\[
\Tau_a+z=\Tau_c=\Tau_b+z,
\]
so
\[
\Tau_a=\Tau_b.
\]

Hence
\[
S_a=S_b
\]
inside a rectangle means that \(a,b\) lie in the same exact natural endpoint
bucket
\[
\boxed{
(\Sigma,\Tau).
}
\tag{15}
\]

Likewise
\[
S_c=S_d
\]
means the two targets lie in the same exact target bucket.

Thus the only character-holonomy exceptions are **exactly the coarse
endpoint buckets that remain after C01 checkpoint 23**.

## 7. Weighted full-character fourth trace

Let
\[
A=(A_{qr})
\]
be any complex amplitude matrix supported on this fixed-\((z,\eta)\)
physical graph.  It may contain the true row weights, endpoint coefficients,
and arbitrary physical deletions.

For a multiplicative character \(\chi\), define
\[
A_\chi(q,r)
=
A_{qr}\chi(\Sigma_r-\Sigma_q).
\tag{16}
\]

Average over the **full** multiplicative character group of
\(\mathbf F_p^\times\).  Character orthogonality in the fourth trace keeps
only rectangles with
\[
R=1.
\]

By (14)--(15), every surviving rectangle has either its two sources in one
exact source bucket \(B=(\Sigma,\Tau)\), or its two targets in one exact
target bucket.

Define
\[
R_B
=
\sum_{\substack{q\in B\\r}}
|A_{qr}|^2,
\qquad
C_B
=
\sum_{\substack{r\in B\\q}}
|A_{qr}|^2.
\tag{17}
\]

Then
\[
\boxed{
\frac1{p-1}
\sum_{\chi}
\|A_\chi\|_{S_4}^4
\le
\sum_{B}R_B^2
+
\sum_{B}C_B^2.
}
\tag{18}
\]

**Proof.** For one source bucket \(B\),
\[
\sum_{q,q'\in B}
|\langle A_q,A_{q'}\rangle|^2
\le
\left(
\sum_{q\in B}\|A_q\|_2^2
\right)^2
=
R_B^2.
\]
Sum over source buckets; repeat on the target side.  Double counting the
intersection only enlarges the upper bound. \(\square\)

No unweighted support count enters (18).

## 8. Nonprincipal character average

For residue inversion one eventually removes the principal character.

Equation (18) is stated for the full character group because then
orthogonality is exact.

The principal term can be separated explicitly:
\[
\frac1{p-1}\|A_{\mathbf 1}\|_{S_4}^4.
\]

C01 checkpoint 05e61eca proves that the residue argument may retain the
character average until the analytic estimate; the principal piece is the
uniform residue baseline and is not part of the centered nonprincipal
discrepancy.

Thus (18) has the correct quantifier for the current Mellin integration.

## 9. Impact on the coarse-bucket frontier

C01 checkpoint 23 proves the optimal complete Jacobi convolution **inside**
one fixed endpoint-bucket pair.

Checkpoint 20 proves that after the affine-center refactor, the full
character-averaged fourth trace across **many** \(\Sigma\)-buckets has no
genuinely cross-bucket holonomy-one rectangles at all.

The entire remaining aggregation is compressed to the positive bucket load
terms
\[
\boxed{
\sum_B R_B^2+\sum_B C_B^2.
}
\tag{19}
\]

This is a much narrower quantity than an arbitrary block-matrix norm.

The \(K_{2,13}\) theorem (9) is an independent physical-mask guarantee and
can be used to control cross-bucket support before weights.

## 10. Exact successor

The highest-value remaining ledger is now:

> bound the endpoint-bucket square loads
> \[
> \sum_B R_B^2,\qquad \sum_B C_B^2
> \]
> with the original A01 row-normalized amplitudes.

There are two plausible existing inputs:

1. C01's newest true-row-anchored joint \(J\)-\(\tau\) fibre collapse;
2. A02's exact-shift hybrid energy, after refining the secondary label by
   the exact endpoint bucket.

If either gives
\[
\sum_B R_B^2+\sum_B C_B^2
\]
at the natural \(n^{-2+o(1)}\) fourth-trace scale, the coarse
\((\Sigma,\Tau)\)-bucket aggregation is closed without summing block norms by
triangle inequality.
