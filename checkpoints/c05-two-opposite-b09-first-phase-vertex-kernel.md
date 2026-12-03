# C05 checkpoint 05 — the two opposite B09 first phases form a vertex-attached two-axis kernel

**Status: PROVED exact eight-root normal form. Scalar eighth remains OPEN.**

Issue: #26.  
Branch: \`research/c05-interface-integration\`.

The paired-B09 16-fibre theorem is naturally formulated on one crossed
four-root transition and uses the edge-attached normalized ratio
\[
r^\times=\frac{\rho}{(z-x)^2}.
\]

For the full A01 covariance atom there is another, complementary
organization which is better typed for C05.

An original covariance atom consists of two four-root **record vertices**
\[
q=(c,c'),
\qquad
d=(d,d'),
\]
in original rows \(g,h\), with the same exact nonzero level \(t\).
A04/B09 produces two opposite crossed transitions
\[
R_+=(c,d),
\qquad
R_-=(d',c').
\]

Keep only the **first** B09 cofactor phase on each crossed transition:
\[
\lambda_+,\qquad \lambda_-.
\]

Then the product of the two phases has an exact two-axis difference normal
form whose coordinates are attached to the original record vertices
themselves.

This avoids the edge/vertex typing problem of the one-transition
\((r,r^\times)\) corner state.

## 1. Record-attached normalized row coordinates

Write the two chords of the \(g\)-record as
\[
c=(x,y),\qquad c'=(x',y'),
\]
with gaps
\[
j_0=x-y,\qquad j_1=x'-y'.
\]

Write the two chords of the \(h\)-record as
\[
d=(u,v),\qquad d'=(u',v'),
\]
with gaps
\[
k_0=u-v,\qquad k_1=u'-v'.
\]

Modulo the chosen first prime,
\[
P(x)-P(y)\equiv P(x')-P(y')\equiv g,
\]
\[
P(u)-P(v)\equiv P(u')-P(v')\equiv h.
\]

Define the two normalized row ratios on each **single record vertex**
\[
\boxed{
r_0=\frac g{j_0^2},
\qquad
r_1=\frac g{j_1^2},
}
\tag{1}
\]
and
\[
\boxed{
s_0=\frac h{k_0^2},
\qquad
s_1=\frac h{k_1^2}.
}
\tag{2}
\]

Thus
\[
(r_0,r_1)=R(q),
\qquad
(s_0,s_1)=R(d)
\]
are genuine vertex labels.  No root from the opposite record is used.

## 2. The positive crossed transition

For
\[
R_+=(x,y,u,v)
\]
the B09 residue is
\[
\delta=g-h.
\]

Its first phase has
\[
\alpha_+=\frac{j_0}{k_0}
\]
and
\[
\lambda_+
=
\alpha_+\left(1-\frac{\delta}{g}\right)
-\alpha_+^{-1}.
\]

Since
\[
1-\frac{\delta}{g}=\frac hg,
\]
C01's one-phase calculation gives
\[
\boxed{
\lambda_+
=
\frac{k_0}{j_0}\,
\frac{s_0-r_0}{r_0}.
}
\tag{3}
\]

## 3. The negative crossed transition

For
\[
R_-=(u',v',x',y')
\]
the first row is \(h\), the second row is \(g\), and the residue is
\[
-\delta=h-g.
\]

Its first gap ratio is
\[
\alpha_-=\frac{k_1}{j_1}.
\]

Hence
\[
\begin{aligned}
\lambda_-
&=
\alpha_-
\left(1-\frac{h-g}{h}\right)
-\alpha_-^{-1}\\
&=
\frac{k_1}{j_1}\frac gh-\frac{j_1}{k_1}.
\end{aligned}
\]

Using (1)--(2),
\[
\boxed{
\lambda_-
=
\frac{j_1}{k_1}\,
\frac{r_1-s_1}{s_1}.
}
\tag{4}
\]

The orientation reversal is essential: the second difference is
\(r_1-s_1\), not \(s_1-r_1\).

## 4. Exact two-axis product

Multiply (3) and (4):
\[
\boxed{
\lambda_+\lambda_-
=
\left(
\frac{j_1}{j_0r_0}
\right)
\left(
\frac{k_0}{k_1s_1}
\right)
(s_0-r_0)(r_1-s_1).
}
\tag{5}
\]

The prefactor is **separable by original record vertex**:
\[
A(q)=\frac{j_1}{j_0r_0},
\qquad
B(d)=\frac{k_0}{k_1s_1}.
\]

Therefore for every multiplicative character \(\chi\),
\[
\boxed{
\chi(\lambda_+)\chi(\lambda_-)
=
\chi(A(q))\chi(B(d))\,
\chi(s_0-r_0)\chi(r_1-s_1).
}
\tag{6}
\]

After diagonal unitary conjugation on the original record Hilbert spaces,
the nonseparable kernel is
\[
\boxed{
K_\chi(q,d)
=
\chi(s_0-r_0)\chi(r_1-s_1).
}
\tag{7}
\]

Equivalently, on the complete normalized-row plane,
\[
K_\chi\bigl((r_0,r_1),(s_0,s_1)\bigr)
=
\chi(s_0-r_0)\chi(r_1-s_1).
\]

This is the tensor product of two one-dimensional Paley difference kernels,
but—unlike the one-transition \((r,r^\times)\) state—both axes are now
attached to the original record vertices.

## 5. No hidden gap factor

C01's one-transition phase
\[
\lambda_+
\]
had a complete-field factorization
\[
\text{Paley in }r_0
\quad\otimes\quad
\text{all-ones in the absolute gap scale}.
\]

Equation (7) shows what the **opposite** transition contributes:
the second gap of the same original record becomes the second normalized
row coordinate \(r_1\), and similarly on the \(h\)-record.

The four physical gap factors
\[
j_0,j_1,k_0,k_1
\]
occur only in the separable vertex multipliers \(A(q),B(d)\).

Thus the full eight-root two-transition first-phase product has no
additional edge-attached absolute-gap coordinate.

This is an exact algebraic statement; it does not yet assert that the
restricted physical two-axis Paley operator has small norm.

## 6. Fixed row plus two-axis state has constant physical fibre

For later operator use, note a simple fibre theorem.

Fix an original row \(g\ne0\) and
\[
(r_0,r_1).
\]
Then
\[
j_0^2=g/r_0,
\qquad
j_1^2=g/r_1,
\]
so each gap has at most two residue values.

For a fixed nonzero gap \(j\) and fixed row \(g\),
\[
P(y+j)-P(y)=g
\]
is a genuine quadratic equation in \(y\) for a cubic \(P\), hence has at
most two solutions.

Therefore each chord has at most four oriented realizations after its
normalized ratio is fixed, and
\[
\boxed{
\#\{q\in\mathcal R_g^2:
R(q)=(r_0,r_1)\}
\le16
}
\tag{8}
\]
geometrically, before endpoint-distinctness cleanups.

On the physical root core this becomes \(M^{o(1)}\) after the standard
lifting convention.

The same holds for \((h,s_0,s_1)\).

## 7. Row-normalized meaning

A record \(q\) in row \(g\) has normalized positive vertex mass
\[
b(q)=\frac1{n^2N_g}.
\]

Thus at fixed
\[
(g,r_0,r_1)
\]
the total mass is
\[
\boxed{
\ll \frac{M^{o(1)}}{n^2N_g}.
}
\tag{9}
\]

This is atom-scale inside one row.

Forgetting \(g\) can still leave a linear family, so (9) must not be
summed over rows by triangle inequality.  The whole point of (7) is to
retain the two signed difference coordinates until after the row-normalized
operator is formed.

## 8. Relation to the paired \((\lambda,\mu)\) 16-fibre theorem

The main paired-phase theorem says one crossed transition has
\[
(r,r^\times,\lambda,\mu)
\longmapsto
O(1)\text{ physical records}.
\]

Equation (7) is complementary:

- the paired theorem is stronger on a **single edge** but uses an
  edge-attached crossed ratio \(r^\times\);
- the two-opposite-transition theorem is weaker in phase content
  (it keeps only \(\lambda_+,\lambda_-\)) but produces a
  **fully vertex-attached two-axis state**
  \[
  R(q)=(r_0,r_1).
  \]

For C05's row-weighted large-sieve goal, the latter typing is valuable
because no vertex-to-corner copy map is needed to define \(R(q)\).

## 9. Exact next operator target

The live covariance graph on original record vertices may now be studied
with kernel
\[
\boxed{
\chi(s_0-r_0)\chi(r_1-s_1)
}
\tag{10}
\]
while retaining the original row weights.

The next question is no longer a gap-scale fibre question.  It is:

> can the physical covariance support carry a supercritical operator norm
> after the two vertex-attached normalized row coordinates are retained?

A character/Schatten attack should now classify \(C_4\) holonomy in the
two coordinates.  If independent character coordinates are legitimately
available from the B09/Mellin decomposition, the two cross-ratio
conditions separate.  If only one common character is available, the
surviving condition is equality of the product of the two cross ratios,
and that weaker algebraic locus must be counted directly.

That character-independence audit is the immediate successor.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
