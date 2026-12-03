# C05 checkpoint 03 — a fixed normalized row-gap ratio has only target-scale row-normalized mass

**Status: PROVED weighted fibre theorem + one-phase fourth-trace corollary. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

C01's one-phase obstruction identifies
\[
r=\frac{g}{j^2}
\]
as the exact coherent invariant invisible to the first crossed B09 phase.
A fixed \(r\)-fibre may contain a linear physical family, so a subpower
cardinality theorem is false and should not be sought.

With the **original A01 row normalization retained**, however, this linear
fibre is already target-scale:

\[
\boxed{
\mu(r)\ll n^{-1+o(1)}.
}
\]

The proof is elementary but uses exactly the structure that is lost by
replacing the original row weights by a crossed-row count: for fixed \(r\),
there are only \(O(n)\) possible selected physical chords, and each selected
chord's \(N_g\) same-row companions cancel its \(1/N_g\) record weight.

This converts the complete-field rank-one obstruction into a sharply
localized weighted fourth-trace exception.  By itself it gives an
\(n^{-1}\)-scale averaged \(S_4^4\) exception, not yet the stronger
\(n^{-2}\)-scale bound available on C04's fixed-center \(K_{2,13}\) graph.
Thus one more codegree/atom saving is still required for a full one-phase
closure.

## 1. Original row-normalized records

Work on one genuine first-prime conditional output.

Let an original score row \(g\) consist of physical oriented chords
\[
(x,y),\qquad P(x)-P(y)=g,
\]
and let
\[
N_g
\]
be the row population.

A four-root same-row record uses one selected chord and one same-row
companion.  On the cleaned conditional normalization, each such record has
positive majorant
\[
\boxed{
b(q)\ll \frac{1}{n^2N_g}.
}
\tag{1}
\]

All endpoint-disjointness, exact-level, first-prime, A02/B03, or role
restrictions only decrease the mass below.

## 2. Fixed \(r\) has only \(O(n)\) selected chords

Let
\[
j=x-y\ne0,
\qquad
r=\frac g{j^2}.
\]
Since
\[
g=(x-y)Q(x,y),
\]
fixing \(r\) is equivalent to
\[
\boxed{
Q(x,y)=r(x-y).
}
\tag{2}
\]

For a cubic
\[
P(X)=a_3X^3+a_2X^2+a_1X+a_0,
\qquad a_3\ne0,
\]
the divided difference is
\[
Q(x,y)
=
a_3(x^2+xy+y^2)+a_2(x+y)+a_1.
\]

For fixed physical \(x\), equation (2) is a genuine quadratic in \(y\),
with leading coefficient \(a_3\).  Hence there are at most two geometric
values of \(y\).

Therefore, on an \(n\)-root physical set,
\[
\boxed{
\#\{(x,y):x,y\in A,\ x\ne y,\ Q(x,y)=r(x-y)\}
\le 2n
}
\tag{3}
\]
before the harmless bounded role/orientation multiplicity.

This is sharp in scale: linear fixed-\(r\) families are possible.

## 3. The companion population cancels \(1/N_g\)

Fix one selected chord
\[
c=(x,y)
\]
from (3), and let its row be \(g\).

There are at most \(N_g\) allowed same-row companion chords.  Hence the
total positive record mass using this selected chord is, by (1),
\[
\boxed{
N_g\cdot\frac1{n^2N_g}
\ll
\frac1{n^2}.
}
\tag{4}
\]

Summing (4) over the at most \(2n\) selected chords from (3) gives
\[
\boxed{
\mu(r)
:=
\sum_{\substack{q\\r(q)=r}} b(q)
\ll
n^{-1}.
}
\tag{5}
\]

Under the standard first-prime lifting convention and bounded pairing
choices,
\[
\boxed{
\mu(r)\ll n^{-1+o(1)}.
}
\tag{6}
\]

No bound on \(\max_g N_g\) is used.

This is precisely why the original row weight must be retained: replacing
the companion factor by a crossed-row population would destroy the
cancellation in (4).

