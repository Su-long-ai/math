# The unchanged native checkerboard works on the full original rows: removal of the matching-product exception

The [two-recut theorem](original-two-recut-complete-record-mixed-operator.md) gave same-source dispersion against independent calibrations of both original four-root records, but its one-mode test chose the chart based on the row. **That choice is no longer necessary.** Test just the one fixed native \(L_1(e,f')=(H,\nu)\) in the original orientation, with its literal integer records and static original pair weights \(|w_{ef'}|\le1\). All notation, positive dead-axis trim and Haar sampling are as in the linked proof. Quantitatively,
\[
 \mathbb E_{m_p}\sum_{p,t}\sup_{|a_e|,|b_{f'}|\le1}
 \left|\sum_{e,f'\in\mathcal R_{p,t}}a_e b_{f'}w_{ef'}m_p(L_1(e,f'))\right|
 \ \ll L S_0(n^5/S_0)^{1/4},
 \quad S_0=\sum_{p,t}R_{p,t}^2,\ L=M^{o(1)}.
\]
Rows and columns can recalibrate after seeing the mode. At a given prime the **identical** mixed mode is shared by all \(t\). Both uniform Haar and Haar restricted to primitive multiplicative and nonzero additive frequencies are valid at the stated subpower loss. The same proof works on any one consistently relabelled genuine recut. This is a statement about the original eight-root observable **without** a recut switch or a second independently supplied mode. It is not a uniform estimate against an adversarial fixed frequency, and does not provide a coherent signed lower from the original positive count.

**New relative-pair estimate.** Keep the notation of §1 of the linked proof: two original reference records have gaps \((j,k),(J,K)\) and old native score \(g,g'\). Their endpoint sums are \(X,Y;X',Y'\) in the same order. Away from shared first or second gaps that proof excluded every two-dimensional fibre of the relative joint map except possibly \(jk=JK\); it also showed that a hypothetical constant component then has residual candidate-gap branch \(s_0=b r\), \(b=K/j=k/J\), at \(h=\infty\). Work over the algebraic closure of the generic residue field in \(r\). Its equation (1) has simple derivative in \(s_0\), since this derivative is \((K-k)(kK-s_0^2)/((k-s_0)^2(K-s_0)^2)\ne0\) there. The true additive equation divided by \(-h\) differs from (1) by \(O(h^{-1})\), so
\[
 s=b r+O(h^{-1}),\qquad u/v=c+O(h^{-1}),\qquad c^2=b ,
\]
where \(u,v\) are the actual candidate chord sums, with both of size \(h^{1/2}\) at this place. This is a Laurent statement on every possible dominant sheet, not a finite-field choice of square-root sign on the original records.

For the actual source chord of gap \(j\), sum \(X\), and the candidate of gap \(r\), sum \(u\), direct expansion gives
\[
 \varphi(a,c_{\rm cand})=
 -\frac{3j}{8(2j+r)}u^3\left[1+
 \frac{3r+2X(r-j)/(r+2j)}{u}+O(u^{-2})\right].
\]
Indeed the two highest relevant numerator coefficients are \(3j/32,9jr/32\) at \(u^5,u^4\), and the denominator coefficients are \(-(2j+r)/4,(r-j)X/2\) at \(u^2,u\); the cubic's linear coefficient has no effect at this order. The exact first-phase numerator and denominator are those of the original checkerboard. In the relative ratio the candidate vertical still cancels. Its zeroth term on \(s=br\) is constant; replacing \(s\) by the true moving \(s=br+O(h^{-1})\) cannot create an \(u^{-1}\) term. Equating that coefficient to zero gives
\[
 (X-cY')\frac{r-j}{r+2j}+(cY-X')\frac{r-J}{r+2J}=0 .
\]
The two functions have distinct actual simple poles because \(jJ(j-J)\ne0,\ p>5\). Hence \(X=cY'\) and \(X'=cY\). Given one entire old reference chord pair, each native \(b\ne0\) allows at most two \(c\)'s; then all of \(J,K,X',Y'\) are fixed, hence at most one raw-injective reference row per \(c\). There are therefore at most \(O(p)=O(n)\) potential exceptional second reference rows **per** old row, regardless of the pair's target values. This stronger conclusion needs no count of all equal-product pairs, and no independently selected second recut. A still finer score-based classification is not used here.

For the remaining pairs the relative joint fibre has dimension at most one as in the preceding note; a bounded-degree curve yields \(O(n)\) actual raw tuples. Indeed on each irreducible nonpoint component a nonconstant *raw* coordinate has at most \(n\) permitted values, with at most the degree per fibre. Shared first or last gap cost only \(Ln\) comparison records per first row at fixed exact \(t\), by the original divisor lift. On expanding the unchanged one-mode fourth moment, every good pair of rows consequently contributes \(O(nR)\) column pairs, and at most \(LnR\) exceptional row pairs contribute at most \(R^2\) each. This proves \(\mathbb E\|K\|_{S_4}^4\ll LnR^3\). The same block Cauchy, Jensen and \(\sum R_{p,t}\le Ln^4\) argument as before gives the stated global inequality.

The [bounded exact regression](../experiments/original-fixed-mixed-operator-first-jet.js) verifies both leading coefficients of each true numerator and denominator in 663 native configurations of the old \(p=53,t=1855\) data and checks 1124136 generic reduced-branch substitutions. The [earlier weighted whole-block orthogonality test](../experiments/original-two-recut-mixed-operator.js) checks the separately required Fourier/Schatten accounting; neither finite test replaces the dimension or global arguments.

**Remaining:** An upper for the uncentered scalar cardinality is not a corollary of typical-mode upper bounds; a positive source can be distributed among many field labels without forcing any *particular* nonprincipal signed mode. A real same-outer-record lower at a comparable normalization, or an arithmetic cap for the raw count, is needed.