# Genuine old-prime full-cross signs do not price exact resultant squareclasses

This is an explicit integer **counterexample to a local inference**, not to the scalar \(n^5\) estimate. There is one fixed cubic, one early actual quartet, one true exact signed four-root level, and one actual superlinear old prime dividing that level. A polynomially large physical roster has all original raw and signed score residues isolated there. The full native raw, score, and raw-times-score crossing signs at that old prime can all be \(+1\) against the early quartet, while the exact integer full raw and full score resultants run through \(n^c\) distinct rational squareclasses. No hidden endpoints are counted as already known. A separate fixed-cubic variant also gives broad exact full curvature-quotient classes. The construction is a single affine family (an already payable type); it does not reproduce a hypothetical fixed-power scalar excess or any additional richness assumptions of a non-affine final branch.

## 1. The actual old prime and exact four-root family

Take \(k\to\infty\) through integers with an actual prime \(p\mid k^2+1\) and \(p\gg k^{1.312}\). This follows from [Grimmelt–Merikoski, arXiv:2505.00493v1, Theorem 1.1](https://arxiv.org/html/2505.00493v1#S1.Thmtheorem1), with \(a=h=1\): the harmonic Legendre-character hypothesis for this fixed character modulo 4 follows from the ordinary prime number theorem for the two reduced classes. The theorem gives \(p>X^{1.312}\) for \(k\in[X,2X]\), enough for the displayed fixed-constant comparison. In particular \(p\gg k^{6/5}\), \(p\le k^2+1\), \(p\equiv1\bmod4\), and \(v_p(k^2+1)=1\).

For a fixed positive integer \(c\), use the **fixed** cubic \(f_c(x)=x^3-c^2x\) and the signed actual row
\[
 A(T)=(T+c k^2,\ kT-c,\ -T+c k^2,\ -kT-c).
\]
The physical roots are its absolute values; the displayed signs are those in its actual cubic sum. Direct expansion gives
\[
                    \sum_i f_c(A_i(T))
        =t=2c^3 k^2(k^2-1)(k^2+1),                                \tag{1}
\]
independent of the actual integer parameter \(T\). Thus \(p\mid t\), and \(v_p(t)=1\) once the finitely many primes dividing \(2c\) are excluded. Two such rows compared with opposite signs give a true original four-plus/four-minus eight-root equality in all the ranges described below.

Take \(N=\lfloor k^{6/5}\rfloor\). For \(c=1\), fix \(T_0\asymp k^{7/5}\) and let the other real \(T\)'s vary over \(I=T_0+[N,2N]\). In this range \(T\ll k^2\), so the displayed pattern is three-plus/one-minus on each row, and each full compared octet is exactly four-plus/four-minus. All physical roots are positive, all grow with \(k\), and they are on the genuine one-sign monotone \(f_1\) tail. Their height is \(M\asymp kT_0\asymp N^2\). If the particular old layout requires two-plus/two-minus on **each** row, instead take \(T_0\asymp 2k^2\), with the same width \(N\). Then the signs are \(+,+,-,-\), and the height is \(M\asymp k^3=N^{5/2+o(1)}\). This second version uses polynomial height but is not presented as critical-height two-plus/two-minus data.

At \(p\), the row has raw values \(-c+T\alpha\) for \(\alpha\in\{1,-1,k,-k\}=\boldsymbol\mu_4(\mathbb F_p)\). Its literal raw monic polynomial becomes \((Z+c)^4-T^4\). For the signed raw and score full crossing products against the fixed early quartet \(A(T_0)\), use
\[
 R_0(T)=\prod_{i,j}(A_i(T_0)-A_j(T)),\quad
 R_f(T)=\prod_{i,j}(f_c(A_i(T_0))-f_c(A_j(T))),\quad
 R_Q(T)=R_f(T)/R_0(T).
\]
The exact identity \(R_Q=\prod_{i,j} Q(A_i(T_0),A_j(T))\) uses \(Q(X,Y)=X^2+XY+Y^2-c^2\). At \(p\),
\[
                         R_0(T)\equiv (T^4-T_0^4)^4\bmod p.        \tag{2}
\]
For any two distinct rows in the eventually isolated true roster the same identity gives a nonzero fourth power, so the unmasked full **raw** sign is \(+1\) on the whole corresponding actual product, not merely on a principal character chosen after averaging. For score and mixed signs, we now preserve a nominated \(+1\) branch against the early quartet.

## 2. Generic old-phase positivity with genuine physical isolation

For the two \(c=1\) ranges choose \(T_0\) from \(O(1)\) consecutive actual integers near the announced scale, avoiding the following fixed-degree exceptions modulo \(p\). At the old measuring prime, the sixteen curvature factors in \(R_Q(T)\) are
\[
 \beta^2 T^2+\beta(\alpha T_0-3c)T+\alpha^2 T_0^2-3c\alpha T_0+2c^2,
 \qquad \alpha,\beta\in\boldsymbol\mu_4.
\]
Over \(\overline{\mathbb F}_p(T_0)\) each is irreducible: its discriminant up to the nonzero \(\beta^2\) factor is \(-3\alpha^2T_0^2+6c\alpha T_0+c^2\), which has two distinct roots for \(p>3,\ p\nmid c\). The sixteen quadratics are pairwise nonproportional: in the coefficient of \(T\) after making them monic the constant reads \(\beta\), and then the linear part reads \(\alpha\). Their individual discriminants and pairwise resultants therefore give only a bounded number of bad \(T_0\bmod p\). Outside those choices \(R_Q(T)\bmod p\) is a squarefree degree-32 polynomial. Also avoid the bounded number of intrinsic within-row raw or score signed aliases at \(T_0\). For raw values this follows from their distinct nonzero affine slopes, with the \(\alpha,-\alpha\) sum equal to the nonzero \(-2c\). For score values opposite leading terms can cancel only with opposite \(\alpha\), whose exact polynomial sum is \(-6c\alpha^2 T_0^2\), not identically zero. All individual zero tests are likewise bounded.

On every arithmetic progression of actual \(T\)'s in \(I\) with step coprime to \(p\) and number \(B\le p\) of entries,
\[
 \left|\sum_T \chi_p(R_Q(T))\right|\ll \sqrt p\log(2p).
\]
This is ordinary completion of the interval in its progression parameter and the [multiplicative–additive Weil bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) for the fixed-degree nonsquare polynomial. The complete untwisted estimate is also square-root. The raw fourth power (2) then implies that wherever \(R_Q(T)\) has the prescribed residue sign \(+1\) and the roots are private, both native \(R_f\) and \(R_0R_f\) signs are \(+1\) as well. On \(I\) itself this leaves \((1/2+o(1))N\) choices. Removing the bounded number of local aliases in each \(A(T)\), and equality up to sign with any of the early actual quartet's raw or score residues, costs only \(O(1)\) actual \(T\)'s: each comparison is a nonconstant polynomial of degree at most three and \(I\) has width \(N<p\).

Finally, over all these remaining \(T\)'s, join two vertices if some signed raw residue or signed score residue agrees up to sign between their two physical rows. This conflict graph has **bounded degree**: fixing a raw or score slot on one row reads at most three \(T'\)'s in this width-\(<p\) interval for each other slot and sign. A fixed proper coloring produces genuine physical rosters with ambient signed isolation at the original old \(p\). A set of desired marked vertices can first be reduced to one independent color with constant loss, and then extended greedily inside the positive old sign pool to a maximal independent set of size \(\gg N\). Its actual physical stock, including the fixed early quartet, has \(n\asymp N\). Thus the announced \(M\) and superlinear \(p\) are with respect to the **whole actual input**, not the number of specially chosen certificates.

