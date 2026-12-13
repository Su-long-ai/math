# Critical \(p^4\) modular near-sixth with a below-fifth true integer moment

**Pure cubes, asymptotic proof; this is a modular false positive, not a counterexample to the true eighth moment.** For arbitrarily large primes \(p\equiv2\bmod3\), there is a genuine root set \(A\subset[1,p^3]\cap\mathbb Z\), consisting of \(n\asymp p^{3/2}\) units with distinct residues modulo \(p^2\), such that
\[
                      D_8^{\mathrm{prop}}(p^4)\gg n^6,\qquad
                      T_8(A)\ll_\epsilon n^{5-1/129+\epsilon}.
\]
Here \(D_8\) is the normalized discrete moment, and “proper” forbids repetitions of actual roots within any of the eight positions. The integer height \(p^3\asymp n^2\) is critical, and \(p\asymp n^{2/3}\). This sharpens the short three-read endpoint in the analytic-upper line's [mixed-modulus support note](https://github.com/Su-long-ai/math/commit/21a84ef0) for \(q=p^4\) alone; that work independently checked the Weyl and optimized exponents below. Earlier [five-read proof](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md) used \(n\asymp p\) and a different height regime. We do not assert the same exponent for a growing independent mixed factor, or any low-fold property of the true score set.

## 1. Phase-arc sample with genuinely distinct second raw digits

Set \(q=p^4,\ W=p^3\). Choose an independent uniform unit \(c\bmod q\) and uniform offset \(b\bmod q\), and mark roots \(x\in[1,p^3]\) that are units and have \(cx^3+b\) in an arc of \(W\) residues. The cube map on units is bijective. Each root has probability \(p^{-1}\). For two distinct actual roots their difference of cubes has some valuation \(j<4\); after multiplying by \(c\) it is uniform on the corresponding layer. For \(j\le2\) at most \(O(W/p^j)\) values are compatible with simultaneous short marks; for \(j=3\) there are none. The independent offset then contributes another \(p^{-1}\); hence simultaneous mark probability \(O(p^{-2})\) uniformly.

Each nonzero raw residue class modulo \(p^2\) has \(p\) actual candidates, mean one mark and bounded second moment. Paley–Zygmund and the bounded total number of prefixes give an event of positive absolute probability with \(\gg p^2\) occupied distinct raw prefixes. Conditionally on each such phase, choose \(n=\lfloor c_0p^{3/2}\rfloor\) of those prefixes uniformly without replacement, and one marked root from each, arbitrarily or independently. For a prescribed tuple with distinct actual roots the conditional selection probability is at most \(O(p^{-4})\) if all eight roots are marked: if prefixes repeat it is zero; otherwise use the occupancy lower and eight-fold hypergeometric probability. Conditioning on the positive-probability phase event changes all unconditional expectation bounds by a fixed factor.

Affine-rotated scores of the actual retained set have at most \(4W\) possible four-sums, so \(D_8(q)\gg n^8/W\asymp p^9\asymp n^6\). The repeated-slot inequality from the earlier note is \(D_8-D_8^{\rm prop}\le28 n D_8^{3/4}\), thus negligible. Its ordinary analogue gives \(T_8\ll n^4+T_8^{\rm prop}\). In what follows all phase probabilities refer to actual roots of the same retained cohort.

## 2. A true-root cap for short progressions of scores

For a unit-step score progression \(z=z_0+uk\bmod p^4\) of length \(O(p^v)\), \(0\le v\le2\), the number of unit roots \(x\in[1,p^3]\) for which \(x^3=z\bmod p^4\) is
\[
           O_\epsilon(p^{v-\psi(v)+\epsilon}),\qquad
           \psi(v)=\max\big(0,\tfrac14\min(v-1,3v-4)\big).                           \tag{1}
\]
For \(v\le4/3\) the trivial score cap suffices. Otherwise split \(k=a+p j\). Omit any nonunit score residue. The unique unit cube root, expanded at its unit base root \(x_0\), is, modulo \(p^4\),
\[
 x_0\big(1+pUj/3-p^2U^2j^2/9+5p^3U^3j^3/81\big),
\]
with \(U\) a unit. The indicator of \(1\le x\le p^3\) on \(\mathbb Z/p^4\) has Fourier \(\ell^1\)-norm \(O(\log p)\), and all its nonzero modes divisible by \(p\) vanish exactly since the interval length is \(p^3\). For the other modes each \(j\)-interval of length \(B\asymp p^{v-1}\) has cubic leading coefficient with reduced denominator \(p\) (discard the fixed small primes). The classical cubic Weyl estimate is \(O_\epsilon(B^{1+\epsilon}(p^{-1}+B^{-1}+p B^{-3})^{1/4})\). Summing over \(a\bmod p\) proves (1), with trivial treatment at dyadic transitions. The cap allows \(z_0,u\) to depend on all the previously fixed actual roots and short lattice coordinates, provided \(u\) is a unit. No interval length below necessary starts is assumed.

## 3. True anchor menus and their phase prices

