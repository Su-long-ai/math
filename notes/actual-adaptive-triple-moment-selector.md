# A genuine three-pin selector for the two triple moments at fixed shifted cubic score

Let actual roots in the six designated slots have polynomial height \(M^{O(1)}\) and belong to sets of at most n integers (same support is allowed; arbitrary signs of the integers are allowed). Fix \(\kappa,L\in\mathbb Z\) of polynomial height and \(f(x)=x^3+\kappa x\). For an actual sextuple \((a,b,c;d,y,z)\) satisfying
\[
     f(a)+f(b)+f(c)-f(d)-f(y)-f(z)=L ,
\]
write \(h=a+b+c-d-y-z\) and \(K=a^2+b^2+c^2-d^2-y^2-z^2\) for its genuine ordinary and squared defects. The following are uniform actual sparse bounds.

* **One actual pair of pins.** After the two true positive-role roots \(a,b\) are pinned, an arbitrary supplied bounded-degree nonzero polynomial \(F_{a,b,L}(H,K)\) can be chosen. Across all a,b, the six-root count on \(F_{a,b,L}(h,K)=0\) is \(O_\eta(M^\eta n^3)\). This includes each curve's boundedly many exceptional negative-anchor values and does not require the curve to have bounded slope or small coefficient height (bounded-height rationalization suffices).
* **Three actual pins.** Any fixed-degree polynomial graph \(K=G_{a,b,d,L}(h)\) can be chosen arbitrarily after all three actual pins. Resonant graphs need an honest summed completion-pair argument (§3a), not pointwise elimination. More generally for a supplied implicit curve one may wait to choose \(F_{a,b,d,L}\) until the actual third pin d, even **arbitrarily** in d, if its virtual specialization defined below has degree at most two, or more generally is nonzero modulo a specified cubic on all regular d. In particular arbitrary adaptive affine square-linear levels \(\alpha h+\beta K=\gamma\), and quadratic forecasts \(K=G(h)\), \(\deg G\le2\), may now depend on all three truly known endpoints a,b,d and the exact L. This again costs \(O_\eta(M^\eta n^3)\), including the genuine arithmetic exceptional anchors, with no count of independent curves requested from the hypothesis.
* **Literal exact K.** At any two prescribed fixed square and cubic defects \(K,L\), a simpler determinant gives at most six exceptional d per fixed actual a,b and subpower actual completions for every other d, even when opposite roots repeat. This yields an elementary \(O_\eta(M^\eta n^3)\) bound on arbitrary shifted joint fibres, but the assertion of sparse two-phase sixth moment alone is not the novelty (it also follows from the prior two-phase restriction input). The adaptive graph and the bounded actual exceptional-anchor mechanisms are the upgrades.

After choosing the two actual opposite chord endpoints of an eight-root equality, its remaining 3+3 has a fixed genuine shifted cubic score L. These bounds give \(O_\eta(M^\eta n^5)\) on the specified adaptive curve sectors of the unrestricted eighth, even when the line or quadratic forecasts depend on five known actual endpoints (outer chord plus a,b,d). If there is a menu of J forecasts at each such exposure, the nonexceptional sector is \(O_\eta(M^\eta J n^5)\); the branch cuts for irreducible cubic failure and true cross repetitions below do not multiply by J. No statement forces a generic real tuple to satisfy any predicted curve or short menu.

## 1. Genuine gap product and its virtual zero boundary

Put \(u=c-d,\ A_0=a+b-h,\ S=y+z=A_0+u\), and write
\[
 \begin{split}
 Q_d^0(H)&=2d^2-2d(a+b-H)+(a+b-H)^2-a^2-b^2,\\
 E&=K+Q_d^0(h),\\
 B_d(H)&=a+b-d-H,\quad
 C=f(a)+f(b)-L,\quad
 \tau_d(H)=2[f(B_d(H))+f(d)-C].
 \end{split}
\]
At the actual sextuple \(B_d(h)=y+z-c\), hence \(E=2(c-y)(c-z)\). This uses the true squared defect: insert \(K=a^2+b^2+c^2-d^2-y^2-z^2\) and expand. Also
\[
                \tau_d(h)=3 S E
\]
at the actual sextuple, by replacing L with the six-score equality and using
\[
 f(y+z-c)+f(c)-f(y)-f(z)
             =3(y+z)(c-y)(c-z).
\]
The linear term cancels exactly. In particular \(E\mid\tau_d(h)\); a supplied \(F(h,K)=0\) gives \(E\mid F(h,-Q_d^0(h))\) after clearing integral coefficient denominators. On the genuine opposite-disjoint branch \(E\ne0\). Hence if these two one-variable polynomials have a nonzero resultant, the integer E divides that fixed polynomial-height resultant.

