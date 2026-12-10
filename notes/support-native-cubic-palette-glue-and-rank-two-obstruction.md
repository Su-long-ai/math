# Exact sixth-moment palette gluing and a necessary rank-two fibre tradeoff

**The unrestricted cubic eighth moment remains OPEN.** This proves the useful sixth-to-eighth gluing without balance or dyadic losses. It also shows why a generic cheap rank-two score projection cannot simultaneously create a good palette and solve all of its fibres in a real box excess. Two complementary cubic arithmetic tests are included: a broad automatic-prime-fibre window and real affine channels where the original undilated bound holds without a palette.

## 1. Exact gluing and an adaptive common-shift application

Let a genuine finite set of raw inputs have true integer score map \(f\). Suppose its partition into labels \(c\in\mathcal C\) of an abelian group preserves every actual ordered equality of four scores on each side. Write \(F_c(\theta)=\sum_{x\ {\rm labelled}\ c}e(f(x)\theta)\), \(n_c\) for its physical size, and \(T_c=\int |F_c|^8\). Assume the actual palette satisfies, for all complex scalars,
\[
 \left\|\sum_c z_c\chi(c)\right\|_{L^6(\widehat G)}^6
                     \le B\left(\sum_c|z_c|^2\right)^3 .
\]
The same character operator trivially maps \(\ell^1\) to \(L^\infty\) with norm at most one. Riesz--Thorin at parameter \(1/4\) therefore maps \(\ell^{8/5}\) to \(L^8\) with norm at most \(B^{1/8}\). The joint \(\theta,\chi\) eighth integral is **exactly** the original integer eighth: every original equality is preserved by the labels, and no other equality can enter the \(\theta\) integral. Thus pointwise in \(\theta\), and by Minkowski in \(L^5_\theta\),
\[
 \boxed{\qquad T_8\le B\left(\sum_c T_c^{1/5}\right)^5
                  \le B\,\max_{c:n_c>0}\frac{T_c}{n_c^5}\,n^5 .\qquad}       \tag{1}
\]
There is no dyadic loss and no equal-sized fibre assumption. A fortiori a maximum three-sum representation bound \(B\) on the actual labels implies the stated \(\Lambda_6\) inequality by Cauchy at each three-sum.

This verifies a useful related adaptive finite-field calculation. For a prime \(p\nmid6a\) where \(a\) is the cubic leading coefficient, let the actual raw residues on shift \(u\) come from \(u+D\) for one fixed \(D\subset\mathbb F_p\). At each shift allow arbitrary selections of genuine roots in each true residue, preserving the original fixed label capacities \(N_b\) and independent bounds \(T_{u,b}\le L N_b^5\). A fixed ordered label octuple gives a quadratic at most in \(u\) from the exact score equation mod \(p\). If this polynomial is identically zero, its first three raw base power sums agree (leading coefficient, then next coefficients successively); the permanent sector is precisely restricted to equality of those three powers in addition to the original score. The palette \(b\mapsto(b,b^2,b^3)\) has three-sum cap 6 by Newton's identities, so (1) costs at most \(6L(\sum_bN_b)^5\) for this sector at each shift. For each other fixed ordered label octuple the actual score equality can hold at no more than two shifts. Hölder on its eight genuine root-cell polynomials costs at most \(L\prod_{i=1}^8 N_{b_i}^{5/8}\) per such shift. In particular, with \(n=\sum_bN_b\),
\[
              \sum_u(T_8(A_u)-6Ln^5)_+
                  \le 2L\left(\sum_bN_b^{5/8}\right)^8
                  \le 2L|D|^3n^5.
\]
This is an adversarial shifted family, not a proof that a fixed unsplit high-moment alphabet supplies many useful translations. The obvious attempt to duplicate one fixed nonempty label stock by containment in many shifts costs too much: any given raw residue belongs to at most \(|D|\) of the shifted sets. The formula also does not convert an arbitrary moved score/GAP box into the same raw-cubic family.

