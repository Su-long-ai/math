# C03 checkpoint 109 — every proper fixed-degree carrier has only \(3d\) points on a nonexceptional pair-score row

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED arbitrary bounded-degree carrier exclusion in the upper pair-state plane. Scalar eighth remains OPEN only on synchronized companion correspondences which contain the whole native score cubic.

Checkpoint 108 proves that for
\[
F_C(X,Y)
=
X^3+Y^3+\kappa(X+Y)-C
\]
with
\[
C\ne0,
\]
the projective cubic
\[
\overline F_C=0
\]
is geometrically irreducible.

Therefore Bézout immediately gives the full bounded-degree statement:

> Let
> \[
> G(X,Y)=0
> \]
> be any affine algebraic curve of total degree
> \[
> d\ge1.
> \]
> If
> \[
> F_C\nmid G
> \]
> over the algebraic closure, then
> \[
> \boxed{
> \#\{(X,Y):
> F_C(X,Y)=G(X,Y)=0\}
> \le3d
> }
> \tag{1}
> \]
> counting distinct affine points.

Consequently, for every fixed \(d\),

\[
\boxed{
\begin{array}{c}
\text{polynomially many pair states on one degree-}d\text{ carrier}\\
+\ C\ne0
\end{array}
\Longrightarrow
F_C\mid G.
}
\tag{2}
\]

So there is **no proper bounded-degree curve carrier** inside a live nonexceptional pair-score row.

Any polynomial synchronized CRT strip which is algebraic of fixed degree in the upper pair-state plane must simply range on the entire native pair-score cubic component itself.

This removes the whole hierarchy

\[
\text{line}\to\text{conic}\to\text{cubic}\to\cdots
\]

as separate local carrier problems.

The first genuinely new algebraic obstruction is now higher-dimensional:

