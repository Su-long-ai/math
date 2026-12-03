# C01 checkpoint — weighted K_{2,13} pays every fixed nonneutral affine-center graph and its common-source wedges

**Status: PROVED positive weighted edge/wedge bound on one fixed \((z,\eta\ne0)\) graph. Scalar eighth remains OPEN.**

C04 checkpoint 20 proves that, after collapsing natural-triple fibres of
size at most \(12\), the fixed
\[
(D,z,\eta),\qquad \eta\ne0,
\]
physical same-level graph is \(K_{2,13}\)-free in both directions.

With the true conditional atom cap
\[
b_q\le\beta=n^{-2},
\]
this immediately gives a weighted Kővári--Sós--Turán estimate at exactly the
missing scale.

Let
\[
\mu_L=\sum_{q\in L}b_q,\qquad
\mu_R=\sum_{r\in R}b_r,
\]
and
\[
H=\sum_{q\to r}b_qb_r.
\]

Then, with \(t_0=12\) for the physical common-neighbor constant,
\[
\boxed{
H
\ll
\beta\mu_L
+
\sqrt{t_0\beta}\,
\mu_L^{1/2}\mu_R
}
\tag{1}
\]
and symmetrically
\[
\boxed{
H
\ll
\beta\mu_R
+
\sqrt{t_0\beta}\,
\mu_R^{1/2}\mu_L.
}
\tag{2}
\]

In the symmetric conditional situation
\[
\mu_L,\mu_R\le\mu\le1,
\]
\[
\boxed{
H\ll n^{-1+o(1)}\mu^{3/2}.
}
\tag{3}
\]

More importantly for C04 checkpoint 15, the positive common-source wedge
load obeys
\[
\boxed{
\mathcal W^+
:=
\sum_q b_q
\left(\sum_{r:q\to r}b_r\right)^2
\ll
\beta H+t_0\beta\mu_L\mu_R^2.
}
\tag{4}
\]

Hence
\[
\boxed{
\mathcal W^+
\ll
n^{-2+o(1)}\mu^3.
}
\tag{5}
\]

Therefore **all** same-\((z,\eta)\) cross-exact-shift wedges are already
paid positively. Any beta-zero fixed-power excess surviving checkpoint 15
must couple two genuinely different affine-center graph colors
\[
(z,\eta)\ne(z',\eta').
\]

No character cancellation is needed for this reduction.

## 1. Weighted KST edge mass

For one source \(q\), put
\[
d(q)=\sum_{r:q\to r}b_r.
\]
Then
\[
H=\sum_qb_qd(q).
\]

Cauchy gives
\[
H^2
\le
\mu_L
\sum_q b_qd(q)^2.
\tag{6}
\]

