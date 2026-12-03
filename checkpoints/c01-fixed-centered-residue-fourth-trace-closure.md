# C01 checkpoint — fixed nonzero centered-residue graph closes at target scale by fourth trace

**Status: PROVED fixed-W_square one-character Schatten closure. Scalar eighth remains OPEN.**

The earlier centered-residue barrier used a positive weighted KST **edge**
estimate on one fixed nonzero value
\[
W_\square=w\ne0.
\]
At potential-point level the graph is K_{2,3}-free, but one potential
point may carry O(n) physical records, so the cluster atom cap is only
n^{-1+o(1)}. The resulting edge estimate loses n^{1/2}.

That edge norm is not the right final quantity.

For the physical scalar operator one may instead estimate the fourth
Schatten trace. Then the same K_{2,3} geometry is squared:

- two distinct source potential points have at most two common target
  potential points;
- each target potential cluster has total positive mass
  n^{-1+o(1)};
- therefore the target-pair mass for one distinct source pair is already
  n^{-2+o(1)}.

The only branch not covered by this positive argument is coincident source
potential. C03 checkpoint 30 pays same potential / same cofactor phase,
and C01 checkpoint c01-same-potential-offphase-single-character-closure.md
pays same potential / different cofactor phase with the actual physical
single-character holonomy.

Combining the three branches gives the full fixed-w estimate
\[
\boxed{
\frac1{p-1}\sum_\chi
\|T_{w,\chi}\|_{S_4}^4
\ll
n^{-2+o(1)}\mu^2,
}
\]
for the physical one-character operator on the W_square=w graph.

Consequently
\[
\boxed{
\frac1{p-1}\sum_\chi
\|T_{w,\chi}\|_{op}^2
\ll
n^{-1+o(1)}\mu.
}
\]

This is exactly the beta-zero operator scale for one fixed nonzero
centered-residue value.

No independent second character is used.

The remaining question is only how the physical proof synthesizes different
W_square-values; this checkpoint does **not** declare that edge label a
free orthogonal direct sum.

---

## 1. Physical masses and potential clusters

Let the physical record set carry positive majorants
\[
0\le b_q\le\beta=n^{-2+o(1)},
\qquad
\mu=\sum_q b_q\le1.
\tag{1}
\]

Write the natural potential point as
\[
P(q)=(A(q),B(q))
=
(\Tau(q)+k(q),\,\Tau(q)-k(q)).
\tag{2}
\]

For one potential point P, put
\[
B_P=\sum_{q:P(q)=P}b_q.
\tag{3}
\]

The potential-cluster theorem gives uniformly
\[
\boxed{
B_P\le n^{-1+o(1)}.
}
\tag{4}
\]

No subpower physical fibre at fixed P is assumed.

---

## 2. Fixed nonzero centered-residue graph

Fix
\[
w\in\mathbf F_p^\times.
\]

At potential level the edge relation is
\[
\boxed{
W_\square(P,Q)
=
-(A_Q-A_P)(B_Q-B_P)
=
w.
}
\tag{5}
\]

For two distinct source potential points
\[
P_0\ne P_1,
\]
a common target potential Q must lie on one affine line obtained by
subtracting the two hyperbola equations. Intersecting that line with one
of the hyperbolas gives at most two geometric points.

Therefore
\[
\boxed{
\#\{
Q:
W_\square(P_0,Q)
=
W_\square(P_1,Q)
=
w
\}
\le2.
}
\tag{6}
\]

The same statement holds after reversing source and target.

---

## 3. Physical one-character operator

Let
\[
\theta(q,r)
\]
denote the actual physical single B09/A03 quotient phase that survives the
character ledger.

For each multiplicative character \chi, define
\[
\boxed{
T_{w,\chi}(q,r)
=
1_{\{W_\square(P(q),P(r))=w\}}
\sqrt{b_qb_r}\,
\chi(\theta(q,r)),
}
\tag{7}
\]
on the standard generic nonzero phase chart.

Any fixed factor depending only on w is a global character scalar and
does not affect singular values.

Zero/undefined quotient-phase lanes are treated by the already-proved
two-sided O(n) physical degree bounds and are included in the final
error term below.

---

## 4. Fourth trace

Expand
\[
\|T_{w,\chi}\|_{S_4}^4.
\]

After averaging the **actual one** character, a physical rectangle
\[
(q_0,q_1;r_0,r_1)
\]
survives only if its quotient-phase holonomy is one:
\[
\boxed{
\frac{
\theta(q_0,r_0)\theta(q_1,r_1)
}{
\theta(q_0,r_1)\theta(q_1,r_0)
}
=1.
}
\tag{8}
\]

For an upper bound, the holonomy condition may be discarded on every branch
where the positive potential geometry is already sufficient.

The trace weight is
\[
b_{q_0}b_{q_1}b_{r_0}b_{r_1}.
\tag{9}
\]

Split according to the two source potential points.

---

## 5. Distinct source potential points

Assume
\[
P(q_0)=P_0,\qquad
P(q_1)=P_1,\qquad
P_0\ne P_1.
\]

By (6), every common target record belongs to one of at most two target
potential clusters
\[
Q_1,Q_2.
\]

Hence the total positive mass of common targets is
\[
\le
B_{Q_1}+B_{Q_2}
\le
n^{-1+o(1)}
\tag{10}
\]
by (4).

