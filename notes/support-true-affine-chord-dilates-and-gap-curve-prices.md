# Actual affine dilates of the positive cubic chord stock, and what can receive them

**Unrestricted scalar eighth moment OPEN.** This note starts with the real near-full label set in the flattening/positive-dyad argument, not with a free field model or a collection of one-root scores. The suppliers below use genuine directed physical chords. A general \(L n^{1+o(1)}\) upper on the unrestricted two-chord affine fibre is **not** proved.

Write \(f(x)=x^3+\kappa x\) with \(\kappa\) fixed integral, possibly zero, after the usual fixed depression. The root set \(A\) is on a positive injective dyadic shell \([N,2N]\), \(n=|A|\), \(N\le M=n^{O(1)}\), and \(L=M^{o(1)}\). At the finitely small exceptional roots one can use the fixed tail removal before making these hypotheses. Let \(D'\) be a selected set of actual nonzero score differences, all from one real positive stock, with \(|D'|=m\ge n^{2-O(\eta)}\). Choose one actual physical representative \((x,y)\) for each \(d\in D'\); no residue representatives are introduced. Suppose \(D'\subset q+B\) for an integer translation \(q\), and for every fixed number \(r\) the required \(rB\) have size at most \(n^{h+O_r(\eta)}\), where \(h=8-\log_n T_8(A)\). Implied constants in the fixed menu may depend on its chosen integer slopes. A comparison between counts and existing dyadic weights can use their retained comparability; no arbitrary signed winner is asserted to survive.

## 1. Genuine simultaneous affine cuts, with both arithmetic exceptions removed before Jensen

