# Exact additive dispersion of one full original orientation without a gap-group hypothesis

On a genuine roster at exact nonzero level, the **literal original additive word** cannot agree with arbitrary separate source and target gauges on many pairs. This gives a normalized rational additive Haar fourth Schatten upper \(O((Ln/b)^{1/4})\) on any comparable-weight \(b\)-row bin, with \(L=M^{o(1)}\). It complements the single full multiplicative-word rational Haar theorem. No frozen gap, popular-gap grouping, curvature assumption or finite-prime comparison is used. It does not identify rational Haar with an original native character or close the scalar eighth moment.

## 1. Literal formula and the three real row caps

Use the [original exact formula](original-two-phase-poles-or-square-matching-product.md) for the fixed integral depressed cubic \(f(X)=X^3+\kappa X\). The real roots belong to the same \(n\)-point subset of an interval at coordinate height \(O_f(M)\) on the strict score-injective tail; the original exact level \(t\ne0\) is unchanged. For an actual record \(E=(x,y,u,v)\) use
\[
  j=x-y,\quad k=u-v,\quad G=f(x)-f(y),\qquad f(u)-f(v)=G-t.
\]
For \(F\) write the corresponding values \(r,s,G'\). Keep the live chart, in particular all endpoint gaps, complementary differences and the denominators used in the word are nonzero. A pair at a fixed nonzero cubic difference has \(L\) true completions by
\[
 f(x)-f(y)=(x-y)(x^2+xy+y^2+\kappa).
\]
Uniformity means \(L\ll_{\epsilon}M^\epsilon\) for every fixed \(\epsilon>0\), with bounded degrees and the fixed cubic allowed in the constants. A fixed true upper gap or lower gap has at most \(Ln\) whole records: choose one true endpoint of the indicated chord, then the exact score reads the other chord. A fixed upper score has \(L\) whole records by applying the same reading twice.

The full original word before reduction is
\[
 \mathfrak H(E,F)=(G-G') A_{r,s}(j,k)
                    +t\left(\frac{k}{k-j}+\frac{r}{s-r}\right),\qquad
 A_{r,s}(j,k)=\frac{r}{j-r}+\frac{k}{k-s}
             =\frac{jk-rs}{(j-r)(k-s)} .
\]
The two last contributions are exact separate unary terms, not approximations modulo a measuring prime. Let \(H(E,F)=(G-G')A_{r,s}(j,k)\). Separate gauges absorb the displayed unary terms, and on real rectangles they cancel.

## 2. Every supplied plane curve of the two ordinary gaps is thin

For each fixed degree bound \(D\), every nonzero plane polynomial \(P(r,s)\) of degree \(\le D\), with even unrestricted complex coefficients, contains at most \(O_D(Ln)\) actual level-\(t\) rows in the \((r,s)\) projection.

First reinterpolate on the actual integer pairs of this polynomial. The matrix of all monomials of degree \(\le D\) at its actual pairs is integral and rank-deficient over \(\mathbb C\), hence over \(\mathbb Q\). A maximal minor gives a nonzero primitive integral equation for **all these points**, with coefficients of height \(M^{O_D(1)}\). It can vanish at additional points, which is harmless. Remove every nonconstant factor depending only on \(s\), including powers of \(s\) if present. Any actual roots of these factors give at most \(O_D(1)\) fixed lower gaps, already paid. For the remaining equation \(R\) we have \(R(r,0)\not\equiv0\) and \(R(r,s_0)\not\equiv0\) at every integral \(s_0\); otherwise there would be a factor \(s-s_0\). Coefficients keep polynomial height after factoring at bounded degree (or divide out only the actual integer-root linear factors, at most \(D\) factors of roots \(|s_0|\ll_f M\)).

Now fix the actual upper head \(x\) of a target. The true \(s\ne0\) divides both \(R(r,0)\) and
\[
 F_x(r):=f(x)-f(x-r)-t=3rx^2-3r^2x+r^3+\kappa r-t
\]
because \(R(r,s)=0\) and \(F_x(r)\) is the exact lower score. If \(R(X,0)\) is constant nonzero then this already specifies a divisor of that constant. In general the resultant in \(X\) is nonzero except at \(O_D(1)\) possible \(x\): a common root \(\alpha\) of \(R(X,0)\) and \(F_x(X)\) cannot be zero as \(t\ne0\), and each of the boundedly many nonzero \(\alpha\)'s gives a nonzero quadratic in \(x\), of leading coefficient \(3\alpha\). For ordinary \(x\), the nonzero resultant is a polynomial-height integer and is an integral polynomial combination of the two input polynomials. Thus \(s\) divides it. At each resulting \(s\), \(R(r,s)\) gives boundedly many exact \(r\); the exposed \(x,r\) then read the complete row up to \(L\). For each exceptional \(x\), choose one true upper mate, at cost \(Ln\). This proves the asserted true row bound without assuming a degree or height for a rational parametrization. The result depends critically on the **exact** divisibility by the actual lower gap, not its residue at an unrelated prime.

## 3. No plane-dominant compatibility with a nonconstant source carrier

Fix arbitrary separate gauge functions \(h(E),g(F)\) with complex values (no height restriction). For a source record put \(P=(j,k,G,W)\), \(W=h(E)\). Consider the edge equation
\[
                       H(E,F)=h(E)+g(F).                    \tag{1}
\]
After clearing denominators for each fixed true \(F\), this is a source equation of degree \(\le3\). There are only \(O(1)\) actual records at each \(P\): \(j,k,G\) fix the squares of both actual midpoint sums using \(4G=j(j^2+3(x+y)^2+4\kappa)\) and its lower counterpart. The original source and target root sets and any static edge masks remain intact.

Let \(C\) be any irreducible source component in \(\mathbb A^4_\mathbb C\) on which \(j,k,G\) are all nonconstant. With \(r,s\) independent indeterminates, the three rational functions on \(C\)
\[
                   1,\quad A_{r,s},\quad GA_{r,s}-W
 \tag{2}
\]
are independent over \(\mathbb C(r,s)\). First \(A_{r,s}\) cannot be independent of the source point: otherwise after clearing denominators in that equality, substitute \(r=j\) with \(s\) still independent, leaving \(j(k-s)\ne0\) on one side and zero on the other. In the remaining possible dependent case, write
\[
       (G-Q(r,s))(jk-rs)=(W+c(r,s))(j-r)(k-s).
\]
Take this in the function field of \(C\) and substitute \(r=j\), with independent \(s\). Every nonzero denominator from \(\mathbb C(r,s)\) remains nonzero because \(j\) is nonconstant. We obtain \(G=Q(j,s)\). As \(s\) is independent of the source function field, this forces \(Q\in\mathbb C(r)\). Likewise substitution \(s=k\) gives \(G=Q(r,k)\), forcing \(Q\in\mathbb C(s)\). Thus \(Q\) is constant and \(G\) constant on \(C\), a contradiction. This argument takes place entirely in characteristic zero and needs no transversality at an assumed generic integer point.

Choose three fixed complex points of \(C\) for which the \(3\times3\) evaluation determinant of (2) is nonzero in \(\mathbb C(r,s)\). Indeed if all point-evaluation row vectors spanned a proper subspace over this field, one nonzero linear relation would vanish at all source points and hence identically, by coefficient comparison after clearing denominators. Clear the determinant denominators; its numerator is nonzero with bounded degree independent of \(C\) and of the chosen gauges. If the cleared (1) for some true target is **identically** zero on \(C\), its rational identity there implies a zero determinant at that target's \((r,s)\), provided none of the three evaluations has a pole. A pole at a fixed evaluation specifies one of three fixed \(r\)'s or \(s\)'s. Those contribute \(O(Ln)\) by §1, and all remaining compatible targets contribute \(O(Ln)\) by the plane-curve result §2. This pays *all* targets whose genuine equation does not cut \(C\), rather than bounding only a generic fibre after a root is frozen. Components with a constant \(j,k\), or \(G\), already contain at most \(Ln\) true source rows by §1, even if the constant is nonintegral (then the fibre is empty).

## 4. Four independent true columns, the original weights, and the harmonic upper

Let \(\mu,\nu\) be the normalized original vertex weights on the two rosters and \(\mu_{\max},\nu_{\max}\) their largest point masses. In the graph of (1), optionally restrict to any given static subset of its live pairs. If its density is \(\rho\), take **four independent actual target columns** with law \(\nu\). Jensen in the true weighted degree gives expected common-neighbor mass at least \(\rho^4\).

Start with \(\mathbb A^4_\mathbb C\) and intersect consecutively with the four cleared source equations. Keep all source points coming from live true neighbors. At each step there are boundedly many components of bounded degree by Bézout, since the four equations have bounded degree. Account immediately for any component with constant \(j,k,G\) at true source mass \(O(Ln\mu_{\max})\). For each remaining positive-dimensional component of the previous step, conditional on the already sampled actual columns, the new equation fails to cut it with probability \(O(Ln\nu_{\max})\) by §3. The total probability of a failed dimension drop on any of the boundedly many relevant components is \(O(Ln\nu_{\max})\). On every other packet all remaining components have dimension zero after the fourth column, with boundedly many points and consequently boundedly many true records. Thus
\[
                       \rho^4\ll Ln(\mu_{\max}+\nu_{\max}).    \tag{3}
\]
No collision estimate among the number of occupied gap groups was used: there can indeed be up to \(n^2\) such groups. The four independent samples are true targets and never fabricated residue lifts.

With \(\mu_{\max},\nu_{\max}\ll b^{-1}\), this holds at every fixed power excess over \(n\). It also bounds the mass when there are \(J\) fixed target gauges and each source chooses **one** of them for its entire row, with its own additive constant. Apply (3) inside each choice's source mass \(m_i\) and use \(\sum_i m_i^{3/4}\le J^{1/4}\); the bound on \(\rho\) is
\[
      O\big((LnJ\mu_{\max})^{1/4}+(Ln\nu_{\max})^{1/4}\big).
\]
This is not a supplier of a small gauge menu.

For exact rational additive Haar, take the compact dual of the discrete group \(\mathbb Q\), with Haar character \(\alpha\). For each fixed actual pair of base points \(E_0,F_0\), zero additive rectangle increment is (1) with \(g(F)=H(E_0,F)\), \(h(E)=H(E,F_0)-H(E_0,F_0)\). Omit undefined charts which are already zero in the actual operator. For any static pair factors \(w(E,F)\) of modulus at most one, expansion of the normalized fourth Schatten moment of
\[
         \sqrt{\mu(E)\nu(F)}\,w(E,F)\,\alpha(\mathfrak H(E,F))
\]
and Haar orthogonality leave exactly the zero rational rectangle increments; absolute values of the pair factors can be bounded by one. Equation (3), averaged over the two genuine base vertices, then gives the claimed normalized upper. Static factors may include the old native additive or multiplicative phase. The exact statement is **not** an estimate modulo a fixed native prime, and neither a previously supplied signed scalar lower nor the unrestricted scalar upper follows from it.

[Integer regression](../experiments/support-single-additive-word-exact-fans.js): seven true disjoint rows on exact \(t=4024\) with common old \(p=503\); three true nonzero full additive rectangle increments have a fresh pole at \(97\). Also checks 147 exact lower-gap divisibilities on linear seam resultants, an explicit nonzero evaluation determinant and the constant-score exception. The additional finite state loops are local algebra tests, not a new supplier of honest rows.
