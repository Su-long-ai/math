# C01 checkpoint — full infinity-branch spectrum makes two-edge exact factorization finite across the unit-Jacobian divisor

**Status: PROVED on the finite, nonzero, simple three-branch chart. Scalar eighth remains OPEN.**

The unit-branch four-jet map
\[
(B_1,L_1,B_2,L_2)\mapsto(c_2,c_5,c_8,c_{11})
\]
has the universal irreducible Jacobian divisor
\[
R(B_1,L_1,B_2,L_2)=0.
\]

That divisor is **not** a genuine positive-dimensional factorization
obstruction for the full exact B04 correspondence.

The full correspondence has three branches at infinity for one generic edge:
the unit branch with multiplier \(1\), and two nonunit branches with
multipliers
\[
\mu_+,mu_-.
\]

On the chart where all three multipliers are finite, nonzero and simple,
the unordered pair
\[
\{\mu_+,\mu_-\}
\]
determines the physical edge shape
\[
(\alpha,L)
\]
up to at most three choices.

Moreover, for a two-edge exact composition, each factor's two nonunit
multipliers occur among the multipliers of the **composite** branches, because
the other factor has a unit branch.

Therefore a prescribed full two-edge exact correspondence has only
\[
O_P(1)
\]
possible ordered shape factorizations, including on the entire live
unit-Jacobian divisor \(R=0\).

Combining with the fixed-shape exact-edge divisor theorem gives
\[
\boxed{
\text{one prescribed full two-edge exact B04 correspondence}
\Longrightarrow
M^{o(1)}
\text{ physical length-two paths}
}
\]
on this chart, globally over graph endpoints.

Thus the degree-16 divisor \(R=0\) is a ramification locus of the
**unit-branch coordinate system**, not a full-correspondence factorization
family.

---

## 1. One-edge branch multiplier polynomial

For one edge put
\[
B=\alpha-1\ne0,
\]
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

The exact normalized edge correspondence is
\[
A_2\Delta^3
+3A_1W\Delta^2
+3B(W^2+D_c)\Delta
=3K.
\]

At infinity write
\[
W'\sim \mu W,
\qquad
\Delta\sim(\mu-1)W.
\]
The leading equation is
\[
\boxed{
(\mu-1)
\left[
A_2(\mu-1)^2
+3A_1(\mu-1)
+3B
\right]
=0.
}
\tag{1}
\]

Hence \(\mu=1\) is the canonical unit branch and the two nonunit
multipliers are the roots of
\[
Q(\mu)
=
A_2(\mu-1)^2
+3A_1(\mu-1)
+3B.
\tag{2}
\]

Work first on
\[
A_2\ne0,
\qquad
\mu_+\mu_-\ne0,
\qquad
\mu_+\ne\mu_-.
\tag{3}
\]

---

## 2. The nonunit multiplier spectrum is a finite shape code

Put
\[
s=\mu_++\mu_-,
\qquad
q=\mu_+\mu_-.
\]

Expanding (2),
\[
\boxed{
s=\frac{2A_2-3A_1}{A_2},
}
\tag{4}
\]
\[
\boxed{
q=\frac{A_2-3A_1+3B}{A_2}.
}
\tag{5}
\]

Since \(B\ne0\) and \(A_2\ne0\),
\[
q+1-s
=
\frac{3B}{A_2}
\ne0.
\tag{6}
\]

Therefore the spectrum determines
\[
\boxed{
u:=\frac{A_1}{B}
=
\frac{2-s}{q+1-s},
}
\tag{7}
\]
and
\[
\boxed{
v:=\frac{A_2}{B}
=
\frac{3}{q+1-s}.
}
\tag{8}
\]

Now
\[
A_1
=
B(B+2)+2(B+1)L.
\tag{9}
\]
Thus once \(B\) is known,
\[
\boxed{
L
=
\frac{B(u-B-2)}{2(B+1)}.
}
\tag{10}
\]
The live chart has
\[
B+1=\alpha\ne0.
\]

Substitute (10) into
\[
A_2=vB.
\]
After removing the already-excluded factor \(B\), one obtains the explicit
cubic
\[
\boxed{
B^3
+4B^2
+\bigl(3u^2-4v+6\bigr)B
+6u-4v
=0.
}
\tag{11}
\]

Therefore a prescribed unordered nonunit multiplier pair leaves at most
three values of \(B\), and then (10) determines \(L\) uniquely:
\[
\boxed{
\{\mu_+,\mu_-\}
\Longrightarrow
\#\{(\alpha,L)\}\le3.
}
\tag{12}
\]

This is a global finite-fibre theorem, not merely a nonzero-Jacobian
statement.  Ramification of the spectrum map is harmless.

---

## 3. Factor spectra are visible inside the composite correspondence

Let the two physical edge correspondences be
\[
E_1,E_2
\]
with multiplier multisets
\[
\mathcal M_1=\{1,\mu_{1,+},\mu_{1,-}\},
\qquad
\mathcal M_2=\{1,\mu_{2,+},\mu_{2,-}\}.
\]

