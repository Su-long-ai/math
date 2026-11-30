# A fifth-power extremal reduction to long primitive chords

This is an exact **reduction**, not a bound for the remaining long primitive collisions. It operates at the actual target \(M^\epsilon |A|^5\), at arbitrary density and without assuming near-\(|A|^6\) energy. It identifies cases that can be set aside in an extremal counterexample even when their separate absolute bounds miss the target.

For \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\ge1\), write \(T(f,A)\) for its full ordered eight-root scalar collision count for a cubic \(f\). Constants and nonzero rational scaling of the scores do not change \(T\). Work with either affine-closed family
\[
 \mathcal F_3=\{x^3+b x^2+c x:b,c\in\mathbb Q\},\qquad
 \mathcal F_{\rm cube}=\{(x+b)^3:b\in\mathbb Q\},
\]
modulo constants. Both are preserved under rational affine root changes followed by leading-coefficient normalization, and the second contains the pure cube. Fix \(\epsilon>0\) and put
\[
 \mathcal R_\epsilon(M)=
 \max_{\substack{1\le L\le M,\ A\subset[1,L],\ A\ne\varnothing\\ f\in\mathcal F}}
 \frac{T(f,A)}{L^\epsilon |A|^5}.
 \tag{1}
\]
The maximum exists since for each finite \(A\) there are only finitely many integer collision counts. If it is unbounded, take record heights and maximizing inputs \(M,A,f\) at those heights, with \(T=T(f,A)=\mathcal R_\epsilon(M)M^\epsilon n^5\) and \(M\to\infty\).

For every fixed \(0<\kappa<1\), in such maximizing inputs the following contributions are \(o(T)\). Write the four actual signed chord values as \(v_i=f(x_i)-f(y_i)\), oriented so \(v_1+\cdots+v_4=0\). Use a primitive integral scale for gcds and the monic scale for scalar intervals.

1. **A short ordinary gap or a fixed narrow ordinary gap band:** for any two of the eight actual roots, regardless of their original signs, an ordinary gap of magnitude at most \(M^{1-\kappa}\), or a gap in any one prescribed interval of that width on the signed length axis. Bounded unions are allowed.
2. **Two nonzero scores with a large shared exact scalar divisor:** any \(\gcd(|v_i|,|v_j|)\ge M^\kappa\) after making the integer cubic primitive in its nonconstant coefficients. There is no derivative or prime-size condition.
3. **A fixed scalar band of width \(M^{3-\kappa}\), or two nearby scores:** any individual signed score or any actual two-chord subtotal \(v_i+v_j\) in a prescribed interval of this width, with arbitrary center. Also any two signed scores with \(|v_i-v_j|\le M^{3-\kappa}\). Thus both like-signed near-equality and opposite-signed near-cancellation can be removed.

Thus in this reduction all actual ordinary chord lengths and absolute monic scores are long, any two primitive integer scores have only small gcd in the fixed-threshold sense above, and like-signed scores can be taken separated. No final estimate on this long primitive part is asserted.

## 1. Uniform coefficient heights

For a fixed actual equality, let \(h_j=\sum_{i=1}^4 x_i^j-\sum_{i=1}^4 y_i^j\), of height \(O(M^j)\). Its constraint in \(\mathcal F_3\) is \(b h_2+c h_1=-h_3\). All actual equalities form a consistent system in two variables. At rank two, two independent rows and Cramer's rule give a solution of polynomial rational height. At rank one set one free parameter to zero and solve the one independent equation; at rank zero take \(b=c=0\). In each case every original equality is preserved. For a maximizing input the new polynomial cannot add any ordered collisions, since the count for that \(A\) was already maximal in the family. Thus we can make this normalization without altering the tuple set. Clearing denominators, dropping the constant, and dividing by the gcd of the remaining coefficients gives a primitive integral cubic \(F\) of absolute polynomial coefficient and scalar-value height.

For \(\mathcal F_{\rm cube}\), an equality instead imposes \(h_3+3b h_2+3b^2 h_1=0\). If all these polynomials are zero take \(b=0\). Otherwise an actual rational \(b\) is a root of one nonzero polynomial of degree at most two and polynomial height, so has polynomial height by the rational-root theorem after removing a possible zero factor. Clearing the denominator in \((x+b)^3\) and taking the primitive integral part gives the same conclusion. This is a separate affine-cube reduction, not an assumption that the family of pure cubes alone is translation-stable.

