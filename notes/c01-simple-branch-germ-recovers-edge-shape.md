# C01 checkpoint — one simple B04 branch germ recovers the physical edge shape

**Status: PROVED exact local-germ rigidity and all-endpoint fixed-prefix
completion. Scalar eighth remains OPEN.**

Fix a cubic
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0,
\]
and one exact nonzero physical level
\[
t_*\ne0.
\]

For a generic B04 edge write
\[
B_0:=\alpha-1\ne0,\qquad
\alpha=\frac{A-B}{C-D},
\qquad
L=\frac{B-D}{C-D},
\]
and
\[
K:=9a^2t_*\ne0,
\qquad
D_c:=3ac-b^2.
\]

This checkpoint proves:

\[
\boxed{
\text{one prescribed finite nonzero simple oriented B04 branch germ}
\Longrightarrow
\text{one prescribed }(\alpha,L).
}
\tag{1}
\]

Combined with the exact-edge divisor theorem, this gives

\[
\boxed{
\#\{\text{physical fixed-}t_*\text{ edges realizing one prescribed simple
branch germ}\}
\le M^{o(1)}.
}
\tag{2}
\]

The result includes the unit branch, both nonunit simple branches, and the
pure-cube case \(D_c=0\).

As a consequence, if a fixed path prefix and a prescribed exact target
branch germ are given, then the closing physical edge has total multiplicity
\(M^{o(1)}\) **across all graph endpoints**.  No closing graph pair needs to
be frozen first.

---

## 1. Exact branch equation

The normalized exact edge relation is
\[
A_2\Delta^3
+3A_1W\Delta^2
+3B_0(W^2+D_c)\Delta
=3K,
\tag{3}
\]
where
\[
A_1=(L+\alpha)^2-L^2-1,
\]
\[
A_2=(L+\alpha)^3-L^3-1.
\]

At infinity the leading multiplier satisfies
\[
(\mu-1)Q(\mu)=0,
\]
\[
Q(\mu)
=
A_2(\mu-1)^2
+3A_1(\mu-1)
+3B_0.
\tag{4}
\]

Every finite nonzero simple branch has a compositional local germ.

---

## 2. Unit branch: two coefficients recover the shape

On
\[
\mu=1
\]
write
\[
W'
=
W+d_2W^{-2}+d_4W^{-4}+d_5W^{-5}+O(W^{-6}).
\]

The exact recursion from (3) gives
\[
\boxed{
d_2=\frac K{B_0},
}
\tag{5}
\]
\[
d_4=-D_c\,d_2,
\]
and
\[
\boxed{
d_5=-A_1\frac{K^2}{B_0^3}.
}
\tag{6}
\]

Since \(K\ne0\), a prescribed unit branch germ fixes
\[
\boxed{
B_0=\frac K{d_2}.
}
\tag{7}
\]

Then (6) fixes
\[
\boxed{
A_1=-d_5\frac{B_0^3}{K^2}.
}
\tag{8}
\]

Thus
\[
\alpha=B_0+1
\]
is fixed, and because the generic chart has \(\alpha\ne0\),
\[
\boxed{
L=\frac{A_1-\alpha^2+1}{2\alpha}.
}
\tag{9}
\]

Therefore the unit branch germ already recovers the full physical shape.

No higher return jet is needed for this local reconstruction.

---

## 3. Nonunit branch when \(D_c\ne0\)

Let
\[
s:=\mu-1\ne0
\]
and write the simple branch as
\[
W'
=
\mu W+\nu W^{-1}+\xi W^{-2}+O(W^{-3}).
\tag{10}
\]

