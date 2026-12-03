# C04 checkpoint 18 — weighted \(K_{2,17}\) fourth-trace reduction for exact \((y,\tau)\) shift curves

**Status.** PROVED abstract weighted Schatten reduction for C01 checkpoint 22's exact shift-curve incidence graph.  
This does **not** close the \(\beta=0\) residual.  It isolates, without losing the physical amplitudes, the only two positive replication budgets that remain after the algebraic \(K_{2,17}\) theorem:

1. source-cluster fan energy;
2. exact shift-vertex column-load energy.

It also records an important no-go: once the physical operator has been collapsed to the source-to-shift incidence matrix, a Jacobi factor depending only on the shift vertex is merely a column unitary and gives no singular-value saving.

## 1. Algebraic input from C01 checkpoint 22

Fix one exact
\[
(D,u,z),
\qquad
u=\Delta\Sigma\ne0,
\qquad
z=\Delta\Tau.
\]

For each physical source record \(q\), C01 checkpoint 22 constructs an exact shift locus
\[
\Gamma_q^{u,z}
\subset
\mathbb A^2_{y,\tau},
\]
where
\[
y=\Delta k,
\qquad
\tau=\Delta C_+.
\]

The proved facts are:

- every generic \(\Gamma_q^{u,z}\) is an irreducible curve of degree at most \(4\);
- the exceptional target-\(\Sigma\) hyperplane gives at most three affine lines;
- two distinct collapsed source loci have at most \(16\) common exact shift points;
- a common-component source cluster contains at most \(16\) physical sources;
- one physical source / exact shift incidence contains at most \(12\) physical target records.

Let
\[
\mathfrak C
\]
be the partition of the physical source set into these common-component clusters.  Thus
\[
\boxed{|C|\le16\qquad(C\in\mathfrak C).}
\tag{1}
\]

