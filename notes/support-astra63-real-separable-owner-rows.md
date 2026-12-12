# Adaptive real nonlinear two-slot rows: a fixed-power receiver

**Proved receiver, not a source of real concentration.** For the original true cubic fourth-against-fourth equality on positive roots \(A\subset[1,M]\), a four-root source may select an exact separable nonlinear target reading
\[
             G(Y_1)+H(Y_2)=b(Y_4)                                      \tag{1}
\]
over the real numbers. The whole \(G,H\) and the entire function \(b:A\to\mathbb R\) may depend arbitrarily on the four true source roots. Here \(G,H\) are nonconstant real polynomials of degree at most \(D\), and at least one has degree at least two. The rule may also add an arbitrary multiple of the third target **score** \(f(Y_3)\), eliminating it using the exact original total; apply the hypotheses to the two effective polynomials after this removal. Degree bounds on score-polynomial compositions are read in the raw roots.

With \(n=|A|\), \(r=D^2+1\), and fixed \(f,D\), the number \(N\) of original octets satisfying the rule is
\[
                          N\ll_{f,D,\varepsilon} M^\varepsilon n^{6-1/r}.        \tag{2}
\]
A polynomial independent of one of the two variables costs only \(M^\varepsilon n^5\), by a single root and a true complementary pair. No condition is imposed on the sizes or arithmetic nature of the original real coefficients. For a more restrictive but useful one-parameter family below, any near-all fraction of the original excess is priced at fifth scale. None of these statements supplies a reading from excess alone.

## 1. Reduce arbitrary real coefficient data to a bounded number of component labels per owner

Write \(c\) for the actual common four-score integer, and replace the rule chosen by each source of this total by the entire rule maximizing its true accepted target count \(g(c)\). Write \(r_4(c)\) for the original source count, so \(N\le \sum_c r_4(c)g(c)\), \(\sum r_4(c)=n^4\), \(r_4(c)\ll L n^2\), with \(L=M^{o(1)}\) in the usual \(M^\varepsilon\) sense.

