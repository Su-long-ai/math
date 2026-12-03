# C01 successor — a broad-plane overlap produces a phase-flat physical switching-row conditional family

**Status: PROVED switching-row to genuine cofactor-phase interface. Scalar eighth remains OPEN.**

The previous checkpoint corrected the near-half geometry and proved that a family of broad alternate pair-score planes forces a large genuine switching score row.

This checkpoint turns one actual overlap
\[
X_C\cap X_D
\]
into a physical family on the switching row
\[
\tau=D-C
\]
whose genuine A01/B09 cofactor phase has constant rooted fibres.

The conclusion is quantitative:

> if
> \[
> I=|X_C\cap X_D|,
> \]
> then the overlap gives \(I\) physical switching chords in row \(\tau\); among the \(I(I-1)\) ordered same-row conditional states built from them, every prescribed live cofactor phase occurs only \(O(I)\) times globally and only \(O(1)\) times from one fixed source chord.

With the original row normalization, every phase cell has mass
\[
O(n^{-2}),
\]
independently of the size of the switching row.

Thus a linear overlap produces a genuine phase-rich conditional-state carrier at exactly the one-phase target atom scale.  This is an explicit interface from the broad-plane concentration to the already-existing A01/B09 character machinery; no new projector or character is introduced.

---

## 1. From a common reflection coordinate to a physical switching chord

Work on the cleaned first-prime root core where
\[
P:A_p\to S=P(A_p)
\]
is injective.

For a pair-score value \(C\), recall
\[
X_C=\{a\in S:C-a\in S\}.
\]

Fix distinct pair-score planes
\[
C\ne D,
\qquad
\tau=D-C\ne0,
\]
and put
\[
Y=X_C\cap X_D,
\qquad
I=|Y|.
\tag{1}
\]

For every \(a\in Y\), both
\[
C-a\in S,
\qquad
D-a\in S.
\]
By injectivity there are unique physical roots
\[
y_a,x_a\in A_p
\]
such that
\[
P(y_a)=C-a,
\qquad
P(x_a)=D-a.
\tag{2}
\]

Define the oriented switching chord
\[
e_a=(x_a,y_a).
\tag{3}
\]

Then
\[
P(x_a)-P(y_a)
=
(D-a)-(C-a)
=
\tau.
\tag{4}
\]

Therefore all \(e_a\) lie in the same genuine nonzero original score row
\[
\mathcal R_\tau.
\]

The map
\[
a\mapsto e_a
\]
is injective, since either endpoint score recovers \(a\). Hence
\[
\boxed{
\#\{e_a:a\in Y\}=I.
}
\tag{5}
\]

This realizes the overlap bound from the previous checkpoint as an actual physical chord subset of the switching row, not merely a score-set count.

---

## 2. Fixed gap has constant multiplicity on a nonzero cubic row

Write
\[
j_a=x_a-y_a\ne0.
\tag{6}
\]

For a general fixed cubic
\[
P(X)=AX^3+BX^2+CX+D_0,
\qquad A\ne0,
\]
the divided difference is
\[
Q(x,y)
=
A(x^2+xy+y^2)+B(x+y)+C,
\]
and
\[
P(x)-P(y)=(x-y)Q(x,y).
\tag{7}
\]

Fix the nonzero row \(\tau\) and one nonzero gap \(j\).
Put
\[
x=y+j.
\]
Then (7) becomes
\[
Q(y+j,y)=\tau/j.
\tag{8}
\]

The left side is a genuine quadratic polynomial in \(y\), with leading coefficient
\[
3A\ne0.
\]

Hence
\[
\boxed{
\#\{(x,y)\in A_p^2:
P(x)-P(y)=\tau, x-y=j\}
\le2.
}
\tag{9}
\]

In particular, inside the switching subset \(\{e_a\}\), every gap residue occurs at most twice.

Thus
\[
\boxed{
\#\{j_a:a\in Y\}
\ge I/2.
}
\tag{10}
\]

---

## 3. Fixed cofactor phase has at most four companions from one source chord

Take two distinct switching chords
\[
e_a=(x_a,y_a),
\qquad
e_b=(x_b,y_b),
\]
with gaps
\[
j_a,j_b.
\]

Their genuine same-row cofactor phase is
\[
\lambda_{a,b}
=
\frac{j_a}{j_b}
-
\frac{j_b}{j_a}.
\tag{11}
\]

By the exact cofactor/row identity already integrated on main,
\[
\lambda_{a,b}
=
\Omega_{a,b}/\tau,
\]
so (11) is the actual A01/B09 cofactor phase of the conditional state formed by the two switching chords.

Fix the source chord \(e_a\) and prescribe
\[
\lambda_{a,b}=\lambda.
\]
Then \(j_b\) satisfies
\[
j_b^2
+
\lambda j_a j_b
-
j_a^2
=
0.
\tag{12}
\]

Thus there are at most two possible target gaps \(j_b\).
By (9), each target gap supports at most two physical switching chords.

Therefore
\[
\boxed{
\#\{b\in Y:
\lambda_{a,b}=\lambda\}
\le4.
}
\tag{13}
\]

The same bound holds after reversing source and target.

This is a true physical rooted phase-fibre theorem on the switching row.

---

## 4. Global phase multiplicity