This is enough for subpower true lifts at fixed a,b,d. Write \(p=c-y,q=c-z\); the nonzero E fixes their product \(pq=E/2\), so divisor-many actual signed pairs. For each (p,q), the score equation for the unknown \(c\) is
\[
             f(c)-f(c-p)-f(c-q)=L+f(d)-f(a)-f(b).
\]
Its cubic leading coefficient is \(-1\), hence at most three possible c's, and the remaining true roots are recovered. This deals directly in actual signed factors, no analytic projection count.

## 2. Arbitrary projected curve chosen after a,b, before d

Put \(s=a+b-H\) and \(q=a^2+b^2-K\), and define the actual fixed virtual boundary equation (depending on the two fixed pins)
\[
           \mathcal D(H,K)=3s q-s^3+2\kappa s-2C=0 .
\]
At a common root of \(\tau_d(H)\) and \(F(H,-Q_d^0(H))\), set \(K=-Q_d^0(H)\). This point then lies on both F and \(\mathcal D\): the two **virtual** negative roots \(B_d(H),d\) have the given sum s, squares q, and combined f-score C. Equivalently the identity for two cubic values is \(2C=3s q-s^3+2\kappa s\), which gives the displayed condition.

The entire divisor \(\mathcal D=0\) is impossible on an actual opposite-disjoint sextuple. Indeed for any complex s,q there are two complex roots \(p_1,p_2\) with that sum and squared sum (their product is \((s^2-q)/2\)). On \(\mathcal D=0\) their f-sum is C. Appending the actual c, the triple \((c,p_1,p_2)\) then has the same ordinary, squared and f sums as the three actual negative roots \((d,y,z)\), by the definitions of h,K and L. Their pure cube sums agree too since their ordinary sums agree. Three power sums determine the cubic polynomial with these three roots by Newton, so c equals one of the actual negative roots, contrary to the disjointness. This works even when \(\mathcal D\) is reducible (e.g. \(C=0\)), or when its virtual quadratic has repeated or nonreal roots.

The stronger exact identity is
\[
          \mathcal D(h,K)=6(c-d)(c-y)(c-z).
\]
Indeed the three negative roots have ordinary, squared and pure cube sums
\(c+s,c^2+q,c^3+C-\kappa s\), respectively. Substituting those into Newton's elementary symmetric formulas gives the displayed value of their monic cubic at c. This also directly proves that the whole virtual D divisor is deleted by genuine opposite-disjointness.

There is a sharper special selector: if the nonzero value of \(\mathcal D(h,K)\) is prescribed after a,b (e.g. one supplied, arbitrary forecast \(\Lambda_{a,b,L}\)), there are only \(O_\eta(M^\eta)\) completions per (a,b), rather than per (a,b,d). Factor \(\Lambda/6\) into the three signed true gaps \(c-d,c-y,c-z\) in divisor-many ways. For each ordered triple of gaps, substitute them into the original scalar equation: the coefficient of the unknown \(c^3\) is \(1-3=-2\), so there are at most three candidates. Thus a list of J nonzero virtual product values chosen after the first two pins costs \(O_\eta(M^\eta J n^2)\) at six roots and \(O_\eta(M^\eta J n^4)\) at eight roots after choosing the true outer chord. In particular a list of up to n predicted virtual product values suffices for the target bound on this genuine branch. Choosing J values arbitrarily for each actual *third* pin d costs \(O_\eta(M^\eta J n^3)\) at six roots but no exceptional d at all.


