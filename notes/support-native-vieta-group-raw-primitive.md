# Primitive raw-frequency supply in the actual Vieta group bins

This derives a signed **lower** from the [original true matching energy](support-native-matching-pair-quotient-energy.md). Its phase is an actual linear raw defect and an optional native group character on each physical matching edge. It is not the old literal horizontal/vertical phase and gives no matching upper. The unrestricted scalar eighth-moment problem remains open.

Write \(f(x)=x^3+\kappa x\), \(M\le n^C\), \(L=M^{o(1)}\). Let \({\cal M}\) be a physical matching in the growing unit \((D,s)\) class. The two raw role dictionaries are disjoint **at each factor being used**, not merely modulo their product. They can be set by the actual disjoint arc masks in the matching supplier. Set
\[
 a_P=f(x_P)+f(y_P),\quad
 N_c(P)=x_P+c y_P,\quad B_2=\sum_{P\in{\cal M}}w_P^2,\quad
 E=\sum_t B_t^2,\qquad
 B_t=\sum_{a_P-a_Q=t}w_Pw_Q ,
\]
for fixed nonnegative matching-edge weights. The original unweighted matching inverse is a special case. At a fixed \((D,s)\) all scores satisfy \(a_P\equiv s\bmod D\); no score congruence is used as equality of the exact lag \(t\). When comparing to weighted original recuts rather than this matching's product weights, use the actual product-weight hypothesis: arbitrary old four-root weights need not factor into these matching coefficients.

Choose a squarefree old subproduct \(R\mid D\) of \(j\) factors \(q\equiv11\bmod12\), \(q\to\infty\), \(j=O(\sqrt{\log n})\). Suppose \(s\not\equiv0\), \(27s^2+16\kappa^3\not\equiv0\), and \(c\not\equiv1\bmod q\) at each factor. For pure cubes the smoothness gate is automatic. All calibrations below are for the given fixed true matching, and one does not claim that the successful characters can be named independently over every matching class.

## 1. A uniform positive density of missing native raw lag values at a fixed group sum

For each \(q\mid R\) use the smooth cubic
\[
 {\cal E}_s:\ X^3+Y^3+\kappa(X+Y)Z^2=s Z^3,\qquad O=[1:-1:0].
\]
There is exactly one rational point at infinity, \(O\), since \(q\equiv2\bmod3\); the other two are conjugate. The origin is a flex (its tangent is \(X+Y=0\), meeting with multiplicity three). Negation swaps \(X,Y\): a point and its swap lie on a line through \(O\), including tangencies by extension. The actual roles imply \(P+Q\ne O\) for any two actual (possibly natively coincident) matching edges. Thus every group-sum bin is affine.

For any native \(T\ne O\) the function
\[
 g_{T,c}(P)=N_c(P)-N_c(T-P)
\]
on \({\cal E}_s\) has at most six poles counted with multiplicity. The three infinity points meet the line at infinity transversely, and \(N_c\) has a simple pole at \(O\) since \(c\ne1\). At \(P=O\) and \(P=T\) the other term is regular: \(T\) is rational affine. Both are therefore distinct simple poles of \(g_{T,c}\). In particular its degree is at most six and it is separable for these primes.

