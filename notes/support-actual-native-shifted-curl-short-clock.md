# Uniform shifted physical curls give a short one-clock two-shore bound at one true native prime

**The unrestricted scalar eighth moment is open.** Keep exactly the original regular physical two-shore graph of [the shallow exact fourth trace](https://github.com/Su-long-ai/math/blob/6ec5ac7707c4719955c54776ea8eab1f09260ef0/checkpoints/original-native-shallow-relative-pole-and-fourth-moment.md), at its actual fixed superlinear native prime \(p\mid t\), on each actual \(D=(C,G\bmod Qp)\) box. Use its same unary cuts, true ordinary two score cubics and signed-injective palette. Both numerical ports are the same physical \(h=H'\), \(i=I\ne0\), not a recut or deeper digit. Numerical \(h=0\) is allowed if the literal denominator is live. Select one primitive \(g\) at this prime and use the single original angle
\[
   A(E,F)=H'(E,F)/p+\operatorname{ind}_g(I(E,F))/(p-1) \pmod 1 .
\]
The new fact is a uniform \(O(m_D^3)\) price for **every prescribed pair of rectangle curls**, including nonidentity product curl. This supplies both a short interval mean fourth trace with an adaptive two-shore upper, and an absolute positive bound for angle forecasts permitted to place arbitrary offsets on the two actual shores.

## 1. Every shifted pair of curl labels, not just the exact identity

For physical rows \(E,E'\) with gap pairs \((j,r),(j',r')\) and physical columns \(F,F'\) with pairs \((k,s),(k',s')\), put \(\lambda=s/k,\lambda'=s'/k'\). Prescribe any additive curl \(h_0\in\mathbf F_p\) and multiplicative curl \(c_0\in\mathbf F_p^\times\) in the orientations
\[
  h_0=H'(E,F)-H'(E',F)+H'(E',F')-H'(E,F'),\quad
  c_0=\frac{I(E,F)I(E',F')}{I(E',F)I(E,F')}.
\]
All factors are numerical and live on the actual graph. The canonical product cancels its unilateral factors and gives
\[
       c_0=\frac{\mathcal T(\lambda)}{\mathcal T(\lambda')},
          \qquad \mathcal T(z)=\frac{j-rz}{j'-r'z}.                 \tag{1}
\]
When \(jr'\ne rj'\), \(\mathcal T\) is a Möbius bijection. Fix \(E,E'\) and one true column \(F\). Any resulting \(c_0\) prescribes **at most one** possible \(\lambda'\), not necessarily the original \(\lambda\); inadmissible rays give no targets. The additive curl then gives one prescribed value of \(H'(E,F')-H'(E',F')\). By the exact fixed-ray pole count from the cited theorem, each prescribed pair has at most 63 admissible actual \(F'\). This uses distinct actual sources at the unchanged prime and the real palette injection. It does not treat the absolute numerator as the literal \(H'\).

When the two source rays are equal, (1) is identically one on the live chart, so there are no completions for \(c_0\ne1\). For \(c_0=1\), transpose the two shores. The actual \(H'\) acquires a minus sign; the change of the literal \(I\) under that transposition is a product of source-only and target-only factors, which cancel on the rectangle. The second source in the transposed graph now has a prescribed ray (equal to the first source's original ray), so the same 63-count applies to the assigned additive curl, even if both sides are radial. Repeated physical source or target vertices contribute \(O(m_D^3)\) independently of values. There are \(O(m_D^3)\) initial triples in either orientation. Hence for **every** \(h_0,c_0\) the raw number of matching ordered physical rectangles is \(O(m_D^3)\). The known zero-curl case is included, but is insufficient on its own to pass to a finite short clock.

## 2. One ordinary clock on any prescribed finite interval

On the fixed true box put \(K_D(v)_{E,F}=b_{EF}e(v A(E,F))\), with \(|b_{EF}|\le1\) fixed before \(v\), including the actual old phase, all physical support restrictions and any predetermined numerical bracket. These factors need not be separable. Let \(v\) range over an arbitrary interval of \(H\) consecutive integers. A positive integer-time squared-sinc majorant, as in [the source-only common-clock estimate](https://github.com/Su-long-ai/math/blob/8005cc300fa6513baf8296463979147dac402eef/notes/support-original-cross-prime-angle-short-arc-price.md), retains only curls within \(O(1/H)\) of zero when the fourth trace is expanded. The trace is nonnegative at every integer, so completing with the positive weight is valid with arbitrary complex \(b\); after the completion bound the absolute value of each surviving coefficient product by one.

With \(D_p=p(p-1)\), a surviving net angle has numerator \(a\) modulo \(D_p\) in a window of \(O(1+D_p/H)\) integers. Each \(a\) determines the exact physical pair
\[
        h_0=-a\bmod p,\qquad c_0=g^a\bmod p
\]
by reducing the numerator \((p-1)h_0+p\operatorname{ind}_g(c_0)\) modulo \(p\) and \(p-1\). Both labels are thus fixed by the *same* numerator, with no assumption of independent Haar. Section 1 gives
\[
 \frac1H\sum_v\operatorname{tr}(K_D(v)K_D(v)^*)^2
             \ll (1+p^2/H)m_D^3.                                  \tag{2}
\]
This works on the original one-prime stock for the **same ordinary integer \(v\)** at every edge and every box, not one random choice per port. If every edge in one fixed box uses a common multiplier \(k_D\) and fixed offset in its ordinary exponent, with \(p\nmid k_D\), insert an extra factor \(\gcd(k_D,p-1)\) on the right: the wild equation is invertible, and a tame equation has that many solutions. The multiplier may be selected separately for each true box before the clock; choosing separate multipliers at arbitrary edges would generally break the cancellation of unilateral factors in (1), so no such generalization is asserted. A fixed edge-dependent starting phase can instead be absorbed into the frozen coefficients \(b_{EF}\).

For dyadic weights and the normalized total \(W\) from the cited original graph, write \(\mathcal S(v)\) for the sum over boxes of the supremum of the weighted matrix sum over **both** bounded separated gauges, chosen after \(v\). The product of the two vector norms is \(O(w_0^2m_D)\). Minkowski, the fourth Schatten inequality, \(\max m_D\le LR\), \(\sum_Dm_D\ll NU\) and \(W\gg NURw_0^2/L\) give
\[
 \left(\frac1H\sum_v|\mathcal S(v)|^4\right)^{1/4}
      \ll LW\left(\frac{1+P^2/H}{R}\right)^{1/4}.                    \tag{3}
\]
In particular at \(H=\lceil P^2 n^{-\theta/2}\rceil\) this is the original comparable \(LW/R^{1/4}\) scale with at most \(n^{\theta/8}\) extra loss. There is no conditioning on the nonprincipal index inside the proof: the full interval is used, and subsequent Markov/good-index selection must respect its own failure probability. Compared to the old threshold \(W/(LQ)\) on this *same* stock, there is room if \((1+P^2/H)Q^4\ll R n^{-c}\) for some \(c>0\). This comparison of upper scales does not transfer that old threshold to a new nonprincipal ordinary clock value.

## 3. Positive price of arbitrary two-sided angular offsets

In one original box choose arbitrary real numbers \(u_E,v_F\) on the two true shores, even fitted after viewing the whole box, but separated in this stated sense. Consider only edges on which
\[
                \|A(E,F)-u_E-v_F\|\le\Delta .
\]
There are \(O(m_D^{3/2}\sqrt{1+\Delta p^2}+m_D)\) such true edges. A source has degree \(d\) in this hit graph. If one target-ray class supplies at least \(d/2\) of its edges, keep those edges and assign the source to that ray. In a fixed ray group, any two distinct sources have at most \(O(1+\Delta p^2)\) common targets: the physical relative angle \(A(E,F)-A(E',F)\) lies within \(2\Delta\) of the fixed \(u_E-u_{E'}\). This window contains \(O(1+\Delta p^2)\) mesh values, each specifying the exact relative additive value, and each fixed-ray/fixed-additive fibre has the uniform 63 cap. The source and target groups over all dominant rays are disjoint on each shore. The ordinary Cauchy codegree estimate in each group and summation give \(O(m_D^{3/2}\sqrt{1+\Delta p^2}+m_D)\) original hit edges in this part, restoring the at most factor two of discarded edges.

At a source with no dominant target ray, at least \(d^2/2\) ordered pairs of its hit targets have different rays. Fix two such targets and transpose. Their different rays, the exact *relative* Mellin value (after the fixed transposition gauges), and (1) determine a unique possible ray of the unknown common source. The fixed relative additive value then reads at most 63 actual sources. The transposed additive sign and the fixed unary change of \(I\) translate or reflect the relative arc and do not change the number of mesh values; target-only transposition factors cancel in the relative ratio. Thus each such target pair has \(O(1+\Delta p^2)\) common hit sources. Summing over distinct-ray pairs, then using Cauchy in the source degrees, gives the same asserted bound. Degenerate arcs of size comparable to one admit the trivial total edge count, so wrap-around creates no issue.

Restore original positive edge weights and sum actual boxes: the normalized hit mass is at most \(L W\sqrt{(1+\Delta P^2)/R}\) (or the trivial total mass, if smaller). The real unary offsets need not be rational, polynomial-height or early in the raw prefixes. Nevertheless they are not arbitrary two-input angular forecasts. This is a *positive* count on explicitly identified arcs of the unmodified native angle, not a change of Fourier gauge based on an unseen row assignment. In particular it does not imply that the scalar excess produces any such two-sided phase concentration.

The [exact regression](../experiments/check_original_short_clock_shifted_curls.js) tests 2,671,706 rectangles on eleven finite pure/deformed score products, including 1,979,840 with both ray pairs nonidentical and 98,032 nonzero short numerators, and verifies a truly integral signed-injective four-row example with all 16 distinct roots at \(p=53,C=126\). Its physical \((h_0,c_0)=(30,33)\), \(\operatorname{ind}_2(33)=23\), and the native signed clock numerator is \(23\ne0\bmod 2756\). Thus nonzero short curls really do enter a finite clock and cannot simply be dropped by the old exact Haar argument. No finite example proves excess or any signed lower.

## 4. Actual assigned steps can vary by edge at the same real native prime

The inputs of [the actual frozen-secondary progression](https://github.com/Su-long-ai/math/blob/19454dc5f248cba645d39fd9aafb484fb046eed8/checkpoints/original-lag-wide-primitive-base-and-frozen-secondary-angular-windows.md) can have genuine edge-dependent \(v_0(e),k_e,g_e\), with \(1\le k_e\le K_0<p\) and \(g_e\) in a fixed dictionary of size \(L\). The single integer \(v\) is still shared, as the parameter in \(v_0(e)+k_e v\). One may take \(k_e\) to be the true order-lcm of a genuinely supplied moderate secondary subpacket, so that those secondary phases stay fixed in each physical summand as \(v\) changes. They and \(e(v_0(e)A_e)\) belong inside the frozen weights. Select one such assignment per edge before averaging; no duplication of a record is used.

Partition one original box by the pair \((k_e,g_e)\) for analysis only. In a part of \(e_{k,g}\) actual edges and \(m_D\) available vertices, the shifted geometric proof of §1 improves from \(O(m_D^3)\) to \(O(m_D e_{k,g})\): among the three exposed vertices an edge was already required, so choose one actual edge of the part, then the third vertex. In the radial case transpose and make that same charge; repeated vertices have at most \(\sum \mathrm{degree}^2\le m_D e_{k,g}\) possibilities. Curls mixing two different parts need **not** satisfy the same identity and are not counted by this lemma. For a single part use (2) with this improved count and the \(\gcd(k,p-1)\) toll for the multiplier. Then
\[
 \sum_{k,g}(\gcd(k,p-1)e_{k,g})^{1/4}
       \le \left(\sum_{k,g}\gcd(k,p-1)^{1/3}\right)^{3/4}
                     \left(\sum_{k,g} e_{k,g}\right)^{1/4}
       \ll L K_0^{3/4} e_D^{1/4}.
\]
The last step uses \(\sum_{k\le K_0}\gcd(k,p-1)\le K_0\tau(p-1)\) and the fixed subpower dictionary size. Minkowski is applied after the separate trace bounds, so no original physical signal is discarded by thinning to a single step or base. Include the vector norms and use \(m_D^{5/4}e_D^{1/4}\le m_D^{7/4}\) per box. The resulting separated two-shore upper on this same actual fixed-prime stock is
\[
             LW\left(\frac{K_0^3(1+P^2/H)}{R}\right)^{1/4}.          \tag{4}
\]
In particular if \(K_0\le n^{2\nu}\) and \(H=\lceil P^2n^{-\theta/2}\rceil\), it is smaller by a power than an already validated \(W/(LQ)\) on this stock when \(6\nu+\theta/2+4\log_n Q<\log_n R\) with a fixed margin. This is an actual short-\(v\) frozen-data bound with separated gauges adapted after \(v\), **not** a common ordinary exponent on every edge, and not a proof that the old signed floor recurs at any nonprincipal \(v\).