The final complement estimate needed to exploit (1) must be **uniform** in the chosen polynomial-height family. Fixed-coefficient statements with arbitrary coefficient-dependent constants at the drifting polynomials do not automatically suffice.

## 2. Local height gain and ordinary length bands

If \(B\subseteq A\) is in an arithmetic progression with index diameter at most \(H\), relabel its indices in \([1,H+1]\). Its new cubic remains in the family after normalization. Thus
\[
 T(f,B)\le\mathcal R_\epsilon(M)(H+1)^\epsilon |B|^5
\]
when \(H+1\le M\); a rounding exception may use ambient \(M\). All Fourier sums can still use the original integral representative \(F\), since this relation concerns exact equalities. Write \(F_B(\alpha)=\sum_{x\in B}e(\alpha F(x))\).

Divide the roots into intervals \(B_i\) of length \(H\). After enlarging a chord selection to full permitted rectangles between these bins, write its phase as \(G_D=\sum_{D_{ij}=1}F_{B_i}\overline{F_{B_j}}\). Then
\[
 |G_D(\alpha)|\le\|D\|_{2\to2}\sum_i |F_{B_i}(\alpha)|^2,\qquad
 \|G_D\|_4\ll \|D\|T^{1/4}(H/M)^{\epsilon/4}.
 \tag{2}
\]
Use Minkowski, the local comparison, and \(\sum |B_i|^{5/4}\le n^{5/4}\). For the original subfamily its fourth power is no larger: its coefficients are nonnegative and the enlargement only adds tuples. A signed length band of width \(H\), including a displaced one, gives a bounded-degree graph. This also holds when the two marked roots have the same sign in the actual eight-variable equation: omit the conjugation in the pair phase, and its absolute-value operator bound is identical. Pair with the remaining six signed one-root phases by Hölder to prove item 1. Also, all collisions using one root in any bounded union of short intervals of width \(H\) can be bounded with the relative gain \((H/M)^{\epsilon/8}\): apply the local \(\|F_B\|_8\) bound to that one root, and Hölder with the seven unrestricted roots.

## 3. All shared vertical divisors, including critical primes

**Coarse root lemma.** For a primitive integral cubic \(F\) and any \(\gamma\bmod g\), the solutions to \(F(x)\equiv\gamma\bmod g\) lie in at most \(3^{\omega(g)}\) progressions of pitch
\[
 Q(g)=\prod_{p^e\parallel g}p^{\lceil e/3\rceil}\ge g^{1/3}.
 \tag{3}
\]
For \(p^e\parallel g\), put \(j=\lceil e/3\rceil\). Four roots in distinct classes modulo \(p^j\) would interpolate \(F(X)-\gamma\) by the Lagrange formula with each denominator a product of three differences of valuation at most \(j-1\). Their total valuation is strictly less than \(e\). Each interpolated value is divisible by \(p^e\), so all coefficients of each interpolating term are divisible by \(p\) in the \(p\)-integral rational sense. This contradicts primitivity. CRT proves (3), including primes dividing the leading coefficient and wholly singular reductions. [Finite exact tests](../experiments/extremal_coarse_root_checks.py) independently exercise the local statement.

