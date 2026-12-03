# C01 correction and successor — near-half score planes form almost-disjoint reflection blocks, while three broad planes force a large switching row

**Status: PROVED combinatorial correction + multi-plane switching-row theorem. Scalar eighth remains OPEN.**

The latest two-plane checkpoint proved, for the injective first-prime score set
\[
S=P(A)\subset \mathbf F_p,\qquad |S|=n,
\]
that if
\[
d_C=\#\{(a,b)\in S^2:a+b=C\},
\qquad
N_\tau=\#\{(x,y)\in S^2:x-y=\tau\},
\]
then
\[
d_C+d_D-n\le N_{D-C}.
\tag{1}
\]

That inequality is correct.  One geometric sentence in the previous checkpoint needs correction: when the switching row is thin, the two reflection matchings do **not** automatically concatenate into long alternating reflection/translation chains.

In fact the opposite is true.  The composition of the two reflections is defined only on the overlap of their physical reflection domains, and that overlap is itself bounded by the switching row.  Thus the sharp two-plane near-half control is an **almost-disjoint two-block decomposition**, not a long translation chain.

The useful successor is a multi-plane theorem:

> if three or more pair-score planes are simultaneously near half of the score set, then at least one genuine nonzero switching row is linear-size.

More generally, for any family of broad score planes one gets an exact lower bound for the largest switching row from the second moment of the reflection-domain incidence.

This removes the corrected two-plane Sidon control as a possible fixed-power **many-plane** extremizer: two half-planes can coexist with thin switching rows, but a power-sized family of half-planes cannot.

---

## 1. Reflection domains and the exact domain of the composition

For one pair-score value \(C\), define
\[
X_C=\{a\in S:C-a\in S\}.
\tag{2}
\]
Then
\[
|X_C|=d_C.
\tag{3}
\]

The reflection
\[
R_C(a)=C-a
\tag{4}
\]
is an involution of \(X_C\):
\[
R_C:X_C\to X_C.
\]

For two distinct score planes \(C,D\), the composition
\[
R_D\circ R_C
\]
is **not** defined on all of \(X_C\).  Its physical domain is
\[
\mathcal D_{C,D}
=
\{a\in X_C:R_C(a)\in X_D\}.
\tag{5}
\]

Because \(R_C\) is a bijection of \(X_C\),
\[
|\mathcal D_{C,D}|
=
|X_C\cap X_D|.
\tag{6}
\]

For \(b\in X_C\cap X_D\), both
\[
C-b\in S,\qquad D-b\in S,
\]
and
\[
(D-b)-(C-b)=D-C.
\]
The map
\[
b\mapsto(D-b,C-b)
\]
is injective. Therefore
\[
\boxed{
|\mathcal D_{C,D}|
=
|X_C\cap X_D|
\le
N_{D-C}.
}
\tag{7}
\]

On its actual domain,
\[
R_D(R_C(a))=a+(D-C),
\]
but (7) shows that a thin switching row makes this translation composition available on only a thin set.

So the previous “near equality gives long alternating chains” sentence is withdrawn.

---

## 2. Correct two-plane near-half geometry

Inclusion-exclusion gives
\[
|S\setminus(X_C\cup X_D)|
=
n-d_C-d_D+|X_C\cap X_D|.
\tag{8}
\]

Hence if
\[
d_C+d_D\ge n-E
\]
and
\[
N_{D-C}\le L,
\]
then by (7),
\[
\boxed{
|S\setminus(X_C\cup X_D)|
\le E+L.
}
\tag{9}
\]

Thus the thin-switching-row near-half branch says:

- \(X_C\) and \(X_D\) cover almost all of \(S\);
- their overlap is at most \(L\);
- each block is internally invariant under its own reflection;
- the cross-reflection translation is defined on at most \(L\) physical points.

This is exactly the geometry of the corrected two-plane Sidon control: two large reflection blocks can be almost disjoint and need not generate a long translation orbit.

---

## 3. Multi-plane incidence identity

Let
\[
\mathcal F
\]
be any finite family of pair-score values and put
\[
L=|\mathcal F|.
\]
For \(a\in S\), define its reflection-plane multiplicity
\[
r(a)
=
\#\{C\in\mathcal F:a\in X_C\}.
\tag{10}
\]

Let
\[
T
=
\sum_{C\in\mathcal F}d_C
=
\sum_{a\in S}r(a).
\tag{11}
\]

Then
\[
\sum_{C,D\in\mathcal F}|X_C\cap X_D|
=
\sum_{a\in S}r(a)^2.
\tag{12}
\]

By Cauchy,
\[
\sum_{a\in S}r(a)^2
\ge
\frac{T^2}{n}.
\tag{13}
\]

The diagonal contribution is
\[
\sum_{C\in\mathcal F}|X_C|
=
T.
\tag{14}
\]

Therefore
\[
\boxed{
\sum_{\substack{C,D\in\mathcal F\\C\ne D}}
|X_C\cap X_D|
\ge
\frac{T^2}{n}-T.
}
\tag{15}
\]

