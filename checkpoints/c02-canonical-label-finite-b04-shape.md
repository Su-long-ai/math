# C02 checkpoint 38 — canonical (a,U;h,Omega) fixes the B04 multiplier shape up to four choices

**Issue:** #23  
**Branch:** research/c02-projected-fiber-energy  
**Status:** PROVED exact canonical-to-B04 shape bridge on the generic branch. Scalar eighth remains open.

The current nonzero-voltage B04 frontier has reduced every cube-product
prefix exception to a one-dimensional direction problem after fixing the
edge shape
\[
(\alpha,L).
\]
C01/B03, however, organize the physical cycle carrier by the canonical
integer labels
\[
(a,U;\,h,\Omega)
\]
rather than by \(L\).

This checkpoint gives the missing exact bridge.

For one depressed-cubic B04 edge of fixed exact nonzero level \(t\), on the
generic nonidentity/nonreflection chart,
\[
\boxed{
(p,t,a,U,h,\Omega)
\Longrightarrow
\text{at most four B04 shapes }(\alpha,L).
}
\tag{1}
\]

In particular the monic B04 multiplier quadratic
\[
q_{\alpha,L}(z)=z^2-Sz+P
\]
and its coefficient pair \((S,P)\) also lie in an absolute-size menu.

Thus the finite-shape theorem for the four cube-product prefix resonances
can now be stated directly in the canonical C01/B03 colors: no hidden
continuous/transverse B04 shape coordinate survives after
\((a,U,h,\Omega,t)\) is retained.

## 1. Physical edge notation

Work after depression,
\[
P_\kappa(X)=X^3+\kappa X.
\]

Write one native B04 edge as
\[
e=(D,C,A,B)
\]
with exact level
\[
P_\kappa(A)-P_\kappa(B)-P_\kappa(C)+P_\kappa(D)=t\ne0.
\tag{2}
\]