The exact expansion gives
\[
\boxed{
\nu
=
-\frac{3B_0D_c}{Q'(\mu)},
}
\tag{11}
\]
\[
\boxed{
\xi
=
\frac{3K}{sQ'(\mu)}.
}
\tag{12}
\]

A prescribed germ fixes \(\mu,\nu,\xi\).  Equation (12) gives
\[
\boxed{
Q'(\mu)=\frac{3K}{s\xi}.
}
\tag{13}
\]

If
\[
D_c\ne0,
\]
then (11) gives
\[
\boxed{
B_0
=
-\frac{\nu Q'(\mu)}{3D_c}.
}
\tag{14}
\]

Now
\[
Q(\mu)=0,
\qquad
Q'(\mu)=2A_2s+3A_1
\tag{15}
\]
are two linear equations for
\[
(A_2,A_1)
\]
after \(B_0\) is fixed:
\[
A_2s^2+3A_1s+3B_0=0,
\]
\[
2A_2s+3A_1=Q'(\mu).
\]

Their determinant is
\[
-3s^2\ne0.
\]

Hence \(A_1,A_2\) are uniquely recovered, and (9) again recovers \(L\).

So (1) holds on every nonunit simple branch when \(D_c\ne0\).

---

## 4. Pure-cube / \(D_c=0\) nonunit branch

When
\[
D_c=0,
\]
equation (11) gives only
\[
\nu=0.
\]

This is the potentially degenerate case, but the next exact coefficient
restores full rigidity.

Set
\[
G(z)
=
A_2z^3+3A_1z^2+3B_0z.
\tag{16}
\]

Then (3) is exactly
\[
\boxed{
W^3G(\Delta/W)=3K.
}
\tag{17}
\]

For the nonunit branch put
\[
\Delta
=
sW+\xi W^{-2}+\eta W^{-5}+O(W^{-8}).
\tag{18}
\]

Expanding (17) gives
\[
G(s)=0,
\tag{19}
\]
\[
\boxed{
G'(s)\xi=3K,
}
\tag{20}
\]
and
\[
\boxed{
G'(s)\eta
+\frac12G''(s)\xi^2
=0.
}
\tag{21}
\]

Thus a prescribed germ fixes
\[
G'(s)=\frac{3K}{\xi},
\]
and
\[
\boxed{
G''(s)
=
-\frac{6K\eta}{\xi^3}.
}
\tag{22}
\]

The three equations
\[
G(s),\quad G'(s),\quad G''(s)
\]
are linear in
\[
(A_2,A_1,B_0).
\]

Their coefficient matrix is
\[
\begin{pmatrix}
s^3&3s^2&3s\\
3s^2&6s&3\\
6s&6&0
\end{pmatrix},
\]
whose determinant is
\[
\boxed{-18s^3\ne0.}
\tag{23}
\]

Therefore \(A_2,A_1,B_0\) are uniquely recovered.  Again (9) recovers
\(L\).

So the pure-cube nonunit branch has no hidden shape parameter either.

---

## 5. Physical edge fibre

Sections 2--4 prove that a prescribed simple oriented branch germ fixes the
rational shape
\[
(\alpha,L).
\]

The preceding exact-edge correspondence theorem then applies verbatim.
For fixed shape, write the common denominator as \(Q\).  The graph scale is
a multiple of \(Q\), and after clearing denominators the scale divides a
fixed polynomial-height multiple of \(t_*\).  Thus there are only
\[
M^{o(1)}
\]
possible scales.  For each scale the exact level equation is quadratic in
the base graph root because
\[
3ar(\alpha-1)\ne0
\]
is its quadratic coefficient.

Therefore
\[
\boxed{
\#\{\text{physical edges with one prescribed simple branch germ}\}
\le M^{o(1)}.
}
\tag{24}
\]

This bound is global over graph endpoints.

---

## 6. All-endpoint fixed-prefix completion

Let
\[
\mathcal P_{\rm pre}
\]
be a fixed oriented path prefix on chosen simple branches, and let
\[
F_{\rm pre}
\]
be its exact local branch germ.

Because every retained branch has
\[
\mu\ne0,
\]
the germ has a compositional inverse.

Prescribe a target exact branch germ
\[
F_{\rm tar}
\]
for the whole path.

If the closing edge is traversed forward, its branch germ is forced exactly:
\[
\boxed{
F_{\rm close}
=
F_{\rm tar}\circ F_{\rm pre}^{-1}.
}
\tag{25}
\]

If it is traversed backwards, its inverse germ is fixed by the same
identity, so the native forward germ is again uniquely determined.

Therefore the closing edge must realize one prescribed simple branch germ.
By (24),
\[
\boxed{
\#\{\text{physical closing edges across all graph endpoints}\}
\le M^{o(1)}.
}
\tag{26}
\]

This is stronger than the earlier fixed-closing-pair \(O_k(1)\) theorem:
the graph endpoint itself is now allowed to vary.

---

## 7. Exact path-germ dispersion consequence

Suppose a rooted clean path construction has
\[
n^{\gamma-o(1)}
\]
admissible physical extensions at its final step after the standard
conflict deletions.

For any pre-supplied target exact branch germ, (26) deletes only
\[
M^{o(1)}=n^{o(1)}
\]
of those extensions.

Hence, at the **last extension step**, any menu of at most
\[
n^{\gamma-\varepsilon}
\]
prescribed target exact path germs can be avoided at subcritical cost.

This is a path-germ analogue of B03's bounded-degree avoidance, obtained
directly from exact branch reconstruction rather than from a finite return
jet.

It does not yet produce a common-boundary theta with pairwise distinct total
germs, because the endpoint collision/theta extraction is a separate
combinatorial step.  But it proves that exact-germ concentration is not
forced locally by the physical B04 correspondence.

---

## 8. Successor

Use (26) inside the quantitative common-boundary path extraction rather than
after the theta has already been flattened.

The desired strengthened theta statement is:

> retain the usual root/arithmetic conflict palette and, during the final
> extension of every candidate arm, also forbid the exact total path germs
> already used by the current common-boundary book.

Because each forbidden total germ costs only \(M^{o(1)}\) final extensions,
a book of size below \(n^{\gamma-o(1)}\) should remain admissible.

The remaining task is to make this dynamic path-germ conflict compatible
with the A05 theta extraction and its endpoint pigeonhole, without assuming
that a path-level color is an ordinary edge color.

No global STATUS.md or HANDOFF.md edit is made.