Over the algebraic closure, the curve of pairs \(g_{T,c}(U)=g_{T,c}(V)\) is smooth at the rational ordered pair \((O,T)\): in reciprocal target coordinate \(1/g_{T,c}\) both maps are étale there. The unique geometric irreducible component passing through this point is defined over \(\mathbf F_q\) and is not the diagonal. Its degree as a finite map to the first elliptic factor is at most six. This map has uniformly bounded ramification: off the preimages of the at most twelve branch values of \(g_{T,c}\) it is étale, and the tame Riemann–Hurwitz formula bounds the genus of its normalization by an absolute constant. There are \(q+O(\sqrt q)\) rational points on the normalization, by the [Lang–Weil estimate](https://doi.org/10.2307/2372655) (or the curve Hasse–Weil bound). Only \(O(1)\) lie over any diagonal intersection, pole or deleted infinity point: the diagonal intersections are ramification points of the original map, since the diagonal is the only local component at an unramified diagonal point. The normalization is an isomorphism off a bounded exceptional set, also seen by the finite étale product away from the branch values.

Consequently the number of off-diagonal ordered collisions is at least \(q-O(\sqrt q)\). A fibre of size \(u\le6\) contributes \(u(u-1)\le6(u-1)\) collisions; meanwhile the number of native domain points is \(q+O(\sqrt q)\). Hence the set of possible finite \(g_{T,c}\) values has size at most \((1-c_0)q\) with an absolute \(c_0>0\) for all sufficiently large \(q\), uniformly in \(T,c,s,\kappa\) subject to the gates. Restricting the actual physical domain only makes the set smaller. Neither random CRT coordinates nor an asserted finite-field independence is used.

## 2. Primitive nonprincipal lower, with the group bins removed by character averaging

Let \({\cal G}=\prod_{q\mid R}{\cal E}_s(\mathbf F_q)\). For a genuine exact lag \((P,Q)\) let \(T_{P,Q}=(P+Q\bmod q)_{q\mid R}\in{\cal G}\), so the physical input is always a pair of actual edges. The group law is evaluated on their actual reductions, including doubling when applicable. For each \((t,T)\) put
\[
 U_{t,T}(z)=\sum_{\substack{a_P-a_Q=t,\ T_{P,Q}=T\\
                  N_c(P)-N_c(Q)\equiv z\;(\mathrm{mod}\ R)}}w_Pw_Q ,
 \qquad B_{t,T}=\sum_z U_{t,T}(z).
\]
By §1 this function is supported in a product of \(\le(1-c_0)q\)-sized sets, one per \(q\). The restriction of \(I-q^{-1}{\bf1}{\bf1}^{*}\) to a set of that size has smallest eigenvalue at least \(c_0\). Tensor this restricted projector through the actual CRT, apply finite Plancherel, then Cauchy on the support. For \(e_R(z)=\exp(2\pi i z/R)\) this gives
\[
 \frac1R\sum_{b\in(\mathbb Z/R)^\times}
      \left|\sum_z U_{t,T}(z)e_R(bz)\right|^2
 \ \ge\ c_0^j\|U_{t,T}\|_2^2
 \ \ge\ c_0^j B_{t,T}^2/R .
\]
Since \(|{\cal G}|=\prod_{q\mid R}(q+O(\sqrt q))=R n^{o(1)}\), another Cauchy over \(T\) gives a lower \(n^{-o(1)}E/R^2\) after summing over \(t,T\). In particular this is an all-factors-nonprincipal additive average, not a marginal statement about a single \(q\).

There is a useful exact unbinning on the **same physical product weights**. For each \(b\) the sum over \(t,T\) of the squares above is
\[
 \frac1{|{\cal G}|}\sum_{\nu\in\widehat{\cal G}}\;\sum_t
 \left|\sum_{a_P-a_Q=t}w_Pw_Q\,\nu(P)\nu(Q)
                 e_R(b(N_c(P)-N_c(Q)))\right|^2 .
\]
Here \(\nu(P)\) uses the complete actual residue edge. This follows by expanding either side and using the character indicator of \(T_{P,Q}=T_{P',Q'}\); it does not discard the rejected pairs on signed estimates. Hence some \(b\in(\mathbb Z/R)^\times\) and \(\nu\) give at least \(n^{-o(1)}E/R^2\) in an unbinned product integral of two actual unary-edge polynomials: the polynomial for \(P\) has factor \(\nu(P)e_R(bN_c(P))\), while that for \(Q\) has factor \(\nu(Q)e_R(-bN_c(Q))\) and the opposite score exponent. No nontrivial condition is forced on \(\nu\).

If \(E\ge n^\eta B_2^2\) and \(R<n^{\eta/2-\epsilon}\), the signed average can have genuine absolute deletions of total size \(L B_2^2\) removed afterward. These include \(t=0\), true shared matching edges, and equality of the **exact rational** Vieta \(\ell\)'s at fixed nonzero \(t\) after deleting the already paid direction norm cases. For \(t=0\) each exact binary score has multiplicity at most \(L\), so \(B_0\le L B_2\). Shared edges either leave an exact score alias or are the paired diagonal; bound the associated terms by bounded fibres of exact binary scores and Cauchy. For equality of Vieta labels, the [exact receiver](support-native-matching-vieta-sum.md) bounds the number of lags in any given genuine \((t,\ell)\) by \(L\) away from its exceptions. Cauchy per such fibre gives \(\sum_{t,\ell}B_{t,\ell}^2\le L\sum_{P,Q}w_P^2w_Q^2\). The already paid exceptional lags have bounded degree \(L\) on the physical matching, so their total product weight is \(\ll L B_2\) by Schur. Every exact \(t\) matching-lag graph has degree at most \(L\) by the binary score divisor bound, so \(\sup_t B_t\le L B_2\). This bounds their mixed energy cost \(\sum_t B_{t,\mathrm{bad}} B_t\ll L B_2^2\), absorbing products of subpower factors in \(L\). If one removes arbitrary selected terms instead, comparable absolute cost has to be separately proved. The product formula itself applies before these deletions.

## 3. Literal ordinary Vieta coordinate and the global raw-hash restriction

The group-sum cut jointly measures one **native** coordinate and one actual linear raw defect. It agrees with the literal rational \(\ell\) after reduction only on the live secant/tangent chart of the [Vieta note](support-native-matching-vieta-sum.md). It is not necessary for the group-character unbinning to suppose that chart is live. For a genuine literal version, use the near-full raw isolation from the [growing native mask](https://github.com/Su-long-ai/math/blob/68279cb55665e60879502162d3ed3d88c5bb05e7/notes/support-growing-small-prime-native-product.md). In this version every distinct actual lag has at least \(\epsilon_0\omega(D)\) factors where the primitive-direction gcd is a unit (otherwise its two head roots alias on a near-full product). On these factors the direction is nonvertical in the ordinary-sum coordinate: if the two ordered pairs had the same ordinary sum mod \(q\), their same unit score and that sum would determine their unordered pair via a quadratic, so role separation would force actual residue equality. Thus the secant chart is live there. A random \(j\)-factor subproduct, \(j\le\epsilon_0\omega(D)/2\), is entirely live for any one distinct lag with probability \(\exp(-O(\omega(D)))=n^{-o(1)}\), uniformly by the binomial ratio. Apply Jensen in \(R\) to \(\sum_t B_t(R)^2\) and freeze a real \(R\) retaining \(E n^{-o(1)}\) off \(t=0\). Formulae in §2 apply to its true lag-restricted stock. Character averaging removes the auxiliary \(T\) co-bin; it does **not** remove the early lag liveness restriction, so this literal variant need not be a product of four unrestricted unary polynomials.

On this literal chart \(P+Q=-\operatorname{Vieta}(P,Q)\) and \(\ell\) is invariant under negation. The map \(\ell\) of the native elliptic curve has degree two with fibres \(T,-T\) on the affine chart. Indeed \((x+y)(x^2-xy+y^2+\kappa)=s\) determines \(xy\) from \(x+y\ne0\); ordinary sum fixes the swapped unordered pair. Thus, given a true first lag, simultaneous prescription of native \(\ell\)-equality and a residue of the actual linear raw defect has only \(O(1)\) target ordered pairs of matching edges modulo each \(q\): first choose \(T'\in\{T,-T\}\), then use the bounded-degree map \(g_{T',c}\). This is a receiver even where a target phase is not Fourier-factorizable. With the matching raw bucket bound \(L(1+n/R)\) on the actual subproduct, fixing one target endpoint class and then reading the opposing exact score at lag \(t\) leaves at most \(L(1+n/R)\) target physical lag choices. Symmetric Schur gives the corresponding energy bound \(L(1+n/R)B_2^2\) for a collision in a fixed prescribed raw-defect residue and \(\ell\)-co-bin (the reversed relation has the negated prescription). This is **not** at the scale \(E/R^2\) for small excess.

Finally use the [original early full-\(D\) linear hash](https://github.com/Su-long-ai/math/blob/fd402e170d3fe3c50c615c002a4dea4f482c4c6f/notes/original-matching-raw-defect-hash.md) on the same exact matching energy measure, with \(K=E/B_2^2\). Its full-\(D\) collision probability is \(\ll L/K\). In the original interval of choices of \(c\), the probability of meeting \(c=1\bmod q\) for some selected \(q\) is \(o(1)\); Markov in the original early hash construction still allows these additional exclusions. Positive \(T\)-equality on the literal lag-feasible stock retains at least \(R^{-1}n^{-o(1)}\) of the full exact energy. Conditioning on a positive subevent of probability \(p_0\) can increase the hash RMS collision probability by at most \(p_0^{-2}\). Thus this same positive Vieta co-bin stock has full-\(D\) hash collision probability \(\ll L R^2/K\). This is a **joint bound on the same four actual edges**, not an independence estimate. The hash statement is not an upper on the selected raw harmonic of §2, and the product character in §2 is not the old B09 signature.

## 4. Extra nonprincipal additive/Mellin phases without an extra modulus loss

In a fixed native \(T\)-bin the involution \(P\mapsto T-P\) exchanges the two actual roles *within the lag*. The number of fixed points is at most four. Thus any **symmetric** native lag function that takes values in \(\mathbf F_q\) or \(\mathbf F_q^\times\) misses a fixed positive proportion of that coordinate alphabet: it factors through at most \((q+O(\sqrt q))/2\) orbits. This applies also on a non-invariant filtered domain by bounding the number of its orbits in the entire elliptic curve. One concrete multiplicative coordinate is the literal gap-product
\[
       \Pi(P,Q)=(x_P-x_Q)(y_P-y_Q),
\]
and another is the literal primitive projective direction viewed on the unit chart as \(\lambda(P,Q)=(x_P-x_Q)/(y_P-y_Q)\). Both are symmetric on exchanging \(P,Q\). For the gap-product or direction chart, choose the live subproduct before the Fourier estimate to be made of those factors where the two actual head **scores** differ. On the common \(s\)-class the two actual tail scores then differ too, so both raw gaps are units, for nonpure as well as pure \(f\). The near-full original score-isolation implies at least \(\epsilon_0\omega(D)\) such factors per nontrivial lag, with the same small-subproduct averaging as in §3. This does not multiply two separate unknown gap-liveness probabilities.

Include finitely many such coordinates at the same time as the additive raw lag from §1. The joint support in the whole product of alphabets for each \(q\) still has size \(q+O(\sqrt q)\): it is an image of the **one** actual \(P\)-parameter once \(T\) is fixed. Restriction of the tensor of the one-coordinate centered projectors to the product of marginal supports has minimum eigenvalue \(\gg 1\), with constant depending on the number of coordinates. This remains true on its smaller joint support. In Cauchy the number of occupied joint values is therefore only \(R n^{o(1)}\), *not* \(R\) to the number of coordinates. Repeat §2 with the character groups of the indicated alphabets, normalized by their full sizes. This gives the same \(E R^{-2}n^{-o(1)}\) lower with one actual tuple of frequencies, nonprincipal in **every** coordinate and at **every** selected factor, and one group character to unbin the common \(T\). The new phase, e.g. \(\chi(\Pi(P,Q))\), is generally pair-dependent, not a unary-edge correction. This neither prescribes any fixed Mellin character such as Legendre nor gives a phase upper. The early gap-unit liveness mask remains after unbinning.

[Exact regression](../experiments/check_support_native_vieta_group_raw_primitive.js) checks an actual eight-root fixture with common nonzero \(t=-57293\), unit score class \(1\) at \(q=23\), same group sum \((11,5)\) in the standard Weierstrass coordinates, different exact Vieta labels \(-4570/223,-20077/619\) both reducing to \(22\), and nonzero raw defect equal to \(23\) for \(c=2\). It also checks native finite image supports and projector identities for the displayed pure and nonpure finite examples. Finite checks neither prove the uniform curve estimate nor produce an unbounded superquadratic-energy example.
