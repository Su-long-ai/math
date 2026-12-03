# Actual distinct-chord companion Mellin phases at one target negative score

This is a two-port counterpart to the [sparse moving-source finite-pole method](support-native-quotient-sparse-moving-source-poles.md) and the [absolute distinct-chord derivative fibre](support-native-distinct-companion-absolute-derivative.md). It really uses different physical negative roots \(v_1,v_2\) with common positive target root \(a\), and different negative source roots \(y_1,y_2\) with common positive source root \(x\). It gives a sparse weighted upper on a **Cartesian leaf with the stated anchors**, not an alignment or positive lower for CP94's two target leaves.

## 1. True input and legal phases

Fix \(p>9,\ f(X)=X^3+\kappa X\). Fix an actual mod-\(p\) target negative score \(C\ne0\), and use target triples
\[
       (a,v_1,v_2),\qquad f(v_1)+f(v_2)=C .
\]
Fix a source anchor of the form
\[
               f(y_1)+f(y_2)=m f(x)+k,\qquad m\ne2\pmod p .
               \tag{1}
\]
This is not shifting a source score or assuming it independent. An actual fixed original scalar level \(t\) and fixed actual fourth positive root \(w\) give \(m=1,\ k=f(w)-t\); a fixed negative source pair score gives \(m=0\). In each application the anchor must be present in the actual row data. Work on ordinary noncritical source roots, requiring \(f'(x)f'(y_1)f'(y_2)\ne0\), directed source gaps \(j_i=x-y_i\ne0\), and nonzero source chord scores \(G_i=f(x)-f(y_i)\).

For each port use the original rational functions on \((x,y_i;a,v_i)\):
\[
 \begin{aligned}
 c_i&=G_i/j_i^2,\quad
 D_i=f(a)-f(v_i),\quad r_i=a-v_i,\quad R(X,Y)=X^2+XY+Y^2+\kappa,\\
 N_i&=R(a,v_i)-c_i r_i,\quad
 B_i=(a-x)R(v_i,y_i)-(v_i-y_i)R(a,x),\\
 \theta_i&=(j_i/G_i)\,(f(a)-f(x))N_i/B_i,\quad
 Z_{1,i}=(G_i-D_i)r_i/(j_i-r_i),\quad
 Z_{2,i}=(G_i-D_i)(a-x)/(j_i-r_i).
 \end{aligned}
\]
The same result applies to either literal vertical \(\theta_i\) numerator \(f(a)-f(x)\) or \(f(v_i)-f(y_i)\). Row-dependent characters and coefficients are allowed. The phase on this actual target pair consists of
\[
  K(s,t)=\prod_{i=1}^2 \rho_{i,s}(\theta_i)\,
       \psi\!\left(\xi_{1,i,s} Z_{1,i}+\xi_{2,i,s} Z_{2,i}\right).
\]
Each source row may either have a nonprincipal Mellin character on **at least one** port (so single-port Mellin marginals are included), or, if both Mellins are principal, must have a nonzero additive vector on **both** ports. One lone purely additive gate with arbitrary row-dependent coefficients does not have the asserted source readback.

## 2. Noncancellation across the genuinely different negative roots

For a Mellin-active port use the denominator cubic \(B_i=0\) in \((a,v_i)\). It is geometrically integral by the denominator factor proof in the finite-pole note. Over \(\overline{\mathbf F}_p(a)\) the normalized denominator quadratic in \(v_i\) is
\[
 v_i^2+(y_i-b_i)v_i+y_i^2+\kappa+b_i y_i,\qquad
 b_i=R(a,x)/(a-x)\sim a .
 \tag{2}
\]
Its roots are generically distinct, since its discriminant is \(b_i^2-6b_i y_i-3y_i^2-4\kappa\), with leading term \(a^2\). In particular its normalization has a branch \(v_i/a\to1\) at infinity. Every component of the pullback to the actual surface \(f(v_1)+f(v_2)=C\) dominates this denominator curve and thus has a place over that branch. At this place
\[
 f(v_i)\sim a^3,\qquad v_{3-i}/a\longrightarrow-\zeta,\qquad \zeta^3=1 .
\]
An opposite-port numerator \(N_{3-i}\) cannot vanish identically on this component: its leading quadratic at that ratio is \(1-\zeta+\zeta^2\ne0\) for \(p>3\). An opposite denominator cannot vanish identically either: its leading cubic is \(a v_{3-i}(v_{3-i}-a)\), nonzero there. The opposite vertical and additive gate cannot vanish identically for the same reason. This uses the sign of the **actual sum** \(f(v_1)+f(v_2)\), not independent target coordinates. On the chosen own denominator curve the own numerator \(N_i\) has nonzero leading term \(3a^2\); both verticals grow, and the own gate \(v_i=a-j_i\) cannot be a component (it would give \(B_i=G_i-D_i(a)\not\equiv0\) on that line). Branch or critical-value collisions of \(f(v_{3-i})=C-f(v_i)\) are also nonidentical, since \(f(v_i)\) is nonconstant. Consequently, after \(O(1)\) bad values of **actual first target root** \(a\) per source, both roots of (2) give simple own quotient poles on the genuine negative-score target curve, with no own additive or opposite-port cancellation. They give two distinct target value labels \(v_i\).

For a purely additive pair choose one simple pole per port at \(v_i=a-j_i\). Its residue numerator is proportional to
\[
       [\,\xi_{1,i}j_i+\xi_{2,i}(a-x)\,]\,[\,G_i-D_i(a)\,],
\]
a nonzero polynomial in \(a\) on an active port. The same infinity argument applies to a component above this gate: \(v_i/a\to1\) and the opposite \(v_{3-i}/a\to-\zeta\), so no opposite gate is identically incident. Branches and special residues omit only \(O(1)\) values of \(a\) per source. Standard physically necessary bounded-degree live punctures may be made in the finite sums, not arbitrary edge-dependent masks.

## 3. Two pivot labels read the actual anchored triple

In the Mellin case the two known target \(v_i\)-values read both coefficients of (2). The linear coefficient \(u=y_i-b_i\) and the constant \(v=2y_i^2-u y_i+\kappa\) read at most two \(y_i\)'s; then \(R(a,x)=(y_i-u)(a-x)\) reads at most two \(x\)'s. Relation (1) reads the spectator score and at most three other roots. Thus this is at most twelve actual source triples, with no need to identify the two target negatives or the two source negatives.

In the purely additive case the two known target pivots read \(j_1,j_2\). Under (1) the remaining equation
\[
       f(x-j_1)+f(x-j_2)=m f(x)+k
\]
is cubic with nonzero leading coefficient \(2-m\). It gives at most three source triples. Even though a competitor may spoil a pivot through either of its own ports, the *own* two pivot positions in the equality-labelled row read back the original source. Per row the spoiler list is bounded: it contains the finite zeros and poles of both multiplicative factors and the additive pole locations, evaluated on the same fixed \((C,a)\) target curve.

## 4. Sparse weighted consequence, and its limit

For any fixed actual \(a\), put the bad source–\(a\) entries to zero and complete the eighth or higher even moment only on the true negative-score target curve. The [two-label weighted Hölder argument](support-native-quotient-sparse-moving-source-poles.md) now applies unchanged. An unshared own pivot gives nontrivial tame or wild inertia on that curve, whereas every exceptional tuple can be encoded as a bounded pattern of pivot equalities between different row positions. Each equality variable occurs in at least two factors and the two own labels read the physical source at bounded multiplicity. Geometrically the target curve is an integral cubic (apply oddness to its second root and the fixed nonzero score argument), with normalization genus at most one. The good complete mixed sums are \(O_\ell(\sqrt p)\), and thus
\[
 \sum_{f(v_1)+f(v_2)=C}
   \left|\sum_s u_s K(s; a,v_1,v_2)\right|^{2\ell}
   \ll_\ell p\|u\|_2^{2\ell}+\sqrt p\|u\|_1^{2\ell}.
 \tag{3}
\]
For \(L\) supplied actual first-target-root values, summing (3) costs \(L\), without a separate \(p\) exceptional term inside the good correlation. The original positive price of the removed source–\(a\) choices is at most \(O(W_S\max_a W_{T,a})\). Thus for point caps \(B_S,B_T\) the good relative bound is
\[
 O_\ell\!\left(
  \sqrt{\frac{B_S}{W_S}}\left(\frac{L p B_T}{W_T}\right)^{1/(2\ell)}
   +\left(\frac{L\sqrt p B_T}{W_T}\right)^{1/(2\ell)}
 \right).
\]
Effective source mass \(p^\varepsilon\) already suffices when effective target mass per supplied true \(a\) exceeds \(p^{1/2+\varepsilon}\), provided the original bad-choice mass is also small. The same statement can be applied separately on supplied true \(C\) cells and summed with their own weights.

A previously fixed independent unprimed leaf can multiply the source weights by its genuine unit phases before applying (3) to the actual primed leaf. This is valid only when the original leaf factorization and the target saturation above are supplied. It is not a bound on a matching of weakly populated rows, cannot make two different leaves independent, and does not manufacture a source anchor, an additive voltage menu, or the missing scalar positivity.

[Exact replay](../experiments/verify_support_native_distinct_companion_sparse_mellin.js) checks 65,524 normalized denominator coefficient pairs, 104,576 two-pivot matches with clean opposite factors on physical negative-score triples, and over a million live opposite-port values. The observed maximal readback counts were four source pairs and twelve full anchored source triples, as predicted.
