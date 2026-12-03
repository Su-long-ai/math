# C01 checkpoint — one exact B04 edge correspondence has subpower physical fibre

**Status: PROVED exact local correspondence rigidity on the generic nonzero-level
chart. Scalar eighth remains OPEN.**

On the current hard A05/B03 theta all physical edges lie on one fixed exact
nonzero level \(t_*\).  This checkpoint proves that the **entire exact B04
edge correspondence**, not a finite jet, is already an essentially injective
label of the physical edge.

For a native physical edge
\[
e=(D,C,A,B)
\]
put
\[
r=C-D\ne0,\qquad
\alpha=\frac{A-B}{r},\qquad
L=\frac{B-D}{r}.
\]

On the generic B04 chart
\[
\alpha\ne0,1.
\]

Then:

\[
\boxed{
\text{fixed }t_*\ne0
+
\text{fixed exact B04 correspondence}
\Longrightarrow
\text{fixed }(\alpha,L).
}
\tag{1}
\]

Moreover, for fixed rational \((\alpha,L)\) occurring on the physical
polynomial-height range,

\[
\boxed{
\#\{e:\ t(e)=t_*,\ (\alpha(e),L(e))=(\alpha,L)\}
\le M^{o(1)}.
}
\tag{2}
\]

Hence

\[
\boxed{
\#\{\text{physical edges realizing one prescribed exact B04
correspondence at }t_*\}
\le M^{o(1)}.
}
\tag{3}
\]

This holds before choosing a leading branch.  Therefore it applies
simultaneously to the unit and both nontrivial finite B04 branches.

---

## 1. Exact normalized correspondence

For
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
write
\[
W=3aD'+b_0
\]
in the standard depressed/translated coordinate and
\[
\Delta=3ar.
\]

The exact score correspondence from B04 checkpoint 09 is

\[
\boxed{
A_2\Delta^3
+3A_1W\Delta^2
+3(\alpha-1)(W^2+D_c)\Delta
-27a^2t_*
=0,
}
\tag{4}
\]
where
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1,
\]
and
\[
D_c=3ac-b^2
\]
depends only on the fixed polynomial.

