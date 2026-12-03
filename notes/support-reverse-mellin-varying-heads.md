# Full real raw-pair pure Mellin saving with varying target heads

The [tame additive pencil](support-reverse-mixed-b09-pencil.md) gives the nontrivial additive × nonprincipal Mellin frequencies on two superlinear physical shores at the root-scale prime. This supplies the complementary **pure nonprincipal Mellin** kernel with the first target root allowed to vary. It is the moving-head extension of [the fixed-head cyclic surface](support-fixed-head-reverse-mellin-surface.md), with the real vertical factor deliberately retained. With original physical raw and score injectivity and \(p\asymp n\), its norm on independent actual directed pair inventories of sizes \(N,M\ge n^{1+\epsilon}\) is \(O_\epsilon(n^{-c(\epsilon)}\sqrt{NM})\), before fixed-level lift envelopes and boundary aggregation. This is an upper, not an original signed lower.

## 1. Same quotient, now with actual moving vertical lines

For a target \(t_i=(a_i,b_i)\), write its genuine cofactor \(c_i=Q(a_i,b_i)/(a_i-b_i)\), and let
\[
 N_i=Q(x,y)-c_i(x-y),\qquad B_i=(a_i-x)Q(b_i,y)-(b_i-y)Q(a_i,x).
\]
In a balanced tuple of target factors the true \(\theta\)-word cancels its common source factor and retains
\[
 F(x,y)=\prod_i\left(\frac{[P(a_i)-P(x)]N_i}{B_i}\right)^{e_i},
 \qquad \sum_i e_i=0 .
 \tag{1}
\]
Each omitted target-only scalar is absorbed into the existing coefficient of that actual mate. Unlike fixed-head moments, the factor \(P(a_i)-P(x)\) here is **not** canceled. Work with the same actual first-vertical convention throughout a port; reorienting that whole port can instead exchange the two raw roles and uses only the established separable reversal gauges.

Discard \(O(n)\) raw target pairs so all relevant head and mate scores avoid the finitely many critical values of \(P\), \(c_i^2\ne\kappa\), and the smooth cubic test for \(B_i\) holds. The latter uses disjoint branch pairs of \(Q(a_i,x)/(a_i-x)\) and \(Q(b_i,y)/(b_i-y)\), and excludes at most boundedly many mates for each fixed head. Let \(\mathcal V_i\) be the three distinct vertical lines \(P(x)=P(a_i)\) over the algebraic closure. This is a three-line family, not a replacement for the generic vertical factor. Impose distinct heads, mates, cofactors and gaps throughout a good target group; under the same actual score dictionary, distinct physical heads also have different scores.

The conic pencil still requires four fixed (possibly near) blowups \(E_N\). The \(B_i\)'s have leading homogeneous cubic \(XY(X-Y)\), at the three points \(A=[1:0:0], B=[1:1:0], C=[0:1:0]\). Their projective first jets there are, respectively, \(b_i z\) for the bounded \(y\) over \(x=1/z\), \(1+2(a_i-b_i)z\) for \(y/x\) over \(x=1/z\), and \(a_i z\) for \(x/y\) over \(y=1/z\). The exact second coefficient at \(C\) is \(P'(a_i)\ne0\), as in the [fixed-head calculation](support-fixed-head-reverse-mellin-surface.md). Distinct heads, mates and gaps therefore separate every pair of cubic branches after just **one** blowup at each of the three infinity points. All the vertical lines share \(C\) and are separated by the same blowup. A cubic meets the strict transform of a vertical line at that exceptional divisor only when its first jet is the line \(x=a_i\); because the head scores of different labels differ, this can occur only within its own label, where the nonzero second coefficient makes the crossing transverse.

