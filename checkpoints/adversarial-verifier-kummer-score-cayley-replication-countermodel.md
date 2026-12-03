# Adversarial verifier — exact score transport plus the Kummer cross-ratio still does not force square-root norm without cubic chord compatibility

**Audited frontier:** the role-separated Cayley-Kummer triangle operator and its broad local raw-moment residual.

**Status:** explicit abstract nonprincipal Kummer countermodel with
\[
\|K_\chi\|_{2\to2}\gg n^{3/2}
\]
at state-space size \(\asymp n^2\), while retaining:

- exact integer score transport \(d_g=d_f-d_e\);
- fixed exact-score fibre \(1\);
- one genuine nonprincipal Kummer cross-ratio character;
- entrywise unique companions;
- fixed raw-label partial-permutation structure.

The model deliberately does **not** require that the pair \((d,Z)\) arise from one actual cubic chord
\[
d=P(y)-P(x),
\qquad
Z=z(x)z(y).
\]
Therefore it identifies the remaining physical input exactly: any proof of the desired square-root theorem must use the algebraic compatibility of the exact cubic score and the Cayley chord label on the **same roots**.

This is not a counterexample to the physical theorem.

---

## 1. Parameters

Let \(p\) be an odd prime and set
\[
n=p.
\]

Use the quadratic character
\[
\chi:\mathbf F_p^\times\to\{\pm1\},
\]
extended by \(\chi(0)=0\).

Define the left and right state sets
\[
E=F
=
\{(a,r):a\in\mathbf F_p^\times,\ 0\le r<p\}.
\]

Thus
\[
|E|=|F|=p(p-1)\asymp n^2.
\tag{1}
\]

Give a state \(e=(a,r)\) the **exact integer score**
\[
d_e=\widetilde a+pr,
\tag{2}
\]
where
\[
\widetilde a\in\{1,\dots,p-1\}
\]
is the standard integer representative, and the finite-field self-label
\[
Z_e=a.
\tag{3}
\]