Put the two chord gaps
\[
j=A-B,\qquad r=C-D,
\tag{3}
\]
and their divided differences
\[
q=P_\kappa[A,B],\qquad q'=P_\kappa[C,D].
\tag{4}
\]
Then
\[
\boxed{t=jq-rq'.}
\tag{5}
\]

Use the same cofactor determinant as C01:
\[
\boxed{\Omega=jq'-rq.}
\tag{6}
\]

The B04 exact rational shape is
\[
\boxed{
\alpha=\frac jr,\qquad
L=\frac{B-D}{r}.
}
\tag{7}
\]
We work on
\[
rj(j-r)(j+r)\ne0,
\tag{8}
\]
which is exactly the generic nonzero-gap, nonidentity, nonreflection chart.

## 2. Canonical first lift determines both exact gaps

Let
\[
a\in\{1,\ldots,p-1\}
\]
be the canonical residue slope and
\[
\boxed{j-ar=pU.}
\tag{9}
\]
Put
\[
\boxed{h=j-r.}
\tag{10}
\]

Subtracting \(r\) from (9),
\[
h=(a-1)r+pU.
\]
Since the identity direction \(a=1\) is excluded,
\[
\boxed{
r=\frac{h-pU}{a-1}.
}
\tag{11}
\]
Then
\[
\boxed{
j=r+h
=\frac{ah-pU}{a-1}.
}
\tag{12}
\]

Hence the exact B04 rational direction is already fixed:
\[
\boxed{
\alpha
=
\frac jr
=
\frac{ah-pU}{h-pU}.
}
\tag{13}
\]

No congruence remains in (11)--(13). For a physical edge the displayed
fractions are automatically integral/rational as required.

## 3. The exact level and cofactor determinant determine q and q'

Equations (5)--(6) form the linear system
\[
\begin{pmatrix}
j&-r\\
-r&j
\end{pmatrix}
\begin{pmatrix}q\\q'\end{pmatrix}
=
\begin{pmatrix}t\\\Omega\end{pmatrix}.
\tag{14}
\]

Its determinant is
\[
j^2-r^2.
\]
By (8) this is nonzero. Therefore
\[
\boxed{
q=\frac{jt+r\Omega}{j^2-r^2},
\qquad
q'=\frac{rt+j\Omega}{j^2-r^2}.
}
\tag{15}
\]

Thus
\[
(p,t,a,U,h,\Omega)
\]
fixes the exact pair
\[
(q,q').
\]

This is equivalent to C01's canonical second-lift recovery, but is better
adapted to B04 shape coordinates because it recovers the two physical
divided differences directly.

## 4. q' leaves at most two rooted graph anchors D

For the depressed cubic,
\[
P_\kappa[C,D]
=
C^2+CD+D^2+\kappa.
\]
Since
\[
C=D+r,
\]
\[
\boxed{
q'
=
3D^2+3rD+r^2+\kappa.
}
\tag{16}
\]

With \(r,q'\) fixed, (16) is a genuine quadratic equation in \(D\).
Therefore
\[
\boxed{\#D\le2.}
\tag{17}
\]

Every physical role/core restriction only deletes these possibilities.

## 5. q leaves at most two companion basepoints B for each D

Likewise
\[
P_\kappa[A,B]
=
A^2+AB+B^2+\kappa.
\]
With
\[
A=B+j,
\]
\[
\boxed{
q
=
3B^2+3jB+j^2+\kappa.
}
\tag{18}
\]

For fixed \(j,q\), this is a genuine quadratic in \(B\). Hence
\[
\boxed{\#B\le2.}
\tag{19}
\]

Once \(D,B,r\) are fixed,
\[
\boxed{
L=\frac{B-D}{r}
}
\tag{20}
\]
is fixed.

Combining (17)--(20),
\[
\boxed{
\#\{(D,L)\}\le4,
\qquad
\#\{(\alpha,L)\}\le4.
}
\tag{21}
\]

This proves (1).

## 6. B04 multiplier coefficients are therefore canonical finite data

The current B04 nontrivial-multiplier quadratic is
\[
Q_{\alpha,L}(z)
=
A_2(z-1)^2+3A_1(z-1)+3(\alpha-1),
\tag{22}
\]
where
\[
A_1=2\alpha L+\alpha^2-1,
\tag{23}
\]
\[
A_2=3\alpha L^2+3\alpha^2L+\alpha^3-1.
\tag{24}
\]

On \(A_2\ne0\), its monic form is
\[
q_{\alpha,L}(z)=z^2-Sz+P.
\]

Since (21) leaves at most four \((\alpha,L)\), it leaves at most four
coefficient pairs
\[
\boxed{(S,P).}
\tag{25}
\]

Consequently each generic norm lane from the inert-prime twist
trichotomy,
\[
P_1=P_2,
\qquad
P_1P_3=1,
\tag{26}
\]
and each split lane
\[
P_i=S_i^2
\tag{27}
\]
is now an algebraic relation among finite menus attached to the canonical
edge colors.

The B04 multiplier shape cannot vary polynomially while
\[
(a,U,h,\Omega,t)
\]
is fixed.

## 7. Relation to the existing canonical second-lift formula

C01 proves that on the same generic chart
\[
(p,t,a,U,h,\Omega)
\]
determines the second canonical lift \(V\) exactly.

Checkpoint 38 is not merely a restatement of that fact. The B04 multiplier
polynomial also depends on the relative basepoint shape
\[
L=(B-D)/r,
\]
which is not one of the canonical B03 labels.

Equations (15)--(20) show that after the exact physical divided
differences are restored, this missing B04 shape coordinate has only an
absolute four-fold ambiguity.

Thus the canonical full arithmetic label and the B04 local multiplier
germ are finite-to-finite on the live branch.

## 8. Immediate use on the cube-product prefix exceptions

The existing finite-shape checkpoint shows that once a direction and the
other prefix multiplier data are fixed, the four cube-product exceptions
allow only an absolute menu of \(L\)-values.

The present theorem gives the converse interface needed by the C01/B03
cycle colors:

> after fixing one edge's canonical
> \[
> (a,U,h,\Omega,t),
> \]
> every B04 multiplier root, norm \(P\), trace \(S\), and cube-product
> prefix test has only \(O(1)\) possible values.

Therefore a path family which is already rainbow/injective in canonical
\[
(a,U,h,\Omega,t)
\]
cannot hide extra multiplicity inside the B04 multiplier-shape coordinate.

This removes the last transverse-shape ambiguity from the prefix
exceptions.

## 9. What remains genuinely one-dimensional

The theorem does not bound a family in which the canonical direction/first
lift
\[
(a,U)
\]
itself varies.

That is now the only possible large degree:
- \(h,\Omega,t\) are already physical/rainbow or exact path labels;
- the second lift \(V\) is recovered by C01;
- the B04 shape \(L\) is finite by this checkpoint.

So the remaining prefix-resonance obstruction is precisely a broad
canonical \((a,U)\) family.

This matches C01's phase/first-lift frontier and B03's rooted exact-lift
color theorem.

## 10. Successor

The next sharp target is a two-edge canonical norm correspondence:

> fix the physical/rainbow data
> \[
> (h_i,\Omega_i,t_i)
> \]
> on two prefix edges and impose one generic multiplier-norm relation
> \[
> P_1=P_2
> \quad\text{or}\quad
> P_1P_2=1.
> \]
> Prove that, after the identity/reflection and bad-reduction lanes are
> removed, fixing one canonical pair \((a_1,U_1)\) leaves only \(O(1)\)
> possible \((a_2,U_2)\), or isolate the first exact positive-dimensional
> family.

A bounded-degree correspondence of this form would turn the current
one-dimensional direction problem into a local-conflict color suitable for
B03/A05 path extraction.

No scalar-eighth closure is claimed.