Let \(U_g\) be the phase of actual nonzero chords with \(g\mid F(x)-F(y)\), and \(W_g\) their number. Group the roots by \(\gamma=F(x)\bmod g\). At any \(\gamma\), the local height comparison and Minkowski over the \(3^{\omega(g)}\) progressions give a bound
\[
 \|F_{A_\gamma}\|_8^8
 \ll_{\epsilon,\eta} M^\eta\, \mathcal R_\epsilon(M) M^\epsilon
         \min(M,Q(g))^{-\epsilon}|A_\gamma|^5 .
\]
Use index height \(O(1+M/Q)\); the number of progressions is subpower since actual nonzero scores constrain \(g\) to polynomial height. Omit groups giving no nonzero chords, and subtract the zero coefficient in the others. Every fixed scalar value has at most three actual roots, so an active group contributes \(\gg |A_\gamma|^2\) nonzero ordered chords, including bounded-size groups. Consequently \((\sum |A_\gamma|^{5/4})^4\le n^3\sum |A_\gamma|^2\) gives
\[
 \|U_g\|_4^4\ll_{\epsilon,\eta} M^\eta(T/n^2)
                          \min(M,Q(g))^{-\epsilon}W_g . \tag{4}
\]
The divisor bound gives \(\sum_g W_g\ll M^\eta n^2\). At a nonzero score \(t\), the coefficient of \(U_g^2\) is supported on \(g\mid t\), so summing by Cauchy costs only a subpower factor at that label. Its zero coefficient summed over \(g\) is \(O(M^\eta n^2)\), since a fixed nonzero individual score has divisor-many lifts (the true gap divides it and determines a quadratic in the first root). From (4), for \(1\le G\le M^3\) we obtain
\[
 \left\|\sum_{g\ge G}U_g^2\right\|_2^2
 \ll_{\epsilon,\eta} M^\eta\left(TG^{-\epsilon/3}+n^4\right). \tag{5}
\]
Cauchy against the other two chords and the finite choice of slots proves item 2: take \(G=M^\kappa\), make \(\eta\) small against \(\epsilon\kappa\), and use \(T\ge M^\epsilon n^5\) at the records under consideration. Chords of zero score independently cost \(O(M^\eta n^5)\), by choosing a zero pair in \(O(n)\) ways, two other chords freely, and solving the remaining nonzero score by divisors. More zero slots are cheaper.

## 4. True scalar bands and nearby signed scores with a moving center

Let \(W=M^{3-\kappa}\) in monic units. Remove roots within distance \(M^{1-\kappa/4}\) of the real parts of the two complex roots \(r_1,r_2\) of \(f'\), at \(o(T)\) by the one-root version of §2. For the remaining roots \(|f'(x)|=3|(x-r_1)(x-r_2)|\gg M^{2-\kappa/2}\). Partition the line into connected monotone pieces of each dyadic derivative size \(D\le |f'|<2D\), separately on either sign of \(f'\). There are \(O(\log M)\) pieces, since the normalized coefficients have polynomial height and the derivative is quadratic. For a piece of size \(D\) choose root bins of width about \(H_D=1+W/D\le C M^{1-\kappa/2}\); when \(W/D<1\), use single integer root bins. For two given pieces, a score band of width \(W\), wherever centered, gives a bounded-degree graph between the bin systems: on nonsingleton bins scores vary by \(O(W)\) and successive full bins advance by \(\gg W\), whereas singleton scores at derivative scale \(D>W\) have spacing \(\gg W\). End bins affect only constants.

For a fixed pair of pieces partition its monic score axis into \(I_j=[jW,(j+1)W)\), and let \(G_j\) be the true signed chord phase in that bin. Write \(W_j^*=\sum_{(s,t)\ {\rm edges}} |B_s||B_t|\) for the mass of the allowed bin-rectangle enlargement. A single rectangle can meet only \(O(1)\) score bins, so \(\sum_j W_j^*\ll n^2\). At a rectangle with populations \(u,v\), Hölder bounds its Fourier fourth norm by
\[
 [\mathcal R_\epsilon(M)(\max H_D)^\epsilon]^{1/4}(uv)^{5/8}.
\]
On the bounded-degree graph \(\sum\sqrt{uv}\ll n\), so Hölder across its edges yields
\[
 \|G_j\|_4^4\ll \mathcal R_\epsilon(M)(\max H_D)^\epsilon n^3 W_j^*,
 \qquad
 \sum_j\|G_j\|_4^4\ll T M^{-\epsilon\kappa/2}. \tag{6}
\]
The finite \(\log M\) loss for pieces is harmless. In particular a single prescribed score bin (or an interval overlapping a bounded number of them) costs \(o(T)\) by mixed Hölder. As in §2, the choice to conjugate the two pair factors in the actual phase sum does not change the rectangle bounds: even if the band is imposed on an auxiliary signed sum or difference, and even when the marked roots have the same sign in the original equality, a fixed band costs \(o(T)\). Thus all eight individual monic scores can also be assumed pairwise separated by \(W\). The phase frequencies are those of the primitive integral representative, so the monic score bins are multiplied by its leading coefficient when using Parseval.

