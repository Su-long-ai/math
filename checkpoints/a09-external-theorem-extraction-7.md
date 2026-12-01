# A09 checkpoint 7 — physical ruling structure removes the Jing–Wu line loss

## CLAIM

**PROVED adaptation of the 2026 Jing–Wu partition argument.**

For every finite physical pair-moment subset
\[
X\subseteq
\{(x+w,\ x^2+w^2,\ P(x)+P(w)):x,w\in A\},
\]
one has the hereditary near-diagonal energy bound
\[
\boxed{
E_+(X)
\ll_{P,\varepsilon,\eta}
M^\eta |X|^{2+\varepsilon}.
}
\]

At critical height \(M=n^{2+o(1)}\), the active outer moment set in A04 has
size \(n^{2-o(1)}\), hence
\[
\boxed{
E_+(X)\le n^{4+o(1)},
\qquad
|X-X|\ge n^{4-o(1)}.
}
\]

Therefore checkpoint 4's popular marked outer pair-pairs occupy
\[
\boxed{
n^{4-o(1)}
}
\]
distinct nonresonant shift triples
\[
(\Delta t,\Delta h,\Delta q).
\]

Since every such popular pair has
\(n^{3/2-o(1)}\) exact resultant-difference values,
the actual marked two-path family attains
\[
\boxed{
n^{11/2-o(1)}
}
\]
distinct colored tuples
\[
(\Delta t,\Delta h,\Delta q,\Delta R).
\]

The unrestricted scalar eighth remains OPEN.

## EXTERNAL INPUT

Jing--Wu,
*Near diagonal additive energy bound for points on algebraic surfaces*,
arXiv:2608.14467 (2026).

A09 uses their:
- planar polynomial-partitioning pullback;
- two-crossing cell recurrence;
- Bézout decomposition of the wall into bounded-degree curves;
- translation argument for nonlinear irreducible wall curves.

The general theorem loses the maximum surface-line occupancy.  A09 replaces
only that wall-line estimate using the physical arithmetic of this
particular surface.

## MECHANISM

The pair-moment surface is
\[
F(s,u,T)
=
2T+a s^3-3asu-2bu-2cs-4d=0.
\]

### 1. No translation stabilizer

If
\[
F(x-v)=F(x)
\]
identically, comparison of the \(s^2\) coefficient forces the
\(s\)-translation to vanish.  The remaining polynomial then forces the
\(u\)- and \(T\)-translations to vanish.  Hence
\[
\mathcal T_F=\{0\}.
\]

Thus the exceptional terms in Jing--Wu's cell recurrence are only the
zero difference and cost \(N^2\), not
\(\Lambda_F(X)N^2\).

### 2. Every surface line is a fixed-sum ruling

A line with
\[
s=s_0+\lambda t
\]
would leave cubic coefficient \(a\lambda^3t^3\), so
\[
\lambda=0.
\]

### 3. Physical points on a ruling have near-diagonal energy

For fixed \(s\),
\[
u=x^2+(s-x)^2,
\qquad
2u=(2x-s)^2+s^2.
\]
Therefore an additive quadruple on that ruling is an equality of two sums
of two integer squares.  The divisor bound gives, hereditarily,
\[
E(L)\ll_\eta M^\eta|L|^2.
\]

### 4. Wall energy is near-diagonal

The partition wall decomposes into \(O_D(1)\) irreducible curves.

- nonlinear curves: every nonzero difference has \(O_D(1)\) lifts by
  Bézout, because nontrivial translation invariance would force the curve
  to be a line;
- line curves: use the physical ruling estimate above.

The fourth-root union inequality gives
\[
E(W)\ll_{D,\eta}M^\eta|W|^2.
\]

### 5. Cell recurrence

With \(\mathcal T_F=\{0\}\), Jing--Wu's unchanged two-crossing argument
gives
\[
E(Y)
\ll
D^2N^2
+
D^2\sum_iE(X_i),
\]
where
\[
|X_i|\ll ND^{-2}.
\]

Strong induction on \(N\), choosing fixed \(D\) sufficiently large, closes
\[
E(X)\ll M^\eta N^{2+\varepsilon}.
\]

Full derivation:
- notes/a09-physical-moment-near-diagonal-energy.md

## EXPONENT LEDGER

Active moment points:
\[
|X|=n^{2-o(1)}.
\]

Physical moment energy:
\[
E(X)=n^{4+o(1)}.
\]

Shift support:
\[
|X-X|=n^{4-o(1)}.
\]

After trimming any fixed-power high shift multiplicities:
\[
n^{4-o(1)}
\]
popular outer pair-pairs remain on
\[
n^{4-o(1)}
\]
distinct shifts.

Shifted-A03 resonance:
\[
n^{2+o(1)}
\]
outer pair-pairs only; negligible.

Resultant-difference support per popular pair:
\[
n^{3/2-o(1)}.
\]

Combined colored support:
\[
n^{4-o(1)}n^{3/2-o(1)}
=
n^{11/2-o(1)}.
\]

## IMPACT

The outer-moment shift direction is now essentially injective at scale:
the residual cannot hide in repeated \((\Delta t,\Delta h,\Delta q)\).

This removes the projection ambiguity that motivated checkpoint 6 at the
outer-pair level.

The remaining task is more specific:

> exploit \(n^{11/2-o(1)}\) distinct nonresonant
> \((\Delta t,\Delta h,\Delta q,\Delta R)\) tuples against the shifted-A03
> fixed-cell fibre and the available global cell budgets.

## FILES

- notes/a09-physical-moment-near-diagonal-energy.md
- notes/a09-jing-wu-outer-moment-energy.md
- notes/a09-shifted-square-normal-form.md
- notes/a09-proximity-colored-two-path-expansion.md
- this checkpoint

## NEXT

1. Convert the \(n^{11/2-o(1)}\) colored tuple support into a lower bound for
   occupied shifted-A03 base cells or a contradiction with the global
   \((t,h,q)\) collision budget.
2. Search external input only if it controls the exact projection
   \[
   (\sigma,D;t,h,q)
   \quad\text{with}\quad
   D=G_\sigma(t,h,q),
   \]
   where \(G_\sigma\) is linear in \(t,q\) and cubic in \(h\).
3. Preserve all physical provenance; do not collapse back to an abstract
   label graph.