For one phase \(\lambda\), let
\[
M_\lambda
=
\#\{(a,b)\in Y^2:
a\ne b, \lambda_{a,b}=\lambda\}.
\tag{14}
\]

Summing (13) over the \(I\) possible source chords gives
\[
\boxed{
M_\lambda\le4I.
}
\tag{15}
\]

This includes \(\lambda=0\).
The zero-phase states satisfy
\[
j_b=\pm j_a
\]
and hence also obey the same \(4I\) bound.  They are the already-separated equal/split-gap lane.

Consequently the live nonzero-phase part contains
\[
I(I-1)-O(I)
\tag{16}
\]
ordered conditional states whenever \(I\to\infty\).

Moreover (15) implies that the number of represented cofactor phases satisfies
\[
\boxed{
\#\{\lambda:M_\lambda>0\}
\ge
\frac{I(I-1)}{4I}
=
\frac{I-1}{4}.
}
\tag{17}
\]

Thus a linear switching overlap forces linearly many genuine cofactor phases.

---

## 5. Original row-normalized phase measure

Let
\[
N_\tau
=
\#\{(x,y)\in A_p^2:P(x)-P(y)=\tau\}
\]
be the full original switching-row population.

Every conditional state built from two row-\(\tau\) chords carries the standard A01 record majorant
\[
\frac1{n^2N_\tau}.
\tag{18}
\]

Define the induced phase mass
\[
\mu_\lambda
=
\frac{M_\lambda}{n^2N_\tau}.
\tag{19}
\]

Since the switching subset is part of the full row,
\[
I\le N_\tau.
\tag{20}
\]

Combining (15), (19), and (20),
\[
\boxed{
\mu_\lambda
\le
\frac{4I}{n^2N_\tau}
\le
\frac4{n^2}.
}
\tag{21}
\]

This is the key normalization statement:

> a prescribed genuine cofactor phase on the overlap-generated switching-row family has at most target atom-scale mass \(O(n^{-2})\), regardless of how large \(N_\tau\) is.

The total mass of the ordered overlap family is
\[
\mu_{\rm tot}
=
\sum_\lambda\mu_\lambda
=
\frac{I(I-1)}{n^2N_\tau}.
\tag{22}
\]

If the overlap occupies a fixed fraction of the switching row,
\[
I\asymp N_\tau,
\]
then
\[
\mu_{\rm tot}\asymp I/n^2,
\]
while every individual phase cell stays at \(O(n^{-2})\).

---

## 6. Character-averaged phase energy

Restrict to the live nonzero phases and use the already-existing physical multiplicative character coordinate.

Multiplicative Parseval gives
\[
\frac1{p-1}
\sum_\chi
\left|
\sum_{\lambda\ne0}
\mu_\lambda\chi(\lambda)
\right|^2
=
\sum_{\lambda\ne0}\mu_\lambda^2.
\tag{23}
\]

By (21),
\[
\sum_{\lambda\ne0}\mu_\lambda^2
\le
\left(\max_\lambda\mu_\lambda\right)
\sum_{\lambda\ne0}\mu_\lambda
\le
\boxed{
\frac{4}{n^2}\mu_{\rm tot}.
}
\tag{24}
\]

No second character is introduced.  Equation (24) is only the standard one-character energy of the genuine cofactor phase already present in A01/B09.

When
\[
I\asymp N_\tau\asymp n,
\]
one has
\[
\mu_{\rm tot}\asymp n^{-1},
\qquad
\sum_\lambda\mu_\lambda^2
\ll n^{-3}.
\tag{25}
\]

Thus the linear switching-row carrier produced by three near-half score planes is automatically one power of \(n\) more delocalized in the genuine cofactor phase than a single coherent phase cell.

---

## 7. Relation to the multi-plane theorem

The previous checkpoint proved that any three
\[
(1/2-o(1))n
\]
pair-score planes force a pair \(C,D\) with
\[
N_{D-C}\ge(1/8-o(1))n.
\]

Its proof in fact lower-bounds the overlap
\[
I=|X_C\cap X_D|
\]
before using
\[
I\le N_{D-C}.
\]

For the selected pair one therefore gets an actual switching-chord subset of size equal to that overlap, and Sections 2--6 apply directly.

So the corrected near-half routing is now:

\[
\boxed{
\text{three broad score planes}
\to
\text{large physical overlap}
\to
\text{large switching-row chord family}
\to
\text{phase-flat genuine A01/B09 conditional family}.
}
\]

This is stronger and better typed than the withdrawn “long reflection chain” route.

---

## 8. What this does not yet prove

Equation (24) is a real signed/spectral input, but it is an **auxiliary switching-row family**.

The current scalar residual still uses the original source/target conditional states on their original rows.  A complete closure must explicitly intertwine the overlap-generated switching-row conditional family with the native centered product-label variance or the B09 role-switched operator without duplicating endpoints.

Therefore no scalar-eighth closure is claimed.

The remaining interface question is now concrete:

> can the physical four-state atom on broad score planes be mapped to its overlap-generated switching-row conditional state with bounded two-sided multiplicity while retaining the same nonprincipal character?

If yes, (21)--(24) supply the missing cofactor-phase delocalization on the near-half nontypical branch.  If not, the first exact replication loss in that map is the next obstruction to isolate.

No global STATUS.md or HANDOFF.md edit is made.
