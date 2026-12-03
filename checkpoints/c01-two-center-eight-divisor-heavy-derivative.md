# C01 checkpoint — align the two heavy derivative fibres into one eight-divisor exact parallelogram

**Status: PROVED two-center arithmetic synchronization of the strongest heavy-derivative P0. Scalar eighth remains OPEN at elimination of two fixed derivative equations on eight pairwise-disjoint divisor supports.**

The integrator heavy-derivative theorem gives

- two distinct physical center states
  \[
  e_0\ne f;
  \]
- one fixed nonzero canonical CRT direction \(d_*\), with literal upper-score
  translation
  \[
  U\ne0;
  \]
- one fixed genuine one-port derivative value
  \[
  b\in G_q;
  \]
- two physical base sets
  \[
  A_0,\ A_f\subset\mathcal B
  \]
  of size
  \[
  |A_0|,|A_f|=K^{1-o(1)}
  \]
  such that
  \[
  \partial_{d_*}F_{e_0}(R)=b
  \quad(R\in A_0),
  \]
  \[
  \partial_{d_*}F_f(R)=b
  \quad(R\in A_f).
  \]

The synchronized structured carrier also has small difference set in its
canonical CRT lift coordinate
\[
\Gamma(R)=(\rho_R,L_R):
\]
\[
\boxed{
|\Gamma(\mathcal B)-\Gamma(\mathcal B)|
=
K^{1+o(1)}.
}
\tag{1}
\]

This checkpoint aligns the two heavy fibres before doing any divisor
elimination.

There is one fixed exact canonical translation \(v\), with literal score
translation \(V\), such that

\[
\boxed{
|A_0\cap(A_f-v)|
=
K^{1-o(1)},
}
\tag{2}
\]

and \(V\) may be chosen with q-column jump outside

\[
0,\ \pm U.
\]

Thus for \(K^{1-o(1)}\) base records \(R\), the four genuine strip records

\[
R,\quad R+d_*,\quad R+v,\quad R+v+d_*
\tag{3}
\]

are all distinct and have upper exact pair scores

\[
\boxed{
S,\quad S+U,\quad S+V,\quad S+U+V.
}
\tag{4}
\]

Moreover the two horizontal edges carry the **same** physical derivative:

\[
\boxed{
\partial_{d_*}F_{e_0}(R)=b,
\qquad
\partial_{d_*}F_f(R+v)=b.
}
\tag{5}
\]

Each of the four records has an upper and lower exact pair-score binary
pair.  After depressing the cubic, this gives eight divisor coordinates.

Because the four upper q-columns are distinct and \(q\mid h\), the eight
literal pair scores

\[
S+r-\epsilon h,
\qquad
r\in\{0,U,V,U+V\},
\quad
\epsilon\in\{0,1\}
\tag{6}
\]

are pairwise distinct as integers.

Hence all pairwise gcds of the eight divisor codes divide one fixed nonzero
polynomial-height mask.  Outside that mask the eight divisor coordinates
have pairwise disjoint prime support.

This is the first normal form in which the exceptional compatibility
"the same \((U,b)\) works for two distinct centers" is imposed on one
single arithmetic object.

---

## 1. Align the two heavy base sets

Let

\[
\Gamma_0=\Gamma(A_0),
\qquad
\Gamma_f=\Gamma(A_f).
\]

Every ordered pair \((R,T)\in A_0\times A_f\) determines one canonical
translation

\[
v=\Gamma(T)-\Gamma(R).
\]

Therefore

\[
\sum_v
\#\{R\in A_0:R+v\in A_f\}
=
|A_0||A_f|
=
K^{2-o(1)}.
\tag{7}
\]

All such \(v\)'s lie in
\[
\Gamma(\mathcal B)-\Gamma(\mathcal B),
\]
whose size is \(K^{1+o(1)}\) by (1).

Hence some \(v\) satisfies