Using (7),
\[
\boxed{
\sum_{\substack{C,D\in\mathcal F\\C\ne D}}
N_{D-C}
\ge
\frac{T^2}{n}-T.
}
\tag{16}
\]

This is the exact many-plane switching-row lower bound.

---

## 4. Largest switching row forced by broad planes

Let
\[
M_{\mathcal F}
=
\max_{\substack{C,D\in\mathcal F\\C\ne D}}
N_{D-C}.
\tag{17}
\]

From (16),
\[
L(L-1)M_{\mathcal F}
\ge
\frac{T^2}{n}-T.
\]
Hence
\[
\boxed{
M_{\mathcal F}
\ge
\frac{T^2/n-T}{L(L-1)}.
}
\tag{18}
\]

Suppose every plane in \(\mathcal F\) has
\[
d_C\ge J.
\tag{19}
\]
Then
\[
T\ge LJ.
\]
Whenever \(LJ\ge n/2\), the function
\[
x\mapsto x^2/n-x
\]
is increasing for \(x\ge n/2\), so
\[
\boxed{
M_{\mathcal F}
\ge
\frac{LJ^2/n-J}{L-1}.
}
\tag{20}
\]

No cubic algebra is used after injectivity of the first-prime score map.

---

## 5. Three near-half planes force a linear switching row

Take
\[
L=3,
\qquad
J=(1/2-\varepsilon)n.
\]
Equation (20) gives
\[
M_{\mathcal F}
\ge
\frac{3J^2/n-J}{2}.
\]
Therefore
\[
\boxed{
M_{\mathcal F}
\ge
\left(
\frac18-\varepsilon+\frac32\varepsilon^2
\right)n.
}
\tag{21}
\]

In particular, if
\[
\varepsilon=o(1),
\]
then among any three pair-score planes of size
\[
(1/2-o(1))n
\]
there are two whose difference is a genuine switching row of size
\[
\boxed{(1/8-o(1))n.}
\tag{22}
\]

Equivalently:

> if every nonzero switching row on a family of near-half planes is \(o(n)\), then that family has at most two members.

This is the correct replacement for the withdrawn long-chain claim.

---

## 6. Consequence for the sharp two-plane control

The corrected Sidon control can have two broad planes
\[
d_R,d_T\sim n/2
\]
while
\[
N_{T-R}=O(1).
\]
That is compatible with (21), because the theorem starts forcing a linear switching row only when a third near-half plane is added.

Thus the control is not evidence for a many-plane obstruction.  It is the sharp **two-block endpoint**.

The total pair-score energy carried by at most two planes is only
\[
d_R^2+d_T^2
\le
2n^2.
\tag{23}
\]

Therefore any branch whose nontypical pair-score energy contains a fixed-power amount
\[
n^{2+\delta}
\]
from near-half planes must contain polynomially many such planes, and hence (already after choosing any three of them) a linear genuine switching row.

So a fixed-power nontypical-prime obstruction cannot hide entirely in the two-plane Sidon geometry.

---

## 7. Dyadic broad-plane corollary

Let \(\mathcal F_J\) be a dyadic family with
\[
J\le d_C<2J
\qquad(C\in\mathcal F_J),
\]
and let
\[
L_J=|\mathcal F_J|.
\]

If
\[
L_JJ\ge n/2,
\]
then (20) gives
\[
\boxed{
\max_{C\ne D\in\mathcal F_J}
N_{D-C}
\ge
\frac{L_JJ^2/n-J}{L_J-1}.
}
\tag{24}
\]

In the near-half range \(J=(1/2-o(1))n\), any
\[
L_J\ge3
\]
already yields the linear bound (22).

For smaller \(J\), (24) still quantifies exactly how much genuine switching-row mass is forced by a many-plane concentration.  This is the correct routing quantity to pass to the existing A01/B09 row/cofactor machinery.

---

## 8. Impact on the current C01/C02 frontier

The latest fixed-level C02 theorem shows that a target-scale failure at one exact nonzero level requires nontypical concentration of the genuine pair-score population.

The current C01 broad-plane checkpoint isolated the near-half regime because a **single pair** of half-sized planes may have a thin switching row.

The present theorem sharpens that routing:

1. **two-plane near-half control:** genuinely possible; geometry is two almost-disjoint reflection blocks, not a long translation chain;
2. **three-or-more near-half planes:** force a linear genuine switching row;
3. **fixed-power energy on near-half planes:** cannot be supported by the two-plane control alone, because two planes contribute only \(O(n^2)\);
4. therefore the nontypical fixed-power branch must either
   - enter a large switching-row carrier already visible to A01/B09, or
   - move its energy to smaller pair-score planes, where (24) gives the quantitative replacement threshold.

The next analytic step should use the forced switching row through an already-legitimate row/cofactor character interface.  Do **not** pursue a nonexistent long alternating reflection chain.

No global STATUS.md or HANDOFF.md edit is made.
