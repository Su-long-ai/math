# C01 checkpoint — many broad pair-score planes force one genuinely broad switching row

**Status: PROVED multi-plane second-moment strengthening of the broad-plane routing theorem. Scalar eighth remains OPEN.**

The preceding C01 checkpoint proves the pairwise inequality
\[
d_C+d_D-n\le N_{D-C},
\]
for the injective first-prime score set.  That already shows that two planes
substantially above half-density force a real switching row.

This note strengthens the statement in the direction needed by the current
C02/C08 inverse:

> a family of many broad pair-score planes cannot all coexist with thin
> switching rows.

More precisely, let
\[
S\subset \mathbf F_p,\qquad |S|=n,
\]
be the cleaned injective score set and define
\[
X_C:=\{a\in S:C-a\in S\},
\qquad d_C:=|X_C|.
\]
For a nonzero score difference \(\tau\), put
\[
N_\tau:=\#\{(x,y)\in S^2:x-y=\tau\}.
\]

For distinct score planes \(C_1,\ldots,C_m\), write
\[
D:=\sum_{i=1}^m d_{C_i}.
\]
Then
\[
\boxed{
\max_{i<j}N_{C_j-C_i}
\ge
\max\left\{
\frac{D-n}{\binom m2},
\frac{D^2/n-D}{m(m-1)}
\right\}.
}
\tag{1}
\]

In particular, if every selected plane has
\[
d_{C_i}\ge \alpha n,
\]
then
\[
\boxed{
\max_{i<j}N_{C_j-C_i}
\ge
\max\left\{
\frac{(m\alpha-1)n}{\binom m2},
\frac{\alpha(m\alpha-1)}{m-1}n
\right\}
}
\tag{2}
\]
whenever the displayed numerators are positive.

For three near-half planes,
\[
d_{C_i}\ge (1/2-\varepsilon)n\qquad(i=1,2,3),
\]
equation (1) gives the sharp simple consequence
\[
\boxed{
\max_{i<j}N_{C_j-C_i}
\ge
(1/6-\varepsilon)n.
}
\tag{3}
\]

Hence on any branch where every relevant nonzero switching row is
\(n^{1-\kappa+o(1)}\) or smaller, **at most two** pair-score planes can
have population \((1/2-o(1))n\).

If exactly two such planes survive and their switching row is thin, the
score set is forced into an almost exact two-block reflection geometry:
for
\[
d_C,d_D\ge(1/2-\varepsilon)n,
\qquad
N_{D-C}\le\eta n,
\]
one has
\[
\boxed{|X_C\cap X_D|\le\eta n,}
\tag{4}
\]
\[
\boxed{|S\setminus(X_C\cup X_D)|\le(2\varepsilon+\eta)n,}
\tag{5}
\]
and
\[
\boxed{
|X_C\setminus X_D|,
|X_D\setminus X_C|
\ge
(1/2-\varepsilon-\eta)n.
}
\tag{6}
\]
Moreover \(X_C\) is exactly invariant under the reflection
\(a\mapsto C-a\), and \(X_D\) is exactly invariant under
\(a\mapsto D-a\).

Thus the thin-switching-row endpoint is not a diffuse many-plane object.
It is reduced to a two-reflection near-partition.

---

## 1. Pairwise intersections inject into switching rows

Take two distinct residues \(C,D\).  If
\[
a\in X_C\cap X_D,
\]
then
\[
C-a\in S,
\qquad
D-a\in S.
\]
The ordered pair
\[
(D-a,C-a)
\]
lies in \(S^2\) and has difference
\[
(D-a)-(C-a)=D-C.
\]
The map
\[
a\longmapsto(D-a,C-a)
\]
is injective. Therefore
\[
\boxed{
|X_C\cap X_D|\le N_{D-C}.
}
\tag{7}
\]

This is the exact common-neighbor form behind the preceding pairwise
routing theorem.

---

## 2. First multi-plane lower bound

For the selected planes define the multiplicity
\[
r(a):=\#\{i:a\in X_{C_i}\},
\qquad a\in S.
\]
Then
\[
\sum_{a\in S}r(a)=D
\tag{8}
\]
and
\[
\sum_{i<j}|X_{C_i}\cap X_{C_j}|
=
\sum_{a\in S}\binom{r(a)}2.
\tag{9}
\]

For every integer \(r\ge0\),
\[
\binom r2\ge r-1_{r\ge1}.
\]
Hence
\[
\sum_{i<j}|X_{C_i}\cap X_{C_j}|
\ge
D-|\cup_iX_{C_i}|
\ge
D-n.
\tag{10}
\]