\[
\boxed{
\#\{R\in A_0:R+v\in A_f\}
=
K^{1-o(1)}.
}
\tag{8}
\]

This is an actual translation of canonical CRT states, not a modular
Fourier coordinate.

---

## 2. Remove the three q-column resonances

Write the q-column jump of \(d_*\) as
\[
u_q\ne0.
\]

For one fixed source record \(R\) and one prescribed q-column jump
\[
\delta\in\mathbf F_q,
\]
there is at most one target strip record having q-column
\[
C(R)+\delta,
\]
because the synchronized strip has at most one retained record per q-column.

Consequently, after summing over **all exact translations** \(v\) whose
q-column jump is one of

\[
0,\quad u_q,\quad -u_q,
\]

the total number of aligned ordered pairs is only

\[
O(K).
\tag{9}
\]

But (7) is \(K^{2-o(1)}\).

So the resonant q-directions are negligible, and (8) may be achieved with

\[
\boxed{
v_q\notin\{0,\pm u_q\}.
}
\tag{10}
\]

Let \(V\) be the corresponding literal exact upper-score translation.

Then

\[
0,\ U,\ V,\ U+V
\]

have four distinct q-residues.

---

## 3. Four genuine records form an exact score parallelogram

Take one base record \(R\) from the aligned family.

Because \(R\in A_0\),

\[
R+d_*\in\mathcal B
\]

and

\[
\partial_{d_*}F_{e_0}(R)=b.
\]

Because \(R+v\in A_f\),

\[
R+v+d_*\in\mathcal B
\]

and

\[
\partial_{d_*}F_f(R+v)=b.
\]

The exact upper-score map is affine in the canonical CRT coordinate, so if

\[
S=S(R),
\]

the four upper scores are exactly (4).

By (10), the four records have distinct q-columns and therefore are
distinct strip records.  Global strip root privacy makes their physical
root sets pairwise disjoint.

---

## 4. Eight exact divisor coordinates

Use the depressed-cubic notation from C02.

For one exact pair score \(T\), put

\[
\Lambda(T)=A T+B_0,
\qquad
A=27a^2\ne0.
\]

For each
\[
r\in\mathcal R:=\{0,U,V,U+V\},
\]
let

\[
\sigma_r
\]

be the transformed sum of the upper binary pair of the record at score
\(S+r\), and

\[
\tau_r
\]

the transformed sum of its lower binary pair at score
\(S+r-h\).

Then

\[
\boxed{
\sigma_r\mid\Lambda(S+r),
\qquad
\tau_r\mid\Lambda(S+r-h).
}
\tag{11}
\]

These are the eight divisor coordinates

\[
\boxed{
\{\sigma_r,\tau_r:r\in\mathcal R\}.
}
\tag{12}
\]

As usual, the isolated zero-\(\Lambda\) score lane is already paid and may
be deleted.

---

## 5. Every pairwise gcd has fixed support

Index an element of (12) by \((r,\epsilon)\), where

\[
D_{r,0}=\sigma_r,
\qquad
D_{r,1}=\tau_r,
\]

and its associated exact pair score is

\[
T_{r,\epsilon}
=
S+r-\epsilon h.
\]

If an integer \(g\) divides two divisor codes
\[
D_{r,\epsilon},
\qquad
D_{r',\epsilon'},
\]
then it divides both corresponding \(\Lambda\)-values and therefore

\[
g
\mid
A\bigl(
(r'-r)-(\epsilon'-\epsilon)h
\bigr).
\tag{13}
\]

Define the mask

\[
\boxed{
\mathfrak M
=
A
\prod_{\substack{(r,\epsilon)<(r',\epsilon')\\
r,r'\in\mathcal R,\ \epsilon,\epsilon'\in\{0,1\}}}
\left|
(r'-r)-(\epsilon'-\epsilon)h
\right|.
}
\tag{14}
\]

There are only \(28\) factors.

Every factor is a polynomial-height integer depending only on the fixed
translations \(U,V\), the fixed level \(h\), and the fixed cubic.