## 3. Broad exact signed squares, even on the nominated old sign

For \(c=1\), the rational polynomial \(R_0(T)\) has a simple integer root at
\[
                   \tau=k T_0-1-k^2
\]
from the single actual cross match \(T+k^2=kT_0-1\). There is no other equality at \(\tau\): the \(k\)-slope targets there have larger magnitude of order \(k^2 T_0\), and the remaining negative target \(-\tau+k^2\) cannot equal \(-kT_0-1\) (difference \(2(k^2+1)\)); in the two-plus/two-minus range it is also far from the smaller negative input. The other earlier positive roots are distinct by size. The \(f_1\) resultant \(R_f\) has this same simple root, because the earlier raw values all have large magnitude, the other quadratic-curvature factors do not vanish at any real argument there, and the actual matching derivative is \(3(kT_0-1)^2-1\ne0\). Thus write
\[
 R_0=(T-\tau)H_0(T),\qquad R_f=(T-\tau)H_f(T),\qquad
 H_0(\tau)H_f(\tau)\ne0.
\]
The polynomials are integral and all these numbers have size bounded by fixed powers of the ambient height, even though \(\tau\) need not be in \(I\).

Choose auxiliary primes \(P\) in a dyadic range \(\asymp N^{1/20}\) distinct from the fixed old \(p\). Discard the \(O(1)\) dividing the nonzero \(H_0(\tau)H_f(\tau)\). For each remaining \(P\), in the actual progression \(T\equiv\tau\bmod P\) inside \(I\) there are \(\asymp N/P\gg k^{57/50}\gg\sqrt p\log p\) entries. Section 2 gives choices of the actual \(T\) with the specified \(+1\) old sign. Excluding \(T\equiv\tau\bmod P^2\) costs \(O(N/P^2+1)\), and the bounded unit and early-row exclusions do not exhaust the progression. Choose one such actual \(T\) for each auxiliary \(P\). Then
\[
                         v_P(R_0(T))=v_P(R_f(T))=1                   \tag{3}
\]
over \(\mathbb Z\); these valuations have nothing to do with the old \(p\). Because every nonzero polyheight value has only \(O(1)\) distinct prime divisors in this auxiliary range, each exact rational squareclass can carry only \(O(1)\) of these distinct certificates, for both raw and score products. A fixed exact common scaling by any nonzero rational determined from the early quartet and \(t\) permutes the classes and does not alter their number.

