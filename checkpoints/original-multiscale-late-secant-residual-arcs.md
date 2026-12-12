# A multiscale short-residue cut after five genuine secant anchors

**Proved conditional receiver, not a new supplier. The unconditional eighth-moment conjecture is OPEN.** The measured quantity is a short residue of an actual affine-lower-term quadratic after reading four real source roots and one real target root. It is not the rational projective return itself, nor a bound on signed detuning.

Use fixed integral depressed coordinates \(f(X)=X^3+bX\), as in the [true late-target sections](https://github.com/Su-long-ai/math/blob/ed89b6daf26155f8de1a09dcbf570207676c8781/notes/support-astra63-late-target-secant-surfaces.md). Fixed changes of scale, height and coefficients cause no problem. Let \(A\) contain \(n\) actual roots and \(T=\sum_z r_4(z)^2\) be the mass of genuinely exact ordered octets. In a fixed orientation expose the whole source \(P\) and one true target \(w\). Write \(Y\) for the three remaining target roots and
\[
 v_{P,w}(Y)=(1,Y_1,Y_2,Y_3,U_P(Y)),\qquad U_P(Y)=\sum_{j\le3}P_jY_j^2.
\]
All five integer features are uniformly bounded by \(M^B\) for a fixed \(B\), enlarging \(B\) to absorb fixed constants. The allowed shifted quadratic top in that late-section result is equally permissible after clearing its fixed rational denominator, with this same feature-height premise. So is the genuine tangent with just two features \(1,\sum(3P_i^2+b)Y_i\) and an arbitrary **constant** lower term; allowing arbitrary linear terms in that case could cancel the prescribed top. Use the stated proper gates in each case; counts here are on the original stock with those gates enforced. The unshifted discarded genuine gates cost \(O_{f,\epsilon}(M^\epsilon n^5)\).

For \(0<\gamma<h\), \(h\) a fixed positive integer, a prime \(p\) may select for **each** actual \(P,w\) a row
\[
 aU_P(Y)+b\cdot(1,Y_1,Y_2,Y_3)\pmod{p^h},\qquad p\nmid a .
\]
All coefficients and the center are arbitrary and may change with \(P,w,p\). It catches \(Y\) if its residue lies in an interval of \(O(p^{h-\gamma})\) consecutive residues. Subtract the center using the constant feature, and take the corresponding small integer representative \(R_p(Y)\) on the caught targets. This does not prescribe either a source score or a lower-term coherence between different primes.

## 1. Statement

Fix \(\kappa,\delta,\alpha_0>0\) and suppose \(n\ge M^\kappa\), \(T\ge n^{5+\delta}\). For every \(c>0\) there is a fixed finite list
\[
 P_i=M^{\alpha_i},\qquad \alpha_i=2^{-i}\alpha_0,\qquad 0\le i<s
\]
such that on at least one of its prime dyads \([P_i,2P_i]\), the mean caught fraction of the *original* \(T\) is at most \(c\) for large \(M\), even with the adaptations above. There is a separate covering variant: for a sufficiently small fixed \(\tau>0\), one cannot have, at every scale, \(k_i=\lceil(5B+2)/(h\alpha_i)\rceil\) primes such that at each such prime every true proper fibre is covered by at most \(p^\tau\) such arcs, with a separately chosen unit top coefficient for each arc. The number of scales for this variant does not depend on \(c\).

The proof isolates an intermediate result useful also on one dyad: given a common true edge set \(E\) all caught on each of \(k_i\) prescribed primes at each selected scale \(i\in I\), one can keep for each \(P,w\) one exact rational affine section, retaining
\[
 |E|M^{-(h-\gamma)(10\alpha_0+20B/\gamma)/|I|-o(1)}
 \tag{1}
\]
edges. In particular at one dyad \([M^\alpha,2M^\alpha]\) the loss is at most \(M^{-(h-\gamma)(5\alpha+10B/\gamma)-o(1)}\). This is useful when the allowed residue width is much smaller than its modulus. The exact-measure rational/projective transfers from the late-target note remain sharper for genuinely small exact menus.

## 2. Determinant lift for a fixed late fibre

Fix \(P,w\) and its nonempty set of \(Y\)'s in \(E\). Make five feature rows, one for each component of \(v_{P,w}\), across these targets. Retain a rational basis of \(r_0\le5\) of the feature rows and a nonzero \(r_0\)-square integer minor \(D_0\). By Cramer's rule, each feature row, after multiplication by the same \(D_0\), is an **integer** combination of the retained feature rows on these columns. No prime-to-\(D_0\) assumption is needed below.

Starting with this basis, scan the scales in decreasing order, adding a small integer residue row \(R_p\) only when it increases the rational rank. Write \(b_i\) for the number added at scale \(i\). Take a nonzero square minor \(D\) on the resulting independent rows. For any retained \(p\), its congruence expresses \(D_0R_p\) as an integer combination of the initial rows modulo \(p^h\). Replace just the \(p\) row in \(D\) by \(D_0R_p\) minus the corresponding integer linear combination. Even if \(p\mid D_0\), this proves \(p^h\mid D_0D\). Consequently, for **distinct** primes,
\[
 \prod_{p\ {\rm retained}} p^h
 \le |D_0D|
 \ll M^{2Br_0} \prod_{p\ {\rm retained}} p^{h-\gamma}.
\]
The constant may depend on the fixed total number of selected rows and the arc width constant. In particular
\[
 \gamma\sum_{i\in I}\alpha_i b_i\le 10B+o(1).
\]
If \(r_i\) is the rank of only the small residue rows from scale \(i\), then \(r_i\le r_0+\sum_{j\in I,\,j\le i}b_j\). The dyadic geometric tail gives
\[
 \sum_{i\in I}\alpha_i r_i\le 10\alpha_0+20B/\gamma+o(1).
 \tag{2}
\]
For a single scale the sharper bound \(\alpha r_i\le 5\alpha+10B/\gamma+o(1)\) follows directly.

At a scale minimizing \(\alpha_i r_i\), partition this fixed true fibre by the values of all the residue rows on that scale. It is enough to specify \(r_i\) independent entries, so the number of classes is at most \(M^{\alpha_i(h-\gamma)r_i+o(1)}\). Each class belongs to a single **true** rational affine section with the prescribed top. Indeed, otherwise the rational span of its feature evaluation vectors contains \(e_5\), the fifth coordinate vector. Choose a basis of \(j\le5\) such vectors. Projection to the first four coordinates has rank \(<j\). A fixed nonzero \(j\)-minor of their evaluation matrix therefore uses the last column and vanishes when that column is replaced by any earlier column. On a residue-value class, at each of the \(k_i\) chosen primes the last column is a modular linear combination of the others because \(a\) is a unit and the residue value is constant. The fixed nonzero minor is divisible by the product of all the \(p^h\)'s at that scale. Its height is \(O(M^{5B})\), whereas the modulus product exceeds \(M^{5B+1}\). This is impossible. Thus the span has an annihilator whose last coefficient is nonzero. Divide by it to obtain the actual rational lower term.

Keep a biggest class at this scale of this \(P,w\). Crucially \(P,w\) may use different minimizing scales and classes, because the true late-section receiver is uniform under precisely this adaptation. The selected lower term is fixed before observing the three remaining targets of an accepted edge. Sum over \(P,w\) to obtain (1).

## 3. Supply the common stock under the hypothesis, not from the moment

Assume a mean caught fraction \(>c\) at each scale. For an actual ordered edge, let its membership frequency be the fraction of primes at a scale catching it. By averaging, the set of edges with frequency at least \(c/2\) has original mass at least \(c/2\) at each scale. Thus a positive fraction of actual edges are good on at least \(cs/4\) scales; pigeonhole their finite patterns to get one such \(I\) and a common positive fraction. For each \(i\in I\), choose \(k_i\) distinct primes uniformly without replacement. Every edge in this common fraction survives all selections with probability at least \(\prod_{i\in I}(c/4)^{k_i}\), for sufficiently large \(M\). Thus some selection has \(|E|\gg_{c,s,k_i}T\). At no step have the genuine \(P,w,Y\) or score been altered. Applying (1) to this \(E\) with \(s\) large enough gives an exact receiver with
\[
 |E_{\rm kept}|\gg T\,M^{-\kappa\delta/4-o(1)}.
\]
The real late-section price is \(O_{f,\epsilon}(M^\epsilon n^{5/2}\sqrt{T})\), which divided by \(T\) is at most \(O_{f,\epsilon}(M^{\epsilon-\kappa\delta/2})\), a contradiction for small \(\epsilon\).

For the covering variant, choose the \(k_i\) distinct primes at each scale. Successively take the most populated arc **separately in each fixed \(P,w\) fibre of the retained stock**. This loses at most a factor \(\prod p^\tau=M^{\tau\sum_i k_i\alpha_i+o(1)}\). The proper stock in the unshifted case had mass \((1-o(1))T\), and the same proof applies to any gated case where that initial stock carries a fixed positive fraction. Choose \(s\) so the exponent in (1) is \(<\kappa\delta/8\), and then \(\tau\) so this additional cost is \(<\kappa\delta/8\). For one dyad with mean \(\eta\), \(K\) primes, and \(\eta K\ge 4k\), the same distinct-prime draw on the edges of frequency at least \(\eta/2\) produces common mass \(\gg_k \eta^{k+1}T\); use the sharper one-dyad loss stated in §1.

## 4. Limit of the connection

The short residue in this proof is an additive reading of the original integer features. Even when a true return is a rational quotient \(u/v\) and \(v\) is a unit, an interval in \(u/v\bmod p^h\) does **not** imply a short interval for \(u-cv\bmod p^h\); variable multiplication by the unseen denominator does not preserve its arc. Likewise the true chord-product address by itself does not constrain the original target residues along these gated quadratics. If a fixed-depth or many-scale supply of the actual additive readings can be derived from the same original excess, (1) and the true receiver give a fifth-scale contradiction. Neither such supply nor control of a lone central signed winner is proved here.

The finite exact check in [the exact regression](../experiments/astra63_adjacent_rational_secant_fibre.py) uses positive genuine cubic quadruples from \(1^3+12^3=9^3+10^3\) and the three two-cube representations of \(87539319\), includes a bad-pivot congruence and a false exact rational alias in a small prime, and checks the independent-row determinant on varying short representatives. It is not evidence for automatic arc supply.