---

## 6. The mask is nonzero

If \(r\ne r'\), then by construction

\[
r'-r\not\equiv0\pmod q
\]

because the four upper q-columns are distinct.

Since

\[
q\mid h,
\]

we have

\[
(r'-r)-(\epsilon'-\epsilon)h
\not\equiv0\pmod q.
\]

Hence it is nonzero as an integer.

If \(r=r'\) but \(\epsilon\ne\epsilon'\), the factor is

\[
\pm h\ne0.
\]

Therefore

\[
\boxed{
\mathfrak M\ne0.
}
\tag{15}
\]

It has polynomial height.

---

## 7. Eight-way outside-mask prime disjointness

Let \(\ell\) be a prime with

\[
\ell\nmid\mathfrak M.
\]

If \(\ell\) divided two distinct divisor coordinates from (12), then (13)
would force \(\ell\mid\mathfrak M\), contradiction.

Thus:

\[
\boxed{
\text{outside the fixed prime support of }\mathfrak M,
\text{ the eight divisor codes in (12) have pairwise disjoint prime support.}
}
\tag{16}
\]

All possible pairwise gcd values lie in a divisor menu of size
\(M^{o(1)}\).

This is strictly stronger than the one-center four-divisor normal form.

---

## 8. Exact reconstruction

For every upper divisor \(\sigma_r\),

\[
\Delta_{\sigma_r}^2
=
\frac{
4\Lambda(S+r)/\sigma_r
-\sigma_r^2
-4\kappa
}{3},
\tag{17}
\]

and similarly

\[
\Delta_{\tau_r}^2
=
\frac{
4\Lambda(S+r-h)/\tau_r
-\tau_r^2
-4\kappa
}{3}.
\tag{18}
\]

After a finite orientation choice, all four roots of each record are
reconstructed from

\[
(\sigma_r,\tau_r,
\Delta_{\sigma_r},\Delta_{\tau_r}).
\]

Hence the aligned two-center P0 is a bounded-degree system in

- one varying exact base score \(S\);
- eight pairwise outside-mask-prime-disjoint divisor codes;
- eight square-root signs;
- two copies of the **same** one-port derivative equation \(=b\), one for
  center \(e_0\) on \(r=0\to U\), one for center \(f\) on
  \(r=V\to V+U\).

---

## 9. Why this uses the two-center compatibility legally

The integrator warning against intersecting the two heavy ideals is correct
when the two near-linear heavy sets are left unrelated.

Here they are not intersected by fiat.

Equation (8) is obtained from the already-proved small-difference property
of the **physical canonical CRT carrier**.  It gives an actual translated
intersection of the two heavy base sets.

So every point in the new system corresponds to four genuine strip records
and simultaneously realizes

\[
\partial_UF_{e_0}=b,
\qquad
\partial_UF_f=b
\]

on the two horizontal edges of one exact score parallelogram.

No edge-label direct sum or auxiliary projector is introduced.

---

## 10. Updated arithmetic P0

The generic nonresonant heavy-derivative problem may now be strengthened to:

> classify a power-rich integer family in the eight-divisor system
> (11)--(18), with pairwise disjoint outside-mask prime supports, for which
> two distinct physical center states impose the same fixed
> \((\zeta,\nu)\)-derivative on the two translated horizontal edges.

The next elimination should use **both** derivative equations before
projecting away the divisor supports.

Acceptable outcomes:

1. a numerator/resultant forces one prime outside \(\mathfrak M\) into two
   divisor codes — impossible;
2. the system reduces to a bounded menu of reflection/backtrack/diagonal
   symmetries — already paid;
3. it defines one bounded-degree exact carrier in \((S,\text{divisor codes})\)
   containing a power family — send to the existing cross-prime/terminal
   carrier ledger;
4. an explicit genuine eight-divisor symmetry survives — this is the true
   terminal countermodel.

No global STATUS.md / HANDOFF.md edit is made.
