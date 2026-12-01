# A07 — generic-pair normal form inside a bad fixed level

**Status: PROVED conditional reduction.** Assume one nonzero scalar level is genuinely superlinear. Then almost every ordered pair of records on a large trimmed subfamily can be required to satisfy all currently useful local nondegeneracy conditions simultaneously.

This is not a proof that such a bad level exists. It is a normal form for any counterexample to the target
\[
c_t\ll M^\eta n.
\]

Work at critical height
\[
M\asymp n^2
\]
with a fixed cubic, after the integral depressed-coordinate change
\[
f(u)=u^3+\kappa u.
\]
Let \(\mathcal E_\tau\) be a family of ordered four-distinct records on one fixed nonzero level
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4),
\]
and put
\[
m=|\mathcal E_\tau|.
\]
Assume
\[
m\ge n^{1+\delta}.
\tag{1}
\]

Define the A07 product coordinates
\[
A=(u_1-u_2)(u_4-u_3),
\]
\[
B=(u_1-u_3)(u_4-u_2),
\]
\[
C=(u_1+u_4)(u_2+u_3),
\tag{2}
\]
so
\[
R=AB
\tag{3}
\]
is the four-point resultant.

Fix also the ordinary square defect \(q\), ordinary defect \(h\), and the corrected A07 tangent excess
\[
\mathcal E^\sharp_r(r')
\]
from the corrected tangent-excess theorem.

## 1. Remove the three one-coordinate resonances

The single-coordinate theorem in fixed-level-chord-product-fibres.md says that, for each of \(A,B,C\), the entire homogeneous-norm resonant part of this fixed nonzero level has size
\[
O(M^\eta n).
\]
Delete the union of the three resonant sets.

If \(\eta>0\) is chosen sufficiently small relative to \(\delta\), (1) gives a surviving family
\[
\mathcal E_\tau^\circ\subseteq\mathcal E_\tau,
\qquad
|\mathcal E_\tau^\circ|=(1-o(1))m.
\tag{4}
\]

On this family,
\[
\max_a m_A(a),\quad
\max_b m_B(b),\quad
\max_c m_C(c)
\ll M^\eta.
\tag{5}
\]
The fixed-resultant theorem independently gives
\[
\max_r m_R(r)\ll M^\eta.
\tag{6}
\]

## 2. Almost every pair is eight-root-distinct

A05's rooted completion table gives, at a fixed scalar level and with one prescribed physical root in one prescribed slot,
\[
O(M^\eta n)
\]
four-distinct completions.

Let \(D(x)\) be the number of records of \(\mathcal E_\tau^\circ\) containing a physical root \(x\) in any slot. Then
\[
D(x)\ll M^\eta n,
\qquad
\sum_xD(x)=4|\mathcal E_\tau^\circ|.
\]
Hence the number of ordered pairs sharing at least one physical root is
\[
\ll\sum_xD(x)^2
\ll M^\eta n m.
\tag{7}
\]
By (1), this is \(o(m^2)\) after epsilon reassignment.

Thus
\[
(1-o(1))m^2
\]
ordered pairs have all eight physical roots distinct.

The newer rooted factorization in a07-rooted-fixed-level-factorization.md sharpens the structure inside each \((\tau,h)\)-row, but (7) already suffices for the present extraction.

## 3. Product coordinates and resultant can be forced far apart

Let \(Z\) be any one of
\[
A,\ B,\ C,\ R.
\]
By (5)--(6), every exact \(Z\)-value has multiplicity \(O(M^\eta)\) on \(\mathcal E_\tau^\circ\). Therefore for every \(L\ge1\),
\[
\#\{(r,r')\in(\mathcal E_\tau^\circ)^2:
|Z(r)-Z(r')|\le L\}
\ll M^\eta m(1+L).
\tag{8}
\]

Fix \(\rho>0\) and take
\[
L=m^{1-\rho}.
\tag{9}
\]
For sufficiently small \(\eta=\eta(\delta,\rho)\), (8) is \(o(m^2)\).

After deleting four such bad-pair sets, almost every surviving pair satisfies
\[
\boxed{
|A-A'|,\ |B-B'|,\ |C-C'|,\ |R-R'|
>
m^{1-\rho}.
}
\tag{10}
\]

Thus a bad fixed level produces not merely distinct product labels but a quadratically large family of pairs separated in every one of the three A07 product coordinates and in the resultant itself.

## 4. Almost every pair is strongly off the corrected tangent region

The general-cubic corrected tangent cut proves, locally on this same fixed level,
\[
\#\{(r,r'):\mathcal E^\sharp_r(r')\le K\}
\ll M^\eta m(1+K^{3/4}).
\tag{11}
\]

Choose
\[
K=m^{4/3-\rho}.
\tag{12}
\]
Then
\[
M^\eta mK^{3/4}
=
M^\eta m^{2-3\rho/4}
=o(m^2)
\tag{13}
\]
for sufficiently small \(\eta\).

Hence almost every remaining pair obeys
\[
\boxed{
\mathcal E^\sharp_r(r')
>
m^{4/3-\rho}.
}
\tag{14}
\]

## 5. The A03 quartic-row resonance is also negligible pointwise

For the fixed cubic, A03 writes
\[
36a^2R=X^2+C_\tau(h),
\]
where \(C_\tau(h)\) is a quartic polynomial in \(h\). For a same-level pair define
\[
U=C_\tau(h)-C_\tau(h').
\]

For fixed \(h\), the equation
\[
C_\tau(H)=C_\tau(h)
\]
has at most four integer roots \(H\). On a nonzero scalar level, the existing repeated-weight fixed-linear-label theorem gives
\[
m_{\tau,h}\ll M^\eta n.
\tag{15}
\]
Therefore
\[
\#\{(r,r'):U=0\}
\ll \sum_h m_{\tau,h}^2
\ll M^\eta n m
=o(m^2).
\tag{16}
\]

So the generic-pair family may additionally be required to satisfy
\[
\boxed{
C_\tau(h)\ne C_\tau(h').
}
\tag{17}
\]

No pointwise claim is made here for A03's other coordinate
\[
X^2-X'^2;
\]
A03 currently pays that branch globally at the fifth scale, not by a sufficiently strong one-level estimate.

## 6. Combined normal form

For every fixed \(\delta,\rho>0\), choose \(\eta>0\) sufficiently small. If a nonzero fixed level contains
\[
m\ge n^{1+\delta}
\]
four-distinct records, then there is a family
\[
\mathcal P_\tau\subseteq
\mathcal E_\tau^\circ\times\mathcal E_\tau^\circ
\]
with
\[
\boxed{
|\mathcal P_\tau|=(1-o(1))m^2
}
\tag{18}
\]
such that every \((r,r')\in\mathcal P_\tau\) simultaneously has:

1. eight distinct physical roots;
2. both records outside all three A07 one-product resonances;
3.
   \[
   |A-A'|,\ |B-B'|,\ |C-C'|,\ |R-R'|>m^{1-\rho};
   \]
4.
   \[
   \mathcal E^\sharp_r(r')>m^{4/3-\rho};
   \]
5.
   \[
   C_\tau(h)\ne C_\tau(h').
   \]

This is a **quadratically abundant generic pair family**, not one isolated obstruction.

## 7. Why this matters

A08 has shown that an isolated same-level pair may survive many public exclusions, including separated resultants and one generic first-prime mark. The present theorem identifies what an actual bad fixed level would have to do that those examples do not yet do:

> it must generate nearly all \(m^2\) pairs in a highly separated, eight-root-distinct, off-tangent and quartic-row-nondegenerate regime.

So any successful closure can target abundance or pair-incidence without needing to exclude every isolated algebraic witness.

The next step is to combine this pair reservoir with A03's nonzero two-coordinate difference code and A04/A02 root-pair rectangle geometry. A pointwise one-record lemma is unlikely to be enough.
