# Two original complete reversals, rational quadratic character: a full-gauge all-density upper from missing prime factors

The [two-native fixed-prime theorem](original-two-native-reversal-hyperplane.md) applies to the single unchanged multiplicative ratio \(W=V_h/V_h^-\), in particular to the adversarial *quadratic* character at \(p\mid t\), when the bin is wider than \(p^{3/2}\). Here is a complementary result for \(W\) with **no** width threshold beyond \(b\ge n^{1+\eta}\): sample an order-two character of **rational prime factorizations**. There is a genuine fixed-power upper even against arbitrary separate entire-record gauges. An arithmetic reason is that an odd prime which is *missing* from a prescribed packet word must recur in one of the other three actual slots. This differs from [the four-view CRT](original-four-recut-private-divisor-packet.md), where it was necessary to see private primes *present* in the measured word. Neither estimate is an upper for the scalar cardinality by itself.

## 1. Uniform physical target bound for an assigned squareclass of the two-view packet

Use the same true integer \(B\), positive injective tail, exact \(t\ne0\), legitimate forward and reversed native charts, old \(p\mid t\), original physical row weights, and polynomial height \(M\le n^C\). Take \(m\) distinct ordinary all-private physical references \(E_1,\ldots,E_m\) together with base records \(E_0,F_0\), with \(m\) **even**. The corresponding original rectangular reversal words are
\[
 G_i(F)={W(E_i,F)W(E_0,F_0)\over W(E_i,F_0)W(E_0,F)}.
\]
We claim that for **every** assigned rational squareclass \(D\), the number of admitted targets satisfying
\[
                    [\prod_{i=1}^m G_i(F)]_2=D
 \tag{1}
\]
is at most \(O_m(Ln(1+Y))\), where \(Y\ge1\) is any threshold such that \(Y^m>(2M)^3\). The same proof bounds targets when the squarefree support on the left merely *lies in a prescribed set* of primes of polynomial product. For an assigned class of arbitrary presentation only an actually occurring representative is needed; the true words have polynomial height. The support and the already fixed references may depend on one another, but are fixed **before exposing the new physical target**, not assigned separately after seeing each candidate head.

Indeed write \(x=F_0^{\rm slot}\) for the first actual target root, \(a_i=(E_i)_0\). In each rectangle the vertical unilateral factors of \(W\) cancel **over \(\mathbb Q\)**. The full score-ratio term on its moving edge \(E_i,F\) is
\[
 {d_{i0}d_{i2}\over d_{i1}d_{i3}},
 \qquad d_{ij}=f(F_j^{\rm slot})-f((E_i)_j).
\]
Only parity of rational valuations is used here. Combining an even number of rectangles cancels the moving \(E_0,F\) edge **in the squareclass**. Exclude primes of the prescribed support, all fixed \(F_0,E_i\) factors, all nonzero differences \(f(a_i)-f(a_k)\), and fixed normalization primes; call their union \(P_*\). It has polynomial-height product. For a candidate first actual root \(x\), define \(R_i(x)\) as the product of primes outside \(P_*\) occurring to odd order in \(f(x)-f(a_i)\). The \(R_i\)'s are pairwise coprime, being attached to distinct anchor scores.