Use the congruence lattices of [the previous derivation](support-astra63-fourth-digit-asymptotic-modular-exact-separation.md#4-five-true-hits-improve-the-threshold-to-20780). The physical \(U\) there is now \(p^3\), and the independent selection cost is \(p^{-4}\). If all eight unit roots of a proper true integer octet share one raw residue mod \(p\), fix six roots in that class and apply the binary true divisor bound to the last two. All raw roots are positive and distinct, so their signed binary score is nonzero. This gives \(O(p^{13+\epsilon})\) words with the class; mark any two and pay \(p^{-4}\) selection, for expected \(p^{7+\epsilon}\). Otherwise choose two actual anchors in distinct mod \(p\) classes, so \(f_2-f_1\) is a unit. Every ratio assembled from another actual root may be nonunit; the stated lattice statements still apply because their **first coordinate** is a unit on every retained hit. With a fixed unit first coordinate, the last coordinate in a short interval projects to a unit-step progression for the candidate score; (1) applies uniformly.

As earlier, “good triple” threshold is minimum \(p^\gamma\) below the two-anchor standard, explicitly \(\lambda_1(L_t)\ge p^{1-\gamma}\); its three-mark probability is \(O(p^{-3+\gamma})\). Bad third ratios have \(O(p^{2-2\gamma})\) choices. A good fourth has mark probability \(O(p^{-4+\eta})\), and a **strong** fourth additionally rules out a unit-first short vector below \(p^\alpha\) and a short congruence normal at height \(O(p^{2-\omega})\). Here all inequalities of the earlier lattice argument hold with the parameters in §4. The bad-fourth menu now has exponent
\[
 k_4=\max(3-2\eta+\gamma-\psi(2-\eta),\ 3-3\eta,\
       2\alpha-1+\gamma-\psi(\alpha),\ 6-3\omega).                                  \tag{2}
\]
In each of the two low-vector cases the number of first-two-coordinate seed projections remains unchanged; with each fixed projection, use (1) instead of unrestricted third coordinate. The two bounded arithmetic-normal menus retain the earlier raw counts. The words are split by their actual scores before sampling. A good fifth has five-mark probability \(O(p^{-5+\omega})\).

If **no** good fifth exists after a strong fourth, each candidate's four-dimensional short lattice has rank one and a unit-first primitive generator. This follows from the same covolume wedge and projection-normal proof in the old note: rank at least three costs \(O(p)\) box points; rank two contradicts either the short-normal test or the lower seed minimum; \(\omega>1\) and \(\alpha+\omega>2\). Let \(p^\lambda\) denote the dyadic size of the **largest generator of the actual remaining fifth ratios** of the true octet, with \(\alpha\le\lambda\le3-\omega+o(1)\). The mark probability for this actual largest generator is \(O(p^{-2-\lambda})\): its line has \(O(p^{3-\lambda})\) box points, each pays \(p^{-4}\) multiplier and \(p^{-1}\) offset. This replaces the weaker generic four-hit probability.

On that height dyad all candidate first-three-coordinate projections lie on a single seed line: the wedge of any two is divisible by \(p^4\), but the height squared is \(o(p^4)\). A primitive generator on this line has unit first coordinate when any of its multiples has one, and norm at least \(p^\alpha\) by the strong-seed gate. So there are \(O(p^{\lambda-\alpha+o(1)})\) projections; for each use (1) for the last coordinate. The fifth-ratio menu now has \(O(p^{2\lambda-\alpha-\psi(\lambda)+o(1)})\) possible true roots. For the six remaining slots after the two anchors, these bounds are valid on a fixed labelled ordering or with only a fixed factor accounting for choices. In the final no-good-fifth case choose two raw roots from the menu (after the strong four), and use the exact binary divisor for the last two. \(\log p\) dyads are harmless. This split is based on the prescribed octet's true phases and not on a selected list conditioned on success.

## 4. Exponent budget

The exponents of the four unconditioned expected true proper counts, including all physical anchor counts, mark probabilities, and \(p^{-4}\) physical selection, are at most
\[
\begin{array}{c|c}
\text{no good triple} & 8-8\gamma\\
\text{good triple, no strong fourth} & 2+\gamma+3k_4\\
\text{strong fourth, good fifth} & 6+\omega\\
\text{strong fourth, no good fifth} &
       \displaystyle\max_{\alpha\le\lambda\le3-\omega}
                         \big(6+3\lambda-2\alpha-2\psi(\lambda)\big).
\end{array}
\]
For the third row use the classical \(\ll p^{15+\epsilon}\) true eighth moment on the full physical interval before the five-mark and selection receipts; all other rows leave two proper positive roots and use the uniform binary signed divisor bound. Pick
\[
       \gamma=11/172,\qquad \eta=26/43,\qquad
       \alpha=60/43,\qquad \omega=64/43.
\]
Here \(2-\eta=\alpha\), \(\psi(\alpha)=2/43\), so \(k_4=311/172\). The last function is increasing, attaining its maximum at \(3-\omega=65/43\), where \(\psi=11/86\). All four exponents equal \(322/43\). Conditioning on the original mark-rich phase event and averaging gives a retained set with this true exponent while keeping its \(p^9\) modular lower bound. Since \(n\asymp p^{3/2}\), the true exponent is \(644/129=5-1/129\).

This example compares unmarked true integer counts with a genuine deep \(p^4\) alias in the same original roots. It does not assert that the prime is typical for any pre-fixed low-fold host, that the true stock has a large translated eighth moment, or that all arbitrary deep-bank arguments fail.