For **two** signed scores within \(W\) of each other, the bins \(j,k\) satisfy \(|j-k|\le2\). The phases \(G_jG'_k\) have sum-score intervals with bounded overlap, since their centers advance with \(2jW\). Thus Parseval, Cauchy and (6) give squared second norm \(\ll T M^{-\epsilon\kappa/2}\) up to logarithms, which suffices by pairing against the other two chords. The same proof works for a block constrained by \(v_1=\lambda(v_1+v_2)+O(W)\) with fixed \(\lambda\ne0,1\): score-bin degrees are bounded and, at each output sum-score bin, at most \(O_\lambda(1)\) input bins occur. For arbitrary centers or near cancellation, the following stronger positive-kernel argument avoids this overlap issue altogether.

### Positive-kernel transfer for all extra linear score forms

Keep all original scalar equalities and let their signs be \(\varepsilon_i=\pm1\), four of each, for \(i=1,\ldots,8\). Fix any not-all-equal integers \(c_i\), not depending on the individual candidate tuple. We can discard at cost \(o(T)\) all tuples whose extra score form
\[
 L_c=\sum_i\varepsilon_i c_i F(x_i)
\]
lies in any prescribed interval of width \(W\) in monic units. In fact there is an absolute reduction of this marked count to the one-root or one-short-chord counts. The \(c_i\) may vary with \(M\) or with the entire input; only the number of separate constraints to be discarded at once costs a union factor.

Use the real, even, nonnegative Fejér kernel \(K_L\) with \(\widehat K_L(t)=(1-|t|/L)_+\). Take \(L\) a fixed large multiple of the interval width in integral score units, and an integer \(b\) near its center. Then \(\widehat K_L(t-b)\ge1/2\) throughout the interval. With \(f_1(\alpha)=\sum_{x\in A}e(\alpha F(x))\), two integrations give the marked count bounded by
\[
 2\left|\iint K_L(\beta)e(-b\beta)
       \prod_i f_1(\alpha+c_i\beta)^{[\varepsilon_i]}\,d\alpha\,d\beta\right|
 \le 2\iint K_L(\beta)\prod_i |f_1(\alpha+c_i\beta)|\,d\alpha\,d\beta .
 \tag{7}
\]
Here \(z^{[+1]}=z\), \(z^{[-1]}=\overline z\). The first integral before absolute values is a nonnegative weighted count by orthogonality; only after that do we drop the modulation and the conjugations.

Group equal \(c_i\)'s with multiplicities \(m_c\), so \(\sum_c m_c=8\). If some multiplicity is seven, subtract the corresponding constant multiple of the original equality. The form then reduces to one actual root score times a nonzero integer, so that root is in a scalar interval of width at most \(W\). Outside the critical-root neighborhoods used above this lies in boundedly many physical intervals of width \(O(M^{1-\kappa/2})\) by monotonicity, and the one-root estimate from §2 applies.

Otherwise \(0\le m_c\le6\) for every \(c\). The polytope defined by \(0\le m_c\le6\), \(\sum_c m_c=8\) has vertices consisting of one entry 6, one distinct entry 2, all others zero. To see this, a point with two coordinates strictly between their bounds is not a vertex, by transferring a small amount between them. The sum condition then determines the one remaining interior coordinate. Thus by weighted arithmetic–geometric mean the product in (7) is bounded by a convex combination of
\[
 |f_1(\alpha+c\beta)|^6 |f_1(\alpha+d\beta)|^2,\qquad c\ne d .
\]
For one such term translate \(\alpha\) by \(c\beta\). The remaining integral has the exact nonnegative expansion of the full eighth count with an auxiliary weight \(\widehat K_L((d-c)t)\) on the score \(t\) of one actual chord: the \(6\) and \(2\) powers are even, and both integrations are exact. Its weight is zero unless \(|t|\le L/|d-c|\le L\), and is always at most one. It is therefore bounded by the single small-chord count proved above. This gives the asserted \(o(T)\) bound for (7), even for large integer coefficients. The all-equal case is deliberately excluded: there the original equality gives \(L_c=0\) identically.

In particular one can assign the same coefficient to the two endpoints of each selected oriented chord. The transfer then removes any prescribed narrow band of any nonconstant linear combination of those four chord scores, including every one- or two-chord subtotal, any pair difference, and the opposite-signed near-cancellation case. All proper nonempty subtotals and absolute pair-score separations can thus be taken macroscopic up to an arbitrarily small power. The proof applies to each prescribed form separately and is not an estimate after a polynomial-size list of forms, or after adapting the coefficients to every individual tuple.

For a fixed cubic there is also an **absolute mixed budget**, not using maximization. The [one-short-side scalar band estimate](one-short-side-cofactor-and-score-bands.md#2-two-slope-sensitive-global-band-bounds) and the localized ordinary foliation give the fourth power of the Fourier norm of all chords with \(|F(x)-F(y)|\le L\) as
\[
 O_{F,\eta}\bigl(M^\eta n^4(1+L^{1/3})\bigr).
\]
Indeed, at a dyadic radial scale \(R\) use the smaller of \(1+L/R^2\) from the band estimate and \(1+R\) from placing both roots in the radial interval; their minimum is always \(O(1+L^{1/3})\). Logarithmic summation is harmless. In the one-outlier case the cubic sublevel set with arbitrary center also lies in at most three intervals of length \(O_F(1+L^{1/3})\), by factoring the cubic over \(\mathbb C\) and taking the nearest root's real part. Thus (7) and Hölder give the corresponding mixed estimates with \(T^{3/4}\) for a chord and \(T^{7/8}\) for one root. By Young both have absorption budget \(O_{F,\eta}(M^\eta n^4(1+L^{1/3}))\); in particular widths \(L\ll n^3\) are removable at the target scale. This is not an absolute upper bound for the marked contribution by itself. Compare the [direct square mean for fixed subtotal intervals](fixed-score-interval-square-mean.md), which has no dependence on \(T\).

## 5. The public exclusions can be imposed uniformly here

In an extremal argument coefficients can drift with \(M\), so the fixed-polynomial tail trimming in the [public-cut equivalence](exact-cubic-cut-and-complement.md) must not be used without verification. In fact its basic discarded families cost \(O_\eta(M^\eta n^5)\) **uniformly** for these polynomial-height primitive integer cubics, without a same-sign depressed tail. This makes them \(o(T)\) at our records.

* Any two roots across the original signs with the **same scalar value** may be canceled at cost \(O(n)\) choices (a cubic has at most three preimages per value), times the sixth moment \(O(M^\eta n^4)\) from the fourth moment and the supremum \(n\). The fourth moment follows uniformly from the binary difference divisor bound, including the \(O(n)\) zero-valued differences. With this cancellation removed, a same-sign repeated root is a real identification: fix five independent roots after merging the repeated pair, leaving a nonzero opposite-sign score difference with divisor-many completions. The same argument permits removing even distinct roots with the same scalar value on one sign, by giving one of the roots and using at most three choices for its score-twin.
* An equal marked ordinary pair sum, or pair sum of squares, is handled by the same actual anchoring as in the fixed-polynomial proof. The unmarked opposite pair has nonzero score difference now. Nonzero sums of two squares are uniform divisor fibres, and here the original actual roots lie in \([1,M]\).
* For a triple of original roots with prescribed ordinary and scalar sums, after integral depression the ordinary and pure cubic sums are prescribed. A nonzero product of the three pair sums gives divisor-many lifts. The zero-product triples have total mass \(O(n^2)\): one of three actual pairs has prescribed ordinary sum, hence \(O(n)\) such pairs, and the third is free. Their fibre over the two labels is \(O(n)\), because a vanishing depressed pair sum fixes the third root from the total ordinary sum. Thus the **actual square mean** over the two labels is \(O(M^\eta n^3)\) whether or not some depressed roots have opposite signs. For any one fixed whole ordinary defect, including zero, fixing one actual singleton per side makes the two triple labels differ by a known translate. Cauchy on the labels and summing the \(n^2\) singletons gives \(O(M^\eta n^5)\).
* For the distinguished first triple representable by \(F(z)\) at any integer \(1\le z\le M\), choose the first two actual roots. If their scalar scores sum to zero there are \(O(n)\) choices of this pair and the third is free, so its total mass is \(O(n^2)\). Otherwise \(F(z)-F(x_3)=F(x_1)+F(x_2)\ne0\) gives divisor-many \(x_3\)'s, whether or not \(z\) belongs to \(A\). Thus the whole first triple mass is \(O(M^\eta n^2)\). Choose three of the four negative roots and complete the remaining opposite pair by its nonzero difference as before.

Finally \(T\ll M^\eta n^6\) uniformly by the fourth moment and the supremum, so record inputs with \(T\ge M^\epsilon n^5\) also have \(n\gg M^{\epsilon-\eta}\). These facts let a uniform estimate for the **public-predicate long primitive complement** suffice in the extremal reduction. They do not themselves prove that complement.
