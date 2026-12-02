# Exact logarithmic lift labels and genuine cross-cycle nonresonance in the two-colour trace

**An actual new deletion and an averaged circle estimate on the original weighted cycle cell, not main closure.** On a pure-cubic A05 \((p,t)\) graph, the non-telescoping terms of the switch derivative admit exact divisor-sized edge codes. The original twice-marked cross-cycle supply can be made genuinely nonresonant in their **joint logarithmic profile**, by paying all colliding endpoint-code unions. One independent field parameter then gives square-root averaged cancellation *with the original four pads*. Neither the untwisted OT nor the single evaluation of the actual derivative is bounded by that average.

Keep the graphs, whole-prime cleaning, p-row weights and \(Q\ll E\) disjoint q-bank from [the weighted cycle transfer](support-native-cycle-weighted-ot-occupancy.md). Use pure integer physical coordinates (or the corresponding positive affine pure scaling). At a traversal edge \((X,Y;A,B)\), in the **B04 companion order**, set
\[
 t_i=A^3-B^3-Y^3+X^3=\epsilon_i t,\quad
 Q_i=A^2-B^2-Y^2+X^2,\quad h=Y-X,\quad \epsilon_i\in\{\pm1\}.
\]
The original stored edge uses \(a=P(X)-P(Y)\), \(b=P(B)-P(A)\). Reverse traversal swaps both physical pairs and changes \(t_i,Q_i\) by sign. We work on true distinct roots and \(Q_i\ne0\).

## 1. Exact derivative, signed moment tags, and both kinds of true fibres