There are at most \(O_m(LY)\) possible first roots \(x\) for which some \(R_i(x)\le Y\): this bounds the number of outside squarefree parts, the inside part has at most \(2^{\#P_*}=L\) choices, and for every actual squareclass the polynomial-height rational-two-torsion elliptic argument ([Naccarato, Theorem 1.1](https://arxiv.org/pdf/2105.04032#page=2), with model and size spelled out in [§2 here](original-four-recut-private-divisor-packet.md)) gives only \(L\) possible \(x\). Such an exceptional first root belongs to at most \(Ln\) true rows by choosing one actual mate and reading the complementary nonzero binary sum or difference. We do not presume that a target is usually nonexceptional **for its own retrospectively assigned word**; the count here is uniform when the forecast is held fixed.

For every other one of at most \(n\) true first roots \(x\), the product \(R=\prod_iR_i\) exceeds \((2M)^3\). By (1), every prime dividing \(R\) must divide some \(d_{kj}\), \(1\le k\le m,\ 1\le j\le3\): it occurs oddly on one moving first-slot factor, on no other first-slot factor, and neither the fixed factors nor the supplied support can absorb it. We do **not** assert that it must reappear on the same reference \(k=i\), or on the same slot for every prime. Enumerate one admissible pair \((k,j)\) per prime at cost \((3m)^{\omega(R)}=L\), since the prime product divides a polynomial-height product of \(m\) actual scores. The modular cubic has at most three possible raw roots per prime. For at least one of the three still unknown slots the product of its assigned primes exceeds \(2M\); CRT reads that actual second raw root with at most \(3^{\omega(R)}=L\) options. The true nonzero \(t\) and the two exposed slots then read the last pair by a nonzero binary sum or difference, at divisor cost. Thus only \(L\) good targets are possible per \(x\), proving the claim. This includes the special forecast “the word is a rational square,” not just generic fourth-power classes of a more complicated observable.

## 2. A single-rectangle flatness bound and a hereditary quadratic operator

Choose \(Y=n^{\eta/2}\) and fixed even \(m>6C/\eta\). Consider independent actual weighted rows of the original dyadic \(b\)-bin, \(b\ge n^{1+\eta}\), with their normalized comparable weights. Let \(P_1\) be the probability that a true live rectangle of the **two complete reversal words** has \([G_1(F)]_2=1\). Conditional on \(E_0,F_0,F\), sample the \(m\) rows \(E_i\) independently from the *same original roster*. By Jensen,
\[
 P_1^m\ \le\Pr(G_1,\ldots,G_m\text{ all live, individually square}).
\]
A repeated or geometrically bad reference, cross-root alias, or old chart hole in the fixed finite reference configuration has total probability \(O_m(Ln/b)\), by the same pre-existing row and partner bounds. Outside it, individual squareness implies product squareness, so §1 with the single prescribed squareclass \(1\) bounds the right side by \(O_m(Ln(1+Y)/b)\). Hence
\[
                 P_1\ \ll_m [Ln(1+Y)/b]^{1/m}.
 \tag{2}
\]
The argument needs no hypothesis that flat-looking reference rows are themselves independent once conditioned to be flat; independence is used only **before** imposing flatness.

Assign independent fair signs to the finitely many primes in the original true integer words and to \(-1\), and extend multiplicatively to \(\chi:\mathbb Q^\times/\mathbb Q^{\times2}\to\{\pm1\}\). A single such random \(\chi\) may be shared across all the native \(p,t\) dyads. For the true \(K(E,F)=a(E,F)\chi(W(E,F))\), where \(a\) is any **static** unit-bounded mask or decoration supported on the original live edges, orthogonality on the exact rational factorization gives
\[
 \mathbb E_\chi\|K\|_{S_4}^4\ \ll_m\
        L b^4[Ln(1+Y)/b]^{1/m}.
\]
Indeed the four entries surviving the trace expansion have square rectangle word, including repeated vertices already charged in (2). It follows that after the original dyadic weights and arbitrary full row/column recalibration, a bounded rank-\(R_0\) forecast has normalized expected correlation at most
\[
       O_m\!\left(L R_0^{1/4}[Ln(1+Y)/b]^{1/(4m)}\right)
\]
by Schatten duality. An old finite-prime additive or multiplicative phase chosen **before** this new independent rational character can be retained as a static decoration. This is genuinely two complete old orientations, without a four-recut replacement or an extra marked target head. The price is the rational Haar ensemble, rather than a deterministic conclusion for the original \(p\)-character. In particular it does not give a fixed old nonprincipal signed lower or contradict a dispersed positive scalar source.

[Exact packet parity cross-check](../experiments/original-two-recut-absent-prime-packet.js) checks 36 genuine integer packets at \(p=503,t=4024\) with four nonbase reference rows; among 123 first-slot odd-prime probes, all 11 absent from the true prescribed squareclass were recovered on at least one true other slot. In one case distinct primes \(29,109\) reappeared on the third slot of *different* reference rows. No random prime model is used in the occupancy proof.