## 4. Same theorem on every dyadic row block

Restrict to
\[
N_g\asymp G.
\]
Equation (4) is unchanged:
\[
N_g\cdot(n^2N_g)^{-1}=n^{-2}.
\]
Thus
\[
\boxed{
\mu_G(r)\ll n^{-1+o(1)}
}
\tag{7}
\]
uniformly in \(G\).

The fixed-\(r\) coherent direction is therefore never a heavy positive
vertex cell after the genuine normalization, even in the small-row box.

## 5. One-phase character holonomy

After the diagonal gap units are removed, the first B09 phase has kernel
\[
\chi(s-r).
\]

Consider a physical weighted matrix
\[
\mathsf A_\chi(q,q')
=
1_E(q,q')\sqrt{b_qb_{q'}}\,
\kappa(q,q')\,
\chi(r(q')-r(q)),
\tag{8}
\]
where \(|\kappa|\le1\) contains every other retained unit phase and
\(E\) is any physical support on the nonzero-difference branch.

For a trace rectangle with source ratios \(r_a,r_b\) and target ratios
\(r_c,r_d\), the multiplicative holonomy is
\[
\frac{(r_c-r_a)(r_d-r_b)}
     {(r_c-r_b)(r_d-r_a)}.
\tag{9}
\]

Exactly as in C04's \(\Sigma\)-holonomy calculation,
\[
\boxed{
\text{holonomy}=1
\iff
r_a=r_b
\quad\text{or}\quad
r_c=r_d.
}
\tag{10}
\]

Hence a full multiplicative-character average kills every rectangle whose
two source \(r\)-values and two target \(r\)-values are both distinct.

## 6. Weighted fourth-trace consequence

Put
\[
\mu=\sum_q b_q,
\qquad
H=\sum_{(q,q')\in E}b_qb_{q'}.
\]
For a source ratio \(r\), define
\[
R_r
=
\sum_{\substack{q:r(q)=r\\q'}}
b_qb_{q'}1_E(q,q').
\]

Since every weighted neighbor mass is at most \(\mu\),
\[
R_r
\le
\mu\sum_{q:r(q)=r}b_q
\ll
n^{-1+o(1)}\mu
\tag{11}
\]
by (6), while
\[
\sum_rR_r=H.
\]

The source-holonomy exception is therefore bounded by
\[
\sum_rR_r^2
\le
(\max_rR_r)H
\ll
\boxed{
n^{-1+o(1)}\mu H.
}
\tag{12}
\]

The reverse fixed-\(r\) theorem gives the same target-side estimate.
Consequently
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
n^{-1+o(1)}\mu H.
}
\tag{13}
\]

With only the trivial \(H\le\mu^2\),
\[
\boxed{
\frac1{p-1}\sum_\chi
\|\mathsf A_\chi\|_{S_4}^4
\ll
n^{-1+o(1)}\mu^3.
}
\tag{14}
\]

This is a genuine physical-support improvement over the complete-field
one-phase rank-one norm.

## 7. Why this does not yet close the one-phase route

The fixed-center C04/C01 weighted \(K_{2,13}\) argument reaches the stronger
fourth-trace scale
\[
n^{-2+o(1)}
\]
because it combines:

1. an atom cap \(b_q\le n^{-2}\); and
2. constant common-neighbor codegree.

Equation (14) spends only the row-normalized fixed-\(r\) mass cap.  It is
therefore short by one factor \(n^{-1+o(1)}\) relative to that benchmark.

So the correct successor is not another fixed-\(r\) cardinality theorem.
It is one of:

- prove constant/subpower common-neighbor codegree after refining the
  one-phase \(r\)-graph by a **vertex-attached** C05 label;
- combine the \(r\)-holonomy exception with checkpoint 01's second
  normalized coordinate before the corner label becomes edge-attached;
- use the canonical symplectic first lift \(U_0\) to split a fixed-\(r\)
  exception into atom-scale cells.

Any of these would supply the missing extra \(n^{-1}\) in (14) without
taking absolute values over the row phase.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
