# Positive derivative discriminant for the genuinely distinct CP94 companion

This concerns the exact two-port derivative of the old different-chord leaves, with the actual source ports \((x,y_1),(x,y_2)\) and leaves \((a,v_1,v_2),(a',v'_1,v'_2)\). It strengthens the [absolute-voltage conditional lift](support-native-distinct-companion-absolute-derivative.md): **outside a bounded-degree codimension-two derivative locus, no absolute voltage menu is needed**. The remaining exceptional relation is priced below on actual Cartesian leaf weights, not declared absent on a matching.

Fix \(q\) sufficiently large, a regular physical source with \(y_1\ne y_2\), \(j_i=x-y_i\ne0\), \(G_i=f(x)-f(y_i)\ne0\), and each source derivative \(f'(x),f'(y_i)\ne0\). Let \(V_C\) be the true target surface \(f(v_1)+f(v_2)=C\) with the common first root \(a\) free. The actual negative scores \(C,C'\), with \(C'-C\ne0\), are kept as given. Write
\[
 r_i=a-v_i,\quad D_i=f(a)-f(v_i),\quad
 z_i=\frac{r_i(G_i-D_i)}{j_i-r_i},\quad
 \theta_i=\frac{j_i}{G_i}(f(a)-f(x))\frac{N_i}{B_i},
\]
where \(N_i=R(a,v_i)-(G_i/j_i^2)r_i\) and \(B_i=(a-x)R(v_i,y_i)-(v_i-y_i)R(a,x)\). Use the same original live masks. The actual group map is
\[
 \Phi_C=(z_1,z_2,\theta_1,\theta_2):V_C \dashrightarrow H=\mathbb A^2\times\mathbb G_m^2,\qquad
 \mathcal D(u,u')=\Phi_{C'}(u')\Phi_C(u)^{-1}.                         \tag{1}
\]
The group components of (1) are exactly the two voltage differences and two multiplicative ratios, on the genuinely different \(v_i\)'s (and \(v_i'\)'s).

## 1. A double denominator boundary exposes the full derivative rank

All but \(O(1)\) values of \(C\), depending on the physical source, admit a transverse affine intersection \(B_1=B_2=0\) on \(V_C\) where both \(z_i\) are regular and both \(\theta_i\) have simple own poles. To see this, complete the simultaneous denominator curve \(B_1(a,v_1)=B_2(a,v_2)=0\). Each quadratic in \(v_i\), normalized by \(a-x\), is
\[
     v_i^2+(y_i-b(a))v_i+y_i^2+\kappa+b(a)y_i,\qquad
     b(a)=R(a,x)/(a-x)\sim a .
\]
Choose the branch at \(a=\infty\) with **both** \(v_i/a\to1\); the scaled leading quadratic is \(u^2-u\) with distinct roots, so the two grow branches lift simultaneously. On its irreducible component the score \(f(v_1)+f(v_2)\sim2a^3\) is nonconstant of bounded degree (at most \(27\)) and separable. Hence outside a bounded number of its branch, singular, and boundary values, fixing \(C\) gives a transverse affine intersection. The derivatives of the two \(B_i\)'s with respect to \(v_i\) are generically nonzero on the grow branch. Omitting the finitely many nontransverse or nonlive values costs only boundedly many scores.

The actual masks are not identically violated on this component: \(N_i\sim3a^2\) and either vertical grows like \(a^3\); \(a=v_i\) is not a component of \(B_i=0\), nor is \(r_i=j_i\), where \(B_i=G_i-D_i\) is a nonconstant quadratic in \(a\). If \(v_1=v_2=v\) identically the difference of the two normalized quadratics would give \(v=-(y_1+y_2+b(a))\sim-a\), contradicting the grow branch. Equality of their scores would also imply equality of these raw roots along the grow branch since the remaining quadratic factor has leading \(3a^2\). These are genuine different negative roots; neither earlier voltage profile is substituted for one of them.

On every geometrically integral \(V_{C'}\) with \(C'\ne0\), the two voltages are independent. For \(a'\to\infty\) and \(v_i'\) finite, expansion of the literal formula gives
\[
 z'_i=a'^3+j_i a'^2+(\kappa+j_i^2+j_i v'_i)a'+O(1).
\]
Thus the leading coefficient of \(dz'_1\wedge dz'_2\), in the coordinates \((a',v'_1)\) on the ordinary smooth part, is a nonzero scalar times \(j_2\,dv'_2/dv'_1-j_1\). It is not identically zero: the resulting quadratic \(j_1 f'(v'_2)+j_2 f'(v'_1)\) cannot vanish on the geometrically integral score cubic \(f(v'_1)+f(v'_2)=C'\). This also handles singular score values via normalization or the ordinary smooth chart.

At the transverse unprimed double pole, wedge the two differentials of additive components of (1) and the two logarithmic differentials of its multiplicative components. The coefficient of
\(dB_1/B_1\wedge dB_2/B_2\) in this form contains exactly the nonzero primed form \(dz'_1\wedge dz'_2\); the unprimed voltages are regular there. Hence the derivative map (1) is dominant and generically finite. Generically finite is not being used as an everywhere finite assertion.

Let \(\mathcal E_{C,C'}\) be the Zariski closure in \(H\) of the derivative values admitting a positive-dimensional live actual fibre. Its dimension is at most two: the non-quasifinite locus is proper in the fourfold product, and each image value has in that locus a fibre of dimension at least one. All rational maps and ambient degrees are bounded, so bounded-degree elimination/stratification gives a uniform degree bound for this closed exceptional set. Outside it, the two actual leaf triples are uniformly bounded in number by zero-dimensional Bézout, without prescribing the starting absolute voltages. At fixed score levels there is no need to include two independent target chords in a single artificial pair.

## 2. Translating the exceptional set back to the actual leaves

The voltage map on \(V_C\) is quasifinite, uniformly in the fixed source and \(C\). In fact if \(z_1,z_2\) remain bounded at a place, then
\[
                   D_i=G_i+z_i-j_i z_i/r_i .
\]
If \(a\) is bounded and a negative root poles, then \(r_i\) poles and this identity incorrectly makes \(D_i\) bounded. If \(a\) poles, for any \(r_i\) not tending to zero the same identity makes \(D_i\) bounded; if \(r_i\to0\), then \(v_i=a-r_i\) gives \(D_i=o(a^3)\) in pole order. Both contradict \(D_1+D_2=2f(a)-C\). A putative affine curve with constant voltages has some pole in an affine coordinate on its complete normalization, so none exists. The same argument excludes escape to affine infinity in limits with finite voltage coordinates.

Let \(S_C\subset H\) be the closure of the live image. Its stabilizer in the group \(H\) is bounded for all but \(O(1)\) additional source-dependent \(C\)'s. Work in the closure in \(\mathbb A^2_z\times(\mathbb P^1_\theta)^2\). The finite \(z\)-values above the simultaneous boundary \(\theta_1=\theta_2=\infty\) form a finite nonempty set:
* The preceding pole argument implies any such limit has finite actual \(a,v_1,v_2\). Both \(B_i\)'s must vanish there because the literal numerators are polynomial.
* There are only finitely many simultaneous \(B_i=0\) targets at fixed allowed \(C\), excluding the score values of any constant-score components of the bounded-degree simultaneous denominator curve.
* The possible finite-voltage gate basepoint \(r_i=j_i,D_i=G_i\) fixes at most two values of \(a\), with \(v_i=a-j_i\). Requiring the other \(B_j=0\) fixes finitely many \(v_j\), since at \(a=x\) the denominator is nonzero linear in \(v_j\) (\(f'(x)\ne0\)), and otherwise quadratic. Omit the corresponding finitely many \(C\)'s. At all retained double denominator boundary points the voltages are thus actual finite values, not free blowup labels. Nonemptiness comes from §1.

Any stabilizer translates this finite nonempty \(z\)-set, of size bounded independently of \(q\). For \(q\) larger than that bound, a nonzero additive translation is impossible (its orbits have length \(q\)). The stabilizer then acts in the torus at fixed \(z\); its action is free on a nonempty finite generic fibre of \(S_C\) in the torus. Thus its size is bounded by that fibre degree. This argument does not claim a finite stabilizer for an arbitrary new quotient surface.

Fix a real unprimed target leaf \(u\). The bad partners in its primed leaf must map into \(\Phi_C(u)\mathcal E_{C,C'}\). As \(S_{C'}\) is an irreducible surface, a translate can contain the full \(S_{C'}\) only if a dimension-two component equals it. For each such component, the translating elements form a coset of the bounded stabilizer (or the set is empty). Quasifinite voltage readback therefore leaves at most a bounded number of real unprimed transporter labels, with bounded original raw lifts. For every other unprimed leaf the actual bad primed locus has dimension at most one and uniform degree, by intersecting the translate with \(S_{C'}\) and pulling back under the quasifinite leaf map. Nonvertical components over the actual positive root \(a'\) give \(O(1)\) partners per supplied \(a'\); vertical components use only \(O(1)\) such actual root labels.

Consequently, on a supplied genuine Cartesian leaf with masses \(W_L,W_R\), actual point caps \(B_L,B_R\), \(L_{a'}\) supplied first-target-root labels at right and right \(a'\)-fibre masses \(W_{R,a'}\), the absolute bad-derivative contribution is
\[
  O\big(B_L W_R+ W_L[B_R L_{a'}+\max_{a'}W_{R,a'}]\big).                 \tag{2}
\]
A q-injective raw lift or bounded actual companion multiplicity must be kept in those caps. The estimate uses true score-\(C\) and score-\(C'\) leaves. It does not replace a matching by complete Cartesian mass. In the original fixed exact \(h\) signed-injective admission this is a serious limitation: a fixed positive \(a'\) already reads the other positive root by its score \(C'+h-f(a')\bmod q\), then fixes the two remaining roots' exact score. Thus each actual \(a'\)-fibre is divisor-thin. Vertical exceptions are cheap on that admission, but the term \(B_R L_{a'}\) for the nonvertical curve is not necessarily a relative saving. No thick per-\(a'\) population is inferred from the original data.

## 3. Exceptional scores on the original admission and finite check

The \(O(1)\) bad \(C\)-values per physical source are admissible at fifth scale for a single original source/target incidence in the usual signed-injective admission. Read all four true source roots (so the original common exact level \(h\ne0\) is already known), and select the original \(q\mid h\) at divisor cost. Select the bounded allowed bad \(C\) list for this genuine source. Expose one actual negative target root; the other is read by its score residue. The complementary pair has fixed nonzero **exact** score from \(h\), and costs the binary divisor bound. The actual independent first-prime mark is still attached by its own nonzero exact difference at divisor cost. This is an \(O(n^5M^\varepsilon)\) single-leaf cut, not an unconditional price for normalized post-differencing pairs.

[Exact regression](../experiments/verify_support_native_distinct_derivative_discriminant.js) finds 19,458 actual transversal double-denominator intersections modulo its tested primes. In all 714 source samples with such a live witness, it additionally finds a nonzero genuine four-derivative Jacobian at actual live target pairs with \(C'\ne C\), and a nonzero primed two-voltage Jacobian. Small-field testing is not used to infer generic separability or to assert that every input score lies outside the bounded bad lists.
