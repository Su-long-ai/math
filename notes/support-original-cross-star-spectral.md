# Exact scalar signed estimates for physical cross-edge stars and small center covers

**Scope.** These are deterministic nonprincipal **upper** bounds for some of the literal positive–negative pair-frequency patterns within the [simultaneous subtotal palette](https://github.com/Su-long-ai/math/commit/bc9b2a749f66acf9e3a8081f76a23f462761b79b). They preserve the original integer scalar equation, not just its reduction modulo the chosen auxiliary prime. They do not say that the positive palette supplies a large coefficient on any of the covered patterns. In particular all higher-order subtotal ports and all unmentioned cross edges must be principal in the estimates below. Arbitrary pair-local baselines in the palette theorem do not automatically preserve this convolution spectrum. The unrestricted scalar estimate is OPEN.

## 1. Normalization and fixed input

On the usual fixed-polynomial one-sign injective chart let \(B=f(A)\), of size at most \(n\). Fix \(q\asymp n^{1+\mu}\), superlinear but with the small-power restrictions specified below. At the analytical step use the physical roots in the \(q\)-isolated part of \(A\) (distinct actual roots in the support have distinct \(f\)-residues); this restriction is a real unary support restriction, not a multiplicity factor on an abstract full field. All underlying unweighted bounds can be measured using the original larger \(A\). Let
\[
 F(t)=\sum_{x\in A}e(tf(x)),\quad
 E_j=\int_0^1 |F(t)|^j\,dt,\quad T=E_8,\quad L=M^{o(1)}.
\]
All integrations below are over the continuous circle, so keep **exact integer** levels. Use \(E_2=n,\ E_4\ll Ln^2,\ E_6\ll L n\sqrt T\). Indeed \(E_4\) follows from the fixed nonzero cubic difference divisor bound and the counted \(n\) copies of difference zero, and \(E_6\le (E_4T)^{1/2}\). A fixed signed four-score level, with any sign pattern, has at most \(E_4\) actual possibilities by integral absolute value or Hölder, even with phase shifts in the level. For two true roots, nonzero signed binary levels cost \(L\); their zero score difference costs \(n\). Positive same-sign binary sums do not vanish on the chart.

The signed scalar coefficient under study uses one unary physical weight of modulus \(\le1\) per root, and a kernel \(k_{ij}(f(x_i)-f(y_j)\bmod q)\) on activated original positive–negative cross edges. Kernels at nonactivated edges are \(1\). An active kernel has the form
\[
 k(u)=\chi\!\left(\prod_{j=1}^r \frac{K_j+u}{K_j-u}\right)
\]
with \(\chi\) nonprincipal, and is \(0\) at nonunits. The signed offsets \(\pm K_j\) of one kernel are distinct and nonzero in the field; different edges can use different kernels of this form with \(r=O(1)\). The normalized menu's quotient characters are a special case. Each active kernel has only simple branch points before the nonprincipal character. Its additive Fourier coefficients satisfy the unnormalized \(O_r(\sqrt q)\) [Weil bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/), including zero additive frequency, so convolution on the complete field in counting measure has operator norm \(O_r(\sqrt q)\). A unit-removal convention on *inactive* ports, if required by a larger source, must be paid separately by the actual same-stock gates; it is not included as an arbitrary dense multiplication in this kernel.

All results are for the original scalar sum with arbitrary unary weights, so also for all-private octets at the usual additional \(O(Ln^2\sqrt T)\) repeated-root cost. To see that cost without relying on a support change, an opposite-sign repeat contributes \(\le nE_6\), and a same-sign repeat replaces its two factors by a sum at frequency \(2t\) of modulus \(\le n\), also costing \(\le nE_6\). Other non-product selection masks are not asserted to inherit a signed bound; a separately proved \(o(T)\) absolute removal on the actual stock can simply be added.

## 2. One center, including all four opposite leaves

For active edges from one positive center \(a=f(x)\), write \(G_j(a,t)=\sum_{y}w_j(y)k_j(a-f(y))e(-tf(y))\). An untouched singleton has its own unary polynomial \(F_i\) of coefficients of modulus at most one. Absolute-value norms of \(F_i\) are controlled by the unweighted even moments above, since expanding an even moment counts only the same true signed exact levels with weights of modulus \(\le1\).

* A single edge gives sup norm \(O(n\sqrt q)\) by convolution and exact \(L^2\) norm \(\ll L^{1/2}n\) for its two-root polynomial by the exact cubic difference fibre bound. Using the former and the \(L^6\) moment of the six untouched singletons gives \(O(L n^2\sqrt{qT})\) for the complete signed scalar coefficient.
* Two active leaves share a center: apply convolution twice and Cauchy in \(a\) to bound this three-root star polynomial by \(O(qn)\) pointwise. The five untouched singleton integrals by Hölder cost at most \((E_4E_6)^{1/2}\), so the total is \(O(Lq n^{5/2}T^{1/4})\).
* Three active leaves: use the same two convolution norms, pay \(n\) for the third, and use \(E_4\) for the four untouched singleton factors, giving \(O(L q n^4)\).

For all four active leaves split them into \(12|34\). Dropping the center's unary weight to absolute value and using Cauchy over the center, then over \(t\) with the three untouched singleton factors, it suffices to bound
\[
  \int |F_1F_2F_3|(t)\, W(t)\,dt,\qquad
  W(t)=\sum_{a\in\mathbb F_q} |G_i(a,t)G_j(a,t)|^2
\]
for each of the two groups \(ij\). The enlargement is valid for this nonnegative square, not for the original signed measure. For each completed \(a\), the integral of the inside square counts a four-leaf exact level, at most \(E_4\). Thus \(\int W\ll L q n^2\).

For \(\int |F_\ell|^4 W\), expand the complete-center sum into a function of the four actual leaf scores \(b_1,b_2,c_1,c_2\). The total remaining constraint is an original exact eight-root equality. For generic leaf quadruples the complete sum over \(a\) is \(O(\sqrt q)\): a pole private to one shifted nonprincipal kernel ensures nontrivial Kummer monodromy. The exceptional quadruples are only \(O_r(n^2)\). Indeed place an edge between occurrences of leaf scores when their translated poles share a field point. Each edge forces a residue difference in a fixed \(O_r(1)\)-size set of signed offset differences including zero. If there is an isolated occurrence then its kernel has a private simple divisor and is nonexceptional. Otherwise the graph of four occurrences has at most two connected components, each rooted at one freely chosen true score and with all other residues constrained to a bounded set obtained by traveling the edges. The literal \(q\)-isolation gives at most one candidate raw root per such residue. This proof handles conjugates, repeated leaf scores and arbitrary nonprincipal characters; one does not assume that all distinct raw leaf scores give disjoint translated pole sets.

For each exceptional leaf quadruple, the remaining four actual scores satisfy a shifted exact four-score level, bounded by \(E_4\), not by \(n^4\). Consequently
\[
 \int |F_\ell|^4W\ll L qn^4+O_r(\sqrt q\,T).
\]
Hölder in the positive measure \(W(t)\,dt\) now gives the original four-star bound
\[
   O_r\!\left((Lqn^4+\sqrt q\,T)^{3/4}(Lqn^2)^{1/4}\right)
     \ll L\big(qn^{7/2}+q^{5/8}n^{1/2}T^{3/4}\big). \tag{1}
\]
In particular it is \(o(T)\) at \(T>n^{5+\delta}\) and \(\mu<1/8\), with a fixed power margin. The negative-center version follows by reversing the orientation.

## 3. Any two centers on one shore

Assume all active cross edges meet two positive centers \(a,b\). If there is only one active opposite leaf, reverse shores to use the preceding star. Otherwise partition the four opposite leaves into two groups \(12|34\) so that each group has at least one active leaf. A leaf polynomial is now \(G_j(a,b,t)\), with product of the active one-variable kernels in its two center coordinates. There are two untouched positive roots. Cauchy in the centers gives for each group a nonnegative complete square
\[
 W(t)=\sum_{a,b\in\mathbb F_q}|G_i(a,b,t)G_j(a,b,t)|^2.
\]
The original signed sum is bounded using \(\int |F_1F_2|W\), which is at most \(\prod_{\ell=1}^2(\int |F_\ell|^2W)^{1/2}\).

In this expansion the two center-complete sums separate. If at least one active center is nonexceptional its field sum is \(O(\sqrt q)\), and the other is at most \(q\); the exact remaining six-root equality costs \(E_6\). Otherwise at least one active center gives an exceptional block. Its private-pole test forces **one pair** of the four actual leaf-score occurrences to have a residue difference in the fixed bounded set. There are \(O_r(n^3)\) choices of those four roots. If their exact signed level \(b_1+b_2-c_1-c_2\) is nonzero, the remaining two singleton roots have nonzero exact difference and cost \(L\). At leaf level zero the count of exceptional leaf quadruples improves to \(O_r(Ln^2)\): give one root in the related pair, read the other from the forced residue and \(q\)-isolation, and close the other two by the binary bound; even their zero-difference case costs at most \(n\). Multiplying by the \(n\) possible equality choices of the two final singleton roots gives \(O_r(Ln^3)\) again. This distinguishes scalar zero from merely residue-zero in the exceptional counting.

Thus
\[
 \int |F_\ell|^2W\ll L(q^{3/2}n\sqrt T+q^2n^3),
 \qquad
 |\text{original two-center coefficient}|
     \ll L(q^{3/2}n\sqrt T+q^2n^3). \tag{2}
\]
This is \(o(T)\) for \(\mu<\delta/3\). In particular the full \(K_{2,4}\) active support is covered. One does not need both centers to have active edges in each group; only at least one active edge in the group is needed.

## 4. Opposite-shore centers and a mixed three-center extension

With one positive center \(a\) and one negative center \(b\), if their mutual edge is active, it is the only coupling between the two groups of three exterior leaves. At a fixed \(t\) use its convolution norm \(O(\sqrt q)\) between the two center vectors. For either vector the time-averaged squared norm is at most \(q E_6\), by the genuine six-leaf exact moment. Cauchy in \(t\) yields \(O(Lq^{3/2}n\sqrt T)\). If the center edge is inactive, the two exterior stars factor as scalar time polynomials. If one has just one active leaf, isolate its matching factor of sup norm \(n\sqrt q\), the two untouched singletons of combined \(L^2\) cost \(\le E_4^{1/2}\), and the opposite four-root star polynomial of \(L^2\) cost \(\le\sqrt T\). This gives \(O(Ln^2\sqrt{qT})\). If one star has just two active leaves, use its sup norm \(qn\), the one untouched singleton of \(L^2\) cost \(\sqrt n\), and the same opposite four-root \(L^2\) cost, giving \(O(Lq n^{3/2}\sqrt T)\). If one center has no active leaf this reduces to a one-center result. Two disjoint full three-stars without the center edge are not claimed.

Now let a center cover consist of two positive centers \(a_1,a_2\) and one negative center \(b\). Require at least one active mutual edge (from \(a_1\) or \(a_2\) to \(b\)); require that at least one of the positive centers also has an active exterior negative leaf (otherwise use the one-center result). At each fixed \(t\), the complete matrix of the mutual center factors from \(b\) to \((a_1,a_2)\) has norm \(O(q)\). With one mutually active factor this is tensoring its \(O(\sqrt q)\) convolution with the all-ones vector of norm \(\sqrt q\). With two, the Gram matrix is the Schur product of their two positive convolution Gram matrices. The Schur product by a positive matrix of largest diagonal entry at most \(q\) has positive-operator norm at most \(q\); the other Gram matrix has norm \(O(q)\). This gives the same claimed norm of the original rectangular matrix.

For the vector on the two positive centers expand the time average of its squared norm (three exterior negative leaves). If an active center is nonexceptional the complete sums cost \(O(q^{3/2})\) and the exact level is the six-root count. Otherwise some pair of the six leaf occurrences is tied by a bounded residue-difference relation from the translated poles. Expose one root of that pair and read its mate, then count the other four at their fixed exact level, with whatever signs occur, by \(E_4\). This charges at most \(Ln^3\) exceptional exact tuples, each with \(q^2\) available center residues. This side's time-averaged squared norm is therefore \(\ll L(q^{3/2}n\sqrt T+q^2n^3)\). The single negative center vector with two exterior positive leaves has time-averaged squared norm at most \(q E_4\). The mutual center matrix and a final time Cauchy give
\[
 O\big(L(q^{9/4} n^{3/2}T^{1/4}+q^{5/2} n^{5/2})\big)=o(T)
 \quad \text{for }\mu<\delta/3. \tag{3}
\]
The same result holds after sign-side reversal. It does not cover three centers all on one shore or the mixed graph when no mutually connecting edge is active.

## 5. Regression and the remaining diagonal obstruction

The [exact regression](https://github.com/Su-long-ai/math/blob/f253db5c4c3a1ea288f94f60c7f329fc9daa34f9/experiments/support-original-cross-star-spectral.js) uses actual cube scores from \([1,18]\) at \(q=107\), with two distinct signed offsets. It verifies the exact complete-star four- and eight-root constant terms by two independent expansions, checks the two-center factorization on selected true field centers, and checks every tested exceptional leaf tuple against its actual translated-pole relation. It also finds actual eight-distinct-root scalar records, for example \((2,3,10,11)\) against \((1,5,8,12)\) at exact score \(2366\), with nontrivial four-star phase \(-1\). Finite verification concerns only the identities and provenance.

A direct repetition of (1) for three centers all on the same shore fails at its **actual square diagonal**: with two leaves on each side of Cauchy, their literal repeated leaf-pair choices yield a \(q^3 n^2\)-scale complete diagonal before paying the single untouched unary factor, whose \(L^1\) bound is \(\sqrt n\). Thus the proof can naturally spend \(q^3 n^{5/2}\), not the fifth-scale bound at \(q\asymp n\). Trimming repeat roots of the original eight-slot record does not remove those artificial square-diagonal pairs. An additional actual-incidence restriction or a different norm is needed; this is not an obstruction theorem to a sharper three-center operator.
