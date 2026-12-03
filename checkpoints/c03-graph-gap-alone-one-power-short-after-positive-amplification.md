# C03 checkpoint 38 — graph-gap Fourier alone is one power short after positive common-boundary amplification

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED normalization/phase-loss no-go. Scalar eighth remains OPEN.

C05 proves a genuine graph-gap Fourier projector on every closed physical graph word:
\[
\sum_i\varepsilon_i r_i=0.
\]
Combined with the actual B09 quotient character
\[
\chi(\theta),\qquad \theta=\lambda/\mu,
\]
it gives the strong fixed-source cell
\[
(c,r,\theta)\Longrightarrow O(1)
\]
and normalized energy \(O(1/p)\).

However C01's common-boundary amplification is performed on **positive reciprocal-row weights**
\[
\omega(W)>0.
\]
It is an inverse/structure step after the scalar phase has been majorized. The original multiplicative B09/A03 character is no longer present in the amplified positive mass
\[
\Theta.
\]

Therefore the C05 shared-character × graph-gap theorem cannot be applied to \(\Theta\) as if the character were still an available orthogonal coordinate.

The graph-gap projector by itself is genuine, but by itself it is exactly one power too weak:

\[
\boxed{
\text{fixed source chord }c
+\text{ fixed target graph gap }r
\Longrightarrow O(n)
\text{ physical target chords}.
}
\]

After normalized additive Parseval this gives only
\[
\boxed{
\frac{n}{p}
=
n^{-1+o(1)}
}
\]
at the critical scale \(p=n^{2+o(1)}\), rather than the required
\[
n^{-2+o(1)}.
\]

This identifies the last missing power on the **positive cycle inverse** route: one needs a second nontrivial arithmetic coordinate after the positive amplification — for example a turn-code/return-germ invariant — because the original scalar character cannot be recovered after absolute values.

## 1. What common-boundary amplification keeps

C01 forms weighted walks with positive weights
\[
\omega(W)
=
\frac1{N_g^2N_hN_k}
\]
and then
\[
M_{a,b}
=
\sum_{W:a\to b}\omega(W).
\]

Weighted Cauchy gives
\[
\sum_{a,b}M_{a,b}^2
\ge
\frac{\mathcal P^2}{n^2}.
\]

The resulting common-boundary mass is
\[
\Theta
=
\sum_{a,b}
\sum_{W\ne W'}
\omega(W)\omega(W').
\]

Every summand is nonnegative.

The construction retains exact physical support labels and original row weights, but it does **not** retain a complex scalar coefficient whose phase is
\[
\chi(\lambda/\mu).
\]

This distinction is essential:

\[
\boxed{
\text{support labels survive positive majorization;}
\quad
\text{the original scalar phase does not.}
}
\tag{1}
\]

## 2. The graph-gap projector remains genuine

For every closed graph word,
\[
\sum_i\varepsilon_i r_i=0
\]
as an exact telescoping identity.

Hence
\[
1
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p\!\left(
\xi\sum_i\varepsilon_i r_i
\right)
\tag{2}
\]
is a legitimate physical Fourier expansion on every word in \(\Theta\).

So the additive frequency \(\xi\) remains available after positive amplification.

The issue is not the legitimacy of \(\xi\).

The issue is that the **second** coordinate \(\chi(\theta)\) used by C05 to cut the remaining target midpoint is gone.

## 3. Fixed source and fixed graph gap leave one physical midpoint parameter

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

Fix one physical source chord
\[
c=(x,y)
=
\left(m+\frac j2,m-\frac j2\right),
\qquad j\ne0.
\]

Let a target chord be
\[
d=(z,w)
=
\left(n+\frac d2,n-\frac d2\right).
\]

The target graph gap is
\[
r=z-w=d.
\]

Fixing \(c\) fixes \(j\). Fixing \(r\) fixes the target gap \(d\).

The only remaining target parameter is the midpoint
\[
n.
\]

As \(n\) ranges over the physical root interval, there are at most
\[
\boxed{O(n)}
\]
candidate ordered target chords.

All generic B09/B04 exclusions can only thin this list.

Thus
\[
\boxed{
(c,r)
\Longrightarrow
\#d_{\rm target}
\le n.
}
\tag{3}
\]

There is no uniform \(M^{o(1)}\) bound from the gap coordinate alone.

## 4. Additive Parseval with only the gap coordinate

Let \(a_{c,d}\) be arbitrary Hilbert-valued coefficients and define
\[
G_\xi(c)
=
\sum_d
a_{c,d}e_p(\xi r(d)).
\]

For fixed \(c\),
\[
\sum_\xi\|G_\xi(c)\|^2
=
p
\sum_r
\left\|
\sum_{d:r(d)=r}
a_{c,d}
\right\|^2.
\tag{4}
\]

By (3) and Cauchy inside each fixed-gap cell,
\[
\left\|
\sum_{d:r(d)=r}
a_{c,d}
\right\|^2
\le
n
\sum_{d:r(d)=r}
\|a_{c,d}\|^2.
\]

Therefore
\[
\boxed{
\sum_\xi\|G_\xi(c)\|^2
\le
pn
\sum_d\|a_{c,d}\|^2.
}
\tag{5}
\]

With the genuine graph-closure projector normalization
\[
\widetilde G_\xi
=
\frac1pG_\xi,
\]
\[
\boxed{
\sum_\xi
\|\widetilde G_\xi(c)\|^2
\le
\frac np
\sum_d\|a_{c,d}\|^2.
}
\tag{6}
\]

At
\[
p=n^{2+o(1)},
\]
\[
\boxed{
\frac np
=
n^{-1+o(1)}.
}
\tag{7}
\]

This is exactly one power weaker than the target \(n^{-2+o(1)}\) spectral gain.

## 5. Where C05's missing power comes from

C05 retains the actual quotient phase
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d).
\]

