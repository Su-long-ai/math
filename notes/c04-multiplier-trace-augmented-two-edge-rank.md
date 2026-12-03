# C04 checkpoint 42 — multiplier trace removes the universal two-edge Jacobian divisor

**Issue:** #25  
**Branch:** \`research/c04-codegree-transfer\`  
**Status:** PROVED universal augmented-rank theorem. Scalar eighth remains OPEN on a codimension-at-least-two augmented critical set / global placement.

C01/C02 isolate one universal irreducible divisor
\[
H(B_1,L_1,B_2,L_2)=0
\]
on which the unit-branch four-jet map
\[
\mathcal J_2=(c_2,c_5,c_8,c_{11})
\]
drops rank.

C01's latest shortest-theta successor asks whether one **second genuine B04
invariant** removes this universal obstruction without a post-theta deletion.

The answer is yes, generically and uniformly for every depressed cubic and
every nonzero exact level.

For one edge shape define the monic nontrivial multiplier quadratic
\[
q_{\alpha,L}(z)=z^2-Sz+P,
\qquad \alpha=B+1.
\]
Its trace is
\[
\boxed{
S(B,L)
=
\frac{2A_2-3A_1}{A_2},
}
\tag{1}
\]
where
\[
A_1=(L+\alpha)^2-L^2-1,
\qquad
A_2=(L+\alpha)^3-L^3-1.
\]

Let
\[
S_1=S(B_1,L_1),\qquad S_2=S(B_2,L_2).
\]

Then the augmented maps
\[
\Psi_1=(c_2,c_5,c_8,S_1),
\qquad
\Psi_2=(c_2,c_5,c_8,S_2)
\]
have Jacobians
\[
\boxed{
\det D\Psi_1
=
\frac{
6K^6(B_1+1)(B_2+1)
}{
B_1^6B_2^9A_2(B_1,L_1)^2
}
\,J_1,
}
\tag{2}
\]
\[
\boxed{
\det D\Psi_2
=
\frac{
6K^6(B_1+1)(B_2+1)
}{
B_1^9B_2^6A_2(B_2,L_2)^2
}
\,J_2,
}
\tag{3}
\]
up to the harmless orientation convention for the denominator powers.

The residual polynomials satisfy

\[
\boxed{
\deg J_1=\deg J_2=11,
}
\tag{4}
\]
\[
\boxed{
J_1,\ J_2\text{ are irreducible over }\mathbf Q,
}
\tag{5}
\]
and, crucially,
\[
\boxed{
\gcd(H,J_1)=
\gcd(H,J_2)=
\gcd(J_1,J_2)=1.
}
\tag{6}
\]

Neither \(J_i\) depends on the depressed-cubic parameter \(D_c\).  The exact
level appears only through the nonzero factor \(K^6\).

Therefore the universal divisor \(H=0\) is **not** an augmented rank-drop
component.  On the live chart, every point of
\[
H=0
\]
outside
\[
J_1=J_2=0
\]
is full rank after retaining one of the two already-physical multiplier
traces.

This removes the main local proof-order objection: the universal
\(\Delta_2=0\) surface is an artefact of looking only at one four-jet
coordinate system, not a genuine positive-dimensional ambiguity of the
physical two-edge B04 data.

---

## 1. General edge recursion with \(K,D_c\)

Use the exact unit-branch equation
\[
A_2\Delta^3
+
3A_1W\Delta^2
+
3B(W^2+D_c)\Delta
=
3K,
\tag{7}
\]
with
\[
\Delta(W)=\sum_{m\ge2}d_mW^{-m}.
\]

The first coefficients include
\[
d_2=\frac K B,
\]
\[
d_5
=
-\frac{K^2A_1}{B^3},
\]
and \(d_8\) is an explicit rational expression containing the possible
\(D_c\)-dependence.

Compose two germs and extract
\[
c_2,c_5,c_8.
\]

The symbolic regression keeps \(K,D_c\) as indeterminates throughout.
After differentiation, every \(D_c\)-term cancels from both augmented
determinants (2)--(3).

Thus the rank restoration is not a pure-cube accident.

---

## 2. The first multiplier trace

For edge 1,
\[
S_1
=
\frac{2A_2(B_1,L_1)-3A_1(B_1,L_1)}
{A_2(B_1,L_1)}.
\]

Exact factorization gives (2), where
\[
J_1\in
\mathbf Z[B_1,L_1,B_2,L_2]
\]
has

\[
\deg J_1=11,
\]
\[
(\deg_{B_1},\deg_{L_1},\deg_{B_2},\deg_{L_2})
=
(7,4,4,2).
\tag{8}
\]

Exact factorization over \(\mathbf Q\) returns \(J_1\) itself as the only
nonconstant factor.

The C02/C04 universal residual \(H\) has degree 16 and is irreducible.
Exact polynomial gcd gives
\[
\boxed{\gcd(H,J_1)=1.}
\tag{9}
\]

Hence \(H\) cannot divide the augmented Jacobian.

---

## 3. The second multiplier trace

The same calculation with
\[
S_2=S(B_2,L_2)
\]
gives \(J_2\) with
\[
(\deg_{B_1},\deg_{L_1},\deg_{B_2},\deg_{L_2})
=
(4,2,7,4),
\tag{10}
\]
again irreducible of total degree 11.

Exact gcds give
\[
\boxed{
\gcd(H,J_2)=1,
\qquad
\gcd(J_1,J_2)=1.
}
\tag{11}
\]

Thus the two edge traces provide genuinely different transverse directions.

---

## 4. Exact live witness on the old universal divisor

At
\[
\boxed{
(B_1,L_1,B_2,L_2)=(-2,2,-2,0)
}
\tag{12}
\]
one has
\[
H=0.
\]

Both edges are on the live chart:
\[
B_i\ne0,-1,
\qquad
A_2(B_1,L_1)=-8,
\qquad
A_2(B_2,L_2)=-2.
\]

The original four-jet Jacobian has
\[
\operatorname{rank}D(c_2,c_5,c_8,c_{11})=3.
\]

But
\[
\boxed{
\det D(c_2,c_5,c_8,S_1)
=
-\frac9{512}K^6\ne0,
}
\tag{13}
\]
and
\[
\boxed{
\det D(c_2,c_5,c_8,S_2)
=
\frac9{128}K^6\ne0.
}
\tag{14}
\]

So the exact old rank-drop surface contains explicit points where either
physical multiplier trace restores full rank.

This also certifies directly that neither augmented residual can contain
\(H\).

---

## 5. Algebraic consequence

Define the augmented physical map
\[
\boxed{
\Psi_{\rm aug}
=
(c_2,c_5,c_8,S_1,S_2).
}
\tag{15}
\]

The rank-\(<4\) locus of \(\Psi_{\rm aug}\) on the live chart is contained
in
\[
\boxed{
\{H=J_1=J_2=0\}
}
\tag{16}
\]
when restricted to the old four-jet critical divisor.

Because the three displayed polynomials have no common divisorial factor,
the old universal codimension-one obstruction has disappeared.  Any
remaining augmented critical family is strictly lower-dimensional.

Equivalently:

> a generic prescribed two-edge physical composite germ together with one
> edge multiplier trace has a zero-dimensional shape fibre even on the old
> \(\Delta_2=0\) branch.

No post-theta deletion of \(H=0\) is required for this generic statement.

---

## 6. Why \(S_i\) is a legal invariant

The multiplier trace is not a manufactured Fourier coordinate.

It is an exact B04 edge invariant already present in the nontrivial
multiplier polynomial
\[
q_{\alpha,L}(z)=z^2-Sz+P.
\]

C02 checkpoint 38 proves that, after the existing physical/canonical colors
\[
(p,t,a,U,h,\Omega)
\]
are retained, one edge has only \(O(1)\) possible shapes and hence only
\(O(1)\) possible \((S,P)\).

C01's canonical multiplier theorem likewise shows that norm/split
resonances are bounded correspondences once the physical rainbow colors are
kept.

Therefore \(S_i\) may be carried as a deterministic B04 conflict/shape
colour; no new \(p^{-1}\) projector or spectral normalization is claimed.

---

## 7. What remains

This checkpoint does **not** claim that the residual intersection
\[
H=J_1=J_2=0
\]
is empty.

It proves something more targeted and currently needed:

\[
\boxed{
H=0\text{ is no longer a universal path-level obstruction once a genuine
second B04 invariant is retained.}
}
\]

The exact successor is now finite and explicit:

1. compute the dimension/components of
   \[
   H=J_1=J_2=0
   \]
   on the live chart;
2. intersect them with the fixed physical/rainbow colors
   \((h,t,\Omega)\);
3. classify any positive-dimensional physical component as
   identity/reflection/split/multiplier-resonant, or prove it has
   \(M^{o(1)}\) physical mass.

If the triple intersection is zero-dimensional after the physical colors
are inserted, the shortest-theta proof-order obstruction is closed.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
