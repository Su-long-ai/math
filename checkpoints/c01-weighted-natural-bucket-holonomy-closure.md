# C01 checkpoint — atom cap plus K_{2,13} pays the natural-bucket holonomy exceptions

**Status: PROVED weighted fourth-trace closure of the coarse natural-bucket aggregation on one fixed \((z,\eta)\) graph. Scalar eighth remains OPEN.**

C04 checkpoint 20 proves that, on one fixed scalar level \(D\), exact
\[
z=\Delta\Tau
\]
and nonzero affine-center difference
\[
\eta=\Theta_{\mathbf Q}-\tau,
\]
the physical same-level edge graph has:

1. source and target natural-triple clusters of size at most \(12\);
2. after collapsing those clusters, any two distinct source clusters have at
   most \(12\) common physical targets, and symmetrically in reverse;
3. edge character, up to a fixed scalar,
   \[
   \chi(\Sigma_r-\Sigma_q);
   \]
4. character holonomy \(1\) on a physical \(C_4\) only when the two sources
   lie in one exact endpoint bucket
   \[
   B=(\Sigma,\Tau)
   \]
   or the two targets lie in one exact endpoint bucket.

Checkpoint 20 then bounded the surviving fourth trace by the coarse positive
bucket loads
\[
\sum_B R_B^2+\sum_B C_B^2.
\]

For the **actual row-normalized conditional operator**, one can do better:
retain the atom cap
\[
b_q\le\beta=n^{-2}
\]
inside the fourth trace and use the \(K_{2,13}\) codegree before replacing the
same-bucket contribution by \(R_B^2\).

This gives
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
\beta\,\mu\,H+\beta^2\mu^2,
}
\tag{1}
\]
where
\[
\mu=\sum_q b_q,
\qquad
H=\sum_{q\to r}b_qb_r.
\]

Since
\[
H\le\mu^2,\qquad \mu\le1,
\]
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{2}
\]

Thus the endpoint-bucket square-load obstruction of C04 checkpoint 20 is
paid at the natural fourth-trace scale without invoking the signed A02
hybrid energy and without any triangle sum over buckets.

## 1. The actual weighted matrix

Work in one fixed physical graph
\[
E=E_{D,z,\eta}.
\]

Let the true conditional record coefficients be \(a_q\), with positive
majorants
\[
|a_q|\le b_q\le\beta,
\qquad
\mu=\sum_q b_q.
\tag{3}
\]

As in C04's beta-zero inverse lemma, the original quadratic form is
\[
\mathcal Q_\chi
=
\sum_{(q,r)\in E}
a_q\overline{a_r}\,
\kappa(q,r)\,
\chi(\Sigma_r-\Sigma_q),
\tag{4}
\]
where \(|\kappa(q,r)|\le1\) contains the remaining unit physical phases.

Put
\[
x_q=
\begin{cases}
a_q/\sqrt{b_q},&b_q>0,\\
0,&b_q=0.
\end{cases}
\]
Then
\[
\|x\|_2^2
=
\sum_q\frac{|a_q|^2}{b_q}
\le\mu.
\tag{5}
\]

Define the weighted physical operator
\[
\boxed{
\mathsf A_\chi(q,r)
=
1_E(q,r)\,
\sqrt{b_qb_r}\,
\kappa(q,r)\,
\chi(\Sigma_r-\Sigma_q).
}
\tag{6}
\]

Then
\[
\mathcal Q_\chi
=
\langle x,\mathsf A_\chi x\rangle.
\tag{7}
\]

Thus (6), not an arbitrary unweighted support matrix, is the correct
fourth-trace object for the true beta-zero coefficients.

Write
\[
d_b(q)
=
\sum_{r:q\to r} b_r
\tag{8}
\]
and
\[
H
=
\|\mathsf A_\chi\|_{S_2}^2
=
\sum_{q\to r} b_qb_r
=
\sum_q b_qd_b(q).
\tag{9}
\]
The Hilbert mass is independent of \(\chi\) and \(\kappa\).

