# Same-corpus splice: native transverse score, ordinary short-relation rejection, and many common supersingular models

**Pure-cube structural theorem on a hereditary counterexample. Main arbitrary-set bound remains open.** This combines the previously *alternative* original transverse selector on an actual binary score change and the ordinary resultant selector on a change of the actual cross product. It also retains a growing set of exact common supersingular models, rather than merely equality of traces or twist classes. The exact integer source is the same ordered eight roots throughout. Prior inputs are [native transverse excess at typical prime pairs](support-native-transverse-excess-at-typical-prime-pairs.md), [adaptive marked-relation rejection, especially §6](support-native-quartic-marked-short-relations.md), and [the pure supersingular pair-color construction](support-pure-transverse-supersingular-axes.md). The additional work is to price a **subpower composite** before the independent bins, not to identify the two native directions.

## 1. Quantitative source statement

Take the positive one-sign pure-cube hereditary maximizing \(A\), \(n=|A|\), \(M\le n^{C_0}\), and \(T=E_8(A)\ge n^{5+\delta-o(1)}\) at a fixed positive power \(\delta\). Fix a desired short-coefficient exponent \(0<\nu<1/2\) and a small fraction \(0<\epsilon<1/4\). Fix \(0<d<b<1-2\nu\), and put
\[
 m=\lfloor(\log n)^d\rfloor,\quad X=\exp((\log n)^b/m),\quad {\mathscr R}=X^m.
\]
Choose \(R\) as the product of one prime from each of \(m\) disjoint balanced banks of \(r\asymp X\), \(r\equiv11\bmod12\). Then \(R={\mathscr R}\exp(O(m))=n^{o(1)}\) and the number of choices is \({\mathscr R}\exp(-O(m\log\log n))\) up to bounded factors. There are two independent root-scale primes \(p,q\asymp n\). There may also be any fixed positive number \(J\) of independent ordinary prime banks \(\lambda_j\asymp n^{\beta_j}\), with fixed \(\beta_j>0\) and \(\beta=\sum_j\beta_j<\delta\). Take \(\beta_j<1\) and separate banks even when exponents coincide. Fixed reduced progression constraints on the banks do not change the argument. Let \(Q=\prod_j\lambda_j\).

