# Split additive components still force the q-side lambda supplier

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** strengthens \`five-root-derivative-boundary-lambda-supplier.md\`. Geometric irreducibility of the additive equality curve is unnecessary. Every rich common component is either vertical in the source-gap coordinate, in which case it gives a direct q-gap five-root supplier, or nonvertical, in which case it still meets both target-gap boundary fibres and the same pole/zero argument forces the physical chord invariant
\[
\lambda_q(d)=Q_\kappa(d)/\operatorname{gap}(d)
\]
to match. Therefore the previously isolated “geometrically split additive equality” lane is paid, outside the already-explicit boundary-cancellation / denominator charts. The unrestricted scalar eighth remains OPEN on those boundary-degenerate charts and on global normalization.

## 1. Exact additive equality and its gap factor

Use source gap-sum coordinates
\[
j=x-y,\qquad s=x+y,\qquad
Q_c=\frac{j^2+3s^2+4\kappa}{4}.
\]
Let one target edge have chord gap-sum data
\[
E=((r_1,t_1),(r_2,t_2))
\]
and the other
\[
F=((u_1,z_1),(u_2,z_2)).
\]

For one target chord \((r,t)\),
\[
\zeta(c;(r,t))
=
\frac{r(jQ_c-rQ_{r,t})}{j-r},
\qquad
Q_{r,t}=\frac{r^2+3t^2+4\kappa}{4}.
\]
Hence the additive derivative equality
\[
B_E(c)=B_F(c)
\tag{1}
\]
clears to a polynomial which is quadratic in \(s\):
\[
\boxed{
3j^2H(j)s^2+C(j)=0.
}
\tag{2}
\]
Here
\[
\begin{aligned}
H(j)
={}&(-r_1+r_2+u_1-u_2)j^2\\
&+2(r_1u_2-r_2u_1)j\\
&+r_1r_2u_1-r_1r_2u_2-r_1u_1u_2+r_2u_1u_2.
\end{aligned}
\tag{3}
\]

Its discriminant is the exact factorization
\[
\boxed{
\operatorname{disc}_j H
=
4(r_1-r_2)(r_1-u_1)(r_2-u_2)(u_1-u_2).
}
\tag{4}
\]

Also
\[
\boxed{
H(r_1)=-(r_1-r_2)(r_1-u_1)(r_1-u_2),
}
\tag{5}
\]
and
\[
\boxed{
H(r_2)=-(r_1-r_2)(r_2-u_1)(r_2-u_2).
}
\tag{6}
\]

Thus after removing all equal-gap lanes among the four physical target chords,
the two target boundary fibres \(j=r_1,r_2\) are honest finite fibres of
(2).  Equal-gap lanes are already q-side five-root suppliers: the complete
source record gives the gap residue, and one exposed target root fixes its
mate modulo \(q\).

Equation (4) also explains the earlier split condition.  Away from the paid
gap collisions, \(H\) is squarefree whenever it is quadratic.  If (2)
splits over the rational function field in \(j\), every simple root of
\(H\) must cancel from \(C\); after that cancellation a residual quartic
must itself be a square.  These are genuine bounded-degree conditions, not
a formal identity.  The present note shows that none of this split algebra
is needed for the five-root routing.

## 2. Boundary fibres do not depend on irreducibility

Assume all four target gaps
\[
r_1,r_2,u_1,u_2
\]
are pairwise distinct.  This loses only already-paid gap-supplier lanes.

Return to the rational equation before clearing all four gap denominators.
At the unique pole
\[
j=r_1
\]
of the first term of \(B_E\), multiply (1) by \(j-r_1\) and specialize.
All other terms are regular.  One obtains
\[
-r_1^2Q_c+r_1^2Q_{r_1,t_1}=0.
\]
Hence every point of the projective additive curve above \(j=r_1\) satisfies
\[
\boxed{
Q_c=Q_{r_1,t_1}.
}
\tag{7}
\]

In gap-sum coordinates the fibre consists of
\[
s=\pm t_1.
\tag{8}
\]
These are the literal chord and its reflected-sum mate.  Both have the same
gap and the same cofactor \(Q\), hence the same
\[
\lambda_q=Q/r.
\]

Likewise, over \(j=r_2\),
\[
\boxed{
Q_c=Q_{r_2,t_2},
\qquad
s=\pm t_2.
}
\tag{9}
\]

Now let \(\mathcal C\) be **any irreducible component** of the additive
equality curve (2).

If \(j|_{\mathcal C}\) is nonconstant, then on the normalization of the
projective closure it defines a nonconstant rational map
\[
\mathcal C^\nu\longrightarrow\mathbf P^1.
\]
Such a map is surjective.  Therefore \(\mathcal C\) contains a point above
\(j=r_1\) and a point above \(j=r_2\).  By (7)--(9), those boundary points
have respectively
\[
\lambda_q(c)=\lambda_q(d_1),
\qquad
\lambda_q(c)=\lambda_q(d_2).
\tag{10}
\]

This conclusion is independent of whether the full additive curve is
irreducible or splits into two rational components.

## 3. The multiplicative boundary argument works at reflected points too

The exact factorization of the one-port multiplicative coordinate is
\[
\nu(c,d)
=
\frac{
(a-x)Q_\kappa(a,x)\,(jQ_d-rQ_c)
}{
jQ_c\bigl((a-x)Q_\kappa(v,y)-(v-y)Q_\kappa(a,x)\bigr)
}.
\tag{11}
\]

On the globally q-root/q-score injective clean support, for two distinct
records the first two numerator factors cannot vanish.  Thus the live
cross-record zero mechanism is
\[
jQ_d-rQ_c=0
\quad\Longleftrightarrow\quad
\lambda_q(c)=\lambda_q(d).
\tag{12}
\]

At a boundary point above \(j=r_1\), equation (7) makes (12) hold for
\(d=d_1\), whether the source point is the literal chord \(s=t_1\) or its
reflected mate \(s=-t_1\).  Therefore \(\nu(c,d_1)\) vanishes on both
boundary points.

On the **simple-boundary chart**, this zero is not cancelled by a simultaneous
denominator zero and the other target chord of the same edge does not vanish.
Consequently
\[
M_E(c)=\nu(c,d_2)/\nu(c,d_1)
\]
has a pole at every boundary point of the component above \(j=r_1\).

If a full derivative common component satisfies
\[
\mathcal D_E(c)=\mathcal D_F(c)
\tag{13}
\]
identically, then \(M_F\) has the same pole there.  By the clean factorization
(11)--(12), one of the \(F\)-edge denominator chords must have the same
\(\lambda_q\) value.  The ordered pole type is fixed by the finite physical
role convention, so after that finite refinement:
\[
\boxed{
\lambda_q(e_1)=\lambda_q(d_1).
}
\tag{14}
\]

The same argument at the \(j=r_2\) fibre gives
\[
\boxed{
\lambda_q(e_2)=\lambda_q(d_2).
}
\tag{15}
\]

Thus the conclusion of the previous nonsplit theorem survives component by
component:
\[
\boxed{
\text{nonvertical full derivative common component}
\Longrightarrow
\text{ordered q-side }\lambda\text{ matching}.
}
\tag{16}
\]

## 4. Vertical common components are even easier

Suppose instead that a rich common component is vertical:
\[
j=j_0.
\tag{17}
\]

Every physical center source chord on that component has the same ordinary
gap residue modulo \(q\).

In the high-center codegree branch the common component carries polynomially
many actual centers; otherwise it cannot explain the failure of the Bézout
\(M^{o(1)}\) common-neighbour bound.

Choose one center record as source and another as target.  They lie in the
same synchronized exact scalar strip.  Their selected source chords satisfy
the same q-gap.  After exposing one target endpoint, its mate is therefore
fixed modulo \(q\), and global q-root injectivity gives at most one retained
physical mate.  The opposite binary pair is then fixed by the exact scalar
level and has \(M^{o(1)}\) completions.

Hence
\[
\boxed{
\text{rich vertical component}
\Longrightarrow
\text{q-gap five-root terminal}.
}
\tag{18}
\]

No characteristic-zero lift of \(j=j_0\) is needed.

## 5. The former split lane is gone

Combine §§2--4.

For every q-exceptional target edge in the dense high-center graph, any
common source component is of one of two types.

### Vertical
Paid by the q-gap terminal (18).

### Nonvertical
It reaches both literal target-gap boundary fibres even if the additive
curve is geometrically split.  On the simple-boundary chart, (16) gives a
q-lambda match, and the five-root terminal from the previous note applies:
for source-known \(\lambda\) and exposed target root \(a\), the mate \(v\)
satisfies
\[
v^2+(a+\lambda)v+(a^2+\kappa-\lambda a)\equiv0\pmod q,
\]
so there are at most two q-residue candidates and hence \(O(1)\) retained
physical mates.

Therefore:
\[
\boxed{
\text{geometrically split additive equality}
\text{ is not an independent residual.}
}
\tag{19}
\]

The split/nonsplit distinction was an artefact of the first boundary proof,
not a true supplier obstruction.

## 6. Updated live residual

After removing gap collisions, split components, and the generic lambda
lane, only **boundary cancellation** remains:

1. a zero of the self factor in (11) is cancelled by a one-port denominator
   zero on the same additive component;
2. the “other” target chord also vanishes at the same boundary, creating a
   multiple zero/pole ambiguity;
3. one of the finite standard denominator or role charts is active.

Each is a bounded-degree target condition obtained by substituting the
boundary equations
\[
j=r_i,\qquad Q_c=Q_{d_i}
\]
into the explicit factors of (11), together with the tangent of (2).

The next P0 is therefore no longer a split-curve classification.  It is the
finite **boundary-cancellation carrier** and its physical count.

The single-native-prime short raw-menu route remains excluded throughout.
