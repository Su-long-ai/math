# The genuine old two-port quotient phase has a three-center collision saving

This is a **multiplicative-only** bound for the original \(\nu\) on actual CP20 legs. Its two target arguments remain genuinely independent. Canonical dictionaries are an intermediate proof device only: the final upper allows each physical center to choose different actual target chords. The outstanding old positive-to-signed lower is not assumed resolved.

Let \(q\) be the actual good inert measuring prime, \(P(X)=X^3+\kappa X\) over \(\mathbf F_q\), and \(Q(u,w)=u^2+uw+w^2+\kappa\). For a real source chord \(c=(x,y)\) and real target chord \(d=(a,v)\) let
\[
 j=x-y,\quad G=P(x)-P(y),\quad A_c=G/j^2,\quad r=a-v,
 \quad C_c=(a-x)Q(v,y)-(v-y)Q(a,x).
\]
Use the old live phase itself,
\[
 \nu_c(a,v)=\frac{(P(a)-P(x))(j^2Q(a,v)-G r)}{jG C_c}
 =\frac{j}{G}\frac{(P(a)-P(x))(Q(a,v)-A_c r)}{C_c}.
 \tag{1}
\]
All rows and leaves below are actual native root-private objects with the usual raw-root, score and live phase masks. The theorem uses multiplicities of complete ordered native chords, not injectivity of single heads. We exclude cross-role native root contacts on each used leg, in particular \(y=a\) and \(x=v\). The additional \(P'(x),P'(a)\ne0\) exclusions are fixed unary deletions. Atoms with a nonunit phase are deleted, not reset to a phase value.

## 1. Proportionality to one reference phase on a curve has only boundedly many possible source chords

First suppose \(\mathcal C\) is a bounded-degree geometrically irreducible plane target curve with both coordinates nonconstant, defined over \(\mathbf F_q\), and \(c_0\) is a source whose phase is not identically zero or undefined on \(\mathcal C\). Among live source chords \(c=(x,y)\), the property
\[
 \nu_c(a,v)/\nu_{c_0}(a,v)\text{ is constant as a rational function on }\mathcal C
 \tag{2}
\]
with nonzero constant, and with the original \(j-r\) not identically zero there, allows only \(O_D(1)\) possible complete native source chords, where \(D\) bounds the plane degree. The algebraic locus expressing (2) has bounded complexity: equate the two values at two generic points of \(\mathcal C\), clear the denominators, expand in the bounded monomial list in \(x,y\), and take a basis for the resulting coefficient functions on \(\mathcal C^2\). Thus there are only boundedly many coefficient equations of bounded degree. Conditions that the phase, reference and denominators are not identically zero on the curve are constructible open conditions of the same bounded complexity. We exclude both components with varying \(x\) and components with fixed \(x\) but varying \(y\).