The conic base points are disjoint from those cubic/vertical infinity points. No vertical passes a finite conic base point (its \(P\)-value is critical). No \(B_i\) passes a finite conic base either: \(B_i(s,s)=(a_i-s)(b_i-s)(b_i-a_i)\) when \(P'(s)=0\). Thus on the surface \(S_0\) of these seven fixed blowups the strict classes, in total-transform notation, are
\[
 F_N=2H-\sum E_N,\quad F_B=3H-E_A-E_B-E_C,\quad F_V=H-E_C,
 \qquad K_{S_0}=-3H+\sum E_N+E_A+E_B+E_C.
 \tag{2}
\]
The smooth members have genera \(0,1,0\); all pairwise and self-intersections of these classes are nonnegative.

## 2. Same-label collisions and cheap geometric partition

A mandatory triple from the same label occurs at \((x,y)=(a_i,b_i)\), where \(N_i,B_i\), and \(x=a_i\) meet. It is ordinary after a bounded deletion of mates for each \(a_i\). Indeed at that point the gradients of \(N_i,B_i\) are
\[
 (2a_i+b_i-c_i,\ a_i+2b_i+c_i),\qquad
 (-P'(b_i), P'(a_i)).
\]
The second entry of the first gradient is nonzero outside \(O(1)\) mates, and the determinant is nonzero outside \(O(1)\) mates: as rational functions of \(b_i\) with \(a_i\) fixed, \(c_i=-b_i-2a_i+O(1/b_i)\); the first test has leading \(b_i\), and the determinant has leading \(3b_i^3\). The second gradient is never vertical after the critical-score cuts. Thus the three tangents are distinct. Any \(N_i/\mathcal V_i\) tangency is also removed at cost \(O(1)\) mates per head: at a fixed one of the three vertical roots \(x\), the quadratic-in-\(y\) discriminant is a nonzero quadratic in \(c_i\). For \(B_i/\mathcal V_i\), at \(x=a_i\) the intersection is simple; at another root \(x\) of \(P(x)=P(a_i)\), \(B_i=(a_i-x)Q(b_i,y)\) has simple roots since the \(b_i\)-score is noncritical.

No other triple from the same label remains after an additional \(O(1)\)-mate deletion. At \(x\ne a_i\) on \(\mathcal V_i\), \(B_i=N_i=0\) implies \(P(y)=P(b_i)\), \(P(x)=P(a_i)\), and \(x-y=\pm(a_i-b_i)\) by the nonzero-score cofactor equality. For fixed \(a_i,x\) and sign, the resulting polynomial \(P(\pm b_i+x\mp a_i)-P(b_i)\) is nonzero: for the minus case its cubic coefficient is \(-2\), and for the plus case the quadratic coefficient is \(3(x-a_i)\ne0\). Therefore only boundedly many mates are involved. There is only the already described transverse within-label vertical/cubic crossing at the exceptional infinity divisor. Elsewhere the same-label \(N_i/B_i\) may be tangent, as in the fixed-head proof.

For the actual varying-head target inventory of size \(M\), we can impose:

* the distinctness conditions and transverse intersections of curves of different labels;
* no point supporting a triple of curves of different labels or with precisely two labels.

There are \(O(nM)\) bad pairs and \(O(nM^2)\) bad triples for these purposes. Distinctness is charged by fixing one head, mate, gap or cofactor; for a genuine dictionary of \(n\) roots each fixes at most \(O(n)\) actual pairs. Here is a direct bounded geometric verification of the remaining tangencies. For a fixed smooth component \(D\) of one label and varying other head \(a'\), the family \(B_{a',b'}\) restricted to \(D\) is a quadratic polynomial in \(b'\) with leading \(a'-x\), away from the finite obvious exceptional charts. For all but \(O(1)\) \(a'\) it is generically reduced in \(b'\): at a fixed generic point \((x_0,y_0)\) on \(D\), its discriminant after dividing by \(a'-x_0\) is a nonzero quadratic in \(Q(a',x_0)/(a'-x_0)\), a nonconstant function of \(a'\). If \(D\) is vertical \(x=a'\) for some \(a'\), that one head can be discarded separately. The incidence curve in \(D\times\mathbf P^1_{b'}\) has bounded degree; generically reduced components projecting to \(b'\) are separable for large \(p\), so outside boundedly many \(b'\) its intersection on \(D\) is reduced. Vertical components of this incidence project to at most finitely many \(b'\)'s. There are no unresolved fixed common points at infinity after the distinctness cuts and the stated blowups. On a fixed \(D\), intersection instead with the other \(N_{c'}\) or other vertical components is controlled by the bounded-degree pencil functions \(c(x,y)\) or \(P(x)\), unless \(D\) is a fibre itself, in which case disjointness already follows from distinctness. Thus for each fixed label there are \(O(n)\) other bad labels after considering a bounded number of its components.

For a triple involving just two labels, fix two different components of the repeated label; their intersection is a bounded set. Through any fixed affine point, an \(O(n)\) set of the other target labels can pass: for a cubic \(B_{a',b'}\) the condition is quadratic in \(b'\) at each fixed \(a'\ne x\), and at \(a'=x\) linear since \(P'(a')\ne0\); for a conic it fixes the cofactor; and for a vertical it fixes the head score. For all three labels distinct, two labels fix boundedly many intersections of their distinct components, and the third has the same \(O(n)\) count. The fixed base resolution and distinctness treat infinity points as above. This proves the claimed hypergraph bounds over geometric points, not just sampled rational intersections.

For a remaining support of size \(s\), sample at rate \(c/\sqrt{ns}\) and delete one target per surviving bad pair or bad triple. The expected sampled size is \(c\sqrt{s/n}\), while the losses are \(O(c^2+c^3\sqrt{s/n})\). For \(s\gg n\) and small fixed \(c\) a good group of size \(\gg\sqrt{s/n}\) remains. Greedily partition while \(s\ge n^{1+\epsilon/2}\). When \(M\ge n^{1+\epsilon}\) this gives groups of size \(\gg n^{\epsilon/4}\) and a leftover of size \(O(n^{1+\epsilon/2})\) to pay by its actual restricted operator. This grouping is on the **actual raw pair dictionary**, not on an arbitrarily completed geometric target set.

## 3. Cyclic surface vanishing with the moving vertical and its mandatory triple

Suppose a balanced \(2k\)-tuple from one such group has a singleton. On \(S_0\) the branch exponents in (1) are \(e_i\) on \(N_i\) and each of its three verticals, and \(-e_i\) on \(B_i\). The original infinity exponent is zero because \(\sum e_i=0\). Each fixed exceptional divisor has exponent zero too: the cubic common heads sum \(-\sum e_i=0\), the common vertical head contributes \(3\sum e_i=0\), and the conic base sum is \(\sum e_i=0\). A singleton makes the local system geometrically nontrivial via its own irreducible conic.

On the normalized tame cyclic cover for a character of order \(m\), the eigensheaf for index \(j\) is \(\mathcal O(-L_j)\) with fractional weights \(\lambda_i=\{j e_i/m\}\) on the conic and each line of label \(i\), and \(1-\lambda_i\) on its cubic when active. Put \(u=\sum\lambda_i,\ v=\sum_{\lambda_i\ne0}(1-\lambda_i)\), integers at least one if active. The eigensheaf formula by valuation floors from [Esnault–Viehweg, §§3.5–3.11](https://page.mi.fu-berlin.de/esnault/books/esvibuch.pdf) gives
\[
 L_j\sim u F_N+v F_B+3uF_V,\qquad
 K+L_j\sim 2H+(u-1)F_N+(v-1)F_B+3uF_V .
\]
At the mandatory **ordinary** triple the active fractional weights sum \(\lambda_i+(1-\lambda_i)+\lambda_i=1+\lambda_i\). One blowup separates its three tangents; the floor is one and \(K+L_j\) is simply pulled back. The three strict branches now meet the exceptional in different points, and the branch arrangement is normal crossing there. At all other same-label tangencies only the opposite pair \(N_i,B_i\) is involved and the same pullback applies at each necessary blowup, as in the fixed-head argument. Inactive weights add only the usual canonical exceptions, with unchanged cohomology. No other triple or nontransverse intersection is left.

On \(S_0\), \(H^1(K+L_j)=0\) by the same elementary induction, now also allowing the restriction to a smooth line fibre \(F_V\). The degree of the restriction in that case is at least \(2H F_V=2\); the conic and cubic restrictions have degree at least four and six, respectively. All intersections needed for induction are nonnegative. A trivial eigensheaf has no \(H^1\) by rationality of the base. Serre duality and the tame cyclic resolution then show that the smooth proper covering has no \(H^1\), exactly as in the [fixed-head proof §3](support-fixed-head-reverse-mellin-surface.md). Its compactly supported rank-one \(H_c^3\) on the open plane has weight two, and both that dimension and \(H_c^2\) are bounded uniformly by tame boundary rank and Deligne–Illusie Euler characteristic there. The Weil bound is therefore \(O_k(p)\) for the complete two-dimensional pure Mellin source correlation. Standard bare chart deletions again change that by \(O_k(p)\). This does not apply to an additional wild graph-voltage phase; that case uses the different tame **additive pencil** mechanism.

## 4. The resulting full old raw-pair bound

In each group complete the source \(2k\)-moment. Singleton tuples give the \(O_k(p)\) correlation; nonsingleton tuples contribute at most \(O_k(p^2\|v\|_2^{2k})\). Hölder therefore gives the same two terms as the [mixed raw-pair operator](support-reverse-mixed-b09-pencil.md), with the number of used groups now satisfying \(J\ll M/n^{\epsilon/4}\). The group \(2\)-norms cost only \(\sqrt J\) by Cauchy and the \(1\)-norms add exactly. Consequently the relative norm is
\[
 \ll_k \sqrt{J/M}\,p^{1/k}N^{-1/(2k)}
              +(p/N)^{1/(2k)}
              +O(n^{-\epsilon/4})
\]
where the last term also pays the restricted leftover target dictionary. At \(p\asymp n,\ N,M\ge n^{1+\epsilon}\) this saves a fixed power for large enough fixed \(k\). Finite chart levels and actual atom lifts may be restored under the exact fixed-\(t\) raw multiplicity and old envelopes; this does not make arbitrary signed centre/leaf masks or the eventual boundary aggregation independent. In particular the result does not transfer the original positive scalar excess into the required nonprincipal signed lower.

[Geometric-coordinate regression](../experiments/check_support_reverse_mellin_varying_heads.js) checks 7,566 actual head/mate residues, including 6,252 ordinary mandatory triples and 12,424 other vertical tests. The first projection and base-cluster computations in the proof are over the algebraic closure and are not inferred from the finite census.