For fixed \(c\) and fixed gap ratio \(\alpha\) — equivalently fixed target graph gap \(r\) — it proves
\[
\boxed{
(c,r,\theta)
\Longrightarrow
\#d_{\rm target}
\le5.
}
\tag{8}
\]

Character orthogonality fixes \(\theta\), replacing the factor \(n\) in (3) by an absolute constant.

That is precisely the second \(n^{-1}\) saving:
\[
\frac{O(1)}p
=
n^{-2+o(1)}.
\]

So the strong graph-gap theorem is intrinsically a **two-coordinate theorem**:
\[
\boxed{
\text{graph gap}
+
\text{actual B09 quotient phase}.
}
\tag{9}
\]

It is not a one-coordinate gap theorem.

## 6. Why the character cannot be reinserted after positive collapse

For an arbitrary physical edge,
\[
1
\ne
\frac1{p-1}
\sum_\chi
\chi(\theta)
\]
unless \(\theta=1\).

Thus there is no identity that permits attaching the missing character average to the positive cycle mass.

The multiplicative character is available only when it is already part of the original scalar/Mellin coefficient before absolute values.

Once the proof has passed to
\[
\omega(W)\omega(W')\ge0,
\]
that phase information has been intentionally forgotten.

Therefore the following move is invalid:
\[
\text{positive }\Theta
\quad\stackrel{\rm invalid}{\longrightarrow}\quad
\text{C05 shared-character }5/p\text{ estimate}.
\]

## 7. Consequence for the two inverse branches

### Diffuse / edge-disjoint cycle packing

Graph-gap Fourier is genuinely available, but without a retained second coordinate it supplies only the \(n^{-1}\) scale.

Thus edge-disjointness removes prefix-copy multiplicity but does **not** by itself close the positive inverse branch.

### Fixed-edge return book

The total graph-gap of every complementary return arm is fixed by its boundary, so even the additive coordinate is globally degenerate on the book.

Here one must use internal turn codes / return invariants, as in C03 checkpoints 36–37.

So the two branches require different second-coordinate mechanisms.

## 8. Correct role of the positive cycle inverse

The positive amplification should now be viewed as an **inverse theorem**:

\[
\boxed{
\text{fixed-power scalar failure}
\Longrightarrow
\text{many weighted physical cycles/return arms with rich exact support codes}.
}
\]

It should not be followed by an attempt to reconstruct the already-discarded scalar character.

Instead the cycle family must contradict one of:

- a bounded-degree return-germ fibre theorem;
- B03 turn-code hypersurface avoidance;
- a rooted/shared-root structural bound;
- a genuine second physical delta already forced by cycle geometry.

This is the correct proof architecture after absolute values.

## 9. Successor

On the fixed-edge branch, checkpoints 36–37 already give:

- fixed decorated edge;
- fixed boundary root + crossed level decodes one walk side up to \(M^{o(1)}\);
- fixed multi-level turn vector decodes the full clean return arm up to \(M^{o(1)}\).

The next task is to prove variation of a **genuine return invariant** across those codes.

On the diffuse cycle-packing branch, seek a second exact cycle identity/delta independent of total graph-gap. Do not use the discarded scalar character as that coordinate.

## 10. Verdict

**PROVED:** graph-gap Fourier remains genuine after positive amplification.

**PROVED:** graph-gap Fourier alone gives only \(n/p=n^{-1+o(1)}\) because a fixed-gap target family has one free midpoint.

**EXACT MISSING POWER:** the B09 quotient character in C05, which is unavailable after positive majorization.

**NEXT:** replace that lost phase by a genuinely cycle-attached second invariant.
