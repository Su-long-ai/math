# C03 checkpoint 39 — every closed graph word has two genuine additive coboundaries; together they give a two-point edge fibre, but no new positive-theta saving

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED double graph-coboundary Plancherel theorem + integration limitation. Scalar eighth remains OPEN.

Checkpoint 38 proves that the single graph-gap identity
\[
\sum_i\varepsilon_i(C_i-D_i)=0
\]
is one power too weak after positive common-boundary amplification: fixing a source companion chord and one target graph gap still leaves a free target midpoint.

There is a second exact identity on every genuine closed graph word:

\[
\boxed{
\sum_i\varepsilon_i
\bigl(P(C_i)-P(D_i)\bigr)
=0.
}
\]

It is simply telescoping of the vertex potential \(P\) around the same graph cycle.

The two additive coordinates
\[
r=C-D,
\qquad
G=P(C)-P(D)
\]
together determine one target graph chord with absolute residue multiplicity at most \(2\) for a cubic.

Therefore on a genuine closed graph-word carrier there is a legitimate **double additive Fourier transform** with normalized squared-energy gain
\[
\boxed{O(M^{o(1)}/p^2)}
\]
for a fixed source companion chord, without using any B09 multiplicative character.

At the critical scale this is
\[
n^{-4+o(1)}.
\]

However this does **not** by itself bound C01's positive common-boundary mass \(\Theta\). For a pair of walks with the same ordered graph boundary \((a,b)\), both
\[
r_{\rm tot}=b-a,
\qquad
G_{\rm tot}=P(b)-P(a)
\]
are already fixed by that boundary. The two Fourier deltas are exactly a harmonic rewriting of information already used in the boundary bucket.

Thus checkpoint 39 supplies a strong spectral edge fibre, but no additional positive amplification beyond the existing common-boundary square.

## 1. Two exact graph coboundaries

Let a physical B04 graph word be
\[
X_0\to X_1\to\cdots\to X_m=X_0.
\]

For the \(i\)-th oriented edge put
\[
r_i=X_i-X_{i-1}
\]
and
\[
G_i=P(X_i)-P(X_{i-1}).
\]

Then, as exact integer identities,
\[
\boxed{
\sum_{i=1}^m r_i=0
}
\tag{1}
\]
and
\[
\boxed{
\sum_{i=1}^m G_i=0.
}
\tag{2}
\]

With arbitrary traversal signs \(\varepsilon_i\), the same formulas hold in the B04 edge notation
\[
r_i=C_i-D_i,
\qquad
G_i=P(C_i)-P(D_i)
\]
as
\[
\sum_i\varepsilon_i r_i=0,
\qquad
\sum_i\varepsilon_i G_i=0.
\]

Both are physical closure identities. No return-map identity, zero B04 voltage, or multiplicative phase is assumed.

## 2. Genuine double Fourier projector

Modulo the good first prime,
\[
\boxed{
1_{\{\sum\varepsilon_i r_i=0,\ \sum\varepsilon_i G_i=0\}}
=
\frac1{p^2}
\sum_{\xi,\zeta\in\mathbf F_p}
e_p\!\left(
\xi\sum_i\varepsilon_i r_i
+
\zeta\sum_i\varepsilon_i G_i
\right).
}
\tag{3}
\]

The phase factors edgewise:
\[
\prod_i
e_p\!\left(
\varepsilon_i(\xi r_i+\zeta G_i)
\right).
\]

Thus both frequencies may be retained as genuine Hilbert coordinates on any closed physical carrier.

## 3. Fixed \((r,G)\) has at most two target graph chords

Fix a nonzero graph gap
\[
r=C-D\ne0
\]
and graph score
\[
G=P(C)-P(D).
\]

Write
\[
C=D+r.
\]

For
\[
P(X)=aX^3+bX^2+cX+d_0,
\qquad a\ne0,
\]
the equation
\[
P(D+r)-P(D)=G
\tag{4}
\]
is
\[
\boxed{
3ar\,D^2
+
(3ar^2+2br)D
+
(ar^3+br^2+cr-G)
=0.
}
\tag{5}
\]

Because the live graph-gap chart has
\[
r\ne0
\]
and the good prime has
\[
p\nmid 3a,
\]
(5) is a genuine quadratic in \(D\).

Hence
\[
\boxed{
(r,G)
\Longrightarrow
\#\{(D,C)\in\mathbf F_p^2\}
\le2.
}
\tag{6}
\]

At physical height \(M\le pM^{o(1)}\), the usual residue lifting changes this only by \(M^{o(1)}\).

## 4. Double-additive Plancherel edge theorem

Fix one source companion chord \(c=(A,B)\). Let \(d=(D,C)\) range over physical target graph chords and let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients.

Define
\[
T_{\xi,\zeta}(c)
=
\sum_d
a_{c,d}
e_p\!\left(
\xi r(d)+\zeta G(d)
\right).
\tag{7}
\]

Double additive Parseval gives
\[
\sum_{\xi,\zeta}
\|T_{\xi,\zeta}(c)\|^2
=
p^2
\sum_{r,G}
\left\|
\sum_{\substack{d:\\r(d)=r\\G(d)=G}}
a_{c,d}
\right\|^2.
\tag{8}
\]