For \(k\ge2\) fixed and fixed nonzero integer slopes \(\lambda_1,\ldots,\lambda_{k-1}\), form independent actual label tuples \((d_0,\ldots,d_{k-1})\in(D')^k\). Sort them by
\[
                             b_i=d_i-\lambda_i d_0 .
\]
The number of bins is at most \(n^{h(k-1)+O_k(\eta)}\). Indeed \(D'-\lambda_iD'\) is contained in the corresponding translate of \(B-\lambda_i B\), where \(\lambda_i B\) in this expression means a dilation. For fixed \(\lambda_i\), the required signed sumsets are bounded at the same exponent, by Plünnecke–Ruzsa from the stated fixed-order sumset bounds in the small-doubling setting; for a symmetric \(B\) this is immediate from \((1+|\lambda_i|)B\). Equivalently take these particular signed fixed-order sumset bounds as the hypothesis. We do not replace an arbitrary polynomially growing slope by a fixed one.

Write the ordinary raw gap and midpoint sum of chord \(i\) as \(j_i=x_i-y_i\), \(m_i=x_i+y_i\). The exact identity is
\[
                   4d_i=j_i(3m_i^2+j_i^2+4\kappa),\quad j_i\ne0.
\]
For an affine equation at slope \(\lambda_i\) this gives
\[
 3j_i m_i^2-3\lambda_i j_0m_0^2=K_i,\qquad
 K_i=4b_i+\lambda_i j_0(j_0^2+4\kappa)-j_i(j_i^2+4\kappa).           \tag{1}
\]
Three bad events can be removed on the **whole independent product**, before any bin is chosen:
* Equal physical roots in two different chord slots cost \(O_k(n^{2k-1})\): for a fixed first physical chord, each fixed root can occur in at most \(2n\) choices of a second chord. This is a bound for physical endpoints, not a separation of output labels.
* A designated \(b_i=0\) costs \(m^{k-1}\), because \(d_i=\lambda_i d_0\) is at most one target label for each base label.
* A designated \(K_i=0\) costs \(L m^{k-1}\). By (1) it is the real condition \(j_i m_i^2=\lambda_i j_0m_0^2\), in which \(b_i\) has already disappeared. After a true base chord is fixed, \(j_i\) divides the known nonzero polynomial-height integer \(\lambda_i j_0m_0^2\) (the positive shell gives \(m_0\ne0\)); each divisor leaves at most two possible \(m_i\), before checking the actual roots and old label support.

With small fixed \(\eta\) the remaining product still has \(m^k(1-o(1))\) tuples. A simultaneous \(b\)-bin therefore has at least
\[
                         n^{2k-h(k-1)-O_k(\eta)}                        \tag{2}
\]
different true base values, since \(d_0\) fixes all other selected labels in the bin. All \(b_i,K_i\ne0\). For this fixed bin, a given physical root occurs in at most \(2kn\) of its different tuples: specify the chord slot, choose one actual mate, and the chord value (and its nonzero slope) determines \(d_0\). Thus an all-slot private packing across different tuples may be taken with at least a constant multiple of (2) divided by \(n\). When \(h=3-\delta\), the exponent in (2) is \(2-(k-1)(1-\delta)\). For small \(\delta\) only two chords give a superlinear demand; a growing number of slopes cannot be invoked at this normalization.

## 2. Conditional receivers with both unknown endpoints respected

**A fixed exact gap profile.** By (1) it suffices to use any one nonzero \(K_i\). Given \(j_0,j_i\), put \(A_1=3j_i\), \(B_1=3\lambda_i j_0\). Multiplying by \(A_1\) gives a binary norm equation \((A_1m_i)^2-A_1B_1m_0^2=A_1K_i\ne0\). For a nonzero square discriminant factor it over the integers. Otherwise remove the square part of the discriminant and work in the maximal order of its quadratic field: an element of the fixed nonzero norm has a principal ideal among \(L\) choices (for each rational prime at most two prime ideals lie over it), and two solutions generating the same ideal differ by a unit. The two embeddings of all polynomial-height elements here have polynomial-height magnitude and a reciprocal lower bound from the nonzero integer norm. In a real quadratic field a nontrivial fundamental unit is bounded uniformly away from 1, and the number of units in the permitted log window is \(O(\log M)\); the imaginary quadratic unit groups are bounded. This proves \(L\) uniform solutions even for a varying quadratic field and nonprimitive elements. Each other chord score is now fixed and has \(L\) actual divisor lifts. Thus there are \(L\) true base values per full profile; in fact the two gaps of just one side comparison suffice for this conclusion.

**A supplied curve in \((j_0,j_i)\), chosen after \(b_i\) is known.** At any \(b_i\ne0\), each supplied bounded-degree genuine affine curve in those two ordinary integer gaps captures at most \(L n\) of the retained records. This extends the same elementary integral resultant in [the fixed-score-difference receiver, 83f908ae §1](https://github.com/Su-long-ai/math/blob/83f908ae43ad94752c46d67b4ea2584b24c4eb5c/notes/support-weighted-native-gap-inverse-and-full-crt.md#1-any-exact-gap-curve-of-polylogarithmic-degree-is-payable) to fixed unequal score slope. Factor into irreducible components; nongeometric rational components have only boundedly many rational points by Bézout, and a component with too few genuine gap points is covered by the preceding profile bound. A rich component is definable by a primitive polynomial \(\Gamma(J,K)\) of polynomial height: more than \((\deg\Gamma)^2\) distinct actual integer points force uniqueness up to scalar by Bézout, and the integer coefficient vector follows from the minors of their fixed-degree evaluation matrix. This works as well if the original predictor was presented with arbitrary real coefficients, since a rich absolutely irreducible component's coefficient kernel descends from its true integer points. A vertical or horizontal component fixes a raw gap and costs at most \(n\) true heads and divisor-many companion lifts.

Otherwise \(V(J)=\Gamma(J,0)\ne0\), since \(K=0\) is not this curve. Fix a true actual base head \(x_0=x\), so \(m_0=2x-j_0\). The two literal divisibilities are
\[
 j_i\mid V(j_0),\qquad
 j_i\mid G_x(j_0),\qquad
 G_x(J)=\lambda_i J[3(2x-J)^2+J^2+4\kappa]+4b_i .
\]
For every root \(J\ne0\) of \(V\), the last value is a genuine quadratic in \(x\); at \(J=0\) it is the nonzero \(4b_i\). Thus \({\rm Res}_J(V,G_x)\ne0\) except at \(O_D(1)\) possible heads on a degree-\(D\) component. When \(V\) is a nonzero constant, use that constant directly. For other heads the nonzero resultant (or its integral Bézout multiplier if leading coefficients are retained) has polynomial height and is divisible by the actual \(j_i\). A divisor chooses \(j_i\), \(\Gamma(\cdot,j_i)\) is a nonzero fixed-degree polynomial on a nonhorizontal irreducible component, and so the other gap, physical base chord, and all further output scores are recovered up to \(L\). For exceptional heads there are at most \(n\) true base mates and \(L\) partner chord lifts. Therefore a supplied menu of \(J\) curves pays \(LJn\). In the superlinear two-chord bin this rules out any menu of size \(J\le n^{\delta-\zeta}\) with enough margin in \(\eta,\zeta>0\). It is a restriction on actual gap-profile complexity, not a proof that such a menu covers any positive proportion.

**Optional check on the removed zero-norm sector at a fixed intercept.** In the pure case, choose \(\lambda_i\) not a rational cube. Then \(j_i^3-\lambda_i j_0^3=4b_i\ne0\); this is a nonzero norm from the fixed cubic field \(\mathbb Q(\sqrt[3]{\lambda_i})\). The same ideal count and the fixed-field log lattice of units give \(L\) gap pairs, hence \(Ln\) physical outputs. In the nonpure case \(b_i\ne0\) and \(K_i=0\) imply \(\lambda_i j_0/j_i\) is a positive rational square and \(d=\gcd(|j_0|,|j_i|)\mid4b_i\). After choosing a divisor \(d\), primitivity forces \(j_0=d a U^2,\ j_i=d c V^2\), where the signed squarefree \(a,c\) range over a fixed finite palette depending only on \(\lambda_i\). Put \(g(Z)=Z^3+4\kappa Z\). The resulting plane curve
\[
                      g(d c V^2)=\lambda_i g(d a U^2)+4b_i
\]
is an absolutely irreducible sextic. Over \(\mathbb C(U)\), a rational root of \(g(Z)=\lambda_i g(d a U^2)+4b_i\) would be a degree-two polynomial; the degree-five and degree-four terms remove its linear and constant coefficients, respectively, and its constant equation would force \(b_i=0\). Moreover the right side has a simple nonzero root in \(U\): as a depressed cubic in \(U^2\) it has nonzero constant and linear terms and so has a simple nonzero root there. At that place \(Z=0\) is smooth since \(g'(0)=4\kappa\ne0\), and \(Z\) has a simple zero. Thus \(Z/(dc)\) is not a square in the cubic function field, giving degree six in \(V\) and absolute irreducibility of the plane polynomial (its leading coefficient in \(V\) is a nonzero constant). Since \(U,V\ll\sqrt{N/d}\), the [coefficient-uniform integer plane-curve bound of Pila, p. 1](https://people.maths.ox.ac.uk/pila/alcurves.pdf#page=1) now gives \(L(N/d)^{1/12}\) gap pairs for that divisor. The total is \(L N^{1/12}\), each allowing at most \(n\) choices of a base head. This legitimately uses a two-coordinate reparametrization; the original four-root relation is not a plane cubic. It is weaker than the free pre-binning deletion in §1 for our supplier.

An exactly resonant private example (there is no general sublinear zero-norm bound) has \(\lambda=2\), \(j_0=2\), \(j_i=4\), the same actual midpoint sum on both chords, and \(b=12\), for any fixed \(\kappa\). At \(m=120\) the physical pairs are \((61,59)\), \((62,58)\). Move the common midpoint by separated integer shifts and all roots can be kept private across \(\asymp n\) tuples, in one shell at height \(N\asymp n^2\). This is a genuine fixed intercept example, not a counterexample to the near-full small-doubling excess input. A finite direct arithmetic check of all \(506^2\) ordered pairs of actual directed chords on \([40,62]\) for \(f(x)=x^3+x,\lambda=2\) found \(110\) norm-zero pairs, \(212410\) regular private pairs, and a largest regular fixed-\((b,j_0,j_i)\) fibre of three. The proof above uses exact identities, not the finite cardinalities.

## 3. A global same-stock energy alternative and its exact naming cost

For an actual label vocabulary \(D'\) let \(R(t)=\#\{(d,d')\in(D')^2:d-d'=t\}\) and \(E=\sum R(t)^2\). For a fixed nonzero integer \(\lambda\),
\[
 E_\lambda=\sum_t R(t)R(\lambda t)\ge m^4/|D'-\lambda D'| .
\]
This is the full positive mixed four-chord count, without naming one intercept. Each of its four chosen chord labels is in the same old positive dyad. After expansion into their actual representatives, any repeated physical root pair costs \(Ln^5\) on the positive shell: of the two color sides of four root slots, at least one has at least three slots untouched by identifying the chosen pair; reserve two with the same signs in that side. Fix the other at most five roots and use the bounded multiplicity of a true nonzero signed binary sum. This works even when the repeated slot's aggregate coefficient is zero. The \(t=0\) label self term is \(m^2\). In particular the hypothesized \(E_\lambda\ge n^{5+\delta-O(\eta)}\) is an entirely genuine eight-private mixed count on the original vocabulary.

Any **supplied** bank \(\Lambda\) of \(S\) different positive integral slopes has an upper
\[
 \sum_{\lambda\in\Lambda}(E_\lambda-m^2)
 \le (S E)^{1/2}\Big(\sum_{v\ne0}\#\{\lambda\in\Lambda:\lambda\mid v\}\, R(v)^2\Big)^{1/2}
 \le L\sqrt S\,E .
\]
For a prime dyad \([P,2P]\), the divisor factor before its square root is only \(O(\log M/\log P)\). Also \(E\le T\) on genuine representatives. Thus genuinely small dilate supports on a polynomial bank with full excess-scale lower, with losses smaller than half the bank exponent, would immediately close this branch without a geometric two-chord upper. The needed bank is **not** supplied by fixed-order doubling. For example the available [Bukh theorem](https://arxiv.org/abs/0711.1610), as explicitly stated in [Bush–Zhao, Theorem 2](https://arxiv.org/pdf/1607.04888#page=2), costs a doubling factor raised to \(O(\log(1+|\lambda|))\); a polynomial \(\lambda\) and a doubling factor \(n^{O(\eta)}\) do not yield the required uniform small power loss. The fixed-slope count (2) is not the same statement.

For comparison, [Brandes–Wooley, arXiv:2602.02911, Theorem 1.1](https://arxiv.org/pdf/2602.02911#page=1) holds the first, second **and** third signed moments of its four variables; that is not the score-only affine relation here. [Shan et al., *On Problem 477 of Erdős and Graham: The Cubic Case*, v1, 12 October 2026](https://www.preprints.org/manuscript/202610.1046) treats a fixed noncube shift and one single cube against a pair, not two unrestricted true chords with a varying picked intercept. Neither cited result gives the missing unconditional mixed upper.
