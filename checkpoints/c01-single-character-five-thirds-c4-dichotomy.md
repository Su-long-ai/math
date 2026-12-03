# C01 checkpoint — single-character trace closes up to A_t=n^(5/3); every survivor is already C4-dense

**Status: PROVED exponent dichotomy. Scalar eighth remains OPEN.**

Let
\[
A_t=\sum_g\frac{C_g(t)}{N_g}
\]
on one fixed nonzero exact level.

C05's exact vertex-mass bridge gives the physical record majorants
\[
0\le b_q\le\beta=n^{-2+o(1)},
\qquad
\mu_t=\sum_qb_q=\frac{A_t}{n^2}.
\tag{1}
\]

C03 checkpoint 32 proves that for the actual one B09 multiplicative
character, distinct fixed sources plus one target leave at most
\(O(nM^{o(1)})\) second-target closings.

Weighted directly, that theorem gives
\[
\boxed{
\mathcal T_t
\ll
M^{o(1)}\,n\,\beta\,\mu_t^3
}
\tag{2}
\]
for the generic one-character fourth trace, with the standard zero and
denominator lanes included at the same scale.

Substituting (1),
\[
\boxed{
\mathcal T_t
\ll
n^{-7+o(1)}A_t^3.
}
\tag{3}
\]

Therefore
\[
A_t\le n^{5/3+o(1)}
\]
already implies
\[
\boxed{
\mathcal T_t\le n^{-2+o(1)}.
}
\tag{4}
\]

Hence every genuinely surviving exact level must satisfy
\[
\boxed{
A_t\ge n^{5/3-o(1)}.
}
\tag{5}
\]

This has a strong physical consequence: the active-row graph already lies
above the \(C_4\) / theta_{2,L} threshold.

---

## 1. Weighted single-character trace

Let
\[
\theta(q,r)=\lambda(q,r)/\mu(q,r)
\]
be the actual physical quotient phase.

For fixed distinct source records \(q_0,q_1\) and one target \(r_0\),
C03 proves
\[
\#\{r_1:
H_\theta(q_0,q_1;r_0,r_1)=1\}
\le
8nM^{o(1)}.
\tag{6}
\]

Every target record has mass at most \(\beta\), so its weighted
continuation mass is
\[
\le
8nM^{o(1)}\beta.
\tag{7}
\]

Summing the first target costs \(\mu_t\), and summing ordered distinct
source pairs costs at most \(\mu_t^2\).

Thus
\[
\mathcal T_{\rm off}
\ll
M^{o(1)}n\beta\mu_t^3.
\tag{8}
\]

For the source diagonal \(q_0=q_1\), holonomy is automatic, but
\[
\sum_qb_q^2\le\beta\mu_t.
\]
The two free target masses contribute \(\mu_t^2\), hence
\[
\mathcal T_{\rm diag}
\le
\beta\mu_t^3,
\tag{9}
\]
which is smaller than (8).

The finitely many zero/denominator charts have two-sided \(O(nM^{o(1)})\)
physical degree and obey the same bound.

This proves (2).

---

## 2. Threshold A_t=n^(5/3)

Using
\[
\beta=n^{-2+o(1)},
\qquad
\mu_t=A_t/n^2,
\]
equation (2) becomes
\[
\mathcal T_t
\ll
n^{1+o(1)}
n^{-2}
\left(\frac{A_t}{n^2}\right)^3
=
\boxed{
n^{-7+o(1)}A_t^3.
}
\tag{10}
\]

The target is
\[
n^{-2+o(1)}.
\]

So the trace is target-safe whenever
\[
A_t^3\le n^{5+o(1)},
\]
i.e.
\[
\boxed{
A_t\le n^{5/3+o(1)}.
}
\tag{11}
\]

A fixed-power counterexample may therefore be restricted, with subpower
slack, to (5).

---

## 3. Superlinear row support becomes n^(5/3)

A01 gives the uniform row translation bound
\[
\frac{C_g(t)}{N_g}
\le
D=M^{o(1)}.
\tag{12}
\]

Let
\[
R_t=\#\{g:C_g(t)>0\}.
\]

Then
\[
A_t
\le
DR_t.
\]

Hence on the surviving branch
\[
\boxed{
R_t\ge n^{5/3-o(1)}.
}
\tag{13}
\]

This is much stronger than the merely superlinear
\(n^{1+\delta}\) support supplied by the normalization inverse.

---

## 4. The average active row is tiny

The active rows are disjoint subsets of the physical directed-chord set,
so
\[
\sum_{g:C_g(t)>0}N_g
\le
n^{2+o(1)}.
\tag{14}
\]

Combining with (13),
\[
\boxed{
\frac1{R_t}
\sum_{g:C_g(t)>0}N_g
\le
n^{1/3+o(1)}.
}
\tag{15}
\]

In particular a positive proportion in weighted/dyadic sense lies on row
sizes at most \(n^{1/3+o(1)}\).

The harmonic obstruction is automatically power-large:
by Cauchy,
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}
\ge
\frac{R_t^2}{\sum_gN_g},
\]
so
\[
\boxed{
H_p(t)\ge n^{4/3-o(1)}.
}
\tag{16}
\]

This explains why the positive two-port route necessarily reaches its
harmonic-row obstruction on the only branch not already paid by the signed
single-character trace.

---

## 5. The physical row-rainbow graph is above the C4 threshold

Choose one four-distinct exact-\(t\) record from every active row after the
already-paid finite resonances.

Use the standard role split and one physical chord role as the graph edge.

Distinct score rows give distinct graph edges, so the resulting simple
bipartite graph on at most \(n\) graph roots has
\[
\boxed{
e(G)\ge n^{5/3-o(1)}.
}
\tag{17}
\]

The finite A05/A07/B03 conflict palette still has local parameter
\[
s=n^{o(1)}.
\]

For \(k=2\), the quantitative theta threshold is
\[
sL^2n^{3/2}.
\]

Thus any
\[
0<\chi<\frac1{12}
\]
allows
\[
L=n^{\chi+o(1)}
\]
and
\[
sL^2n^{3/2}
<
n^{5/3-o(1)}.
\]

Therefore the surviving exact level contains a conflict-free
\[
\boxed{
\theta_{2,L},
\qquad
L=n^{\chi+o(1)}
}
\tag{18}
\]
of common-boundary length-two physical paths.

Every pair of arms is a root-private physical \(C_4\) on the same exact
\((p,t)\) selector cell.

No long-cycle theorem is needed on this branch.

---

## 6. Exact new frontier

The signed route and the structural route now meet cleanly:

### Branch I
\[
A_t\le n^{5/3+o(1)}.
\]
Paid directly by the actual one-character rooted closing theorem.

### Branch II
\[
A_t\ge n^{5/3-o(1)}.
\]
Then the same exact level has:
- at least \(n^{5/3-o(1)}\) active row colours;
- average row size at most \(n^{1/3+o(1)}\);
- harmonic load at least \(n^{4/3-o(1)}\);
- a polynomial-arm root-private common-boundary \(C_4\)-theta.

Thus the only remaining scalar branch is already in the shortest possible
cycle geometry.

The next target should use the mature B04/C02 \(C_4\) return/voltage
classification on this theta, rather than another long-path extraction.

No global STATUS.md or HANDOFF.md edit is made.