Consider the full exact composition
\[
E_2\circ E_1.
\]

For every branch of \(E_1\), compose it with the **unit branch** of
\(E_2\).  Because the latter has multiplier one, the resulting composite
branch has the same multiplier.  Hence
\[
\boxed{
\mathcal M_1
\subseteq
\mathcal M_{21}
}
\tag{13}
\]
as a branch multiset.

Likewise, composing the unit branch of \(E_1\) with every branch of
\(E_2\) gives
\[
\boxed{
\mathcal M_2
\subseteq
\mathcal M_{21}.
}
\tag{14}
\]

On the finite simple chart the full two-edge composition has at most nine
local branches at infinity.  Consequently each factor's unordered nonunit
multiplier pair must be chosen from a fixed finite set of at most nine
composite multipliers.

There are therefore only
\[
O(1)
\]
candidate spectra for each factor.

By (12), each candidate spectrum gives only \(O(1)\) candidate physical
shapes.  Thus
\[
\boxed{
\text{prescribed full composite correspondence}
\Longrightarrow
O_P(1)
\text{ ordered shape pairs }
((\alpha_1,L_1),(\alpha_2,L_2)).
}
\tag{15}
\]

No unit-branch Jacobian is used.

In particular (15) remains valid at every point of
\[
R=0
\]
satisfying the three-branch assumptions (3).

---

## 4. Physical path fibre

C01 already proved the fixed-shape exact-edge divisor theorem:

> for one fixed nonzero exact level and one fixed live rational shape
> \((\alpha,L)\), there are only \(M^{o(1)}\) physical edges realizing
> that shape, globally over graph endpoints.

Apply this to every factor shape in the finite menu (15).

The number of ordered pairs of such physical edges is still
\[
M^{o(1)},
\]
and requiring the two graph edges to concatenate only decreases the count.

Therefore
\[
\boxed{
\#\{
\text{physical length-two paths realizing one prescribed full exact
composite correspondence}
\}
\le M^{o(1)}.
}
\tag{16}
\]

This is stronger than the generic unit-germ path-colour theorem:
the graph boundary need not be fixed, and the live unit-Jacobian divisor
causes no loss.

---

## 5. Relation to the universal \(R\)-divisor

The previous exact symbolic checkpoint proved
\[
\det D\mathcal J_2
=
4K^{10}
\frac{(B_1+1)(B_2+1)}{B_1^{13}B_2^{13}}
R.
\]

The current theorem shows:

\[
\boxed{
R=0
\text{ means the selected unit four-jet coordinates ramify;}
\quad
R=0
\text{ does not generically create a positive-dimensional factorization
of the full correspondence.}
}
\tag{17}
\]

This explains why additional branch-symmetric invariants restore the missing
differential direction at generic points of \(R\).

For example, the product of the three multipliers of one edge is
\[
m(E)
=
\frac{A_2-3A_1+3B}{A_2}.
\tag{18}
\]
The product of all nine finite composite multipliers is
\[
\boxed{
\Pi_{21}
=
\bigl(m(E_1)m(E_2)\bigr)^3,
}
\tag{19}
\]
an exact branch-symmetric invariant of the composite correspondence.

A finite-field exact regression finds a point on \(R=0\) where adjoining
\(\Pi_{21}\) raises the unit four-jet Jacobian rank from three to four,
confirming the transverse branch direction explicitly.

---

## 6. The only remaining local spectrum-degenerate lanes

The proof above used (3).  Its complement is now an explicit finite menu of
one-edge shape conditions.

### A. A nonunit multiplier is at infinity
\[
\boxed{A_2=0.}
\tag{20}
\]

### B. A nonunit multiplier is zero
By (5),
\[
\boxed{
A_2-3A_1+3B=0.
}
\tag{21}
\]

### C. The two nonunit multipliers collide
The discriminant of (2) is
\[
\boxed{
9A_1^2-12A_2B
=
3(3A_1^2-4A_2B).
}
\tag{22}
\]

Thus the former degree-16 two-edge exceptional divisor has been replaced by
three explicit **one-edge** spectrum-degeneracy curves:
\[
A_2=0,
\qquad
A_2-3A_1+3B=0,
\qquad
3A_1^2-4A_2B=0.
\tag{23}
\]

These are the only local algebraic lanes still requiring separate treatment
for the full-spectrum factorization argument.

---

## 7. Successor

Do not return to \(R\)-factorization or post-theta hypersurface avoidance.

The exact next task is one-edge and finite:

1. classify the physical fixed-level fibres on the three curves (23);
2. prove each curve has rooted \(M^{o(1)}\) incidence or is one of the
   already-paid zero/split/reflected shape lanes;
3. then (16) becomes an unconditional full-chart two-edge exact-germ colour,
   eliminating the shortest-theta local factorization obstruction entirely.

No global STATUS.md or HANDOFF.md edit is made.