Therefore the total ordered target-pair mass for this fixed physical
source pair is
\[
\boxed{
\left(
\sum_{r:\,r\text{ common target}}
b_r
\right)^2
\le
n^{-2+o(1)}.
}
\tag{11}
\]

The character holonomy only removes target pairs and can be ignored.

Now sum all physical source pairs with distinct potential points:
\[
\sum_{q_0,q_1}b_{q_0}b_{q_1}
\le
\mu^2.
\]

Thus
\[
\boxed{
\mathcal T_{\rm distinct\,P}
\le
n^{-2+o(1)}\mu^2.
}
\tag{12}
\]

This is the square-root saving that the earlier edge-KST estimate could not
see.

---

## 6. Coincident source potential: same cofactor phase

Now assume
\[
P(q_0)=P(q_1)=P,
\qquad
\lambda_{\rm cof}(q_0)=\lambda_{\rm cof}(q_1).
\]

C03 checkpoint 30 proves directly
\[
\boxed{
\mathcal T_{\rm same\,P,\;same\,phase}
\le
n^{-2+o(1)}\mu^2.
}
\tag{13}
\]

That theorem includes the unique positive-dimensional
potential/cofactor-phase resonance: its bounded number of exceptional cells
still have squared mass n^{-2+o(1)}.

No cancellation is needed on this branch.

---

## 7. Coincident source potential: different cofactor phases

Assume
\[
P(q_0)=P(q_1),
\qquad
\lambda_{\rm cof}(q_0)\ne\lambda_{\rm cof}(q_1).
\]

C01 checkpoint
c01-same-potential-offphase-single-character-closure.md
uses the actual physical quotient-phase holonomy (8).

Its two factors are:

1. total same-P source-pair mass
   \[
   \ll n^{-1+o(1)}\mu;
   \]
2. for distinct fixed sources and one target, holonomy (8) leaves only
   O(nM^{o(1)}) second targets, hence weighted target continuation
   \[
   \ll n^{-1+o(1)}\mu.
   \]

Therefore
\[
\boxed{
\mathcal T_{\rm same\,P,\;off\,phase}
\le
n^{-2+o(1)}\mu^2.
}
\tag{14}
\]

Again only the actual one character is used.

---

## 8. Zero and denominator lanes

The generic quotient phase excludes the standard zero/undefined charts.

The existing physical degree theorems give:

- first B09 phase zero: two-sided O(nM^{o(1)}) degree;
- second B09 phase zero: two-sided O(nM^{o(1)}) degree;
- crossed denominator zero: paid by the existing generic/degenerate chart
  split.

With the single-record cap b_q\le n^{-2+o(1)}, one O(n) neighbour
lane has total mass n^{-1+o(1)}.

Combining source and target sides gives at most
\[
\boxed{
n^{-2+o(1)}\mu^2
}
\tag{15}
\]
for these finitely many exceptional charts.

---

## 9. Full fixed-w fourth trace

Equations (12)--(15) cover every physical source-potential relation.

Hence
\[
\boxed{
\frac1{p-1}
\sum_\chi
\|T_{w,\chi}\|_{S_4}^4
\ll
n^{-2+o(1)}\mu^2.
}
\tag{16}
\]

Since
\[
\|T\|_{op}\le\|T\|_{S_4},
\]
Cauchy/Jensen gives
\[
\begin{aligned}
\frac1{p-1}
\sum_\chi
\|T_{w,\chi}\|_{op}^2
&\le
\left(
\frac1{p-1}
\sum_\chi
\|T_{w,\chi}\|_{S_4}^4
\right)^{1/2}\\
&\ll
\boxed{
n^{-1+o(1)}\mu.
}
\end{aligned}
\tag{17}
\]

Thus one fixed nonzero centered-residue graph is exactly at the desired
operator scale.

---

## 10. Why this does not contradict the previous cluster barrier

The barrier checkpoint estimated the positive edge mass
\[
H_w
=
\sum_{P\to Q}B_PB_Q.
\]

For a K_{2,3}-free graph with cluster atom cap n^{-1}, weighted KST
indeed gives only
\[
H_w\ll n^{-1/2+o(1)}.
\]

Equation (16) estimates a different quantity: the physical rectangle
mass / fourth trace.

The K2,3 geometry acts twice on a rectangle, so the target cluster cap is
squared:
\[
(n^{-1})^2=n^{-2}.
\]

The full-potential source degeneracy is exactly the case where that positive
rectangle argument fails; it is paid by the cofactor/paired-B09 phase in
Sections 6--7.

So the two results are consistent.

---

## 11. Exact remaining interface

This checkpoint closes every fixed
\[
W_\square=w\ne0
\]
physical graph.

It does **not** prove that the family of exact w-values is an orthogonal
vertex decomposition.

The current global proof must therefore use one of the already-legitimate
placements of the centered-residue coordinate:

1. the physical multiplicative-character average before exact-w collapse;
2. A02's hybrid exact-shift energy;
3. a bounded-charge edge-colour synthesis.

The next audit is solely:

> how are different nonzero W_square-values combined in the current
> scalar operator, and does the character/Fourier representation place
> (16) before that synthesis?

Do not triangle-sum over p possible w-values.

No global STATUS.md or HANDOFF.md edit is made.