Expand the second factor:
\[
\sum_qb_qd(q)^2
=
\sum_qb_q
\sum_{r,r'\in N(q)}
b_rb_{r'}.
\tag{7}
\]

### Diagonal targets

For \(r=r'\),
\[
b_r^2\le\beta b_r,
\]
so
\[
\boxed{
\mathcal D
\le
\beta H.
}
\tag{8}
\]

### Distinct targets

For \(r\ne r'\), reverse \(K_{2,13}\)-freeness says that \(r,r'\) have at
most \(t_0=12\) common **natural-triple source classes**.

Each physical source class contains at most \(12\) records. Absorb this
absolute cluster factor into
\[
T_0=O(1).
\]
The total positive source weight in the common-neighbor fibre is therefore
at most
\[
T_0\beta.
\]

Hence
\[
\begin{aligned}
\mathcal O
&\le
T_0\beta
\sum_{r\ne r'}b_rb_{r'}\\
&\le
\boxed{
T_0\beta\mu_R^2.
}
\end{aligned}
\tag{9}
\]

Thus
\[
\boxed{
\sum_qb_qd(q)^2
\le
\beta H+T_0\beta\mu_R^2.
}
\tag{10}
\]

Insert into (6):
\[
H^2
\le
\beta\mu_LH
+
T_0\beta\mu_L\mu_R^2.
\tag{11}
\]

Solving the quadratic inequality gives
\[
\boxed{
H
\le
\beta\mu_L
+
\sqrt{T_0\beta}\,
\mu_L^{1/2}\mu_R.
}
\tag{12}
\]

This is (1).

At
\[
\beta=n^{-2},
\qquad
\mu_L,\mu_R\le\mu,
\]
\[
H
\ll
n^{-2}\mu
+
n^{-1}\mu^{3/2}
=
\boxed{
n^{-1+o(1)}\mu^{3/2}.
}
\tag{13}
\]

This is exactly the no-excess scale from C04's beta-zero inverse lemma.

## 2. Positive common-source wedge load

The left side of (10) is precisely the positive common-source wedge
majorant
\[
\mathcal W^+
=
\sum_q b_qd(q)^2.
\]

Therefore
\[
\boxed{
\mathcal W^+
\le
\beta H+T_0\beta\mu_R^2.
}
\tag{14}
\]

Using (13),
\[
\mathcal W^+
\ll
n^{-3}\mu^{3/2}
+
n^{-2}\mu^2.
\]

Since
\[
\mu\le1,
\]
\[
\boxed{
\mathcal W^+
\ll
n^{-2+o(1)}\mu^2.
}
\tag{15}
\]

If one keeps the source mass factor separately, the sharper asymmetric form
is
\[
\boxed{
\mathcal W^+
\le
\beta H+T_0\beta\mu_L\mu_R^2.
}
\tag{16}
\]

Either form is at the natural checkpoint-15 wedge threshold.

## 3. Arbitrary complex wedge coefficients

C04 checkpoint 15 uses
\[
F_q
=
\sum_{r:q\to r}
\overline{a_r}\kappa(q,r)
\]
with
\[
|a_r|\le b_r.
\]

Therefore
\[
|F_q|
\le
d(q),
\]
and the signed wedge norm satisfies
\[
\boxed{
\sum_qb_q|F_q|^2
\le
\mathcal W^+.
}
\tag{17}
\]

So (15) applies uniformly to all actual root phases and B09/A02 unit
multipliers.

This is a pointwise positive estimate, not a character-averaged statement.

## 4. Integration with the beta-zero inverse

Checkpoint 15 says that if the beta-zero quadratic form is larger than the
natural
\[
n^{-1}\mu^{3/2}
\]
scale, then a comparable common-source wedge norm survives after deleting
same-exact-\(\tau\) wedges.

Now refine every edge by
\[
c(q,r)=(z(q,r),\eta(q,r)).
\]

Write
\[
F_q=\sum_c F_{q,c}.
\]

The wedge norm splits into
\[
\sum_qb_q
\sum_{c,c'}
F_{q,c}\overline{F_{q,c'}}.
\]

For \(c=c'\), (17) and the fixed-color theorem above show that the entire
same-\((z,\eta)\) contribution is at target scale.

Therefore any fixed-power surviving wedge excess must lie in
\[
\boxed{
(z,\eta)\ne(z',\eta').
}
\tag{18}
\]

This is a genuine narrowing of C04's cross-shift wedge carrier:
different exact shifts \(\tau\) alone are no longer enough; the two wedge
edges must also differ in their affine-center graph color.

## 5. Relation to the fourth-trace bucket closure

The earlier C01 checkpoint proves
\[
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll n^{-2+o(1)}
\]
on one fixed \((z,\eta)\) graph.

The present theorem is stronger for the checkpoint-15 integration:

- it is **positive**;
- it needs no character average;
- it controls the common-source wedge norm directly;
- it applies to arbitrary physical unit phases.

Thus fixed-color C4 aggregation and fixed-color beta-zero wedges are both
paid.

## 6. Exact remaining cross-color object

The only beta-zero wedge residual may now be assumed to consist of triples
of physical records
\[
(s,r,u)
\]
with one common center \(r\), distinct exact outer shifts
\[
\tau(r,s)\ne\tau(r,u),
\]
and additionally
\[
\boxed{
(z(r,s),\eta(r,s))
\ne
(z(r,u),\eta(r,u)).
}
\tag{19}
\]

Each edge still retains its exact color
\[
(\tau,z,\Theta),
\qquad
\eta=\Theta-\tau,
\]
and C04 checkpoint 14 gives bounded forward and reverse fibre at fixed
\[
(\tau,z,\Theta).
\]

This is the correct carrier to feed to the synchronized B09 book
dictionary. No within-color fan remains.

## 7. Successor

On the synchronized B09 books from checkpoint 13, attach the two distinct
affine-center colors
\[
c_1=(\tau_1,z_1,\Theta_1),\qquad
c_2=(\tau_2,z_2,\Theta_2).
\]

The next theorem should exploit their inequality before the B09 norm.

A particularly sharp target is:

> for one fixed B09 center chord and one fixed crossed residue/phase line,
> show that two distinct affine-center colors have only \(M^{o(1)}\)
> simultaneous leaf overlap; otherwise the overlap produces a fixed
> nonzero C02 joint difference \((J,\tau)\), to which the row-normalized
> joint-\((J,\tau)\) theorem applies.

The fixed-color problem should not be reopened.

No global STATUS.md or HANDOFF.md edit is made.
