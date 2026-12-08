# An almost complete *lag cofactor* can pay the actual native prime without predicting its name

**Unrestricted scalar bound OPEN.** Work on the true eight integer slots, not on completed prime residue cells. Write \(t=G(E)-G(F)\ne0\) for their original lag, \(p\in[P,2P]\) its assigned native prime, and
\[
                                 d=|t|/p.
\]
This \(d\) is the complementary factor of the **whole nonzero lag**, not a divisor forecast for one of the four secant quadratics. On a regular low-native-prime bank, two endpoint-directed rules which both capture nearly all of \(d\) have total price \(L n^5 J\) if each rule offers \(J\) candidates. The two supplied divisors can be *different*. Neither \(p\), \(t\), \(d\), nor the cofactor left unnamed by a rule are inputs to the decoder. A single rule after the opposite four roots, not seeing either endpoint, is a special case. Having just one favorable five-root rule with no other orientation is not asserted sufficient.

### Exact local receiver

In a true source/target presentation each of the four physical chords has a prescribed opposite chord in the opposite four-root row. The difference of their exact scalar scores is \(t\) or \(-t\), including the two complementary ports because the true row levels agree. Interchange the shores if the root to be recovered is on the source. For a slot \(i\), read those four opposite roots and its own true chord partner, but not the slot \(z_i\) itself. These five inputs determine an integer \(A_i\) with
\[
                     |F(z_i)-A_i|=|t|.
\]
For instance on an upper target chord \(f(h)-f(z)\), \(A=f(h)-G(E)\) when recovering \(z\). Recovering the other endpoint changes the signs. Work in the monotone/curvature sector, with dyadic distance from its critical boundary or inflection center \(\asymp Y_i\), and \(|F'|\asymp W(Y_i)\) there (\(W(Y_i)\gg Y_i^2\) for the primitive cubics here). All constants/dyads can be taken as in [the sector estimates](original-uniform-general-cubic-critical-denominator-descent.md).

One of the \(J\) proposed integers may have **any divisor** \(D_i\mid d\) with \(d/D_i\le K\); equivalently give that divisor directly. Names and coefficients have polynomial height, so extracting divisors costs \(L\). More generally a proposed polynomial-height prime vocabulary with \(L\) possible supported values for \(D_i\) works equally well. For each candidate \(D_i\), *without knowing any multiple of it*, test
\[
  F(z_i)\equiv A_i\pmod{D_i},\qquad |F(z_i)-A_i|\le 2PKD_i .
\tag{1}
\]
The candidate raw values on this sector dyad occupy an interval of length \(O(\min(Y_i,PKD_i/W(Y_i)))\). Use a bounded number of intervals if signs or sides of the critical point were not already separated.

For a tagged \(g_i=\gcd(D_i,|F'(z_i)|)\), the actual preimages of this congruence occupy at most \(3^{\omega(D_i)}\) classes modulo \(D_i/g_i\). To see this, factor \(F(X)-A_i\) over \(\overline{\mathbb Q}_\ell\), and choose a root \(\alpha\) \(\ell\)-adically closest to the integral solution. The derivative product rule gives
\[
 v_\ell(F'(z))\ \ge\
              v_\ell(F(z)-A_i)-\max_{\alpha}v_\ell(z-\alpha).
\]
Thus the \(\ell^a\) congruence at a slot with \(b=\min(a,v_\ell(F'(z)))\) puts every integer attached to that same nearest root in a single residue class modulo \(\ell^{a-b}\). This also works if the leading coefficient is not a unit. An exact algebraic root which is an integer is one of at most three direct known solutions (and cannot give a retained nonzero lag). Use CRT and enumerate \(g_i\mid D_i\); do not guess \(p\) or spend \(K\) choices for unnamed multipliers.

On the successful named divisors the number of candidate mates in their true tags is consequently bounded by
\[
 L\{1+g_i\min(Y_i/D_i,PK/W(Y_i))\}
 \ \le\ L\left(1+K g_i\sqrt{P Y_i/(d W(Y_i))}\right).
\tag{2}
\]
The right side uses \(d\) to **bound** a successful count, not to execute the decoder.

Suppose any two distinct slots have such successful forecasts. Let \(G_*=\gcd(|F'(z_1)|,|F'(z_2)|)\); discard exact critical zeros or handle them separately. Since both \(D_i\mid d\),
\[
                        g_1g_2\le d\,G_* .
\tag{3}
\]
Evaluate prime-by-prime: the larger valuation is at most \(v_\ell(d)\), the smaller at most the common derivative valuation. Thus at least one orientation has \(g_i\le\sqrt{dG_*}\). With \(G_*\le G\) and \(\max_i Y_i/W(Y_i)\le 1/Y_*\), that true slot costs
\[
                             L(1+K\sqrt{GP/Y_*}).
\tag{4}
\]
To use it, union over the two orientations, keeping in each enumerated \(g_i\) class only the actual successful records for which the right side in the first expression of (2) is small. One may instead discard a whole tag if its computable (1) interval/pitch occupancy upper is too large; the good orientation has at least one cheap tag. Give arbitrary \(n^4\) opposite roots and at most \(n\) possibilities for their mate's partner, try the candidate list, and read the remaining two true roots by their nonzero exact complementary binary difference (divisors and a quadratic). Repeated or vanishing physical gaps are not put through that decoder. Once the roots are known the real \(p\) is a divisor of their actual \(t\), with only \(O(1)\) names in this superlinear dyad by polynomial height. This proves the original positive price \(L n^5 J(1+K\sqrt{GP/Y_*})\). If there are several possible pairs of slots, take their bounded union. Independent functions and arbitrary fits on the five genuine input roots are allowed; no late map may itself read \(p\) or the missing endpoint. This local estimate does not require a least example if its stated physical gates hold.

### Where the full fifth-power price applies

On a least pure cubic fixed-height example, all pairwise raw gcds are small by [two-slot descent](original-pure-minimal-two-slot-denominator-descent.md); hence the pairwise derivative gcds \(\gcd(3z_i^2,3z_j^2)\) are \(\le n^u\) after choosing the original raw-gcd exponent smaller. On a least example to the **stronger coefficient-uniform affine-height sector statement**, the same derivative-only excision works at all primes, including those dividing the leading coefficient. Here is the only supplement to [27a5323a](original-uniform-general-cubic-critical-denominator-descent.md): the content of \(F'=3Ax^2+2Bx+D\) divides 6 for primitive nonconstant coefficients \(A,B,D\). In the \(\ell\)-adic Gauss norm factorization, its content valuation plus the contributions from integral roots is the valuation at an integer \(x\): nonintegral roots have constant distances cancelling the leading coefficient in the norm. Thus \(d_0\mid F'(x)\) restricts to at most \(2^{\omega(d_0)}\) classes modulo a step at least \(\sqrt{d_0/6}\), by attaching each solution to a nearest integral algebraic root at each prime. After exact zeros are cut, \(\sum_{d_0}\#\{x:d_0\mid F'(x)\}\le Ln\). For \(d_0\ge n^u\), apply smaller-height affine descent on those progressions and Hölder to the two specified physical slots, exactly as in (1) of the cited note: their simultaneous cost is \(L n^{-c(u,\eta)}T\) for some fixed \(c(u,\eta)>0\). This does **not** use affine induction for a single fixed nonhomogeneous cubic.

The [short-window Hua cut](original-twelve-isolated-physical-chord-packets.md) also places every slot at distance \(>n^{1+c}\) from the sector center, at a fixed savings on the full counterexample, for sufficiently small \(c>0\) versus the hypothetical fixed excess \(T\ge n^{5+\delta}\). Choose \(0<\beta<c\), \(P\asymp n^{1+\beta}\), and then small \(u,\kappa>0\) with \(2\kappa+u<c-\beta\). We may take \(G=n^u,\ K=n^\kappa\) and \(Y_*\gg n^{1+c}\) in (4). Thus any such two five-slot forecasts cost only \(L n^5J\), even allowing an unnamed fixed-power factor \(n^\kappa\) of the actual lag cofactor. Also valid without re-running any bank: on any existing physical dyad for which \(K^2 G P\ll\min_i W(Y_i)/Y_i\), apply (4) directly. We do not silently replace \(P\) in an earlier signed theorem that specified \(R=n^e\).

For use as an actual positive bank, the native prime scale above can be chosen **before** matching. On the diffuse branch of the [original construction](original-diffuse-common-small-large-native-stars.md), \(U\gg n^{1+\delta/2}\) dyadic rows per \(B\) and \(P>n^{1+\beta/2}\), so \(R=U/P\) has a fixed power margin if \(c,\beta<\delta/2\). The standard unary cuts still work: signed raw aliases cost \(O(Ln/P)\) per point in prime average, each nonzero exact flag or gap difference has \(O(1)\) dyad prime factors, fixed exact \(G,S\) costs \(L\) rows, and the sum of same-residue pairs over primes and boxes is \(O(LNU(P+U))\). Prune \(G\bmod p\) bins above \(L_1 U/P\) before doubling with \(L_1\) a sufficiently large subpower. This discards a small averaged unary mass; Cauchy inside the survivors then gives the usual \(T_0/P\) matching scale for a positive proportion of primes. Remove equal exact \(G\) and the previous finitely many paid degeneracies, average orientations if required, and charge each real pair only once. Pairwise critical-gcd and short-window exceptional records cost a fixed power on the full original population and count only \(O(1)\) times by the nonzero lag, negligible with the old \(Q\) exponent chosen last. This supplies a true positive marked bank. No new signed lower from this scale choice is needed for the pricing result.

**Unpaid frontier.** For any predetermined common four-root vocabulary (optionally including the old \(Q\) and known scores), a fixed-power excess on this physical bank must put more than a power of \(n\) of \(d\) outside that vocabulary on almost all records, when its supported part has only subpower-many possible values. That part may include a deeper copy of the same native prime. With different endpoint-specific vocabularies, it is their *simultaneous* near-coverage that is paid, not coverage by their union. Arbitrary exact values of \(d\) remain record-dependent; this result is neither a proof that a short menu exists nor a proof of the scalar conjecture.

[Exact regression](../experiments/check_original_lag_complement_receiver.js): six integral cubics, 27,503 derivative-tagged CRT fibres (including leading-prime and critical cases), 2,742 real assigned nonzero lag-prime pairs, 21,936 signed orientation readbacks, 76,776 pair-product checks. Experiments do not prove the analytic large-bank extraction.