As a relation in \((W,W')\), use
\[
\Delta=W'-W.
\]

The constant term in the coefficient tuple of (4) is the fixed nonzero
number
\[
-27a^2t_*.
\]

Therefore two equations of the form (4) define the same **normalized exact
correspondence polynomial** only if their coefficient tuples agree exactly;
there is no nontrivial scalar ambiguity.

In particular equality of exact correspondences forces

\[
\boxed{
\alpha-1=\widetilde\alpha-1,
\qquad
A_1=\widetilde A_1,
\qquad
A_2=\widetilde A_2.
}
\tag{5}
\]

Thus
\[
\alpha=\widetilde\alpha.
\]

Since the generic chart has
\[
\alpha\ne0,
\]
the formula
\[
A_1
=
2\alpha L+\alpha^2-1
\]
recovers

\[
\boxed{
L
=
\frac{A_1-\alpha^2+1}{2\alpha}.
}
\tag{6}
\]

So the exact correspondence determines the full rational shape
\((\alpha,L)\).  The value of \(A_2\) is then an automatic consistency
check.

This proves (1).

---

## 2. Physical reconstruction from a fixed shape

Fix one rational shape
\[
\alpha=\frac{m}{q},
\qquad
L=\frac{u}{v}
\]
in lowest terms and let
\[
Q=\operatorname{lcm}(q,v).
\]

For every physical realization,

\[
A-B=\alpha r,
\qquad
B-D=Lr
\]
are integers.  Hence
\[
Q\mid r.
\tag{7}
\]

Write
\[
r=Qs.
\]

All four roots are then affine functions of the base root \(D\) and the
integer parameter \(s\):

\[
C=D+Qs,
\]
\[
B=D+LQs,
\]
\[
A=D+(L+\alpha)Qs.
\]

Substitute into the exact level condition

\[
P(A)-P(B)-P(C)+P(D)=t_*.
\tag{8}
\]

Because every term vanishes when \(r=0\), the left side has a factor
\(r=Qs\).  After multiplying by a fixed power of \(Q\) that clears the
shape denominators, one obtains

\[
\boxed{
Q^{O(1)}t_*
=
s\,F_{\alpha,L,Q}(D,s)
}
\tag{9}
\]
with
\[
F_{\alpha,L,Q}(D,s)\in\mathbf Z[D,s].
\]

Consequently every attained nonzero \(s\) divides the fixed
polynomial-height integer
\[
Q^{O(1)}t_*.
\]

The physical shape comes from roots of height \(O(M)\), so the reduced
denominators of \(\alpha,L\) and hence \(Q\) have polynomial height.
Therefore the divisor bound gives

\[
\boxed{
\#\{s\}=M^{o(1)}.
}
\tag{10}
\]

---

## 3. For one scale, the base root is quadratic

Fix one admissible nonzero \(r\).  Expand the left side of (8) as a
polynomial in \(D\).

The cubic leading terms give the \(D^2\)-coefficient

\[
3a r\bigl[(L+\alpha)-L-1\bigr]
=
\boxed{
3ar(\alpha-1).
}
\tag{11}
\]

On the generic B04 chart

\[
a\ne0,\qquad r\ne0,\qquad \alpha\ne1,
\]

so (8) is a genuine quadratic equation in \(D\).  Hence

\[
\boxed{
\#\{D\text{ for fixed }r,\alpha,L,t_*\}\le2.
}
\tag{12}
\]

Once \(D\) and \(r\) are fixed, the other three physical roots are
uniquely determined by the shape equations.

Combining (10) and (12) proves

\[
\boxed{
\#\{\text{physical edges at fixed }t_*,\alpha,L\}
\le M^{o(1)}.
}
\tag{13}
\]

Together with Section 1, this proves (3).

---

## 4. Orientation and branch scope

The theorem labels the underlying exact edge correspondence before a local
leading branch is selected.

Traversing the physical edge backwards transposes/inverts the same exact
correspondence.  Thus after the traversal orientation is retained as one
finite label, (3) applies equally to forward and reverse occurrences.

Likewise, the three finite leading branches

\[
\mu=1
\quad\text{or}\quad
Q_e(\mu)=0
\]
are branches of the same polynomial relation (4).  No separate fibre loss
appears when one later chooses a branch.

The excluded charts

\[
r=0,\qquad \alpha=0,\qquad \alpha=1
\]
are precisely zero graph gap, zero companion gap, or zero B04 defect lanes
already separated in the current B04 cleanup.  They are not part of the
generic hard-theta carrier.

---

## 5. Consequence for exact path collisions

Let

\[
\mathscr E(e)
\]
denote the normalized exact edge correspondence.

On a fixed exact level,

\[
\boxed{
\mathscr E(e)=\mathscr E(e')
\Longrightarrow
e=e'\text{ up to }M^{o(1)}\text{ physical choices}.
}
\tag{14}
\]

Therefore a power-size family of distinct full B03 path codes giving the
same exact composed B04 correspondence cannot be explained by a
many-to-one local edge label.

Any such family must contain genuine **coordinated variation of at least two
distinct exact edge correspondences**.

This is the exact/full-series analogue of the earlier warning that
edge-voltage rainbow alone does not force arm-voltage dispersion: here we
have removed the local-label ambiguity completely, but distributed
composition relations may still remain.

The next target is to classify those distributed exact composition
relations.  A natural first split is by the earliest and latest path
positions at which two arms have different exact edge correspondences;
common exact prefix and suffix correspondences can be cancelled on the
chosen simple branch, leaving a shorter distributed relation with no common
end factors.

No global STATUS.md or HANDOFF.md edit is made.