There are \(\binom m2\) pairs, so some \(i<j\) satisfies
\[
|X_{C_i}\cap X_{C_j}|
\ge
\frac{D-n}{\binom m2}.
\]
Using (7),
\[
\boxed{
\max_{i<j}N_{C_j-C_i}
\ge
\frac{D-n}{\binom m2}.
}
\tag{11}
\]

For \(m=3\) and
\[
D\ge(3/2-3\varepsilon)n,
\]
this is exactly
\[
\max_{i<j}N_{C_j-C_i}
\ge
\frac{(1/2-3\varepsilon)n}{3}
=
(1/6-\varepsilon)n,
\]
which proves (3).

---

## 3. Second-moment strengthening

Equation (9) may also be written
\[
\sum_{i<j}|X_{C_i}\cap X_{C_j}|
=
\frac12\left(\sum_ar(a)^2-D\right).
\tag{12}
\]
Cauchy on the \(n\)-point ground set gives
\[
\sum_ar(a)^2\ge D^2/n.
\]
Therefore
\[
\boxed{
\sum_{i<j}|X_{C_i}\cap X_{C_j}|
\ge
\frac12\left(D^2/n-D\right).
}
\tag{13}
\]

Averaging over the \(\binom m2\) plane pairs and applying (7),
\[
\boxed{
\max_{i<j}N_{C_j-C_i}
\ge
\frac{D^2/n-D}{m(m-1)}.
}
\tag{14}
\]

Combining (11) and (14) proves (1).

If \(d_{C_i}\ge\alpha n\), then \(D\ge m\alpha n\).
Substitution in (11) and (14) gives (2).

The second form is especially useful when \(m\) is large: for fixed
\(\alpha>0\) it asymptotically forces a switching row of size
\(\alpha^2n\), rather than a bound decaying like \(1/m\).

---

## 4. The two-plane near-partition theorem

Assume
\[
d_C,d_D\ge(1/2-\varepsilon)n
\]
and
\[
N_{D-C}\le\eta n.
\]

Equation (7) immediately gives (4):
\[
|X_C\cap X_D|\le\eta n.
\]

Now
\[
|X_C\cup X_D|
=
d_C+d_D-|X_C\cap X_D|
\ge
(1-2\varepsilon-\eta)n.
\]
Thus
\[
|S\setminus(X_C\cup X_D)|
\le
(2\varepsilon+\eta)n,
\]
which is (5).

Also
\[
|X_C\setminus X_D|
=
d_C-|X_C\cap X_D|
\ge
(1/2-\varepsilon-\eta)n,
\]
and symmetrically for \(X_D\setminus X_C\), proving (6).

Finally, if \(a\in X_C\), then \(C-a\in S\) and
\[
C-(C-a)=a\in S.
\]
Hence
\[
C-a\in X_C.
\]
So \(X_C\) is exactly invariant under the involution
\[
R_C:a\mapsto C-a.
\]
The same holds for \(X_D\).

Therefore a thin switching row between two near-half planes forces almost
all of \(S\) into two almost-disjoint reflection-invariant blocks.

---

## 5. Consequence for the current broad-plane residual

The current C02/C08 positive inverse asks whether a near-critical carrier
can be supported by many broad true pair-score planes, or whether it must
collapse to an extreme small menu.

Equation (3) gives an exact routing rule:

- if three near-half planes survive, one genuine switching row already has
  linear size \((1/6-o(1))n\);
- if the working branch has all switching rows power-sublinear, there are at
  most two near-half planes;
- if two survive, equations (4)--(6) give an explicit two-reflection
  near-partition, rather than an arbitrary two-plane configuration.

This is compatible with the corrected Sidon control: that example is a
two-block construction and therefore sits exactly at the terminal
two-plane geometry, not in a diffuse many-plane branch.

No row normalization has been changed here.  This is a deterministic
support theorem to be inserted before the signed/row-weighted estimate.

---

## 6. NEXT

The highest-value successor is now the genuine **two-reflection carrier**.

On that branch retain the two involutions
\[
R_C(a)=C-a,
\qquad
R_D(a)=D-a
\]
as deterministic score colours and test the actual physical records
against:

1. the original thin-row provenance;
2. endpoint-disjointness;
3. exact nonzero level/carry labels;
4. the already-present cofactor/nonprincipal product character.

Any third broad plane is no longer an independent obstruction: it
automatically creates a linear switching row and should be routed to the
existing switching-row / harmonic-row machinery.

No global STATUS.md or HANDOFF.md edit is made.
