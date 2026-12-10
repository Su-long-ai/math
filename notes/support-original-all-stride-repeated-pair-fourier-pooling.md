# Fourier pooling across all strides with two real repeated pairs

The unrestricted fixed-cubic eighth-moment target remains **open**. This is a true upper **relative to the entire original moment**, complementing the absolute [five-anchor deletion](https://github.com/Su-long-ai/math/blob/10a8b7195aa35c117abc1fdb5f8f5ca4d9d7f9d7/checkpoints/original-all-moduli-repeated-label-octet-union.md). It is not a palette cover or a claim that any repeated label is automatically supplied.

Write \(A\subset[-M,M]\), \(n=|A|\), \(F=\sum_{x\in A}e(f(x)\theta)\), \(T=\int|F|^8\), and \(L=M^{o(1)}\). Here \(f\) is a fixed integral cubic. Discard the bounded exact score-duplicate alphabet if needed: \(f(x)=f(y)\), \(x\ne y\), is a fixed positive-definite quadratic equation in \(x,y\). A specified bounded set of actual root values costs \(O_f(T^{7/8})\) in the original octets by Hölder. On the remaining alphabet \(r_2(d)=\#\{(x,y):f(x)-f(y)=d\}\ll L\) for every nonzero \(d\): \(x-y\mid d\), and for each divisor the remaining polynomial is quadratic with nonzero leading coefficient. Consequently \(T_4\ll L n^2\) and \(T_6\ll L n\sqrt T\).

## 1. Any two physical pairs with the same marked stride

Allow arbitrary moduli \(q\ge2\), possibly composite, with repeated raw residue classes satisfying \(T_8(A_{q,r})\ll L|A_{q,r}|^5\) and at most \(L\) active raw residue names per modular score. These are implied by the five-anchor hypotheses. They do **not** constrain the other four physical roots. Two disjoint prescribed slot pairs must each have distinct physical roots and equal raw residues modulo the **same** marked \(q\); the two pairs can lie in the same or different classes. All arrangements of the four plus and four minus signs are allowed. The marked union has count
\[
 O\bigl(L(n^5+n^{5/2}\sqrt T)\bigr).
\]
In particular it is power-small relative to any \(T\ge n^{5+\delta}\) at polynomial ambient height. No absolute \(Ln^5\) statement is derived from this estimate.

For each modulus keep only the admissible **active** raw leaves \(A_{q,r}\) with at least two roots. Let \(m_c=|E_{q,c}|\), where \(E_{q,c}\) is their union at score \(c=f(r)\bmod q\); let \(n_q=\sum_c m_c\). Divisors of nonzero *actual raw differences* give
\[
 \sum_q\sum_{\text{active }r}|A_{q,r}|^2\ll L n^2,\qquad
 \sum_q\sum_c m_c^2\ll L n^2,\qquad \sum_q n_q\ll L n^2.
\]
The second inequality uses the score-fibre hypothesis; the third also follows from the first. In particular there is no cost equal to the size of the modulus bank. Each active score union has true eighth moment \(\ll Lm_c^5\) by Minkowski and the score-fibre bound. Put \(B_q=\sum_c |F_{E_{q,c}}|^2\). Then
\[
 \sum_q \int B_q^2\ll L\sum_q n_q^2\ll L n^3,\quad
 \sum_q \int B_q^4
 \ll L\sum_q(\sum_c m_c^{5/4})^4\ll L n^5.
\]
For the last inequality, weighted Hölder gives \((\sum m_c^{5/4})^4\le n_q^3\sum m_c^2\).

To see that this upper counts the right original octets, expand the physical records, relax distinctness inside an already active pair and use positivity of the full integer counts *before* taking pointwise absolute values. One pair with any two signs has magnitude at most \(B_q^{\rm raw}=\sum_r|F_{A_{q,r}}|^2\) after this relaxation. The two projected pairs give a bound by \(\int (B_q^{\rm raw})^2|F|^4\). The Fourier coefficients of \(B_q^{\rm raw}\) are nonnegative and coefficientwise bounded by those of \(B_q\); hence the integrated majorant can use \(B_q\). No pointwise domination of raw sums by the coarsened score sum is asserted.

Every coefficient of \(B_q^2\) is on \(q\mathbb Z\). At a nonzero integer frequency, only \(L\) different moduli can contribute, each a divisor of that frequency of polynomial height. Parseval and Cauchy in those moduli therefore give
\[
 \|\sum_q (B_q^2-\textstyle\int B_q^2)\|_2^2
 \ll L\sum_q\int B_q^4\ll L n^5.
\]
Testing the nonconstant part against \(|F|^4\) costs \(Ln^{5/2}\sqrt T\), and the total constant part times \(T_4\) costs \(Ln^5\). This proves the bound. It does not use reciprocal disjoint prime chord quotients or choose a common palette for the whole input.

### Two independently signed score contacts, including fixed affine offsets

The same conclusion holds if the two prescribed pairs are marked by any two fixed constraints \(f(x)+\eta_i f(y)\equiv b_i\pmod q\), \(\eta_i\in\{1,-1\}\), \(b_i\) fixed integers of polynomial height, even when the signs of those slots in the original eighth equation do not equal these modular signs. Raw same-class contact implies the special score constraint with \(\eta=-1,b=0\). Use the good raw leaves that actually meet one of the **nonzero** signed integer offsets. Group them by individual score residue \(c\); write \(m_c\) for their actual occupancy and \(B_q=\sum_c|F_{E_{q,c}}|^2\). For each fixed pair constraint, the partner score is given by a partial permutation \(c\mapsto \eta_i(b_i-c)\). After enlarging only compatible pairs, Cauchy over the matched score classes bounds the absolute pair sum by \(B_q\), for all octet sign choices.

Any coarse score class with \(m_c\ge2\) pays its squared size over the entire bank by nonzero *within-colour* score differences; the original scores are injective after the stated removal. A singleton active score class has at least one true witnessed pair and its nonzero signed integer offset is divisible by that modulus. Each fixed physical pair supplies only divisor-many such marks, so the total singleton mass is \(\ll Ln^2\). This proves the same budgets and the same pooled Fourier bound, with no pointwise raw-to-score comparison. If one pair's exact signed offset vanishes, the union of those actual octets is separately bounded by \(O(nT_6)\): for each root there are at most three choices of partner in that fixed exact equation, and the expanded paired sum is bounded pointwise by this total. If the other pair's offset is nonzero, it also limits the number of marks of every such octet to \(L\). If both exact offsets vanish the same argument for two pairs gives \(O(n^2T_4)\) for the union, not for the number of marks with unconstrained modulus. Arbitrary offsets varying with modulus or previous roots are not covered by this divisor budget.

## 2. A real repeated triple on the critical bank

Assume the active repeated classes have the stronger uniform eighth bound \(T_8(A_{q,r})\ll L\min(G m_r^4,m_r^5)\), \(G\ll L n^{1/3}\), \(m_r=|A_{q,r}|\), and use the same score-fibre bound as above. Then three prescribed slots of pairwise distinct physical roots in one raw class, with any signs and the remaining five slots unrestricted, contribute
\[
 O\bigl(L(n^{5/2}\sqrt T+n^{15/8}T^{5/8})\bigr)\qquad(T\ge n^5)
\]
over all marked admissible moduli. Separate dyadic \(m_r\asymp m\ge3\) and write \(g=\min(m,G)\). In one dyad the same active coarsening gives \(\sum n_q\ll L n^2/m\), \(m_c\ll Lm\), with \(T_8(E_{q,c})\ll Lg m_c^4\). Define \(C_q=\sum_c |F_{E_{q,c}}|^4\). Positivity permits enlarging the actual counts first, and ordinary Cauchy for the raw class sums and then for modulus and angle gives a bound by
\[
 \left(\sum_q\int B_q |F|^6\right)^{1/2}
 \left(\sum_q\int C_q |F|^4\right)^{1/2}.
\]
For both factors, first use raw sums and then the coefficientwise score-union majorization inside the integral, not pointwise.

The total constant of \(\sum B_q\) is \(\ll Ln^2/m\), and the nonconstant part has \(L^2\)-norm \(\ll Ln\). Indeed \(r_2(d)\ll L\) for nonzero \(d\), and each such chord is marked only by divisors of \(d\); this gives total squared pooled multiplicities \(\ll Ln^2\). Since \(\|F\|_{12}^6\le n^2\sqrt T\) the first displayed factor before the square root is \(\ll L n^3\sqrt T\). For \(C_q\), all frequencies are again divisible by \(q\), its total constant is \(\ll L n^2\), and \(\|C_q\|_2\ll L n_q m\sqrt g\) by the true eighth estimates. Thus
\[
 \sum_q\int C_q |F|^4\ll
 L\bigl(n^4+n^{3/2}\sqrt{mg}\sqrt T\bigr).
\]
For \(m\le n^{2/3}\) this proves \(Ln^{5/2}\sqrt T\). For \(m\ge n^{1/2}\) use instead ordinary real leaf Hölder: total price at this dyad is
\(LT^{5/8} n^2 m^{-1/2} g^{3/8}\le LT^{5/8}n^{15/8}\).
Indeed there are at most \(Ln^2/m^2\) active raw leaves across the bank. The ranges overlap.

At critical \(M\asymp n^2\), these assumptions hold for prime strides \(p\gtrsim\sqrt M\) on the good simultaneous derivative classes. The eighth cost \(Lm_r^5\) follows already from the true joint sixth bound on \(O(1)\) horizontal levels \(D_1\equiv0\bmod p\); the cost \(LGm_r^4\) with \(G=O_f(n^{1/3})\) follows from the [anisotropic AP estimate](https://github.com/Su-long-ai/math/blob/331d4710142db20b606520447b224221a8658b88/checkpoints/original-cubic-eighth-actual-moment-plane-lattice.md). Bad repeated raw classes do not need to be assumed rare per prime: a fixed nonstationary raw integer belongs to at most \(L\) classes with \(p\mid f'(x)\) or \(p\mid(3a_fx+b_f)\). After removing actual integer zeros of these fixed polynomials at \(O_f(T^{7/8})\), those leaves have total cardinality \(\ll Ln\) over all primes. Their generic real AP \(T_8(A_{p,r})\ll L(M/p+1)m_r^4\) pays any designated pair there by \(Ln^{5/4}T^{3/4}\). Other slots, including singleton classes, are unrestricted. In particular on the critical prime bank the hypothesis of a significant \(T>n^{5+\delta}\) cannot be carried by any pattern with a triple or by any pattern with at least two disjoint repeated pairs. This leaves the genuine one-pair and all-singleton alternatives.

## 3. A true endpoint for exactly one repeated pair

For \(f(X)=X^3\), let \(A=m[1,N]\) with a prime \(m\asymp 2N\) larger than \(N\), and select \(N/2<p<3N/4\). All those primes are good for the leading coefficient and \(m\). For a positive quartet with its first two coordinates \((x,x+p)\) in unscaled real indices, mark this \(p\). There are \(\gg N^4/\log N\) distinct such ordered quartets (the first pair determines its prime), and after dividing the original score by \(m^3\) there are \(O(N^3)\) scores. Squaring the marked tally gives \(\gg N^5/\log^2N\) genuine octets, marking the positive pair's prime. The negative quartet may have a different mark. The full original moment is \(\ll LN^5\) by the [actual raw-difference bound](https://github.com/Su-long-ai/math/blob/331d4710142db20b606520447b224221a8658b88/checkpoints/original-cubic-eighth-raw-projection-slices.md), or by applying it to the exact undilated index alphabet.

Here the geometric restrictions cannot remove the exponent. Repeated physical roots cost \(LN^{9/2}\): opposite signs reduce to \(NT_6\), same signs are bounded by the actual seventh moment via Hölder treating \(F(2\theta)\) as one factor, and \(T_6\ll LN^{7/2}\). As \(2p>N\), a raw class contains at most two roots in index coordinates. For any prescribed additional repeated pair at the same \(p\), its two indices are \(y,y+p\) up to ordering. Each signed paired sum
\[
 G_{p,\varepsilon}(\theta)=
 \sum_{1\le x\le N-p} e((\varepsilon_1 x^3+\varepsilon_2(x+p)^3)\theta)
\]
has \(\|G_{p,\varepsilon}\|_4\ll L\sqrt N\): its real polynomial has degree two or three, all coefficients polynomial in \(N\), and nonzero differences have divisor-many lifts, uniformly in \(p\). Two such pairs cost \(\ll LN^{7/2}\) per \(p\) by Hölder with \(\|F\|_8^4\); sum to \(\ll LN^{9/2}\). The only physically bad derivative index in \([1,N]\) at this \(p\) is \(p\). It cannot occur in the marked pair, and if it occurs in another slot that fixed-slot count is \(\ll \|G_{p,\varepsilon}\|_4\|F\|_{20/3}^5 \ll LN^{7/2}\) per prime, by interpolation of the true fourth and eighth moments. Thus the \(\gg N^5/\log^2N\) family survives with all eight distinct actual roots, all good classes, and **exactly one** doubled label at its prime. This is an endpoint witness, not a counterexample to the unrestricted \(Ln^5\) estimate or to a relative power saving available only above a hypothetical excess.

For one repeated pair there is a direct pooled operator with no completion constant, for both within-pair sign types. Let \(Q=\sum_{q,x\ne y:q\mid x-y}e((\varepsilon_1f(x)+\varepsilon_2f(y))\theta)\), optionally restricting physical pairs differently at every modulus. A fixed nonexceptional frequency has at most \(L\) actual physical pairs before marking. For opposite signs this is the difference divisor estimate. For same signs depress the cubic in a fixed integral affine chart; the centered sum factors as \((u+v)(u^2-uv+v^2+\kappa)\), and each divisor fixes at most two possible roots. At the one exceptional centered score there are at most \(O_f(n)\) physical pairs, and every physical pair in either case has at most \(L\) marked moduli dividing its nonzero raw gap. The total coefficient mass is \(\ll Ln^2\) and the nonexceptional coefficients are \(\ll L\), so \(\|Q\|_2\ll Ln\), including the exceptional frequency. Testing against the remaining six actual factors gives \(Ln\|F\|_{12}^6\le Ln^3\sqrt T\) overall, or \(LnV^2\sqrt T\) on an angular band with \(|F|\asymp V\). At \(V\le n^{3/4}\) the latter is small relative to an above-endpoint moment. This is an analytic band estimate, not a positive partition of individual equal octets by angle. Thus a marked one-pair count \(W\) forces \(T_{12}\ge W^2/(Ln^2)\), so a substantial part of an excess \(T\asymp n^{5+\delta}\) supported here would require \(T_{12}\gtrsim n^{8+2\delta}/L\), an actual above-\(n^{3/4}\) regime. Very heavy active leaves, \(m\ge n^{5/6}\), are directly paid by original leaf Hölder: \(LT^{3/4}n^2m^{-1}\min(m,G)^{1/4}\le LT^{3/4} n^{5/4}\). The high-band light/intermediate regime of the single-pair count is still open.