Every exact score occurs once:
\[
\boxed{\#\{e:d_e=d\}\le1.}
\tag{4}
\]

So this is stronger than the physical \(M^{o(1)}\) fixed-score divisor bound.

---

## 2. Exact companion state

For every pair
\[
(e,f)\in E\times F
\]
with
\[
Z_f-Z_e\ne0
\]
introduce one companion state \(g=g(e,f)\) with
\[
\boxed{
d_g=d_f-d_e
}
\tag{5}
\]
as an exact integer equality, and
\[
\boxed{
Z_g=Z_f-Z_e
}
\tag{6}
\]
in \(\mathbf F_p\).

Because
\[
d_f-d_e\equiv Z_f-Z_e\pmod p,
\]
(5)--(6) are compatible.

Use one companion state for each exact integer score difference, so the
companion fixed-score fibre is also \(1\).

The three role spaces are disjoint copies, so there is no shared-root
artefact in the abstract model.

---

## 3. The Kummer phase becomes an actual character matrix

For \(e=(a,r)\), \(f=(b,s)\), equation (6) gives
\[
Z_g=b-a.
\]

The physical Kummer ratio becomes
\[
\frac{Z_g-Z_f}{Z_g-Z_e}
=
\frac{(b-a)-b}{(b-a)-a}
=
\boxed{
\frac{-a}{b-2a}.
}
\tag{7}
\]

Delete the finitely many residue pairs
\[
b=a
\]
(companion \(Z_g=0\)) and
\[
b=2a
\]
(denominator collision), exactly as the physical zero-extension deletes
non-live modular brackets.

Define
\[
C_p(a,b)
=
\chi\!\left(\frac{-a}{b-2a}\right)
\]
on the remaining pairs and \(0\) on the deleted pairs.

Then the full state-space kernel is
\[
\boxed{
K
=
J_p\otimes C_p,
}
\tag{8}
\]
up to the omission of the fixed two forbidden residue diagonals.

Indeed the phase depends only on \(a,b\), while the score-lift indices
\(r,s\) are completely free and the exact companion (5) exists uniquely.

Here \(J_p\) is the \(p\times p\) all-ones matrix on the score-lift indices.

---

## 4. The residue Kummer core has norm at least \(\sqrt p\)

There are \(p-1\) row residues \(a\ne0\), and each row has
\[
p-O(1)
\]
unit-modulus nonzero entries.

Therefore
\[
\|C_p\|_{HS}^2
=
p^2+O(p).
\tag{9}
\]

The rank is at most \(p\), so
\[
\|C_p\|_{2\to2}^2
\ge
{\|C_p\|_{HS}^2\over\operatorname{rank}C_p}
\gg p.
\]

Hence
\[
\boxed{
\|C_p\|_{2\to2}\gg\sqrt p.
}
\tag{10}
\]

For the exact quadratic character one can say more: after harmless row
gauges and the bijection \(a\mapsto2a\), the nondeleted core is a truncation
of the additive circulant
\[
(a,b)\mapsto\chi(b-a),
\]
whose nonzero additive Fourier singular values are Gauss sums of size
\(\sqrt p\).  The rough lower bound (10) is already enough.

---

## 5. Replication in the exact score coordinate breaks the desired bound

Since
\[
\|J_p\|_{2\to2}=p,
\]
(8)--(10) give
\[
\boxed{
\|K\|_{2\to2}
\gg
p^{3/2}
=
n^{3/2}.
}
\tag{11}
\]

The desired physical theorem asks for only
\[
M^{o(1)}n.
\]

Thus the abstract exact-score/Kummer axioms leave a polynomial
\[
n^{1/2}
\]
gap.

---

## 6. Every fixed raw label is still a perfect Schur object

Resolve the kernel by the exact companion score
\[
\lambda=d_g=d_f-d_e.
\]

For fixed \(\lambda\), each source score \(d_e\) determines at most one
target score
\[
d_f=d_e+\lambda.
\]

Therefore the label-resolved support is a partial permutation in the exact
score coordinate:
\[
\boxed{
\|K_\lambda\|_{2\to2}\le1
}
\tag{12}
\]
after ignoring the unit character phase.

Each matrix entry belongs to exactly one \(\lambda\), and every fixed label
has only \(O(n^2)\) transition triples.

So the model simultaneously satisfies a stronger version of the local
fixed-label Schur theorem and still violates the global square-root target.

---

## 7. Why the failure occurs

The map
\[
e\longmapsto(d_e,Z_e)
\]
contains a hidden \(p\)-fold replication:
\[
d_e=a+pr,
\qquad
Z_e=a.
\]

The exact score distinguishes all \(p\) lifts, but the Kummer phase sees only
the residue self-label \(Z=a\).

Consequently all score lifts with one \(Z\)-value share the same singular
direction, producing the tensor factor \(J_p\).

This is precisely the kind of coherence that cannot be detected by

- fixed-score fibre bounds;
- fixed-label Schur;
- exact score transport;
- the abstract cross-ratio formula alone.

---

## 8. The missing physical theorem

For actual cubic chords,
\[
\boxed{
d=P(y)-P(x),
\qquad
Z=z(x)z(y)
}
\tag{13}
\]
come from the **same two integer roots**.

The countermodel treats \(d\) and \(Z\) as only congruence-compatible:
\[
d\equiv Z\pmod p
\]
after a chosen encoding.

Therefore the physical square-root theorem must exploit a statement of the
following type:

> a power-large family of actual cubic chords cannot contain a
> \(p\)-fold exact-score replication over a low-dimensional Cayley
> self-label pattern while simultaneously supporting the exact companion
> relation \(d_g=d_f-d_e\).

Possible realizations include:

1. a mixed \((d,Z)\) incidence theorem for actual cubic chord states;
2. a low-Cayley-fibre inverse paid by the tangent-collision theorem;
3. a TT\(^*\) theorem showing that repeated Cayley residues across distinct
   exact score lifts force a bounded-degree characteristic-zero carrier;
4. a \(p\)-adic carry theorem using the exact cubic expansion of roots in one
   Cayley residue class.

What is **not** sufficient is a theorem on arbitrary abstract
\((d,Z)\)-states.

---

## 9. Fourierizing away the exact score is unsafe

The same example also blocks a tempting proof strategy.

Writing
\[
1_{\{d_g=d_f-d_e\}}
=
\int_0^1
e(\alpha(d_g-d_f+d_e))\,d\alpha
\]
and then trying to bound every fixed-\(\alpha\) Kummer operator forgets the
exact score as a state coordinate.

After diagonal row/column gauges, each fixed-\(\alpha\) slice again depends
only on the low-dimensional \(Z\)-labels and retains the \(J_p\)-type
replication.

Thus the exact score should remain a **joint state coordinate** in the
operator; it cannot simply be projected out before the norm is taken.

---

## 10. Verifier verdict

**ABSTRACT COUNTERMODEL**
\[
\boxed{
\text{exact score transport}
+
\text{fixed score fibre }1
+
\text{genuine nonprincipal Kummer ratio}
+
\text{fixed-label Schur}
\not\Rightarrow
\|K_\chi\|\ll n.
}
\]

The model reaches
\[
\|K_\chi\|\gg n^{3/2}.
\]

**LIVE C4 P0**

Use the actual same-root cubic compatibility (13) to rule out score/Cayley
replication or to obtain Kummer cancellation on the off-diagonal TT\(^*\)
correlation.

No physical cubic counterexample is claimed.