\[
\boxed{
\text{upper point on }F_C
\quad\longleftrightarrow\quad
\text{lower companion point on }F_{C'}
}
\tag{3}
\]

under the exact nonzero record-level relation.

That is a correspondence between two pair-score cubics, not a proper curve inside one of them.

---

## 1. Geometric irreducibility

Checkpoint 108 proves directly that for
\[
C\ne0
\]
the projective cubic
\[
\overline F_C(X,Y,Z)
=
X^3+Y^3+\kappa(X+Y)Z^2-CZ^3
\]
has no projective line factor over
\[
\overline{\mathbf F}_p.
\]

A reducible cubic over an algebraically closed field always has a line factor.

Hence
\[
\boxed{
C\ne0
\Longrightarrow
\overline F_C
\text{ is irreducible over }\overline{\mathbf F}_p.
}
\tag{4}
\]

No rational-point counting input is used.

---

## 2. Bézout against an arbitrary degree-\(d\) curve

Let
\[
G(X,Y)
\]
have total degree
\[
d.
\]

Homogenize it to
\[
\overline G(X,Y,Z)
\]
of degree \(d\).

If
\[
F_C\nmid G,
\]
then by irreducibility (4), the projective curves
\[
\overline F_C=0,
\qquad
\overline G=0
\]
have no common irreducible component.

Bézout gives
\[
I_{\mathbf P^2}
(\overline F_C,\overline G)
=
3d
\]
counting multiplicity, provided neither curve is empty and after the usual convention for degree.

Therefore the number of distinct projective common points is at most
\[
3d.
\]

The affine common points form a subset, proving (1).

---

## 3. Polynomial intersection forces the full score cubic as a component

Fix \(d=O(1)\).

Suppose a carrier
\[
G=0
\]
contains
\[
n^\varepsilon
\]
distinct residue pair states of one nonexceptional score row for some fixed
\[
\varepsilon>0.
\]

For sufficiently large \(n\),
\[
n^\varepsilon>3d.
\]

Thus (1) is impossible unless
\[
\boxed{
F_C\mid G.
}
\tag{5}
\]

So the carrier is not an additional geometric restriction on the upper pair state. It already contains the entire native score cubic.

If
\[
G=F_C H,
\]
all genuine extra restriction lies in the remaining factor \(H\), but \(H\) does not restrict points on \(F_C\) at all.

Hence:

\[
\boxed{
\text{fixed-degree polynomial upper-pair carrier}
\Longrightarrow
\text{either }O_d(1)\text{ points or no new upper-pair restriction.}
}
\tag{6}
\]

---

## 4. Original integral cubic

For
\[
P(x)=ax^3+bx^2+cx+d
\]
use the invertible depressed coordinates
\[
X=3ax+b,
\qquad
Y=3ay+b
\]
at every good prime.

The original pair-score row becomes
\[
F_{C_{\rm dep}}(X,Y)=0,
\]
where
\[
C_{\rm dep}
=
27a^2C_{\rm orig}-2\mu.
\]

Thus for every original nonexceptional row
\[
C_{\rm dep}\ne0,
\]
the same theorem holds:

\[
\boxed{
\text{degree-}d\text{ curve not containing the score cubic}
\Longrightarrow
\le3d\text{ residue pair states.}
}
\tag{7}
\]

Affine changes preserve degree and component containment.

---

## 5. Physical lifting

At the current retained prime/height scales, one fixed residue pair state has only
\[
M^{o(1)}
\]
literal physical lifts after exact score, row and root provenance are restored.

Therefore, for fixed \(d\),

\[
\boxed{
F_C\nmid G
\Longrightarrow
\#\{\text{physical pair states on }F_C\cap G\}
\le
M^{o(1)}.
}
\tag{8}
\]

So a polynomial root-private synchronized book cannot be supported on any finite menu of proper fixed-degree upper-pair curves.

---

## 6. Why this materially changes the strictness search

The current C01/C02 strictness problem asks whether a root-private synchronized exact-level book can saturate the genuine native-character/relative-voltage critical line.

A natural inverse strategy was:

1. spectral near-extremality;
2. infer a low-degree algebraic carrier for the pair states;
3. classify the carrier.

Checkpoint 109 shows that step 3 is already trivial **inside one nonexceptional pair-score row**.

Any proper bounded-degree curve is automatically too small.

Therefore a successful algebraic inverse cannot terminate at an upper-pair curve such as:

- a line;
- a conic;
- another cubic;
- any other fixed-degree plane curve.

It must expose a relation involving at least the companion lower pair or another record-level state.

---

## 7. The exact synchronized correspondence

A full record has upper pair
\[
U=(X,Y)
\]
and lower pair
\[
V=(X',Y')
\]
with exact nonzero level
\[
T(U)-T(V)=h.
\]

Modulo the native prime \(q\mid h\), both pairs lie on the same score row:
\[
F_C(U)=0,
\qquad
F_C(V)=0.
\]

Over the integers their exact scores differ by \(h\).

Thus the natural algebraic state space is not one cubic but a subvariety of
\[
F_C(U)=0
\quad\times\quad
F_C(V)=0.
\tag{9}
\]

The synchronized strip imposes further relations linking \(U\) and \(V\):

- exact integer score difference \(h\);
- common CRT column/native code;
- root privacy;
- exact C02 code/companion provenance.

This lives in a product of two one-dimensional cubics and may itself contain one-dimensional correspondences.

Checkpoint 109 does **not** rule those out.

It proves that any polynomial obstruction must live there.

---

## 8. Correct next algebraic question

The next fixed-degree carrier theorem should be formulated on the product
\[
F_C\times F_C,
\]
not on one factor.

A concrete successor is:

> classify bounded-degree one-dimensional correspondences
> \[
> \Gamma\subset F_C\times F_C
> \]
> which are compatible with one fixed nonzero exact integer level \(h\) and the synchronized CRT column relation.

The outcomes should be:

1. \(\Gamma\) is one of the already-paid graph/diagonal/reflection correspondences;
2. \(\Gamma\) has bounded physical fibre under one projection;
3. or \(\Gamma\) is a genuine new algebraic endomorphism/correspondence of the pair-score cubic and must be tested against root privacy / exact lifts.

This is the first place where the geometry can remain polynomial after checkpoint 109.

---

## 9. Relation to the current spectral frontier

C01 \`4fefaa053\` proves the averaged rooted nonquadratic Paley \(S_4\) bound with the full atom factor.

C08 \`cfdf175b\` proves that local all-boundary relative-label Sidon is false.

Together they say:

- local one-rooted-cell oscillation is paid;
- arbitrary moving-boundary local labels are insufficient;
- remaining cross-rooted-cell coherence must use synchronized companion structure.

Checkpoint 109 now adds:

- that synchronized structure cannot be explained by any proper fixed-degree curve in one upper pair-score plane.

Hence the whole live frontier has moved to
\[
\boxed{
\text{cross-rooted-cell / upper-lower correspondence aggregation}.
}
\tag{10}
\]

---

## 10. Exceptional row

For
\[
C=0,
\]
\[
F_0=(X+Y)(X^2-XY+Y^2+\kappa)
\]
is reducible.

Checkpoint 109 therefore deliberately excludes it.

The exceptional row remains in its separate singular/zero-sum ledger and is a necessary negative control.

---

## 11. Verdict

**PROVED:** every nonexceptional pair-score cubic is geometrically irreducible.

**PROVED:** every degree-\(d\) curve not containing it has at most \(3d\) common points.

**CONSEQUENCE:** no proper fixed-degree upper-pair carrier can support a polynomial heavy strip.

**NEW FRONTIER:** bounded-degree synchronized correspondences in the product of upper and lower pair-score cubics, and their aggregation in the global rooted-Paley \(S_4\) trace.
