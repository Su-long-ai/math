# Two-sided admissible reparameterization gives an ambient ratio-bucket trace

**Proved.** Real-row and real-column rescalings can simultaneously destroy *automatic* small-place source and target aliases if one redesigns the additive label. The resulting legal no-tag lower, however, is exactly a ratio-bucket lower in a finite local group. It therefore does not put a matching upper or a new proof behind the old literal \(H,Q\). This pinpoints the two-sided test after the [actual alias-floor obstruction](support-native-rainbow-full-residue-alias-floor.md).

## 1. Which rescalings preserve the original rooted support?

For the old literal \(H_{iv}\) and its target-only elliptic moment tags, rescaling the additive phase by a fixed unit \(u_i\bmod r\) on each physical source row preserves the missing image and the bound of ten values of any multiplicative tag per \(H\). There is no such guarantee for an arbitrary target-by-target unit multiplying the *same* \(H\). If the column unit is fixed on each original target tag, the rooted argument stays valid but two target records with the same actual four root residues modulo \(r\) still receive the same unit. If a scalar is added as a function of source or target alone to the additive label it is a row or column gauge, so it has no effect on its four-edge holonomy.

One can also append a second additive phase with independent physical target parameters. For example, take a square-valued phase multiplied by a random square on each target. Its omitted fraction per row is automatic. But if the new parameter differs between true targets with *identical* target residue points, the table for one old rooted slice can now have \(O(r^2)\) actual labels rather than \(O(r)\), even for one additional parameter. The old target-only \(R^{-4}\) fourth-trace lower is then not obtained verbatim by the same support proof: its per-row \(R^{-1}\) term is replaced by \(R^{-2}\), and the resulting Schatten-fourth exponent is \(R^{-6}\). If one instead lets the parameter depend only on the full target residue point, one keeps the old support budget and restores the target-alias floor. Adding another target tag to freeze the new parameter likewise decreases both the lower and the alias floor by the extra tag factor. These bookkeeping statements do not assert that the exact old bounds cannot be sharpened by different means.

## 2. A lawful two-sided redesigned phase with no moment tags

Use the actual positive, old marked graph \(E\) with its original fixed exact \(t\), original two large prime marks (or edge-dependent \(q\) choice as in the rainbow), and weights \(b_i,b_v\). Write
\[
 B=\sum_{i,v} b_i b_v E_{iv},\qquad W_S=\sum_i b_i,\qquad W_T=\sum_v b_v.
\]
Take a fixed genuinely live nonzero edge function \(F_{iv}\) modulo the independent squarefree \(R\), e.g. the literal \(Q\) itself or a corrected ordinary norm on the old trimmed graph. At each place \(r\mid R\), for each true source choose \(u_i\in\mathbf F_r\), and for each true target choose \(v_v\in S_r=(\mathbf F_r^\times)^2\), the nonzero squares. Define the new additive label
\[
 A_{iv}=u_i v_v F_{iv}^{\,2}\quad\hbox{in }\mathbf F_r .
\]
For a fixed row, its image is within \(u_i S_r\) if \(u_i\ne0\), and is just \(\{0\}\) otherwise. This holds for **every** choice of these actual row and column parameters, even if same-residue records are assigned different ones. Thus primitive additive projection loses only a fixed fraction per place and the table is supported on at most \(O(r)\) values. No target moment tag is needed. Tensor over \(R\), use Cauchy on the table's actual additive support, and test on the single actual vector \(w(v)=\sqrt{b_v}\). With \(M_\xi(i,v)=\sqrt{b_i b_v}E_{iv}e_R(\xi A_{iv})\) (CRT combining the local labels), this yields
\[
 \frac1R\sum_{(\xi,R)=1}\|M_\xi w\|^2
 \gg n^{-o(1)}\frac{B^2}{R W_S},
 \qquad
 \frac1R\sum_{(\xi,R)=1}\|M_\xi\|_{S_4}^4
 \gg n^{-o(1)}\frac{B^4}{R^2 W_S^2W_T^2}.
\]
The second inequality is Jensen with the fixed actual vector and its norm \(W_T^{1/2}\). This is a deliberately **redesigned additive phase**, not an equality with the old \(H\) operator.

If one wants the original Mellin \(\chi(F)\) in this redesigned fourth-trace model, restrict \(u_i\ne0\) and use \(A_{iv}\) itself as the new multiplicative argument. Its multiplicative class is determined by its additive value, so the two primitive projections keep a constant fraction on support; the same lower exponent holds. For odd order \(11\),
\[
 \chi(A_{iv})=\chi(u_i)\chi(v_v)\chi(F_{iv})^2 .
\]
The row and column factors are genuine unitary gauges on the matrix, and squaring permutes the primitive order-11 characters. Thus the fourth trace of this redesigned additive-plus-Mellin family can retain the original \(F=Q\) Mellin coordinate up to that permutation. It is not a new claim about a frequency-independent modulated action for the old literal \(H,Q\).