For two physical sources lying in **different** clusters,
\[
\boxed{
|\Gamma_q^{u,z}\cap\Gamma_{q'}^{u,z}|
\le16.
}
\tag{2}
\]

## 2. Arbitrary physical amplitude matrix

Let
\[
\mathcal L
\]
be any exact shift menu in \((y,\tau)\).  Let
\[
A=(A_{q\ell})_{q,\ell},
\qquad
\ell=(y,\tau)\in\mathcal L,
\]
be any complex matrix such that
\[
A_{q\ell}=0
\quad\text{unless}\quad
\ell\in\Gamma_q^{u,z}.
\tag{3}
\]

The entry may already contain:

- the sum over the at-most-\(12\) physical targets above one incidence;
- the genuine \(1/(N_gN_h)\) factors;
- endpoint coefficients;
- B09/A01 unit phases;
- arbitrary deletions of physical atoms.

No entrywise positivity is assumed.

Define the row and column square loads
\[
R_q
=
\sum_{\ell}|A_{q\ell}|^2,
\tag{4}
\]
\[
C_\ell
=
\sum_q|A_{q\ell}|^2.
\tag{5}
\]

For one common-component cluster put
\[
R_C=\sum_{q\in C}R_q.
\tag{6}
\]

## 3. Exact fourth-trace expansion

The Schatten fourth power is
\[
\|A\|_{S_4}^4
=
\operatorname{tr}(AA^*)^2
=
\sum_{q,q'}
\left|
\sum_\ell
A_{q\ell}\overline{A_{q'\ell}}
\right|^2.
\tag{7}
\]

Split the source pair into:

- \(q,q'\) in the same common-component cluster;
- \(q,q'\) in different clusters.

## 4. Same-cluster term is exactly a source-fan budget

For one cluster \(C\),
\[
\sum_{q,q'\in C}
|\langle A_q,A_{q'}\rangle|^2
\le
\left(\sum_{q\in C}\|A_q\|_2^2\right)^2
=
R_C^2.
\tag{8}
\]

Therefore
\[
\boxed{
\mathcal T_{\rm cluster}
\le
\sum_{C\in\mathfrak C}R_C^2.
}
\tag{9}
\]

The constant cluster size \(16\) has not been spent by a crude triangle inequality.

## 5. Different clusters are controlled by shift-column load

For \(q,q'\) in different clusters, the support intersection in \(\ell\) has size at most \(16\) by (2).  Cauchy on that intersection gives
\[
\left|
\sum_\ell
A_{q\ell}\overline{A_{q'\ell}}
\right|^2
\le
16
\sum_\ell
|A_{q\ell}|^2|A_{q'\ell}|^2.
\tag{10}
\]

Sum over all different-cluster pairs:
\[
\begin{aligned}
\mathcal T_{\rm cross}
&\le
16
\sum_\ell
\sum_{q,q'}
|A_{q\ell}|^2|A_{q'\ell}|^2\\
&=
16
\sum_\ell C_\ell^2.
\end{aligned}
\tag{11}
\]

Hence the exact weighted theorem is
\[
\boxed{
\|A\|_{S_4}^4
\le
\sum_{C\in\mathfrak C}R_C^2
+
16\sum_{\ell\in\mathcal L}C_\ell^2.
}
\tag{12}
\]

Restoring the at-most-\(12\) physical target multiplicity inside one incidence changes nothing if it is already included in \(A_{q\ell}\); if one first works with one target per incidence and then sums absolutely, it costs only an absolute constant.

## 6. Useful max-load corollary

Let
\[
H=\sum_{q,\ell}|A_{q\ell}|^2
=\sum_qR_q
=\sum_\ell C_\ell.
\tag{13}
\]

Since \(|C|\le16\),
\[
R_C\le16\max_qR_q
\]
and
\[
\sum_C R_C^2
\le
16(\max_qR_q)H.
\tag{14}
\]

Also
\[
\sum_\ell C_\ell^2
\le
(\max_\ell C_\ell)H.
\tag{15}
\]

Thus
\[
\boxed{
\|A\|_{S_4}^4
\le
16\bigl(
\max_qR_q+\max_\ell C_\ell
\bigr)H
}
\tag{16}
\]
up to an absolute harmless adjustment of the constant.

This is the exact weighted analogue of the unweighted \(K_{2,17}\) incidence theorem that is useful for operator estimates.

## 7. Jacobi shift phase is spectrally neutral after this collapse

At fixed \(z\), the assigned-prime square residue is
\[
\rho(\ell)
=
y^2-z^2\pmod p.
\]

For any multiplicative character \(\chi\), define
\[
D_\chi(\ell,\ell)
=
\chi(\rho(\ell))
\]
on the nonzero-residue support.

Then
\[
D_\chi
\]
is a diagonal unitary, so
\[
\boxed{
\|AD_\chi\|_{S_4}
=
\|A\|_{S_4},
\qquad
\|AD_\chi\|_{\rm op}
=
\|A\|_{\rm op}.
}
\tag{17}
\]

Therefore:

> after all target information has been compressed to the exact shift vertex
> \(\ell=(y,\tau)\), the Jacobi character by itself cannot improve the
> singular values.

Any character cancellation must be used **before** or **across** a richer physical factorization, or by averaging the actual character-dependent Gram/rectangle phase as in C01 checkpoint 19.

This prevents a false “bounded codegree + column character = spectral saving” shortcut.

## 8. Relation to A02's hybrid exact-shift energy

A02 proves, for true row-normalized atoms with
\[
|a_r|\le b_r\le\beta=n^{-2},
\qquad
\mu=\sum_rb_r,
\]
that a fixed exact outer shift has physical degree
\[
D_{\tau}=M^{o(1)}
\]
and for **any** secondary label \(\rho\),
\[
\sum_{\tau,\rho}
|\nu(\tau,\rho)|^2
\ll
M^{o(1)}\beta\mu^3.
\tag{18}
\]

Thus the source-fan side of (12) is already compatible with the correct \(n^{-2}\) hybrid scale once exact \(\tau\) is retained.

What (18) does **not** automatically give is
\[
\sum_{\ell=(y,\tau)} C_\ell^2
\]
for the particular source-to-shift amplitude matrix after all physical target coefficients are assembled.  That is a positive shift-vertex replication quantity, not the signed \(\nu\)-energy unless the exact factorization is written.

Hence the new C04 frontier is sharply localized:

\[
\boxed{
\text{audit / bound the exact shift-column square load }
\sum_{y,\tau}C_{y,\tau}^2
\text{ with the original row weights.}
}
\tag{19}
\]

If it is at the same hybrid scale as the source-fan term, (12) immediately supplies the desired sparse physical fourth-trace estimate on the fixed \((u,z)\) block.

## 9. No overclaim

Checkpoint 18 proves:

- a fully weighted \(K_{2,17}\) fourth-trace theorem;
- exact separation of common-component and cross-component replication;
- spectral neutrality of a pure shift-column Jacobi phase.

It does **not** prove:

- the missing column-load estimate (19);
- the \(\beta=0\) scalar closure;
- a uniform fixed-character saving.

**NEXT.** Factor the actual A02/A01 fixed-\((u,z)\) coefficient through the matrix \(A_{q,(y,\tau)}\) and identify \(C_{y,\tau}\) with a known exact-shift / reverse-fibre positive energy, or construct a counterexample showing that this positive column load can still be power-large despite the \(K_{2,17}\) support theorem.