By (6),
\[
\boxed{
\sum_{\xi,\zeta}
\|T_{\xi,\zeta}(c)\|^2
\le
2M^{o(1)}p^2
\sum_d\|a_{c,d}\|^2.
}
\tag{9}
\]

Normalize by the genuine two-delta coefficient:
\[
\widetilde T_{\xi,\zeta}
=
\frac1{p^2}T_{\xi,\zeta}.
\]

Then
\[
\boxed{
\sum_{\xi,\zeta}
\|\widetilde T_{\xi,\zeta}(c)\|^2
\le
\frac{2M^{o(1)}}{p^2}
\sum_d\|a_{c,d}\|^2.
}
\tag{10}
\]

Direct sum over fixed source chords is legitimate:
\[
\boxed{
\sum_{c,\xi,\zeta}
\|\widetilde T_{\xi,\zeta}(c)\|^2
\le
\frac{2M^{o(1)}}{p^2}
\sum_{c,d}\|a_{c,d}\|^2.
}
\tag{11}
\]

At
\[
p=n^{2+o(1)},
\]
the squared-energy factor is
\[
\boxed{n^{-4+o(1)}}.
\]

No B09 character or target-row coordinate is needed for this local edge theorem.

## 5. Why this does not contradict checkpoint 38

Checkpoint 38 considered only
\[
r=C-D.
\]

Fixing \(r\) leaves the midpoint \(C+D\) free, giving \(O(n)\) physical targets.

The second graph coboundary
\[
G=P(C)-P(D)
\]
is exactly the missing midpoint-sensitive coordinate.

For a cubic,
\[
(r,G)
\]
recovers the midpoint through the quadratic equation (5).

So the local fibre really improves from
\[
O(n)
\]
to
\[
O(1).
\]

## 6. Why it still does not upper-bound the positive common-boundary mass

C01's common-boundary amplification buckets length-two walks by the exact ordered boundary
\[
(a,b).
\]

For every walk
\[
a\to x\to b,
\]
its total graph gap is
\[
(b-x)+(x-a)=b-a,
\]
and its total graph score is
\[
[P(b)-P(x)]+[P(x)-P(a)]
=
P(b)-P(a).
\]

Therefore all walks in one boundary bucket already have the same pair
\[
\boxed{
(b-a,\ P(b)-P(a)).
}
\tag{12}
\]

For two walks with the same boundary, the resulting four-edge word automatically satisfies both closure identities (1)--(2).

Thus the double Fourier projector (3) is harmonic bookkeeping for the same boundary equality already used before the positive Cauchy amplification.

It does not create an additional restriction among common-boundary pairs.

## 7. Scalar synthesis cancels the apparent \(p^{-2}\) gain on a positive sum

Suppose one has only a positive scalar family of already-closed cycles with weights \(w_C\ge0\).

Inserting (3) gives
\[
\sum_Cw_C
=
\frac1{p^2}
\sum_{\xi,\zeta}
\sum_C
w_C e_p(\xi R_C+\zeta G_C),
\]
where
\[
R_C=G_C=0.
\]

If one then uses Cauchy over the \(p^2\) frequencies to reconstruct the scalar sum, the mode count exactly offsets the normalized projector factor.

So (10) is useful only when \((\xi,\zeta)\) remain genuine Hilbert/output coordinates in a pre-existing \(L^2\) quantity.

It is not a black-box upper bound for the positive inverse mass \(\Theta\).

This is the same normalization distinction repeatedly exposed by C03.

## 8. Correct use on the scalar route

The double graph transform is potentially valuable **before** positive collapse, or inside a Hilbert-valued cycle operator whose outer norm already squares the Fourier modes.

After C01 has replaced the scalar failure by the positive common-boundary inverse family, its role is instead structural:

\[
(r,G)
\Longrightarrow O(1)
\]
gives a strong exact edge label.

For example, on the fixed-edge book, fixing one varying edge's
\[
(r,G)
\]
determines its graph endpoints up to \(O(1)\), which may be combined with the exact crossed level and B03 turn code.

## 9. Successor

On the positive inverse route, keep checkpoint 39 as a support-fibre theorem, not a spectral closure.

The next useful label on a fixed-edge return book is
\[
\boxed{
(r,G,m)
}
\]
for the variable edge adjacent to the fixed decorated edge:

- \((r,G)\) determines its graph chord up to \(O(1)\);
- \(m\) determines its companion root on the fixed source port;
- the original native exact level then determines its outer record up to \(M^{o(1)}\).

Thus \((r,G,m)\) is a subpower physical edge code.

A power-large book must spread across polynomially many such codes or concentrate in the complementary return walk.

## 10. Verdict

**PROVED:** every closed physical graph word has two independent additive coboundaries \(X\) and \(P(X)\).

**LOCAL EDGE FIBRE:** fixed source plus \((r,G)\) has at most two target graph chords.

**DOUBLE-FOURIER ENERGY:** \(O(M^{o(1)}/p^2)\) on a genuine closed carrier.

**LIMITATION:** both identities are already encoded by C01's exact common boundary, so they do not by themselves reduce the positive amplified mass.