We may strip from F all irreducible factors common with \(\mathcal D\), including their powers. This does not discard any desired solution. If F becomes a nonzero constant there are no solutions; otherwise the two remaining plane curves are coprime and have bounded intersection by Bézout. The strips can be made with polynomial-height coefficients: for a fixed number of variables/degree replace them by \(T,T^{D+1}\) with D larger than the degree in either variable and take primitive integer factors. Substitution separates their monomials and yields fixed-degree one-variable factors of bounded-height integer polynomials, whose coefficient heights are bounded by a fixed power (root bound and divisibility of primitive leading coefficients). For an originally real supplied F, first find a nonzero rational relation in the integer evaluation matrix of all attained actual (h,K) values, solving with bounded minors; that has polynomial-height coefficients. This only enlarges the selected set.

Each common complex point of F and \(\mathcal D\) can lead to at most two actual d's, since \(-Q_d^0(H)=K\) has leading coefficient \(-2\) in d. Thus all but \(O_{\deg F}(1)\) possible actual negative anchors have nonzero elimination resultant (including the possibility that the specialized F in H is identically zero, which is then exceptional). The regular ones cost \(O_\eta(M^\eta)\) completions per true d by section 1. For an exceptional d, choose an actual c at cost n, then \(f(y)+f(z)\) is prescribed. A nonzero value is paid by the binary cube sum factorization
\[
 f(y)+f(z)=(y+z)(y^2-yz+z^2+\kappa).
\]
At value zero there are at most three choices of c with the given other pins, and there are at most \(3n\) choices of (y,z) for this zero score by choosing y then a cubic in z. Thus the exceptional d costs \(O_\eta(M^\eta n)\) across c. Summing at most \(n^2\) actual pairs (a,b) gives the true \(O(M^\eta n^3)\) count. All response curves were allowed to depend on the two fixed genuine pins, not on the negative anchor in this part.

## 3. Arbitrary moving quadratic or square-linear label chosen after a,b,d

The cubic \(\tau_d(H)\) is twice a monic cubic in \(B_d(H)\), whose linear slope in H is \(-1\). If it is reducible over \(\mathbb Q\), it has a rational root, so the corresponding root \(B\) of \(f(B)+f(d)=C\) is an integer. For any fixed actual a,b with \(C=f(a)+f(b)-L\ne0\), there are divisor-many such \(d\) by the exact nonzero binary sum identity just displayed, even if the virtual B is negative or absent from A. At a regular actual d, the irreducible cubic is automatically coprime to every nonzero rational polynomial of degree at most two.

Thus let \(F_d(H,K)\) now be arbitrarily adaptive at each actual d, and assume the specialization \(F_d(H,-Q_d^0(H))\) is nonzero of degree at most two after clearing its coefficient denominators. Then the regular count is as before. More generally no degree restriction is needed beyond fixed bounded degree if the specialization is nonzero modulo \(\tau_d\). In particular \(K-G_d(H)=0\) with \(\deg G_d\le2\), or a moving affine line \(\alpha_d H+\beta_d K=\gamma_d\), automatically qualifies unless its specialization vanishes identically. For such graphs an identically zero specialization forces \(E=0\) on the actual solution, impossible. For an affine line with \(\beta_d=0\), nonzero plane polynomial already gives nonzero specialization; there is no artificial horizontal coefficient requirement. Rationalization of a supplied real graph preserves its graph form: solve the consistent system in its at most three graph coefficients using the actual integer (h,K) values. Thus polynomial-height coefficients can again be assumed. This proof is pointwise in d; the coefficients need not be polynomial functions of d or shared between anchors.

Each of the divisor-many bad d costs \(O_\eta(M^\eta n)\) by the same completion argument as in section 2. Finally the special first-pin sector \(C=0\) has \(O_\eta(M^\eta)\) pairs (a,b) if \(L\ne0\), and \(O(n)\) if \(L=0\) (fix one root and solve a cubic). For each such pair, choose c,d and use \(f(y)+f(z)=f(c)-f(d)\). At a nonzero difference the binary divisor bound pays; if the difference vanishes, there are at most \(3n\) pairs (c,d), then at most \(3n\) choices of (y,z) at zero sum. Thus each exceptional pair costs only \(O_\eta(M^\eta n^2)\), and the total is still \(O_\eta(M^\eta n^3)\), without a curve test. This also works for signed actual input sets. Any actual opposite repeat in the full sextuple cancels one root chosen in at most n ways; the remaining \(2+2\) at exact score L costs \(O_\eta(M^\eta n^2)\) by choosing an opposite chord and completing the remaining nonzero difference. If that required difference is zero, the first chord has exact prescribed L and the standard binary difference bound (at zero use at most \(3n\) pairs) gives the same overall count. Thus all opposite repeats may be deleted once at sharp \(n^3\) total.