## 2. A rank-two obstruction for every affine additive projection

Choose one genuine score representative and one actual coordinate vector per root in a fixed rank-two box \(P=[0,U)\times[0,V)\cap\mathbb Z^2\), \(W=UV\), so the true score equals \(a+b u+c v\). In this section assume each score separately represented at most once; on an injective cubic tail this is automatic, and a fixed cubic only introduces bounded multiplicity otherwise. Let \(\pi:\mathbb Z^2\to G\) be any additive map, with kernel \(\Lambda\). This includes ordinary coordinate residue, a slanted integer linear label, and reduction of the true score modulo an arbitrary integer. When \(\pi\) is not a function of the score itself, require it to preserve the actual four-sum relations in order to invoke (1); the purely geometric bounds below do not need that requirement.

Put \(J=|\Lambda\cap4(P-P)|\), counting actual integer coordinate points. Within a fixed label, all its actual four-coordinate sums live in \(4P\) with one common label. Subtract one representative; hence there are at most \(J\) such sums, and at most \(J\) original four-*score* sums. With \(Q=\max_{c:n_c>0} T_c/n_c^5\), the actual fibre Cauchy lower bound gives \(n_c^8/J\le T_c\), so \(n_c^3\le QJ\).

Conversely, choose one actual coordinate-sum representative in \(3P\) for every element of the actual triple-label palette \(3\mathcal C\). Add the **same** \(J\) kernel vectors to each representative. Distinct labels give disjoint sets and all these coordinate vectors lie in one fixed dilate of the original rectangle, which has \(O(W)\) integer points. Thus
\[
                         |3\mathcal C|\,J\ll W.
\]
Testing the palette inequality on all coefficients one and using Cauchy yields \(B\ge|\mathcal C|^3/|3\mathcal C|\). Combining,
\[
                  \boxed{\displaystyle
                    B\,\max_c\frac{T_c}{n_c^5}\gg \frac{n^3}{W}.}           \tag{2}
\]
This is a genuine box obstruction using only physical coordinate sums; it explicitly keeps the same \(J\) on the two sides. It is not restricted to an axis label, needs no properness, and allows wraparound. Nor does preserving true four-score equalities on the **whole** box evade the map hypothesis: any Freiman-4 map on an integer rectangle is affine, since the padded two-sum equalities on adjacent squares and consecutive rows force constant increments in both axes. A map only on the sparse occupied score set need not extend to the full box; if it preserves the actual fourth-sum relations then (1) and \(T_8\gg n^8/W\) still imply (2).

If the kernel within the original difference rectangle has at most one direction, each label fibre is in one actual rank-one coordinate line, and its score set lies in a real integer progression. This happens in the standard axis projection modulo the opposite primitive step when that step separates the entire first axis. One can see the obstruction already at the **count** level on this chart. If the spacing on each line allows at most \(D_0\) original coordinate positions, the [rank-one cubic hit bound](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) gives at most \(L D_0^{1/3}\) true roots on one line; all palette representatives in \(3P\) have disjoint translates by \(\gg D_0\) kernel points in a fixed enlargement. Thus \(B\gg_L n^3/W\) directly, without assuming the rank-one fibres themselves have already been proved to satisfy an eighth bound. On an axis this is just
\[
             |\mathcal C|\gg_L n/V^{1/3},\qquad
             |3\mathcal C|\ll U .
\]
This distinguishes two different rank-one assertions: \(O(V^{1/3})\) cubic **hits** in a containing progression does not by itself assert a \(T_8\) bound for arbitrary sparse subsets of that progression, but the hit bound is enough to obstruct a cheap palette in a true rank-two excess.

