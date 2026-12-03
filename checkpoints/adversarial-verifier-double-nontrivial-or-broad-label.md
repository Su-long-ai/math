# Adversarial verifier — corrected double-nontrivial-or-broad-label dichotomy

**Status:** exact successor to the additive-zero correction. This is the version that can be composed with a theorem requiring \(\xi\ne0\) and \(\chi\ne1\).

Retain the true physical projected cell masses
\[
A_b(h,q)\ge0
\]
and put
\[
P_b=\sum_{h,q}A_b(h,q),\qquad
Q_b=\sum_{h,q}A_b(h,q)^2,
\]
\[
\mathcal C_{\rm pos}=\sum_bP_b^2,\qquad
\mathcal Q=\sum_bQ_b,
\qquad
R_b=P_b^2/Q_b,
\qquad
R_{\rm eff}=\mathcal C_{\rm pos}/\mathcal Q.
\]

From the preceding verifier checkpoint,
\[
\mathcal V_{\rm mix}
=
\frac1{p(p-1)}
\sum_{\xi\ne0,\chi\ne1}\|K_{\xi,\chi}\|_{HS}^2
\ge
\mathcal Q-\frac{2}{p}\mathcal C_{\rm pos}.
\tag{1}
\]

Fix
\[
1\le L\le p/8.
\]

If
\[
\boxed{
\mathcal V_{\rm mix}<\frac{\mathcal C_{\rm pos}}{4L},
}
\tag{2}
\]
then (1) gives
\[
\mathcal Q
<
\frac{\mathcal C_{\rm pos}}{4L}
+
\frac{2}{p}\mathcal C_{\rm pos}
\le
\frac{\mathcal C_{\rm pos}}{2L},
\]
hence
\[
\boxed{R_{\rm eff}>2L.}
\tag{3}
\]

With
\[
\alpha_b=P_b^2/\mathcal C_{\rm pos},
\]
we have
\[
\sum_b\frac{\alpha_b}{R_b}
=
\frac1{R_{\rm eff}}
<
\frac1{2L}.
\]
Therefore
\[
\boxed{
\sum_{b:R_b\ge L}P_b^2
>
\frac12\mathcal C_{\rm pos}.
}
\tag{4}
\]

Thus the correctly typed dichotomy is
\[
\boxed{
\mathcal V_{\rm mix}\ge\frac{\mathcal C_{\rm pos}}{4L}
\quad\text{or}\quad
\text{at least half of }\mathcal C_{\rm pos}
\text{ lies on }R_b\ge L.
}
\tag{5}
\]

On a root-private synchronized book, each physical boundary fixes the two actual outer records. Therefore the second branch is a fixed-outer family with at least \(L\) effective genuine joint labels and
\[
\max_{h,q}A_b(h,q)\le P_b/\sqrt L.
\tag{6}
\]

This is exactly the same useful broad-label physical successor as the Mellin-only dichotomy, but now the spectral branch has the type required by the root-scale mixed B09 theorem:
\[
\xi\ne0,\qquad\chi\ne1.
\]

## Zero-slice refinement

Define
\[
S_h=\sum_{b,h}\left(\sum_qA_b(h,q)\right)^2,
\qquad
S_q=\sum_{b,q}\left(\sum_hA_b(h,q)\right)^2.
\]
The exact identity is
\[
\mathcal V_{\rm mix}
=
\mathcal Q
-\frac{S_h}{p-1}
-\frac{S_q}{p}
+\frac{\mathcal C_{\rm pos}}{p(p-1)}.
\tag{7}
\]

If
\[
\mathcal V_{\rm mix}\le\mathcal Q/2,
\]
then
\[
\frac{S_h}{p-1}+\frac{S_q}{p}>\frac{\mathcal Q}{2}.
\]
Consequently at least one of
\[
\boxed{
S_h\ge\frac{p-1}{4}\mathcal Q
}
\tag{8}
\]
or
\[
\boxed{
S_q\ge\frac p4\mathcal Q
}
\tag{9}
\]
holds.

These are genuinely different obstructions.

- (8) says substantial square mass survives after summing multiplicative labels at fixed additive label: a principal-Mellin concentration.
- (9) says substantial square mass survives after summing additive labels at fixed multiplicative label: an additive-zero concentration.

A future arithmetic inverse should distinguish them rather than treating every failure as an undifferentiated large \(R_{\rm eff}\).

## Verifier consequence

The broad-label successor on main survives after repairing the additive-zero issue. The only changes are:

1. use the double-nontrivial mass \(\mathcal V_{\rm mix}\), not merely \(\mathcal V_{\rm np}\);
2. take \(L\le p/8\) for the simple uniform inequality above;
3. if the mixed mass is unusually small relative to \(\mathcal Q\), retain which zero slice is actually responsible.

No scalar-eighth closure is claimed.