## 3a. All fixed-degree moving graphs; exact pair-sum resonances are paid on average

For **any fixed-degree** moving graph \(K=G_d(h)\), retain regular d so that \(\tau=\tau_d\) is irreducible, and set \(J(H)=G_d(H)+Q_d^0(H)\). Actual solutions have \(E=J(h)\ne0\). The coprime case is already paid, and \(J=0\) gives no genuine opposite-disjoint solution. Otherwise, when \(\tau\mid J\), write \(J=\tau R\) in \(\mathbb Q[H]\). All relevant coefficients and denominators have polynomial height by bounded-degree long division and the rational graph interpolation explained above. Since \(\tau(h)\ne0\) at integer h, the true identity \(\tau(h)=3S E\) forces
\[
                         3S R(h)=1.
\]
If R is nonconstant, clear its denominator \(D_0\) to get \(3S R_0(h)=D_0\). The nonzero integer \(R_0(h)\) has divisor-many possible values; each has boundedly many inverse h's. Then \(E=J(h)\) fixes the true two-gap product and all actual completions cost subpower at those pins. The **only** exception on a regular d is nonzero constant R, so \(J=\lambda_d\tau\) and the genuine unexposed pair sum \(S=y+z=1/(3\lambda_d)\) is fixed. This exception can have power-many pointwise lifts, but is paid globally at the sharp scale by the following estimate.