For a general cheap label \(B\le L\) and an original excess \(T_8\ge n^{5+\delta}\), (1) forces some actual fibre with \(T_c/n_c^5\gg_L n^\delta\). If one could choose such a label with **every** fibre size at most \(n^{1-\eta}\), this would improve the relative excess exponent to \(\delta/(1-\eta)-o(1)\) in a smaller fibre. A rank-two box does not currently provide this choice: in the trivial little-prime labels the restriction loss accumulates, while the coordinate labels with a one-direction kernel are ruled out by the preceding exact count. The remaining potential is an internally rank-two kernel with a truly cheap palette and a genuine size contraction, not an automatic consequence of bounded rank.


### The image-size barrier, including true rank-two fibres

Consider any finite-image additive box projection and write \(Q_0=|\pi(\mathbb Z^2)|=[\mathbb Z^2:\Lambda]\), not the ambient modulus (for a cyclic score label it is the modulus divided by its common gcd with the physical steps). If there are two linearly independent kernel vectors in the difference rectangle, each actual fibre is re-encoded in a genuine rank-two progression of volume \(O(W/Q_0)\) with no change to its raw roots or true scores. Indeed, normalize the box to unit side lengths, take a shortest lattice vector of length \(r\), and lift a generator of the perpendicular projected lattice of height \(z=\det(\Lambda')/r\). Reduce the parallel component of the second basis vector to at most \(r/2\). Shortness gives \(z\ge\sqrt3 r/2\) and two independent short vectors give \(r,z\ll1\). In that integer basis, the actual fibre after a true anchor translation has sides \(O(1/r),O(1/z)\), hence volume \(O((rz)^{-1})=O(W/Q_0)\). This is the same elementary exact lattice compression for every genuine observed fibre; no assumption on its internal cube distribution is made.

The [uniform rank-two occupancy bound](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) now gives \(n_c\ll L(W/Q_0)^{2/5}\). Hence \(s=|\mathcal C|\gg n/(L(W/Q_0)^{2/5})\). Since \(|3\mathcal C|\le Q_0\), the all-one palette test proves
\[
                \boxed{\displaystyle
                   B\gg L^{-1}\frac{n^3 Q_0^{1/5}}{W^{6/5}}
                }\qquad\text{(two short independent kernel directions).}
\]
In a genuine \(n=W^\sigma\) excess above \(\sigma=1/3\), a cheap \(B\le L\) therefore forces
\[
         Q_0\ll L W^6/n^{15}=L W^{6-15\sigma};
\]
the one-direction-kernel alternative was already excluded by the rank-one count. In particular, at the \(W^{2/5}\) endpoint, no cheap label can have polynomial image size. More quantitatively, a putative cheap label with all true fibre sizes at most \(n^{1-\eta}\) must have \(Q_0\gtrsim n^{3\eta}/L\), since \(s\le(BQ_0)^{1/3}\). These are independent constraints on a proposed choice, not just an assumed balanced split.

There is still a legitimate descent formulation. A cheap label whose image has polynomial size \(Q_0\) produces a true fibre with \(n_c\ge n/(BQ_0)^{1/3}\) in genuine volume \(W_c=O(W/Q_0)\). Thus \(n_c/W_c^{1/3}\gg n/(B^{1/3}W^{1/3})\): an actual excess survives the smaller box. On a sequence of genuine \(Q_0\ge W^\eta\) steps this would amplify the excess exponent until it contradicts the \(2/5\) theorem. What is missing is precisely a **supply** of such a label on every surviving box. The image-size barrier explains why trying to arrange one at or near the \(2/5\) endpoint cannot work with subpower \(B\).

At a good score-prime \(q\), the raw roots already imply \(s\gg n/(1+H/q)\) without a GAP. Consequently a cheap palette must satisfy \(q\ll L(H/n)^{3/2}\) on the \(q\le H\) side, or \(q\gg n^3/L\) on the \(q\ge H\) side; together with the two-dimensional image-size estimate this excludes a broad intermediate prime bank. It does not exclude all small prime labels or prove that any such label contracts actual fibres by a fixed power.

## 3. An automatic-fibre range for prime score labels

Suppose original roots lie in a real raw interval of span \(H\), and label by the original score modulo a good prime \(q\) where \(f\) remains a nonconstant cubic. For a fixed actual label there are at most three raw residue classes mod \(q\). Its true raw-difference support is therefore \(O(1+H/q)\), using at most nine actual difference classes. The [raw-projection cubic bound](../checkpoints/original-cubic-eighth-raw-projection-slices.md) gives \(T_c\ll L n_c^4(1+H/q)\), regardless of the genuine fibre's internal density. Insert this in (1) and use \((\sum n_c^{4/5})^5\le s n^4\), where \(s=|\mathcal C|\). Since \(s^3\le Bq\), this yields
\[
       T_8\ll L B^{4/3} n^4 \left(q^{1/3}+Hq^{-2/3}\right).                  \tag{3}
\]
In particular a genuinely cheap actual palette at a good prime
\[
                     (H/n)^{3/2}\lesssim q\lesssim n^3
\]
would give the desired \(Ln^5\) up to constant/subpower slack, **without** an independent assumption that each individual fibre is dense enough for \(n_c^5\). One needs the actual weighted sixth bound, not just support modulo one random digit. A composite analogue follows with the actual raw root modulus from the [centered square/cube congruence cosets](support-rank-two-critical-window-and-real-search.md), replacing \(H/q\) by \(H/Q_*\) where \(Q_*\gg_f q^{1/2}\) for a nonpure depressed cubic (or \(q^{1/3}\) in the cube case), with the corresponding \(L\) factor. There is no proof that the surviving rank-two box supplies such a prime or composite palette.

## 4. Real affine arithmetic can instead force the ordinary horizontal relation

For a fixed original integral cubic \(f\), take a genuine raw alphabet in \(x_0+d[-H,H]\) (\(d\ne0\)), parametrized by integers \(t\) in that interval. After the usual fixed depression put \(X=3a_f x_0+b_f\), \(Y=3a_f d\), \(\kappa=9a_fc_f-3b_f^2\). For an actual ordered octet write \(S_j\) for the left minus right sum of \(t^j\). Its exact integer score equality implies
\[
       (3X^2+\kappa) S_1 + 3XY S_2 + Y^2 S_3=0 .
\]
Thus \(S_1\) is a multiple of \(q=|Y|/\gcd(Y,3X^2+\kappa)\). In particular \(q>8H\) forces the **exact** ordinary horizontal equality. When \(|X|\gg_f1\) a second independent restriction is
\[
              |S_1|\ll_f H^2 |Y/X|+H^3 |Y/X|^2 ,
\]
so either mechanism, or their combination, can cut the number of true horizontal differences to \(J\) small.

For completeness the horizontal cost is \(T_8\ll L(1+J)n^5\), without requiring a dense raw AP. At fixed four-score sum and ordinary four-root horizontal, expose one true root. In the centered, signed other three roots \(z_1,z_2,z_3\), both their sum \(S\) and sum of cubes are known, so \(S^3-\sum z_i^3=3(z_1+z_2)(z_2+z_3)(z_3+z_1)\) gives divisor-many completions for a nonzero product. If the product is zero then a centered signed pair cancels in the original octet; such improper full octets separately cost \(Ln^5\) by the elementary last-pair recurrence. On the remaining true four-root cells \(A_{t,h}\) this gives \(A_{t,h}\le Ln\), hence \(\sum_{t,h}A_{t,h}^2\ll Ln^5\). For any fixed horizontal difference \(h_0\), Cauchy bounds \(\sum_{t,h} A_{t,h}A_{t,h+h_0}\) by the same quantity. Parameterizing by \(t\) or the affine centered raw coordinate merely rescales the ordinary horizontal. This gives the unrestricted \(Ln^5\) scalar upper on these specific affine raw channels, even for truly sparse supports and without any compact score assumption. In particular a very large denominator \(q\) at fixed local raw diameter, or a center with \(|X/Y|\gg H^2\), is sufficient. It does not force such channels in the remaining moderate-tilt rank-two excess.
