# C02 checkpoint — cube-product B04 prefix resonances have finite shape fibres

**Status: PROVED bounded shape-fibre theorem.**
The scalar eighth remains open.

This attacks the four prefix-only exceptional loci left by the generic
opposite-anchor B04 coprimality theorem.

## 1. One edge leading-multiplier quadratic

For a generic native edge shape \((\alpha,L)\), use the raw nontrivial
leading-multiplier quadratic
\[
Q_{\alpha,L}(z)
=
A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\tag{1}
\]
where
\[
A_1=2\alpha L+\alpha^2-1,
\qquad
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\tag{2}
\]

On the current nontrivial-multiplier chart
\[
\alpha\ne0,1,\qquad A_2\ne0.
\]
Let \(q_{\alpha,L}\) be the monic version of \(Q_{\alpha,L}\).

Two elementary facts are crucial.

First,
\[
\boxed{Q_{\alpha,L}(1)=3(\alpha-1)\ne0,}
\tag{3}
\]
so \(1\) is never a nontrivial multiplier root on the live chart.

Second, for any fixed algebraic number \(z_0\),
\(Q_{\alpha,L}(z_0)\), viewed as a polynomial in \(L\), has leading term
\[
\boxed{
3\alpha(z_0-1)^2L^2.
}
\tag{4}
\]
Hence, for fixed \(\alpha\ne0\),

- if \(z_0\ne1\), at most two values of \(L\) satisfy
  \(Q_{\alpha,L}(z_0)=0\);
- if \(z_0=1\), there are no such values by (3).

Thus:
\[
\boxed{
\text{for fixed generic }\alpha\text{ and fixed }z_0,
\quad
\#\{L:z_0\text{ is a root of }q_{\alpha,L}\}\le2.
}
\tag{5}
\]

This is over the algebraic closure; it therefore also bounds rational or
physical solutions.

## 2. Root description of the four cube-product loci

Let
\[
q_\circ(z)=z^2+z+1,
\]
whose roots are the primitive cube roots
\[
\xi\in\{\omega,\omega^2\}.
\]

If \(q_i\) has root multiset \(\{\mu_i,\mu_i'\}\), the pair-product
quartic \(\Pi_{ij}\) has roots
\[
\{\mu_i^\star\mu_j^\star:
  \mu_i^\star\in\{\mu_i,\mu_i'\},
  \mu_j^\star\in\{\mu_j,\mu_j'\}\}.
\]

Therefore each exceptional prefix resultant is exactly a finite list of
fixed-root conditions for one edge.

### (a) \(\operatorname{Res}(\Pi_{13},q_\circ)=0\)

Fix edge 1 and the direction \(\alpha_3\) of edge 3.  Vanishing means
\[
\mu_1^\star\mu_3^\star=\xi
\]
for some two choices of \(\mu_1^\star\) and two choices of \(\xi\).
Thus \(\mu_3^\star\) belongs to a set of at most four fixed algebraic
numbers.  By (5),
\[
\boxed{\#L_3\le8.}
\tag{6}
\]

### (b) \(\operatorname{Res}(q_1,\Pi_{2,\circ})=0\)

Fix edge 1 and the direction \(\alpha_2\) of edge 2.  The roots of
\(\Pi_{2,\circ}\) are
\[
\mu_2^\star\xi.
\]
Hence a common root requires
\[
\mu_2^\star=\mu_1^\star/\xi,
\]
again one of at most four fixed algebraic numbers.  Therefore
\[
\boxed{\#L_2\le8.}
\tag{7}
\]

### (c) \(\operatorname{Res}(q_3,\Pi_{2,\circ})=0\)

Fix edge 2 and the direction \(\alpha_3\).  The same argument gives
\[
\boxed{\#L_3\le8.}
\tag{8}
\]

### (d) \(\operatorname{Res}(\Pi_{13},\Pi_{2,\circ})=0\)

Fix edges 1 and 2 and the direction \(\alpha_3\).  Vanishing means
\[
\mu_1^\star\mu_3^\star=\mu_2^\star\xi.
\]
Thus
\[
\mu_3^\star
=
\frac{\mu_2^\star\xi}{\mu_1^\star}.
\]
Ignoring zero roots which cannot realize the displayed nonzero right side,
there are at most
\[
2\cdot2\cdot2=8
\]
candidate algebraic values for a root of \(q_3\).  By (5),
\[
\boxed{\#L_3\le16.}
\tag{9}
\]

Hence every one of the four prefix-only cube-product resonances has a
uniformly bounded \(L\)-fibre once the relevant direction and the other
prefix edge data are fixed.

## 3. Fixed shape plus one physical anchor has at most three exact-level lifts

The shape-fibre statement becomes a physical local-conflict bound.

Write one edge as
\[
e=(D,C,A,B),
\qquad
r=C-D\ne0,
\]
with
\[
\alpha=\frac{A-B}{r},
\qquad
L=\frac{B-D}{r}.
\]
Fix \(D\), \(\alpha\), \(L\), and the exact nonzero level \(t\).  Then
\[
C=D+r,\qquad
B=D+Lr,\qquad
A=D+(L+\alpha)r.
\tag{10}
\]

Substitution into
\[
P(A)-P(B)-P(C)+P(D)=t
\tag{11}
\]
gives a polynomial equation in \(r\) of degree at most three.  After moving
\(t\) to the left its constant term is \(-t\ne0\), so the polynomial is not
identically zero.  Therefore
\[
\boxed{
\#\{\text{physical edges with fixed }(D,\alpha,L,t)\}\le3.
}
\tag{12}
\]

The same conclusion holds with the opposite graph anchor \(C\) fixed, by
the symmetric reparameterization \(D=C-r\).

Combining (6)--(9) with (12), for a fixed physical graph anchor, fixed exact
level, fixed relevant direction and fixed other prefix multiplier data, the
four cube-product exceptional loci contribute at most an absolute constant
number of physical edge choices:
\[
\boxed{
O(1)
}
\tag{13}
\]
(the crude worst constant from the displayed argument is \(48\)).

## 4. What this does and does not close

This proves that the four exceptional prefix loci are **not** thick in the
shape coordinate transverse to direction.  They are finite menus of exact
\(L\)-values, and consequently constant-local-multiplicity forbidden
relations after a direction is fixed.

It does not yet sum over a broad direction family.  Therefore it is not by
itself a global A05/B03 path deletion theorem.

The correct remaining interface is now one-dimensional:

> control the number/weight of directions \(\alpha\) that can carry these
> bounded \(L\)-menus on the maximal-band physical path carrier.

This is exactly where C02's anchored direction-height fibre and the
B01/A01 phase/direction dispersion can be used; there is no longer an
additional free \(L\)-coordinate in the cube-product exception.

## 5. Successor

Combine (13) with the existing anchored direction-height estimate
\[
M^{o(1)}\min(n,1+M/H_{\rm dir})
\]
and the current B01/A01 direction/phase split.  The target is a weighted
sum over exceptional directions, not another algebraic classification of
the \(L\)-coordinate.
