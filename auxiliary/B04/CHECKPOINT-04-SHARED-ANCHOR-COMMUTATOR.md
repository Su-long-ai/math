# B04 checkpoint 04 — shared-anchor return maps have a nontrivial commutator jet

**Status:** derived the second-order commutator formula for two cycle return germs and found a root-disjoint, fully rainbow modular witness where the commutator has nonzero quadratic coefficient. This is the first cross-record test beyond the universal one-record square. It is still a finite-field witness only: its eight exact integer levels are not one common \(t_0\), and no common primitive \(T\) is asserted.

## 1. The formal commutator invariant

Let two selected local return branches based at the same centered root \(W_0\) be
\[
F(x)=\lambda_F x+a_Fx^2+O(x^3),\qquad
G(x)=\lambda_G x+a_Gx^2+O(x^3),
\]
where \(x=W-W_0\) and \(\lambda_F\lambda_G\ne0\). Define
\[
[F,G]_{\rm loc}:=F^{-1}\circ G^{-1}\circ F\circ G.
\]
The linear coefficient is 1. Since
\[
F\circ G=(\lambda_F\lambda_G)x+
(\lambda_Fa_G+a_F\lambda_G^2)x^2+O(x^3)
\]
and
\[
G\circ F=(\lambda_F\lambda_G)x+
(\lambda_Ga_F+a_G\lambda_F^2)x^2+O(x^3),
\]
we obtain
\[
\boxed{
[F,G]_{\rm loc}(x)
=x+\kappa_2(F,G)x^2+O(x^3),
}
\]
with
\[
\boxed{
\kappa_2(F,G)=
\frac{a_G(1-\lambda_F)}{\lambda_G}
+\frac{a_F(\lambda_G-1)}{\lambda_F}.
}
\tag{1}
\]
Thus \(\kappa_2\ne0\) proves the two return germs do not commute, and their commutator is a nonidentity tangent-to-identity germ. If \(\kappa_2=0\), the third jet is the next test.

For each switch edge, the local germ is obtained directly from its conic. In local coordinates \(x=W-W_0\), \(y=W'-W_1\), the quadratic equation becomes
\[
c_{10}x+c_{01}y+c_{20}x^2+c_{11}xy+c_{02}y^2=0.
\]
When \(c_{01}\ne0\), the first two branch coefficients are
\[
\lambda=-c_{10}/c_{01},\qquad
a_2=-\frac{c_{20}+c_{11}\lambda+c_{02}\lambda^2}{c_{01}}.
\]
Composing these edge germs around a physical cycle gives \(F\) or \(G\).

## 2. Two root-disjoint cycles through one anchor

Take \(p=101\), \(P(X)=X^3+X\), and common base root \(D_0=15\), hence \(W_0=45\).

The first four-edge cycle is
\[
15\to4\to34\to29\to15,
\]
with switch shapes
\[
(61,81),\ (96,11),\ (8,47),\ (25,6).
\]
Its records \((A,B,C,D)\) are
\[
(69,33,4,15),\ (83,31,34,4),\
(62,1,29,34),\ (100,46,15,29).
\]
The second cycle is
\[
15\to7\to49\to35\to15,
\]
with switch shapes
\[
(26,92),\ (32,28),\ (10,58),\ (55,99),
\]
and records
\[
(81,87,7,15),\ (2,72,49,7),\
(6,45,35,49),\ (86,75,15,35).
\]

Each cycle has exactly 12 distinct physical root residues. Their root sets intersect in exactly \(\{15\}\). Within each cycle, and also across the two cycles, the following four edge-label lists are pairwise disjoint:
\[
\begin{array}{c|c|c}
\text{label}&\text{cycle 1}&\text{cycle 2}\\ \hline
g&11,82,28,81&91,87,53,72\\
\rho=\Omega/g&8,76,71,29&92,73,20,66\\
\beta&99,28,100,5&88,49,83,75\\
\ell_{\rm loc}&79,6,2,27&29,60,76,96.
\end{array}
\]
Every record has switch level \(0\bmod101\), so these are genuine closed modular cycles of the actual quadratic correspondences, not independently selected conic points.

## 3. Computed return germs and commutator

Expanding the four local conic branches and composing them gives, in \(x=W-45\),
\[
\begin{aligned}
F(x)&=43x+89x^2+76x^3+25x^4+53x^5+O(x^6),\\
G(x)&=47x+50x^2+71x^3+43x^4+27x^5+O(x^6)
\end{aligned}
\qquad(\bmod 101).
\]
Formula (1) predicts
\[
\kappa_2
=\frac{50(1-43)}{47}
+\frac{89(47-1)}{43}
=7\pmod{101}.
\]
Direct series inversion and composition confirms
\[
\boxed{
F^{-1}\circ G^{-1}\circ F\circ G
=x+7x^2+85x^3+46x^4+59x^5+O(x^6)
\pmod{101}.
}
\]
The two return maps therefore do not commute even to second order, despite sharing only one physical root and being separately rainbow in the row color, Jacobi phase, crossed ratio, and tangent color.

## 4. Exact limitation of this witness

For the displayed integer representatives, the eight exact levels divided by \(p\) are
\[
2930,\ 4978,\ 2508,\ 9146,\ -1228,\ -4858,\ -160,\ 2512.
\]
They are all integers, confirming \(p\mid t_i\), but they are not equal. The example therefore does **not** satisfy A05's common exact level \(t_0\), common primitive determinant \(T\), or common lifted-root shift. It demonstrates that the cross-cycle commutator is not forced to vanish by modular root-disjointness or by the rainbow labels alone; it is not an A05 counterexample or a proof of a saving.

## 5. Regression

Run:
\[
\texttt{node auxiliary/B04/experiments/b04\_shared\_anchor\_commutator\_checks.js}
\]
The standard-library regression verifies both modular cycles, their unique common root, the disjoint label lists, the two return germs, the general quadratic commutator formula, and the nonzero coefficient \(7\).

## 6. Next discriminating step

Lift this test to the actual A05 common-\((p,t_0,T)\) cell. Either:
1. construct two genuinely different cycles through one physical anchor with the same exact \(t_0,T\) and common lifted-root shift, then show \(\kappa_2\ne0\) for a positive proportion of pairs; or
2. prove that the common-\((p,t_0,T)\) constraints force \(\kappa_2=0\), and compute the first nonzero higher commutator jet.

The aggregate estimate must retain A01's \(1/N_g\) row normalization and the integer \(\Omega\); a modular commutator by itself does not close the scalar eighth.