A polynomial \(\Phi(X,Y)=G(X)+H(Y)\) depending on both variables is indecomposable over \(\mathbb C\). If \(\Phi=h(\Psi)\), \(\deg h\ge2\), then the nonzero \(\Phi_X=G'(X)\) is divisible by the nonconstant \(h'(\Psi)\). A factor of a nonzero one-variable polynomial is a polynomial in that same variable, so \(\Psi\) depends only on \(X\) by degree in \(Y\), a contradiction. Thus [Bodin–Dèbes–Najib, arXiv:0811.4029, Introduction (1)–(3)](https://arxiv.org/pdf/0811.4029), the plane form of the Bertini–Krull and Stein–Lorenzini results, gives at most \(D-1\) values \(t\) for which \(\Phi-t\) is reducible over \(\mathbb C\).

A generic label specifies the nonconstant coefficient vector of \(\Phi\) up to scalar, so it names a family of irreducible level curves of this polynomial. A separate exceptional label is one actual irreducible affine component of one of the finitely many reducible levels; it does not move at all with \(Y_4\). Each owner has only \(O_D(1)\) labels. Every accepted ordered target record can be assigned to one actual irreducible curve in one such label family. For a fixed exact three-score total \(\sigma\), denote by \(R_\lambda(\sigma)\) the largest number of genuine target triples at that total on a single allowed curve of label \(\lambda\).

For any such triple the pair \((Y_1,Y_2)\) can occur with at most three choices for \(Y_3\). If an irreducible curve of degree \(d\le D\) has more than \(D^2\) distinct true integer pairs on it, then its polynomial equation can be normalized to integer coefficients of size at most \(M^{O_D(1)}\). In fact if the linear system obtained by evaluating the degree-\(\le d\) monomials at those integer pairs admitted a second independent polynomial solution, it would coprimely meet the irreducible curve in more than \(d^2\) points, contrary to Bézout. The one-dimensional kernel therefore has an integer generator given by maximal minors. In particular every generic label with a sufficiently rich actual fibre has a rational, polynomial-height separated representative (discard its constant coefficient). No Diophantine hypothesis on the source's supplied real coefficients is required.

We use a threshold \(\Lambda=M^{o(1)}\), large enough to dominate the absolute degree-dependent constants and the physical pair-sum divisor factor below. Write \(U_\lambda(\sigma)=R_\lambda(\sigma)\) when \(R_\lambda(\sigma)\ge \Lambda\) and zero otherwise. Contributions from all smaller fibres are \(O_D(n\Lambda)\) per owner: only \(n\) actual fourth roots, and boundedly many allowed components at the prescribed level. This is \(O_D(n^5\Lambda)\) in the original weighted stock.

## 2. Two different budgets: one label, and all labels

For every label,
\[
          \sum_\sigma U_\lambda(\sigma)^2\ll L n^2,\qquad
          \sum_\sigma U_\lambda(\sigma)^r\ll L n^r.                        \tag{3}
\]
For a generic label, on its chosen fibre assume \(H\) is nonlinear by interchanging the two named slots if necessary. If two genuine triples have the same value of \(G\) at their first roots, then their second roots lie in the same level of \(H\). For each first triple there are \(O_D(1)\) such second triples, including the score alias factor for the third root. Likewise sharing the third exact score gives only \(O(L)\) partners, since the other two have a common fixed true pair sum. Here the uniform physical pair-sum and nonzero score-difference divisor bound is [the real two-root bound](support-astra63-four-source-nonlinear.md#1-real-combinatorial-conventions). The threshold ensures that a fixed positive fraction of the ordered pairs in every contributing fibre have distinct \(G\)-values and distinct third scores.

Choose the two true first roots arbitrarily at cost \(n^2\); their actual nonzero \(G\)-difference fixes a nonzero integer \(H\)-difference after the constant common denominator is cleared. Any raw second-root difference divides this fixed nonzero polynomial-height integer, so there are \(L\) possible raw differences. For each nonzero raw difference the difference polynomial of \(H\) has degree \(\deg(H)-1\ge1\), giving \(O_D(1)\) true ordered second-root pairs. The third true score difference is determined by the equality of the two integer three-score totals and is nonzero on the counted pairs, so it too has at most \(L\) physical lifts. This bounds their total by \(L n^2\) before any fixing of \(\sigma\).

For an exceptional fixed curve, the number of raw pairs on it is \(O_D(n)\), by fixing one raw coordinate and counting polynomial roots and exceptional full columns. Choose two such pairs at cost \(O_D(n^2)\); off sharing the third score the same true nonzero divisor applies. Within each chosen fibre the partners sharing the third score are bounded by the same true pair-sum argument. Thus (3) holds here as well. The second estimate in (3) now follows from \(\max_\sigma U_\lambda(\sigma)\ll Ln\).

Across all labels a different estimate holds:
\[
                     \sum_{\lambda,\sigma}U_\lambda(\sigma)^r\ll_D L n^{r+2}.  \tag{4}
\]
In a sufficiently large taking of the same fibre, a fixed positive fraction of the ordered \(r\)-tuples involve \(r=D^2+1\) distinct raw pairs; each pair has at most three triples at fixed \(\sigma\). These \(r\) genuine pairs determine at most one irreducible curve of degree \(\le D\), by Bézout. It names at most two labels, one generic family direction and one exceptional fixed curve. The original unordered status is irrelevant: count all ordered true triples. Summing over their common \(\sigma\) gives at most
\(\sum_\sigma r_3(\sigma)^r\le(\max r_3)^{r-2}\sum_\sigma r_3(\sigma)^2\ll L n^{r+2}\).
The last inequality follows from \(r_3\le Ln\) and \(\sum r_3=n^3\). This proves (4).

## 3. Charge the true four-source stock

After the small-fibre contribution above, assign each owner \(c\) a label with greatest remaining accepted target count, losing only a bounded factor because each has \(O_D(1)\) labels. Split the owners by a dyadic target count \(G_0\) in that label and let \(Z_\lambda\) denote those owners of a given label in this dyadic part. Put \(S=f(A)\) as a **raw multiset**, so its score multiplicity is at most three, and let \(h_Z(\sigma)=\sum_{y\in A}1_Z(\sigma+f(y))\). Then
\[
 G_0|Z_\lambda|\ll_D \sum_\sigma U_\lambda(\sigma)h_{Z_\lambda}(\sigma),
 \qquad
 \|h_Z\|_1=n|Z|,\qquad
 \|h_Z\|_2^2\ll n|Z|+L|Z|^2 .
\]
The latter is exactly the true nonzero score-difference bound, with the zero difference estimated using the at-most-three score aliases. Interpolating \(\ell^1,\ell^2\) for the conjugate exponent \(r/(r-1)\), then using Hölder, gives for nonempty \(Z_\lambda\)
\[
 G_0^r |Z_\lambda|
   \ll_D \|U_\lambda\|_r^r\big(n^{r-1}+L n^{r-2}|Z_\lambda|\big).          \tag{5}
\]
If \(G_0\ge n^{2-1/r}\), (3) absorbs the second term on the right for sufficiently large \(n\) at polynomial height, or with an extra \(M^\varepsilon\) threshold at arbitrary height. By (4),
\[
                \sum_\lambda |Z_\lambda|\ll_D L n^{2r+1}/G_0^r .
\]
This interval contributes \(\ll L n^2 G_0 \cdot n^{2r+1}/G_0^r\ll L n^{6-1/r}\) original octets. Below the threshold the full source mass \(n^4\) gives \(n^{6-1/r}\) directly. At general height one can put the threshold at \(M^\epsilon n^{2-1/r}\); if that exceeds the full possible target count the low case alone suffices. Otherwise the same absorption is valid by choosing the internal divisor exponent much smaller than \(\epsilon\). The dyadic summation gives at most \(L\). This proves (2).

### One parameter: an actual fifth-scale receiver for stock of comparable mass

Suppose specifically the permitted curves are \(G(Y_1)+\alpha(c)H(Y_2)=b_c(Y_4)\), with fixed \(G,H\) and both varying values on every retained pair of triples. Here allow both \(G,H\) affine **in the true score**, since when fixing one score difference the other nonzero score difference then has the true divisor bound. The fixed-label \(\ell^2\) argument also applies if both are polynomials in the true scores, by factoring the score-polynomial difference by the true score difference, instead of the raw difference. If exactly one is nonlinear we can also use the preceding raw argument; allowing real coefficients in the fixed functions makes no difference once a rich actual irreducible level forces a true polynomial-height representative.

One may take \(r=2\) in (4) **for the regular family**: two triples of distinct \(G\)- and \(H\)-values uniquely determine \(\alpha\), regardless of the actual level. For exceptional labels in this one-parameter case, the exact polynomial equation from the owner already fixes \(\alpha\) from the same good pair; at a fixed \(\alpha\) its bounded list of exceptional components causes only an absolute factor. Inside an exceptional curve with neither variable constant one can discard pairs with identical \(G\) or \(H\) at the same bounded cost as before; a vertical or horizontal curve simply gives \(O(L)\) true triples at each \(\sigma\), paying the small baseline.

Fix \(r=2\) in (5). For \(G_0\) at least a sufficiently large subpower multiple of \(n\), use (3) to absorb and sum (4), obtaining \(\sum_\lambda |Z_\lambda|\ll L n^5/G_0^2\). Therefore the **unweighted** large target counts satisfy \(\sum_c g(c)^2\ll L n^5\) after the dyadic factor. The small target counts cost only \(Ln^5\) in the full weighted stock. Weighted Cauchy using \(\sum_c r_4(c)^2=T\) gives
\[
                      N\ll L n^5+L\sqrt{n^5T}.
\]
Thus \(N\ge T/M^{o(1)}\) of original stock would force \(T\le M^{o(1)}n^5\) on this branch. The displayed receiver is not an absolute \(Ln^5\) count independently of \(T\). No assertion is made that the two actual secant parameters in the general stock satisfy this exact linear, polynomial, or same-fibre hypothesis.

**Branch regression.** [Run 48999789720, job 150713502775](https://github.com/Su-long-ai/math/actions/runs/48999789720/job/150713502775) passed exact component-rank checks on real split/irreducible fibres, pure/nonpure exact original stock, and the genuine proper common-score triples (1,2,10) and (4,6,9) with an actual exact one-parameter projection.