**Moving actual ordinary pair-sum selector.** For each of at most \(n^3\) actual anchor triples \((a,b,d)\), arbitrarily select an integer \(S_{a,b,d}\) or a bounded menu. Let \(U=f(d)-f(a)-f(b)+L\). The count with
\[
 y+z=S_{a,b,d},\qquad f(c)-f(y)-f(z)=U
\]
is \(O_\eta(M^\eta n^3)\). Consider **all** cells \((a,b,d,S)\) with \(S\ne0\). Count ordered pairs of genuine completions in the same cell with distinct c-scores \(f(c),f(c')\). Since \(z=S-y,z'=S-y'\), subtraction gives
\[
  f(c)-f(c')=3S(y-y')(y+y'-S)\ne0
\]
(the \(\kappa S\) term cancels). After choosing actual \(c,c'\) (at most \(n^2\)), the three nonzero integer factors determine \(S,y,y',z,z'\) in divisor-many ways. The exact U then follows from one completion. There are \(O_\eta(M^\eta n)\) anchor triples with this U: choose d and use the nonzero binary sum bound for \(f(a)+f(b)=f(d)+L-U\), whose right side vanishes for at most three d, when choosing a and solving a cubic for b costs \(O(n)\). Thus the total \(\mathcal B\) of these *off-score* ordered pairs over all nonzero S cells is \(O_\eta(M^\eta n^3)\).

In each nonzero cell a given \(f(c)\) has at most six lifts (at most three c's, and at most two y's from the genuine S and binary f-score; the latter is quadratic with leading \(3S\)). If a cell has r actual completions and \(B_{\rm cell}\) off-score ordered pairs, then \(r(r-6)\le B_{\rm cell}\), so \(r\le6+\sqrt{B_{\rm cell}}\). Sum over the at most \(n^3\) arbitrarily selected nonzero cells and apply Cauchy: \(6n^3+\sqrt{n^3\mathcal B}=O_\eta(M^\eta n^3)\). With \(J_0\) distinct marks per cell, the exact form is \(O(J_0n^3+\sqrt{J_0n^3\mathcal B})\). Finally \(S=0\) gives \(f(a)+f(b)+f(c)-f(d)=L\); the fixed shifted 3+1 costs \(O_\eta(M^\eta n^2)\) by fixing c,d and completing the nonzero binary sum. If it is zero, \(f(c)-f(d)=L\) and the binary difference bound pays (at zero at most \(3n\) pairs), with \(O(n)\) more choices for a,b. Multiply by at most n zero-sum pairs \((y,z)\). With all-positive pure cubes \(S=0\) is absent.

This proves the graph extension at the sharp scale after all three actual pins in the full shifted cubic scope (exceptional d, \(C=0\), and repeats remain paid as in section 3). It assumes no low pair-sum multiplicities or pointwise elliptic bound. It does not show that a small menu of graphs covers unmarked generic input.

One genuine nonzero S cell has \(\gg M^{1/3}\) lifts in the prior Werebrusov family. Use the outer chord \((21N,20N)\), \(a=2N,b=4N,d=11N,\ N=q^3\), and \(c=6i^2q,y=N+6i^3,z=N-6i^3\), \(i/q\in[1/10,1/5]\). Then \(C-d^3=2N^3\), so the virtual cubic is irreducible, but \(S=2N,\ h=c-7N,\ K=-103N^2+c^2-c^3/(3N)\) gives the genuine degree-three resonance \(J=\tau/(6N)\). The pointed cell is the curve \(3S(y-z)^2=4(f(c)-U)-S^3-4\kappa S\), absolutely irreducible because the right side has degree three and S is nonzero. The ambient uniform \(O(M^{1/3+\eta})\) from Bombieri–Pila is therefore essentially sharp for one fixed cell, despite the sharp averaged selector bound.

## 4. The literal fixed-shift three-pin determinant, with at most six bad d

For a prescribed K, an elementary fixed-anchor argument clarifies why the known global two-frequency sixth input follows pointwise here without even removing opposite repeats. With the abbreviations above, put
\[
 \begin{split}
 Q_d(H)&=Q_d^0(H)+K,\\
 T(H)&=H[H^2-3(a+b)H+6ab]-3K(a+b-H)+2L-2\kappa H .
 \end{split}
\]
Then the exact \(\tau_d(h)=3(A_0+u)E\) from section 1 gives
\[
                         3u Q_d(h)=T(h).
\]
For instance \(\tau_d(H)-3(a+b-H)Q_d^0(H)=H[H^2-3(a+b)H+6ab]+2L-2\kappa H\) by expansion. The polynomial T is monic cubic and independent of d. Consequently \(\operatorname{Res}_H(T,Q_d)\) is polynomial of degree six in d, with leading coefficient \(8\), being the product of \(Q_d\) over the three complex roots of T with multiplicities. For at most six d's can it vanish. In the regular case \(Q_d(h)\ne0\), divides \(T(h)\), and hence divides the fixed nonzero polynomial-height resultant. Each such value is a quadratic in h with at most two inverse values, then u follows from the identity. Recover the remaining pair (y,z) from its exact sum \(A_0+u\) and squared sum \(a^2+b^2+u(c+d)-K\), at most two orderings. On the at most six bad d's choose c freely, then \(3uQ_d(H)-T(H)=0\) is a genuine cubic (T monic, Q_d only quadratic), again yielding bounded h and (y,z).

This uniformly gives the familiar shifted joint sixth bound at \(O(M^\eta n^3)\) directly with a sharply identified three-pin fibre structure, no flag of necessary positivity, and no ambient full-density assumption. It says nothing about the sum over all permitted square defects of a nonzero cubic shift without a predicted relation.

For fixed general cubics depress by a fixed integral affine coordinate change. If the constrained exact label is an arbitrary nonzero square-linear combination of ordinary and squared defects, completing the square on the root coordinate similarly reduces it to a true squared defect with a new cubic-plus-linear score at known scale. For example \(x\mapsto x+s\) adds \(2s h\) to K, and the adjusted coefficient \(\kappa+3s^2\) makes the cubic sum change by \(3s(K+2sh)\) for equal signed counts. Clear any fixed or polynomial-height rational denominators before the integer argument. This affine reinterpretation does not imply that an adaptive relation actually holds on a high unrestricted scalar fibre.