Use the actual switch polynomial with shape held fixed, considered as a correspondence \(W\mapsto W'=W+R\). At the literal edge, its \(W\)-derivative and its \(R\)-derivative before implicit differentiation are \(3Q_i\) and \(3(t_i-XQ_i)/h\), respectively. The second identity also follows by the [actual-normalized derivative identity](support-pure-critical-visibility.md). Consequently the physical local slope is
\[
 D_i=\frac{d W'}{dW}=\frac{t_i-YQ_i}{t_i-XQ_i}
    =\frac{Y}{X}\frac{1-t_i/(YQ_i)}{1-t_i/(XQ_i)}.                 \tag{1}
\]
For the derivative itself require \(t_i-XQ_i\ne0\), as on the actual unramified source. The formal normalized logarithmic coefficients can be defined already for \(Q_i\ne0\). For fixed \(m\ge1\) put
\[
              \chi_{i,m}=\frac{X^{-m}-Y^{-m}}{Q_i^m}.
\]
If a true exact rational value \(\chi_{i,m}=a/b\ne0\) is prescribed at a fixed true signed \(t_i\), then there are \(M^{o(1)}\) actual edges **even without knowing a literal endpoint or q-colour**. Write \(X=gx,Y=gy\) with positive coprime \(x,y\). The equation gives
\[
        a g^m (xy)^m Q_i^m=b(y^m-x^m).
\]
Since \(xy\) is coprime to \(y^m-x^m\), \((xy)^m\mid b\) and \(g^m\mid b(y^m-x^m)\). The nonzero true values are polynomial-height for fixed \(m\), so all of \(x,y,g\) are divisor-thin. The other true chord has a fixed nonzero score from \(t_i,X,Y\), and is divisor-thin as well. No denominator enumeration depends on the field p or q. In particular a q-independent list of \(J\) exact partner labels after exposing an original first four-block, \(p,t\), costs \(O(n^{4+o(1)}J)\) true OT atoms, with q attached **after** reconstruction. For a q-dependent menu on the selected cell charge the \(Q\) bank and the original four pads: the relative budget is \(J\ll E/Q\) with fixed slack. This statement is not true merely by knowing \(\chi_{i,m}\) in \(\mathbb F_p\), and no rational reconstruction of that residue is assumed.

We additionally need the distinct products of actual endpoint and square defect. Fix the literal first \(X\), exact \(t_i,Q_i\); set \(C_3=t_i-X^3\), \(C_2=Q_i-X^2\), \(S=B+Y,\ H=A-S\). The true remaining triple satisfies
\[
     3S(H^2+C_2)=2(C_3-H^3).
\]
It follows either from the two power sums of \(B,Y\) or from the expansion of \(A=S+H\). If \(C_3^2+C_2^3\ne0\), then \(D=H^2+C_2\) is nonzero and divides \(2(C_3^2+C_2^3)\) (multiply \(2(C_3-H^3)\) by \(C_3+H^3\) and use \(H^2\equiv-C_2\bmod D\)). Each divisor fixes \(H\) up to sign, then fixes S, A and the unordered pair \(B,Y\) by its sum and squares. At the exceptional equality \(C_3^2+C_2^3=0\), \(C_3\) is a signed integer cube, by valuations. For a fixed nonzero \(t_i\), such actual \(X\) are already divisor-many by the exact binary equation \(X^3+u^3=t_i\); deleting those literal graph endpoints costs \(n^{1+o(1)}\) edges by the usual rooted completion bound. We need this only on the superlinear cell, not as an unproved arbitrary-t global deletion.

Put \(\widehat Q_i=\epsilon_i Q_i\), \(U_i=X_i\widehat Q_i\), \(V_i=X_{i+1}\widehat Q_i\). The coefficient \(\widehat Q_i\) is invariant when the edge is traversed backwards, which swaps \(U_i,V_i\). At a current literal vertex an arbitrary prescribed exact nonzero \(U_i\) fixes \(Q_i\) and has the rooted thin fibre just proved; prescribing \(V_i\) instead makes the actual next endpoint divide the prescribed value, then the nonzero true other chord is fixed. Both current/next-product palettes are therefore rooted divisor-thin. The two products within one edge already differ.

## 2. Return to actual cycle supply at p and synchronized q significance

As in the [prefix trace lemma](support-prefix-trace-half-cycle-innovation.md), forbidding any equality of a new edge's two products with one already in the preceding half-walk is a bounded-prefix rooted mask of subpower size. Rotate and reverse the inspection so any potential reuse is tested within an inspected half; the graph supplies dense packings of true physical cycles for which **all** \(U_i,V_i\) of the cycle are different nonzero integers. This is compatible with the original branch-innovation masks by finite union.

The p-lift reading of (1) is exact. If \(p\mid t\) and all \(X_i,Y_i,Q_i\) are p-units, the leading \(\prod_i Y_i/X_i=1\) telescopes. For the actual multiplier \(\Lambda=\prod_iD_i\), expansion in \(t\in p\mathbb Z_p\) gives
\[
             \frac{\Lambda-1}{t}
                  \equiv \sum_i \epsilon_i \chi_{i,1}
                      \pmod {p^{v_p(t)}}.                        \tag{2}
\]
The right side is not the additive score carry; it depends on each actual square defect. This formula does not assert that the right side at p is always nonzero. If desired the p-unit condition on Q can be imposed upstream at \(n^5M^{o(1)}\) original scale: \(p\mid Q_i,t_i\) makes
\[
(A^3-Y^3+X^3)^2-(A^2-Y^2+X^2)^3=0\bmod p .
\]
The displayed nonzero integer polynomial attaches p to a true triple unless it vanishes exactly, whose grid count is \(O(n^2)\). Once p is fixed, a single cube residue determines the true fourth root on whole-p-clean support. An exact-zero triple instead permits the fourth root freely, and attaches p from its true \(t_i\ne0\). Both give \(n^{3+o(1)}\) marked first blocks, and the exact second block is \(n^{2+o(1)}\) at fixed level. For (2), the all-root unit condition is the usual macro/seam assumption or can be handled by its prior deleted sector.

Each true cycle has only \(O_k(1)\) bad q's for its actual endpoint products to be units and all distinct modulo q. Attach the prime to any nonzero actual product or difference; there are a fixed number of them, of polynomial height. Thus the [same bad-reduction averaging and q-dependent packing](support-native-cycle-weighted-ot-occupancy.md#4-the-independent-q-field-full-word-eliminate-its-unknown-absolute-scale) can retain this property simultaneously with whole-q cleanliness, formal switch no-identity and q-colour rainbow. This applies to one pool selected for q, not to separately chosen partners. It still yields the true original weighted same-colour overlap \(\mathcal W\gg Q^2 B_*^2n^{-4-o(1)}\), before the original exterior \(n^{-4}\).

## 3. True pair nonresonance at the switched colour

For a selected length \(L=2k\) cycle C, now work over \(\mathbb F_q\) and use the reduced **actual** endpoint codes. Define its normalized rational function and its first \(2L\) exact log-coefficients by
\[
  \mathcal H_C(z)=\frac{\prod_i(1-z/V_i)}{\prod_i(1-z/U_i)},\qquad
  \ell_m(C)=\sum_i(U_i^{-m}-V_i^{-m})
            =\sum_i\epsilon_i^m\chi_{i,m}\pmod q,\quad 1\le m\le2L.
\]
For \(q>2L\), the truncated log is \(\sum_m \ell_m(C)z^m/m\). If all first \(2L\) coefficients for two cycles are equal, their quotient is \(1+O(z^{2L+1})\); its numerator-minus-denominator has degree at most \(2L\), hence is zero. This yields equality of rational functions, not just a low-order formal resemblance. Distinct actual end codes within each cycle imply no internal cancellation. If the rational functions agree or are inverses, their **entire unordered endpoint-code unions** therefore agree. We pay even that larger unordered-union event.

Fix one actual edge e in the first cycle and its marked q, hence its actual q colour \(s=a_e\bmod q\), and consider a second cycle whose endpoint-code union is known. The matching second edge is in the same q colour. Its two codes \(U,V\) are in that known union, at most \(O_k(1)\) choices. Include the traversal sign when changing the stored colour to the traversed colour \(s_{\rm tr}=\pm s\). Given \(U,V\),
\[
     r=Y/X=V/U,\qquad (1-r^3)X^3=s_{\rm tr}\ne0 .
\]
The nonzero coefficient and at most three X residues recover the two true graph endpoints by whole-q injectivity. The square defect is determined as \(Q_i=\epsilon_i U/X\). The other two roots have both fixed cubic difference \(C_3'=t_i+Y^3-X^3\) and square difference \(C_2'=Q_i+Y^2-X^2\) modulo q. Their nonzero modular gap \(d=A-B\) solves
\[
             d^4-4C_3'd+3(C_2')^2=0 .
\]
Their sum is then \(C_2'/d\), so there are at most four residue pairs. This proves a uniform physical lift even if the packing had kept parallel choices; in the actual physical packing an edge belongs to a unique q-cycle. No unknown absolute p-row or q-row mass was supplied at this step. It is crucial that *the actual matching edge* has the two codes from the proposed union.

Thus identical endpoint unions, identical or inverse rational functions, and equality of the full \(2L\)-log vectors each cost \(O_k(QE)\) actual marked edge pairs. Their original weighted cost is \(O_k(Q^3 E w_{\max}^2/n^4)\), a fixed power below \(\mathcal W\). The same count holds for \(J\) possible full log vectors prescribed per complete first cycle and q: recover each proposed rational function by the preceding finite log truncation; if unattained it costs zero. The threshold is \(J\ll E/Q\) up to fixed slack, with the actual row supplied by the OT match. It is the union-bearing single matched pair, not a generic molecular multiplicity of unrelated circles.

This is an **unconditional nonresonance deletion on the selected true cross-cycle OT**: most weighted pairs must differ in at least one of their first \(2L\) genuine q-log coefficients. Pigeonholing the first discrepant order gives a common fixed one of these orders on a constant fraction of the original positive cross-cycle weight. It does not imply a discrepancy at the preassigned first coefficient, or nonidentity of the numerical value at a preassigned field point z.

## 4. One-parameter averaged circle saving, and the unsolved comparison

Write \(e_q(x)=\exp(2\pi i x/q)\). Use the true partner profiles in the above lower, with exactly their \(w_e w_f/(H_{q,s}H_{q,s-t})\). For \(r\in\mathbb F_q\) consider the additive twist
\[
             e_q\!\left(\sum_{m=1}^{2L} r^m(\ell_m(C_e)-\ell_m(C_f))\right).
\]
Outside the paid collision branch its phase polynomial is nonconstant of degree \(\le2L<q\), hence not a constant plus an Artin--Schreier difference. The complete one-variable [Weil bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) averages it to \(O_k(q^{-1/2})\), with the degree-one case exactly zero. Equivalently one may avoid the theorem by averaging an extra scalar additive frequency \(\lambda\) and testing whether the displayed polynomial at r is zero; the root bound then gives \(O_k(q^{-1})\) for that two-parameter average. Both constructions use the entire finite field, not a sparse set of timestamps or prime labels.

There is also a direct one-parameter **multiplicative** version useful to compare with Jacobi kernels: for any nontrivial character \(\chi_q\), pair \(\chi_q(\mathcal H_{C_e}(z))\overline{\chi_q(\mathcal H_{C_f}(z))}\). Outside the distinct endpoint-union collision, the ratio has some zero or pole of valuation \(\pm1\) (a code in only one union), so cannot be a scalar times any nontrivial character-order power over the algebraic closure. The one-variable [Weil complete character-sum bound](https://pmc.ncbi.nlm.nih.gov/articles/PMC1079093/) gives \(O_k(q^{-1/2})\) after division by q. At the bounded set of zeros or poles where either original factor is undefined take zero; this changes the comparison with the rational ratio only by \(O_k(q^{-1})\). This includes quadratic characters; merely deleting equality of the rational functions would *not* have excluded their possible squared quotients.

Consequently, with either complete one-parameter averaged twist the original four-pad mass is bounded by
\[
 O_k\!\left(Q^{-1/2}\mathcal W+Q^3 E w_{\max}^2n^{-4}\right)
       \ll_k \mathcal W\,(Q^{-1/2}+Q/E)n^{o(1)} .
\]
The normalization has no extra exterior \(n^{-4}\). In particular the saving is genuine **for an independent average of this true cyclic phase**. At \(z=0\) every \(\mathcal H_C(0)=1\) and at \(r=0\) the additive phase is also 1, so this untwisted point is exactly the old positive OT and cannot be bounded by the complete average. At \(z=t\) the rational function gives the true numeric derivative product in (1), also just one value. The missing bridge is a proved intertwining or averaging identity with the **original** signed Fourier kernel (or a target-scale bound of that kernel by another route), not another assertion of profile nonidentity. The p-adic digit (2) also tests a true p residue rather than encoding an independently averaged q variable.

[Exact check on the existing true native paths](../experiments/check_support_cycle_logarithmic_lifts.py) verifies the actual derivative in both directions, the fixed-score square identity, the prime-p digit on each edge, and the exact log expansion/sign and endpoint-code recovery. It does not introduce a new finite-family assumption for the cyclic supply.
