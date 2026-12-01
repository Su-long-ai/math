# A02 checkpoint — fixed-outer same-level switching code has fibre at most 8

## CLAIM — PROVED

Fix outer pairs \(U_0,U_1\) in the pure-cubic switching rectangle.  Let
\[
a=\Delta s_{\rm outer},\quad
c=\Delta Q_{\rm outer},\quad
\Delta=\Delta T_{\rm outer}
\]
be fixed, and consider inner transitions \(V_0\to V_1\) for which the two
diagonal records have the same exact scalar level.

In A02's convention,
\[
b=s(V_0)-s(V_1),\qquad
d=Q(V_0)-Q(V_1).
\]

On the live branch \(abc\ne0\), prescribing exact
\[
(b,\Delta_\square R,W_\square)
\]
gives at most \(8\) ordered inner-transition completions.

Mechanism:

1. \(W_\square=9cd\) fixes \(d\).
2. The exact switching identity
   \[
   6\Delta_\square R
   =
   abK(h,a,b)+2\Delta(a-b)+3cd
   \]
   is a genuine quadratic in the base defect \(h\), hence gives at most
   \(2\) values.
3. One \(h\) fixes both inner sums \(S_0,S_1\).
4. The same-level condition
   \[
   T(V_1)-T(V_0)=\Delta
   \]
   and
   \[
   T=(3SQ-S^3)/2
   \]
   determine the base inner square sum \(Q_0\) linearly because \(b\ne0\).
5. Each prescribed \((S,Q)\) pair has at most \(2\) ordered endpoint lifts.

Therefore
\[
\boxed{
\#\{(V_0,V_1):
(b,\Delta_\square R,W_\square)=(b_0,D_0,W_0)\}
\le8.
}
\]

## IMPACT

On a fixed generic outer pair, the true scalar-diagonal switch is
essentially injective in exactly the three coordinates needed by the current
signed route:

- exact ordinary pair-sum frequency;
- achieved mixed resultant;
- centered oscillatory phase.

This strengthens the near-diagonal surface-energy statement on the
same-level slice.

## FILES

- \`notes/a02-fixed-outer-eight-fibre-switching-code.md\`
- \`experiments/a02_fixed_outer_eight_fibre.py\`

## NEXT

Use this constant-fibre code in the rich shared-root signed expansion.  Any
large coherent contribution on one outer pair must traverse a comparably
large exact set of \((b,\Delta_\square R,W_\square)\), rather than hiding in
one physical switching fibre.