## 3. Exact averaged fourth trace: the ambient bucket identity

Take the additive-only case with the \(u_i\)'s independent uniform in **all** of \(\mathbf F_r\) and the \(v_v\)'s independent uniform in \(S_r\), independently at every prime of the small product \(R\). Test any fixed \(\xi\ne0\bmod r\). On four edges with two different actual sources \(i,i'\) and two different actual targets \(v,w\), the local additive term is
\[
 \xi\big(u_i(v_v F_{iv}^2-v_w F_{iw}^2)
          +u_{i'}(v_w F_{i'w}^2-v_v F_{i'v}^2)\big).
\]
Averaging those two row variables requires both bracketed quantities to vanish. The independent target ratio \(v_v/v_w\) is uniform in \(S_r\), and both brackets can vanish exactly when
\[
 F_{iv}^2 F_{i'w}^2=F_{iw}^2 F_{i'v}^2\pmod r .
\]
In this case the conditional average is exactly \(1/|S_r|=2/(r-1)\); otherwise it is zero. This identity is valid even when physical source/target residues modulo \(r\) alias, since the random parameters are indexed by actual vertices. By independence across the small product, the weighted average on true private squares is exactly \((\prod_{r\mid R}|S_r|)^{-1}\) times the weight of the *same* actual four-edge squares with that residue holonomy at each \(r\).

It is therefore genuinely the finite ambient ratio-bucket transform in this setting. For each two actual targets, bucket their common sources by \((F_{iv}/F_{iw})^2\in\prod_{r\mid R}S_r\). Weighted Cauchy gives the square-resonant total at least \(B^4/(K W_S^2W_T^2)\), where \(K=\prod_{r\mid R}|S_r|=R n^{-o(1)}\). This follows from the same normalized incidence calculation as the alias-floor note with this ratio class in place of a single-row residue type: the first moment over target pairs and all bins is at least \(B^2/W_S\). Thus the \(R^{-2}\) fourth lower here is exactly the natural bucket threshold. Repeated physical roots or repeated old prime marks have their original absolute cost \(n^{1+o(1)}N_t^3/n^{12}\); on \(N_t\ge n^{1+\eta}\) take \(2\theta<\eta\) to remove them with room. The remaining resonance still concerns the original physical roots and original reciprocal weights, not formal finite-field completions.

For uniformly nonzero \(u_i,u_{i'}\), a nonzero bracket instead contributes \(-1/(r-1)\). If the two target-ratio equations have different roots in the square group, the exact local additive average becomes
\[
 -3/(r-1)^2-4/(r-1)^3 .
\]
If they have the same root, it is \(2/(r-1)+(1-2/(r-1))/(r-1)^2\). This version permits the Mellin coordinate from §2 (its factor on a square is its genuine \(F\)-holonomy). It still has a nonresonant \(r^{-2}\) term and does not multiply an independent improvement into the \(R^{-2}\) lower.

## 4. Quantitative false-savings test

Suppose \(F\) is an exact polynomial-height real rational label with actual holonomy \(F_{iv}F_{i'w}/(F_{iw}F_{i'v})\) not equal to \(\pm1\) on retained squares. This real condition is available for the corrected norm on the [exact square-holonomy-cut corpus](support-native-rainbow-square-holonomy-many-source-cut.md), not assumed for every literal \(Q\) sample. The old prime-divisor attachment argument bounds the number of test primes at scale \(B_0\) where its square holonomy is \(1\) by \(O(\log M/\log B_0)\) per true square. For a random fixed-size small product from the actual bank, this gives the familiar \(R^{-1+o(1)}\) all-place occurrence bound. Combining with the new random-scaling factor \(K^{-1}=R^{-1+o(1)}\) gives \(R^{-2+o(1)}\), **the same exponent as the genuine lower**. This is why two-sided admissible rescaling alone does not solve the old residual. A sharper arithmetic bound on actual residue holonomies, or a proved old-weight nonambient filter, would still matter.

[Exact finite regression](../experiments/check_support_rainbow_two_sided_random_chirp.js) tests the zero-allowed and nonzero summations at \(r=23\) by enumerating the true local square group and checks the ratio-bucket count against direct four-factor comparison. This tests the finite orthogonality mechanism, not the existence of an original fixed-power excess. The scalar eighth remains open.