There are \(\gg N^{1/20}/\log N\) candidate auxiliary primes. Choose one independent color of their actual \(T\)'s, which only loses a constant factor (also each \(T\) can represent at most \(O(1)\) primes). Extend to the maximal independent old-positive roster as in Section 2. Hence at the **same** old \(p\), early actual quartet, exact \(t\), and fixed + native sign against that quartet, both full resultants have \(\gg n^{1/20}/\log n\) exact squareclasses realized on physical original eight-root records. A small predicted menu is not an informal corollary of q-private roots, true \(p\mid t\), or positive quadratic signs.

## 4. Full curvature quotient variant and exact scope

For the quotient itself, take the different but again fixed cubic \(f_7(x)=x^3-49x\), and fix \(T_0=5-7k^2\), so the early first signed raw is \(5\). At \(\tau=T_0-2\) the corresponding target raw is \(3\), and \(Q(5,3)=0\) is simple with derivative in the true target raw \(11\). No other curvature factor vanishes at that real value of \(T\): \(X^2+XY+Y^2=49\) would require both magnitudes less than \(9\), and the only small raws in these two evaluations are the displayed \(5,3\). No raw factors vanish at \(\tau\) either. Thus (3) holds for \(R_Q,R_f\) instead of \(R_0,R_f\).

Here the old-prime starting residue is fixed \(T_0\equiv12\bmod p\), so one must verify it is not a bad specialization rather than freely moving the early quartet. Over \(\mathbb Q(i)\), with \(c=7\) and \(T_0=12\), the polynomial product of Section 2 is squarefree: the [reproducible exact gcd check](../experiments/support_old_prime_positive_squareclass_family.js) proves nonzero resultant by the specialization \(i\mapsto204\bmod41617\). This suffices because the polynomial is integral over \(\mathbb Z[i]\) and keeps its degree there. Thus only finitely many rational primes are bad for that fixed specialization. The same auxiliary-prime/old-positive selection applies. This quotient variant has a small fixed raw anchor and is not a claim about an all-roots-long same-sign score tail; it is useful to distinguish the exact curvature class from an old quadratic sign.

The [fixture](../experiments/support_old_prime_positive_squareclass_family.js) verifies the old prime \(41617\), the exact scalar identity, signed ambient isolation of all sixteen raw/score port types, and genuinely distinct certified classes for the critical three-plus-one layout, the positive two-plus-two layout, and the quotient variant. Each candidate in the retained family actually has \(+1\) for the measured full raw, full score and raw-times-score signs against the same early quartet. No root is replaced by a finite-field synthetic score.

**What stays open.** These are low-dimensional exact-row families, and the older polynomial-chart deletions can recognize their concentration. The constructions do not exhibit an original \(n^{5+\delta}\) positive scalar source, a generic carrier, a second independent true old prime on the same source, or a controlling sequence of old folds that varies with the unknown pair. They show specifically what a proposed *local squareclass forecast from the old mark plus phase* must use beyond the audited true level, genuine one-prime sign and isolated anchors. The scalar proof remains OPEN.