Write the actual four-root signed rows as \(x=(x_+;x_-)\), \(y=(y_+;y_-)\); put \(t=T_\mathbb{Z}(x_+)-T_\mathbb{Z}(x_-)=T_\mathbb{Z}(y_+)-T_\mathbb{Z}(y_-)\), and \(h=T_\mathbb{Z}(x_+)-T_\mathbb{Z}(y_+)\). Here \(T_\mathbb{Z}\) is the exact binary sum of cubes. For nearly all eligible label tuples the same original true octuples number \(\ge n^{3+\delta-\beta-o(1)}\), each with
\[
 t h (K_x-K_y)\ne0,\qquad pR\mid t,\qquad q\mid h,\qquad RQ\mid K_x-K_y.
\]
The residues \(q\nmid t,\ p\nmid h\) and the usual original root-scale \(p,q\) endpoint flags may be retained by their existing fifth-scale trim. At each ordinary \(\lambda_j\) the two marked points are on the **same smooth** reduction, \(\lambda_j\nmid tK_xK_y\), and
\[
 [i]\overline Z_x\ne[j']\overline Z_y
        \quad \big(1\le |i|,|j'|\le (\log n)^\nu\big).
\]
Here \(j'\) is an integer multiplier, not a prime index. Each of these two points can simultaneously have order \(>\lambda_j^\xi\) for any fixed \(\xi<1/3\). At at least \((1-2\epsilon)m\) prime factors \(r_i\) of \(R\), the true reductions are the same smooth supersingular \(j=1728\) Weierstrass model, with both actual point orders \(>2^{-\gamma} r_i^\gamma\) for a sufficiently small fixed \(\gamma>0\). At those axes the four signed roots and cube scores are separated within each row as in the earlier coloring lemma; no joint all-eight signed separation at the \(r_i\)'s is asserted here. The exact rational points are nontorsion and the true curves can be required geometrically nonisogenous. The small-coefficient exclusion is at the ordinary \(\lambda_j\), not automatically at the supersingular \(r_i\)'s.

Summed and forgetting all labels, this is still \(n^{5+\delta-o(1)}\) genuine actual records, so it loses no fixed excess exponent despite the additional independent prime families. We do not infer that the original old positive \(q\) can always itself be an ordinary resultant mark.

## 2. Quantified hereditary mask for subpower products

A fixed-power cutoff for all common divisors would be too coarse to select a *subpower* composite \(R\) with all its critical subproducts outside a global heavy list. Instead restrict the original hereditary paired-divisor proof to the set \(\mathcal D\) of subproducts using exactly \(\ell=\lceil\epsilon m/2\rceil\) distinct banks. Put \(D_*=X^\ell={\mathscr R}^{\epsilon/2+o(1)}\). Each actual nonzero score is polynomial height. It has only \(O(\log M/\log X)\) candidate prime divisors in the \(X\)-range, and thus attaches at most
\[
 {\mathcal A}=(C\log M/\log X)^m
      =\exp(O(m\log\log n))={\mathscr R}^{o(1)}=D_*^{o(1)}
\]
eligible subproducts or whole products (choose \(C\) depending on fixed height degrees). Consequently \(\sum_{D\in\mathcal D}W_D\le n^2\mathcal A\) for the actual distinct-root same-score pair count \(W_D\) modulo \(D\) in the **original** \(A\). For fixed \(0<\sigma<1/2\), mark \(D\) hot if a score residue cell exceeds \(nD_*^{-\sigma}\). There are \(O(D_*^{2\sigma}\mathcal A)\) such \(D\)'s. Each fixed candidate \(D\) is contained in the uniform product \(R\) with probability \(\le(\min |\mathcal B_i|)^{-\ell}=D_*^{-1+o(1)}\), since its factors identify the banks. Hence almost every admissible \(R\) has no hot \(\ell\)-subproduct.

On each cold \(D\), the **same Fourier small-cell estimate** as in §2 of the supersingular note (now modulo this composite, which does not change its proof) gives
\[
 \|G_D\|_4^4\ll T D_*^{-\sigma\chi}W_D/n^2,
\]
where \(\chi>0\) is the original hereditary exponent and \(G_D\) counts its genuine nonzero chords. Sum over \(D\in\mathcal D\). At any nonzero exact row level \(t\), all witness \(D\)'s divide \(t\), so Cauchy over at most \(\mathcal A\) witnesses and Parseval show that the squared union row count of two disjoint opposite nonzero score chords sharing some cold \(D\) is \(\ll T D_*^{-\sigma\chi}\mathcal A^2\). Pairing with an unrestricted actual row of equal \(t\) costs \(\ll T D_*^{-\sigma\chi/2}\mathcal A=T{\mathscr R}^{-\epsilon\sigma\chi/4+o(1)}\). This is on the original octuples **before** any \(q,Q,K\) re-binning. No generic \(\tau(M^{O(1)})\) divisor estimate is substituted here: it could dwarf the \({\mathscr R}\)-scale saving. The quantitative product-attachment bound is the relevant one.

## 3. Pre-masking, and the first exact \(pR\mid t\) square

Retain the pair-color construction of the supersingular note, now with \(H=\lfloor X^\gamma\rfloor\) and sufficiently small fixed \(\gamma<\epsilon\sigma\chi/200\). Its local palette size \(O(H^3)\) forbids the order-\(\le H\) slopes or in-row signed collisions between different raw pair residues of one common nonzero score. Its cost in the original fourth power of the binary-pair polynomial, with four independent local score bins before selection, is at most \({\mathscr R}^{12\gamma+o(1)}\). More precisely, nearly all \(R\) have at least a fixed fraction of original scalar octuples with the four literal original binary scores distinct/nonzero modulo every \(r_i\), plus the two slots of each binary pair signed-separated there. This follows by the same elementary prime-divisor bound on nonzero exact score or root sums/differences, since each \(r\)-bank has \(\gg X/(m\log X)\) choices and \(X\) exceeds every power of \(\log n\). Apply positivity to the fixed resulting masked **binary-pair polynomial** at the modulus \(pR\); the first square at \(t\ne0\) has size at least \(c T{\mathscr R}^{-12\gamma-o(1)}/(pR)\).

As in the supersingular order argument, an individual bad \(r_i\) in a retained physical four-root row must give the **identical unordered raw pairs** across the two signs. For \(K=0\) use the first score equality and bijective cubing for the complementary opposite pair; \(L=0\) follows from equal sum and common nonzero cube score; for an order or signed-privacy failure distinct raw pairs are forbidden by the palette. If a true row has at least \(\epsilon m\) bad factors of \(R\), some single one of the two matchings works for at least \(\ell\) factors. Their product is a cold \(D\in\mathcal D\) dividing both actual opposite nonzero score chords of that matching. Section 2 pays the original octuples with such a row. After attaching \(p,R\) via nonzero \(t\), the cost is still \(T{\mathscr R}^{-\epsilon\sigma\chi/4+o(1)}\), strictly smaller than the first mask loss. Aggregate Markov retains the first-stage floor at nearly all \(p,R\). This is a row deletion at this stage, not a claim of cancellation after the tighter transverse/ordinary bins.

Also delete vertices violating the **ordinary fixed-power hereditary gcd-menu condition** of [the marked-relation note, §2](support-native-quartic-marked-short-relations.md#2-relative-reduction-from-the-original-positive-supplier), with a fixed sufficiently small \(\sigma'\) in that condition. It is a separate condition, on the two actual raw-gap gcds in the same row, inherited from the *original* \(A\). Its usual power-saving original cost still dominates the subpower first loss after attaching \(p,R\) only \(n^{o(1)}\) ways. Exact repeated endpoints and singular integer fibres have their usual fifth-scale or fixed-\(t\) divisor payments. Let \(b_t\) denote the resulting positive row populations for fixed good \(p,R\), and \(S=\sum_t b_t^2\gg n^{4+\delta-o(1)}\).

We can assume the first root-scale bank has ordinary logarithmic density: for almost all \(p\) in any fixed progression, \(\sum_t b_t\le\sum_{C\bmod p} d_C^2\le n^{3+o(1)}\), since each nonzero exact difference of two binary scores attaches boundedly many such \(p\), while the exact equal-score case has divisor multiplicity. The exact nonzero attachment bound and the fixed-progression prime number theorem allow a polylogarithmic Markov slack here. Thus, for any fixed \(0<\eta<\delta\), pools \(b_t<n^{1+\eta}\) are negligible in \(S\) and are removed. This size condition is required for the hereditary moment curve bound used below.

## 4. Join the true ordinary resultants and original transverse marks

For each ordinary candidate \(\lambda_j\), remove vertices failing good reduction, or with \(\lambda_j\mid t K\). For a fixed row there are only \(O(1)\) such primes of height \(n^{\beta_j}\). The optional individual order subfilter \(>\lambda_j^\xi\) at these **fresh** primes can be purchased by the same marked-point height argument: a fixed true nontorsion point has at most \(O(\lambda_j^{3\xi})\) such bad candidate primes up to fixed constants (sum \(O(k^2\log M/\log \lambda_j)\) through \(k\ll \lambda_j^\xi\)). Average the total vertex-pair mass against \(\sum_t b_t^2\) before any new positive binning, and use Markov. For almost every ordinary prime tuple these deletions leave \(1-o(1)\) of \(S\). Non-torsion of the exact vertices follows already for large inputs from their many supersingular orders and the rational torsion bound.

The adaptive relative relation estimate for the ordinary \(\lambda_j\) is applied to the pre-binned \(t\)-pools. The earlier proof applies unchanged at fixed scale \(\lambda_j\asymp n^{\beta_j}\), except for two explicit replacements. In its graph proof discard \((t,\lambda_j)\) bins where a \(K\bmod\lambda_j\) cell exceeds \(b_t n^{-\beta_j/4}\); at most \(O(n^{\beta_j/2})\) such primes per \(t\) by bounded nonzero \(K\)-difference attachment and the subpower exact \((t,K)\) fibre. Weighted averaging over \(t\) makes their lost \(b_t^2\) negligible for almost all \(\lambda_j\). In the interpolation use \(\log\lambda_j\ge(\beta_j-o(1))\log n\), so the constant in the required number of distinct hits changes, but not the exponent. The first-stage pools \(b_t\ge n^{1+\eta}\) have the same fixed-power exact moment-carrier bound from their inherited gcd menu; choose \(\sigma'\ll\eta\). The degree bounds and weighted quotient interpolation in §6 apply to the numerator height of \([i]Z\) with \(1\le |i|,|j'|\le(\log n)^\nu\). Thus, on the remaining \((t,\lambda_j)\), the total bad ordinary relation count summed over \(\lambda_j,t\) for fixed \(p,R\) is at most
\[
 S\exp(-c_1(\log n)^{1-2\nu}),
\]
up to a bounded power of \(\log n\), absorbed by reducing \(c_1>0\). This bound is **not yet conditioned on the other prime marks**. Delete its \((t,\lambda_j)\)-atypical bins before retaining the Cauchy lower below; their first-stage weight \(b_t^2\) is already controlled independently. The estimate remains valid after all the vertex restrictions.

For each surviving \(t\) co-bin the actual rows by
\[
 \big(T_\mathbb{Z}(x_+)\bmod q,\ K_x\bmod RQ\big).
\]
There are at most \(qRQ\) cells. This produces \(\gg S/(qRQ)\) paired genuine records at fixed \(p,R,q,\lambda_1,\ldots,\lambda_J\), for almost all the ordinary tuples and initially all the independent transverse \(q\)'s. Exact \(h=0\), exact equal \(K\), and the optional equal geometric isogeny class each cost \(n^{3+o(1)}\) at these labels by the binary-score or fixed-\((t,K)\) fibre bounds, including the nonconstant rational \(j(K)\) test; these are lower order at \(\beta<\delta\).

Now sum over the ordinary banks and the \(q\)-bank **for fixed \(p,R\)**. Their logarithmic densities restore the \(qQ\) denominator up to \((\log n)^{O(1)}\), leaving a paired lower \(\gg S/[R(\log n)^{O(1)}]\). Each pair violating the relative cutoff at some chosen \(\lambda_j\) has at most \(O(1)\) eligible independent \(q\)'s by \(q\mid h\ne0\), and at most \(O(1)\) choices of each other \(\lambda_i\) by \(\lambda_i\mid K_x-K_y\ne0\). Hence its total multi-marked bad mass is still bounded by the displayed ordinary short-relation bound times fixed constants. Because \(b<1-2\nu\), this is negligible against the new lower even with the **full** \(1/R\) charge. Pointwise lower scales within a fixed \(p,R\) only differ by constants across these ordinary and transverse banks; Markov gives the clean bound for nearly all their tuples. This order, including \(h,K_x-K_y\ne0\) before bounding attachments, is essential. Applying the root-scale \(q\) condition directly to a fixed \((\lambda_j,t)\) tiny selected subpool would not justify the interpolation bound.

Finally sum \(p,R\) using their already typical first-stage lower; all old true masks of global \(n^{5+o(1)}\) aggregate cost still attach only \(n^{o(1)}\) total labels by the nonzero divisors. The lower over the full label set is \(T{\mathscr R}^{-1-12\gamma-o(1)}=n^{5+\delta-o(1)}\), with the per-label sizes claimed in §1. Each SS-good row had fewer than \(\epsilon m\) bad \(R\)-factors, so at least \((1-2\epsilon)m\) are common good for every resulting genuine octuple. This proves the splice. The earlier explicit supersingular alias examples show why the separate ordinary short-relation test is not interchangeable with a putative relative test at the \(r_i\)'s.

## 5. Optional common binary score at the supersingular axes, and a signed-relative arithmetic sieve

One can also retain \(R\mid h\) in §§1–4, so **all four literal binary pairs** have one nonzero score \(C\bmod r_i\) at each good supersingular prime. Add \(T_\mathbb Z(x_+)\bmod qR\), instead of modulo \(q\), to the final genuine bins, while continuing to use \(K_x\bmod RQ\). This costs one extra \(1/R\) only. All fixed-power and pointwise comparisons above are unchanged: the weighted target against which the ordinary short-relation bound is used becomes \(S/[R^2(\log n)^{O(1)}]\), still much larger than \(S\exp(-c_1(\log n)^{1-2\nu})\). In particular the original independent \(q\)-axis \(q\mid h\), with \(q\nmid t,\ p\nmid h\) after the legacy deletion, is not replaced by this additional common-score condition.

This option gives an exact conditional sieve for **signed equality** \(Z_x=Z_y\bmod r_i\) at a good supersingular prime; it is not a prevalence estimate. Write \(a,b,c,d\) for the actual ordinary binary sums of \((x_+,x_-,y_+,y_-)\), and \(A=T_\mathbb Z(x_+)\) for the exact first binary cube score. Each is positive on this input, and \(a,b,c,d\) are nonzero modulo \(r_i\) since their common cube score \(C\) modulo \(r_i\) is nonzero (\(x^3+y^3\) is divisible by \(x+y\)). For the two exact moment pairs write \((L_x,U_x),(L_y,U_y)\); the good local filters have \(L_x,L_y\ne0\bmod r_i\).

At \(t=0\bmod r_i\), the common moment curve is the smooth quartic \(Y^2=-3L^4+36K\). Equality of the signed marks \([2P-D_\infty]\) is precisely difference of the actual moment points by a rational \(2\)-torsion translation. Besides the identity, its translations are
\[
 (L,Y)\mapsto(-L,-Y),\qquad
 (L,Y)\mapsto(\lambda/L,-\lambda Y/L^2)
    \quad(\lambda^2=-12K),
\]
when the indicated roots \(\lambda\) are in the prime field and include both signs. The rational maps extend to the smooth projective quartic. They are involutions without fixed points: the first switches the poles and cannot be fixed over \(L=0\) since \(K\ne0\); the second exchanges \(L=0\) with the poles, and a potential finite fixed point would have \(L^2=\lambda,Y=0\), inconsistent with \(72K\ne0\). On a genus-one torsor such involutions are translations by nonzero \(2\)-torsion (a nontranslation with linear part \(-1\) has geometric fixed points). They exhaust the possibilities by the size of the \(2\)-torsion or by the explicit \(0,\pm\sqrt{-432K}\) roots on the short model. In particular, a square \(K\) at \(r_i\equiv11\bmod12\) leaves only the first nontrivial translation.

In the identity/simultaneous-sign branch, swap the two sign pairs of \(y\) if appropriate, writing \(c',d'=(c,d)\) or \((d,c)\). The common exact signed-root score modulo \(r_i\) is unchanged by that swap because \(t=0\). Thus \(L=a-b=c'-d'\ne0\) and \(U_x=U'_y\) modulo \(r_i\). On a binary pair of ordinary sum \(a\) and local cube score \(C\), its square sum is \((a^2+2C/a)/3\). It follows that
\[
 3U_x/L=a+b-2C/(ab)=c'+d'-2C/(c'd'),
\qquad
 (a-c')\big(ab c'd'+C(a+d')\big)=0\bmod r_i .
\]
If the first factor vanishes, then \(a=c'\), \(b=d'\), and the common score and each sum determine the pair product. This is a two-pair raw residue alias between the rows, up to the two unordered-pair orientations. Otherwise \(r_i\) divides the **positive, cubic-height** exact label
\[
  \Xi_{d'}=bcd+\big(a^2-3x_1x_2\big)(a+d')>0
\]
where \(x_1,x_2\) are the actual upper roots of row \(x\). Indeed \(C\equiv A=a(a^2-3x_1x_2)\) and \(a\) is a unit. In an inverted branch \(L_xL_y=\lambda\); using \(12K=L_x^4+3U_x^2\bmod r_i\) gives instead
\[
 r_i\mid\Psi:=L_x^2L_y^2+L_x^4+3U_x^2>0 .
\]
This is positive of quartic height since \(L_x\ne0\) on any such good prime. In particular, many signed relative equalities with **no raw alias** force a subproduct of them to divide one of the three specified positive integer labels \(\Xi_d,\Xi_c,\Psi\), by pigeonhole. These are true algebraic restrictions with no identically-zero positive-source escape, but their divisibility is not shown to be statistically independent of \(t,h,K_x-K_y\). The conclusion does not treat the additional hyperelliptic sign in projective \(u\)-coordinate equality \(Z_x=-Z_y\).

There are actual modular common-score examples, so the positive label cannot be turned into an unconditional finite-field impossibility. For instance at \(r=59\), ordered rows \((4,31;8,53)\), \((5,26;17,40)\) have all eight raw and cube residues jointly distinct up to sign, \(C=1,L=33,U=51,K=3\) in both, and identical marked point \((46,22)\) of order \(30\) on the smooth common model. This finite-field fixture is not a claimed real lift at all eligible axes (the fully native real fixtures in the supersingular note did not impose \(r_i\mid h\)). Even with the common-score option, it is the **ordinary** prime cutoff of §4, not this arithmetic sieve, that supplies proven relative separation on the real positive source.