At a generic preimage of \(a=x\), the numerator of (1) vanishes. On this vertical line \(C_c=-(v-y)P'(x)\). A generic \(x\) avoids the finite projected divisor of the fixed \(\nu_{c_0}\) and the finite exceptional points/poles of the curve projection. Hence every preimage of \(a=x\) must have \(v=y\); otherwise (2) would have a zero at that place. The map from the normalization of \(\mathcal C\) to the \(a\)-line has degree bounded by \(D<q\), so is separable, and distinct generic preimages have distinct \(v\). Therefore \(\mathcal C\) is the rational graph \(v=V(a)\), with \(V\in\mathbf F_q(a)\), and the allegedly moving source family must have \(y=V(x)\). If \(\mathcal C\) were not defined over \(\mathbf F_q\), its rational points would instead be uniformly bounded by intersection with its distinct Frobenius conjugate; this is how it will be discarded in the application.

The remaining assertion is that the rational rows \(\nu_{(x,V(x))}(a,V(a))\) cannot be mutually proportional as \(x\) varies. It is enough to show a source-dependent coefficient in the normalized expansion at one place, or a source-dependent ratio of leading coefficients at two places.

### Polynomial growth at infinity outside the parallel case

If \(V(a)\) has growth degree \(m\ge2\) at infinity (even if it has finite poles), normalize the row by \(j/G\). Then its leading term is \(a^2\), and its relative \(1/a\) coefficient is \(x\) plus a term independent of the source. Indeed \(v\) dominates \(a\),
\[
 Q(a,v)=v^2\bigl(1+a/v+O(a^{-2})\bigr),\qquad
 C_c=(a-x)v^2\bigl(1-a/v+O_c(a^{-2})\bigr),
\]
and \(A_cr/v^2=O_c(a^{-2})\); division leaves \(Q(a,x)(1+2a/v+O_c(a^{-2}))\). The \(2a/v\) term is either of order at most \(a^{-2}\) or has source-independent leading coefficient.

For growth degree one write \(v=\lambda a+\beta+O(a^{-1})\), with \(\lambda\ne0\). Inertness and \(\lambda\in\mathbf F_q\) exclude the primitive cube roots. When \(\lambda\ne1\), each row has order two at infinity with leading coefficient a common nonzero scalar times \(j/G\). If \(V\) has a finite pole \(a_0\), the same row has finite value \((j/G)Q(a_0,x)\) there for generic \(x\), since as \(v\to\infty\) the cofactor and the cross bracket are led by \(v^2\) and \((a_0-x)v^2\). Their ratio to the leading term at infinity cannot be constant in \(x\). Otherwise \(V(a)=\lambda a+\beta\) is a polynomial. Comparing two source rows, the \(1/a\) coefficient from \(C_{c'}/C_c\) is zero because the leading quadratic difference is
\[
 (a+v)\big((y'-y)a-(x'-x)v\big)
\]
and \(y'-y=\lambda(x'-x)\). The other \(1/a\) coefficient is the nonzero scalar \((1-\lambda)/(1+\lambda+\lambda^2)\) times a difference of \(A_c\)'s. But \(A_c=Q(x,\lambda x+\beta)/((1-\lambda)x-\beta)\) is nonconstant as \(x\) varies.

### Bounded infinity and parallel growth

If \(v\to\beta\) at infinity and \(V\) is nonconstant, it has a finite pole \(a_0\). The order-three leading coefficient of (1) is \((j/G)/(y-\beta)\). Compare with the generic value \((j/G)Q(a_0,x)\) at \(a_0\). Proportionality would force
\[
 V(x)=\beta+K/Q(a_0,x),\qquad K\ne0.
\]
Since \(a_0\) itself is a pole, \(3a_0^2+\kappa=0\). If \(a_0\ne0\), the other pole \(-2a_0\) contradicts the same necessary critical-point condition there, since \(3(-2a_0)^2+\kappa=9a_0^2\ne0\). Thus \(a_0=0,\ \kappa=0,\ V(a)=\beta+K/a^2\). In this case the relative \(1/a\) coefficient at infinity is
\[
 \beta-A_c-x-Q(\beta,y)/(y-\beta).
\]
Using \(y=\beta+K/x^2\), this is nonconstant: if \(\beta\ne0\), its leading term as \(x\to\infty\) is \(-3\beta^2 x^2/K\); if \(\beta=0\), its leading term is \(-2x\).

Finally suppose \(v=a+\beta+O(a^{-1})\). With no finite pole this is an exact translate and necessarily \(j=r\) for the moving source on the same target graph, excluded by the old voltage denominator. If \(V\) has a finite pole \(a_0\), the leading \(a^2\) coefficient of \(C_c\) at infinity is \(\beta-2j\), generically nonzero (if identically zero then \(V\) is an exact translate). Thus the leading coefficient of (1) at its order-three pole is \(3(j/G)/(\beta-2j)\). Comparison at \(a_0\) yields
\[
 V(x)=x-\beta/2+K/Q(a_0,x),\qquad K\ne0.
\]
The original expansion forces \(\beta=0\). Applying the same argument at both finite poles leaves only \(\kappa=0,\ V(a)=a+K/a^2\). Here the relative \(1/a\) coefficient at infinity is \(-(x+y)/2\), by
\[
 C_c(a,a)=2(y-x)a^2+(y^2-x^2)a+xy(x-y)
\]
and \(v=a+O(a^{-2})\). It is nonconstant along \(y=x+K/x^2\). This excludes every source component with moving head \(x\).

### Fixed source head and the two axis kinds of target curve

Write
\[
 \mathfrak c(U,V)=Q(U,V)/(U-V),\qquad
 F(Y;u,A)=Y^2+(u+A)Y+u^2+\kappa-uA.
\]
For a fixed source head \(x\), after removing one factor depending only on the source and one only on the target, (1) as a rational function of its source mate \(y\) is exactly
\[
 \frac{F(y;x,\mathfrak c(a,v))}
 {F(y;v,\mathfrak c(a,x))}.
 \tag{1a}
\]
This follows by multiplying \(Q(a,v)-A_cr\) by \(x-y\), and expanding \(C_c\) in \(y\). If a moving mate family were proportional on \(\mathcal C\), the ratio in (1a), as a rational function in \(y\), would have the same zero and pole divisor for generic target points of \(\mathcal C\).

If \(\mathfrak c(a,v)\) moves on \(\mathcal C\), the monic numerator quadratics have no fixed root: subtract two of them to force a fixed root to be \(y=x\), where the value is \(P'(x)\ne0\). Thus both moving numerator roots must cancel in the monic denominator. Equality of the two polynomials, with common first coefficient \(T\), gives \((x-v)(2(x+v)-T)=0\). At generic \(v\ne x\) this forces \(\mathfrak c(a,v)=x+2v\) and \(\mathfrak c(a,x)=2x+v\); their two cleared cubic-cofactor equations differ by \(3(v^2-x^2)=0\). This is impossible on a varying mate curve. On a horizontal target line \(v=v_0\), \(\mathfrak c(a,v_0)\) moves with \(a\); if \(v_0\ne x\), the first displayed constraint would make it constant, again impossible, and \(v_0=x\) is the excluded source-head/target-mate contact. If \(\mathfrak c(a,v)\) is constant instead, the numerator is fixed, and constancy of the quotient divisor forces the monic denominator to be fixed. The coefficients \(T=v+\mathfrak c(a,x)\) and \(2v^2-Tv+\kappa\) then force \(v\) constant, impossible for a varying mate.

For a horizontal target line and moving source head \(x\), the vertical-zero argument at \(a=x\) forces \(y=v_0\), precisely the excluded same-mate native contact. For a vertical target line \(a=a_0\), the phase, after separating target and source factors as above, is a quotient of monic quadratics **in the target mate \(v\)**:
\[
 \frac{F(v;a_0,A_c)}{F(v;y,-\mathfrak c(a_0,x))}.
 \tag{1b}
\]
Indeed this is obtained by expanding (1) in \(v\). A moving source family of proportional rows with varying \(A_c\) again must cancel both numerator roots, since \(P'(a_0)\ne0\) excludes a fixed numerator root. If \(y=a_0\) this is the excluded source-mate/target-head native contact. Otherwise equality of the two monic polynomials forces \(A_c=a_0+2y\), \(-\mathfrak c(a_0,x)=2a_0+y\). The two true cofactor equations now differ by \(3(y^2-a_0^2)=0\), forcing \(y\) and \(A_c\) constant, a contradiction. If \(A_c\) is constant on the allegedly moving family, the denominator in (1b) must be fixed, which fixes \(y\) up to a bounded menu and then fixes \(x\) up to the quadratic equation defining \(A_c\). This covers both axis kinds and proves the bounded full-source assertion.

## 2. Center-aggregated one-port quotient collisions

Let \(L\) be the number of actual left target leaves and \(B\) the number of true centers, with one source port per center. Fix a canonical **physical** target chord for each actual left leaf independently of the center, with arbitrary deletion of inadmissible edges. For distinct full source chords, the map \(d\mapsto\nu_j(d)/\nu_i(d)\) is nonconstant on the active plane. If their heads differ, the limit as \(v\to\infty\) is a fixed nonzero scalar times \(Q(a,x_j)/Q(a,x_i)\), nonconstant because the two monic quadratics have different linear coefficients. If the heads agree but the mates differ, the ratio specialized after removing the common vanishing factor \(P(a)-P(x)\) on \(a=x\) is a fixed nonzero scalar times the ratio of the different linear forms \(v+x+y_i+A_{c_i}\). These are different because \(x+y+A_c=(2x^2+xy+\kappa)/(x-y)\) is a Möbius function of \(y\) with nonzero determinant \(P'(x)\). Thus a fixed unit value \(m\) cuts a bounded-degree target curve unless the source chords coincide. Non-descended geometric components have boundedly many native points. For each of the remaining components on the original live chart §1 supplies \(O(1)\) exceptional full third-source chords. Against every other \(k\), each fixed value of \(\nu_k/\nu_i\) gives only \(O(1)\) intersections on the first-level cell, by Bézout. Edge deletions only improve this cap.

Write \(M_m\) for the number of leaves in the actual first-level cell \(\nu_j/\nu_i=m\) on which the two legs are live. The sum over all third centers \(k\) of the left two-coordinate collision counts inside this cell is
\[
 \ll B M_m+M_m^2,
\]
since the good centers have bounded fibres, and there are only boundedly many exceptions. The complete native source-chord multiplicity is used exactly in converting these exceptions to center exceptions. Summing over \(m\) and over ordered \(i,j\), including repeated \(i=j\) by the crude bound, gives
\[
 \boxed{\displaystyle
 \sum_{i,j,k=1}^{B} E^L_{i,j,k}\ll B^3L+B^2L^2 ,
 }\tag{3}
\]
where \(E^L_{i,j,k}\) is the collision count of the actual directed two-ratio code \((\nu_j/\nu_i,\nu_k/\nu_i)\) on the same left leaf and the three corresponding true legs. This is an actual same-boundary statement on canonical target chords, not a group table with free entries. Repeated copies of one source chord are charged just like repeated \(i=j\) pairs. More generally, with complete source-chord multiplicity \(g_B\) among centers and complete target-chord multiplicity \(g_L\) among leaves, (3) holds with \(g_L B^3 L+g_B B^2 L^2\).

## 3. The genuine two-port word, with **independent** left and right leaves

Give center \(i\) its original two physical source ports. Write \(R\) for the number of independent right leaves and, with the fixed original signs, let
\[
 W_i(s,u)=\nu_i^{L}(s)^{\varepsilon_L}\nu_i^{R}(u)^{\varepsilon_R}.
\]
Use the canonical premise on the left only. The right target choices may depend on the center: for a fixed center triple \(i,j,k\) the right code is still a function of the single right leaf \(u\) and has total mass at most \(R\). All masks couple only to delete positive atoms. In particular deleting \(s=u\), imposing root privacy, or retaining only allowed crossed words does not increase the upper. On genuine independent leaves, the word's two-ratio code for the triple is the convolution of its left and right two-ratio measures. Young and (3) give
\[
 \sum_{i,j,k} E_{i,j,k}^{\rm word}\ll R^2(B^3L+B^2L^2).
 \tag{4}
\]
This retains the exact original physical phase of every allowed word; neither an auxiliary second character nor a substitute same-record product is introduced.

For a fixed ordered pair \(w,w'\) of actual two-leaf states, let \(m_\lambda(w,w')\) count the eligible centers with \(W_i(w)/W_i(w')=\lambda\). Summed over \(w,w',\lambda\), the third moment of these nonnegative counts is (4); the first moment is at most \(BL^2R^2\). By Hölder the **center-aggregated one-character word collision** is
\[
 \boxed{\displaystyle
 \sum_{w,w',\lambda}m_\lambda(w,w')^2
 \ll B^2L^2R^2\big(L^{-1/2}+B^{-1/2}\big).
 }\tag{5}
\]
Equivalently this sums, over ordered center pairs, collisions of their actual relative phase \(Q=W_i/W_j\). Keeping the corresponding additive \(H\) can only decrease this count. In the stated bounded-multiplicity version the factor is \(\sqrt{g_L/L}+\sqrt{g_B/B}\). For \(B,L,R\asymp K\), (5) is \(O(K^{11/2})\) against the completely coherent \(K^6\) scale. It is **not** claimed to improve the stronger known \(O(K^5)\) upper for the *joint* \((H,Q)\) label on its separate normalization and charts.

On any old dyadic shelf with original atom coefficients comparable to \(w_*\), or arbitrary subsets with envelope \(w_*\), its corresponding collision bound is the RHS of (5) times \(w_*^2\); this counts the exact original weights without renormalization. 
## 4. Arbitrary deterministic physical chord selection in the original words

For each full physical left leaf there are at most four possible ordered positive-negative chords. Index them by a deterministic root ordering independent of the source; the actual old choice \(\alpha_i(s)\) for source \(i\) and leaf \(s\) need not be independent of \(i\). For fixed word pair \(w=(s,u),\ w'=(t,v)\) and fixed \(\lambda\), partition \(m_\lambda(w,w')\) by the two actual choices \((\alpha_i(s),\alpha_i(t))=(\alpha,\beta)\) of the participating center. There are at most sixteen cells. Thus
\[
 m_\lambda(w,w')^3\le16^2\sum_{\alpha,\beta}
                                 m_{\lambda;\alpha,\beta}(w,w')^3.
\]
For fixed \((\alpha,\beta)\), its right side counts triples for which all three centers used the same canonical \(\alpha\)-chord of the first word's left leaf and the same canonical \(\beta\)-chord of the second word's left leaf. For a triple \((i,j,k)\) let \(\sigma_{i,j,k}^{\alpha}\) and \(\sigma_{i,j,k}^{\beta}\) be the two word code measures with their corresponding canonical left dictionaries and with their genuine right physical choices. The cross-collision mass is bounded by
\[
 \sum_g \sigma_{i,j,k}^{\alpha}(g)\sigma_{i,j,k}^{\beta}(g)
 \le \bigl(E_{i,j,k}^{\alpha,\rm word}E_{i,j,k}^{\beta,\rm word}\bigr)^{1/2}.
\]
Cauchy over triples and (4) for each *separate* catalogue give the unchanged bound \(O(R^2(B^3L+B^2L^2))\). Retaining the original masks cannot enlarge it; the only temporary enlargement was to include all live words in each canonical dictionary. Apply the same first/third moment interpolation to prove (5) for arbitrary original target choices, with no selection or lower-side chord alignment needed.

In particular the upper is type-correct for two independent real leaves on the full original deterministic choice inventory. No new label has been inserted in the resulting second moment, and it does not manufacture the missing original global signed lower. The bound keeps ordered center pairs orthogonal at the final collision stage; synthesizing over different center-pairs before the square would require another estimate or an explicit Cauchy factor.

[Exact symbolic pole regression](https://github.com/Su-long-ai/math/blob/e117a07ee730be779ae7d24a812099795a8a3416/experiments/check_native_three_center_quotient_phase_poles.py).