Trivially
\[
H\le\mu^2.
\tag{10}
\]

## 2. Character averaging leaves only equal-source-bucket or equal-target-bucket rectangles

C04 checkpoint 20 gives the exact cross-ratio holonomy identity.

Average over the full multiplicative character group. Every genuinely
cross-bucket rectangle is annihilated exactly. Therefore
\[
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\]
is bounded by the union of:

- source-exceptional rectangles whose two source records lie in one exact
  bucket \(B=(\Sigma,\Tau)\);
- target-exceptional rectangles whose two target records lie in one exact
  bucket.

It suffices to estimate the source contribution; reverse symmetry gives the
same target bound.

For source records \(q,q'\), define
\[
I(q,q')
=
\langle \mathsf A(q,\cdot),\mathsf A(q',\cdot)\rangle.
\]
Then
\[
|I(q,q')|
\le
\sqrt{b_qb_{q'}}
\sum_{r\in N(q)\cap N(q')} b_r.
\tag{11}
\]

## 3. Natural-triple clusters

Inside one endpoint bucket \(B=(\Sigma,\Tau)\), group source records by
their natural triple
\[
C=(\Sigma,\Tau,k).
\]

C04 checkpoint 20 proves every such physical cluster has
\[
\boxed{|C|\le12.}
\tag{12}
\]

Let
\[
R_q
=
\|\mathsf A(q,\cdot)\|_2^2
=
b_qd_b(q),
\tag{13}
\]
and
\[
R_C=\sum_{q\in C}R_q.
\]

For two records inside the same cluster, use no codegree information:
\[
\sum_{q,q'\in C}|I(q,q')|^2
\le
\left(\sum_{q\in C}R_q\right)^2
=
R_C^2.
\tag{14}
\]

Since
\[
\sum_{q\in C}b_q\le12\beta
\]
and
\[
d_b(q)\le\mu,
\]
\[
\boxed{
R_C\le12\beta\mu.
}
\tag{15}
\]

Hence, summing over all source clusters,
\[
\begin{aligned}
\mathcal T_{\rm same\ cluster}
&\le
\sum_C R_C^2\\
&\le
(12\beta\mu)
\sum_C R_C\\
&=
\boxed{
12\beta\mu H.
}
\end{aligned}
\tag{16}
\]

This already includes the diagonal \(q=q'\).

## 4. Distinct clusters inside one endpoint bucket

Now let \(C\ne C'\) be two distinct natural-triple source clusters in the
same exact bucket.

C04 checkpoint 20 proves
\[
\boxed{
|N(C)\cap N(C')|
\le12
}
\tag{17}
\]
at the physical-record level after the bounded cluster collapse.
Equivalently, for every
\[
q\in C,\qquad q'\in C',
\]
there are at most \(12\) common physical targets.

Using \(b_r\le\beta\),
\[
\sum_{r\in N(q)\cap N(q')}b_r
\le12\beta.
\tag{18}
\]

Therefore by (11),
\[
\boxed{
|I(q,q')|^2
\le
144\beta^2 b_qb_{q'}.
}
\tag{19}
\]

Sum over all distinct-cluster source pairs inside all buckets:
\[
\begin{aligned}
\mathcal T_{\rm different\ clusters}
&\le
144\beta^2
\sum_B
\left(\sum_{q\in B}b_q\right)^2\\
&\le
144\beta^2
\left(\sum_qb_q\right)^2\\
&=
\boxed{
144\beta^2\mu^2.
}
\end{aligned}
\tag{20}
\]

No bound on the number of buckets is used.

## 5. Source- and target-exceptional trace

Combining (16) and (20),
\[
\boxed{
\mathcal T_{\rm source}
\le
12\beta\mu H
+
144\beta^2\mu^2.
}
\tag{21}
\]

The reverse \(K_{2,13}\) theorem gives the same estimate for the
target-exceptional rectangles:
\[
\boxed{
\mathcal T_{\rm target}
\le
12\beta\mu H
+
144\beta^2\mu^2.
}
\tag{22}
\]

The intersection of the two exceptional sets may be counted twice, which
only enlarges the upper bound.

Therefore
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\le
24\beta\mu H
+
288\beta^2\mu^2.
}
\tag{23}
\]

This is the claimed weighted fourth-trace theorem.

## 6. Genuine conditional scale

For the true first-prime conditional output,
\[
\boxed{\beta=n^{-2}.}
\tag{24}
\]

Also
\[
\mu\le1,\qquad H\le\mu^2.
\]

Thus
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}\mu^3.
}
\tag{25}
\]

In particular,
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
n^{-2+o(1)}.
}
\tag{26}
\]

This is precisely the fourth-trace scale identified as sufficient in C04
checkpoint 20.

## 7. Why this is not the forbidden hybrid-energy shortcut

A02's hybrid theorem controls the signed edge sums
\[
\nu(\tau,\rho)
\]
in \(L^2\). It does **not** directly control the positive bucket loads
\[
R_B,C_B.
\]

The proof above never makes that substitution.

Instead it:

1. writes the actual beta-zero coefficient matrix with square-root positive
   majorants;
2. uses exact character holonomy to reduce the fourth trace;
3. uses the physical \(K_{2,13}\) common-neighbor theorem **inside the
   surviving bucket exceptions**;
4. spends the true atom cap \(b_q\le n^{-2}\).

So the missing saving comes from physical codegree plus atom scale, not from
reinterpreting signed hybrid energy as a positive load.

## 8. Operator consequence

Since
\[
\|\mathsf A_\chi\|_{\rm op}
\le
\|\mathsf A_\chi\|_{S_4},
\]
(25) gives
\[
\boxed{
\left(
\frac1{p-1}
\sum_\chi
\|\mathsf A_\chi\|_{\rm op}^4
\right)^{1/4}
\ll
n^{-1/2+o(1)}\mu^{3/4}.
}
\tag{27}
\]

For the quadratic form,
\[
|\mathcal Q_\chi|
\le
\mu\,
\|\mathsf A_\chi\|_{\rm op},
\]
so
\[
\boxed{
\left(
\frac1{p-1}
\sum_\chi
|\mathcal Q_\chi|^4
\right)^{1/4}
\ll
n^{-1/2+o(1)}\mu^{7/4}.
}
\tag{28}
\]

Checkpoint 20's architecture uses the fourth-trace scale (25) before the
remaining outer prime/row normalizations are reconstructed. Equation (25),
not the crude pointwise consequence (28), is the integration statement.

## 9. Scope

The theorem applies on the fixed
\[
(D,z,\eta),\qquad \eta\ne0,
\]
natural-coordinate live graph of C04 checkpoints 19--20.

It uses the full multiplicative-character average. This quantifier is
legitimate for the current assigned-prime residue inversion; the principal
character is the uniform baseline and is separated as in the existing C01
character-average ledger.

It does **not** yet pay:

- the affine-center neutral lane \(\eta=0\);
- the square-neutral / zero-\(\Sigma\) exceptional sectors already separated
  in the natural-bucket checkpoints;
- aggregation over different exact \((z,\eta)\) graphs if that aggregation
  is not already orthogonal in the surrounding Fourier/Mellin coordinates.

## 10. Successor

The coarse \((\Sigma,\Tau)\)-bucket aggregation inside one fixed
\((z,\eta\ne0)\) graph is now closed at fourth-trace scale.

The next integration audit is therefore exact:

> determine whether the surrounding A02/A03 Fourier--Mellin decomposition
> keeps different \((z,\eta)\) graphs as orthogonal/direct-sum coordinates
> until after the character fourth-trace estimate.

If yes, the nonneutral beta-zero branch is closed modulo the already-paid
axis/square-neutral sectors.

If not, identify the first replication map in \(z\) or \(\eta\); do not
reopen the endpoint-bucket problem.

No global STATUS.md or HANDOFF.md edit is made.
