# Fixed-outer critical geometry: saturated generic properness and one common component for many actual boundaries

**Status:** proved. The unrestricted scalar eighth remains **OPEN**. This is a book-local, positive-weight strengthening and a properness proof for the *saturated* fixed-outer common-component certificate. It is not a short genuine CRT forecast on a compared pair.

## 1. Literal setup and one private pole in the actual outer target head

Use the synchronized root-private book, the two fixed roles on each retained outer pair, and the old dyadic reciprocal populations from [the six-outer inverse](https://github.com/Su-long-ai/math/blob/02cbc07d5d634aec6fb03f202c1d9fac2a191050/notes/spectral-rankdrop-three-outer-common-component.md). We call the measuring prime \(q\). In the historical scale \(q\asymp M\), each fixed root residue has \(O(1)\) actual lifts; the result also holds whenever the actual single-slot dictionary has this property. The fixed level and opposite-row marks are unchanged.

In physical center coordinates \(x,y,z\), the two source chords are \(c_1=(x,y),c_2=(x,z)\). The target chords are \(d_1=(B,U),d_2=(A,W)\); write \(j=x-y'\), \(r=A'-W'\) for one source/target pair \(((x,y'),(A',W'))\). For \(f(X)=X^3+\kappa X\), set \(Q(v,w)=v^2+vw+w^2+\kappa\), and use literally
\[
 \zeta(c,d)=(f(x)-f(y')-f(A')+f(W'))\frac{r}{j-r},\qquad
 \theta(c,d)=
 \left(\frac{Q(A',W')}{Q(x,y')}-\frac rj\right)
 \frac{(A'-x)Q(A',x)}
 {(A'-x)Q(W',y')-(W'-y')Q(A',x)} .
\]
The old center map is \((C,Z,V)=(f(y)+f(z),\,\zeta_2-\zeta_1,\,\theta_2/\theta_1)\). Write \(a_0=f'(y),b_0=f'(z)\), and \(D_t=b_0\partial_y-a_0\partial_z\). On the further live chart \(f'(x)f'(y)\ne0\), vanishing of the full \(3\)-by-\(3\) Jacobian is equivalent to
\[
 J=Z_xD_t\log V-(D_tZ)\partial_x\log V=0.
\]
Here \(D\log V\) denotes \(D V/V\); no choice of a logarithm is involved. The two possible bad critical residues in either slot discard only \(O(1)\) true leaves, with at most \(O(K^3G^{-8})\) of the true boundary square involving one such center.

Fix **any** such live center and **any** first target chord live for it. Regard \(J\) as a rational function of the second target chord \((A,W)\). For generic \(W\), at \(A=x\) the denominator
\[
 (A-x)Q(W,z)-(W-z)Q(A,x)
\]
is nonzero because \(W\ne z\), \(f'(x)\ne0\). The first parenthesis in \(\theta_2\) is a genuinely quadratic polynomial in \(W\) at \(A=x\), with leading coefficient \(1/Q(x,z)\ne0\); thus it is a unit outside \(O(1)\) choices of \(W\). Consequently \(\theta_2=(A-x)\widehat\theta_2\) with \(\widehat\theta_2\) a unit there, \(D_t\log V\) is regular, and \(\partial_x\log V=-1/(A-x)+O(1)\). Also \(\zeta_2|_{A=x}=(x-W)Q(W,z)\) by cubic factorization; \(D_t\) commutes with that substitution. The residue of \(J\) is exactly
\[
 (D_t Z)|_{A=x}
    =-b_0\,\partial_y\zeta_1
      -a_0(x-W)(W+2z).
\tag{1}
\]
This has nonzero quadratic leading coefficient \(a_0\). All the discarded values of \(W\), including gap/live holes, belong to an \(O_P(1)\)-sized set. In particular \(J(A,W)\) is nonzero as a rational function of \(A\) for every other \(W\). The critical second target locus for *each* fixed live center and first target is a proper bounded-degree curve; each fixed tail off the finite exception list leaves \(O_P(1)\) head residues. This proof uses the literal denominators, not an independent synthetic target word. It holds at all good primes, split and inert.

## 2. What is and is not proper about the three-outer certificate

The **unsaturated** common projective intersection in [the original Macaulay construction](https://github.com/Su-long-ai/math/blob/02cbc07d5d634aec6fb03f202c1d9fac2a191050/notes/spectral-rankdrop-three-outer-macaulay-certificate.md) always has a base line: fix \(y,z\) each to any root of \(f'\) over the algebraic closure, and let \(x\) vary. Then \(dC=0\), so all three cleared Jacobian numerators vanish there (either the rational derivative determinant vanishes or the line is already off their chart). In characteristic zero with \(\kappa\ne0\) these two critical roots can be distinct. The unsaturated hyperplane-resultant coefficients therefore cannot certify generic properness. Common-degree homogenization can also add unrelated components at infinity. This is not an asymptotic physical counterexample: critical-root residues in the actual injective book have already been paid.

There is a genuinely nonzero *affine live* certificate. Let \(U\) be the common product of the declared live denominators plus \(f'(x)f'(y)\), including all of the chosen chart restrictions for each of the three pairs. For any center specialization that can contribute, (1) shows the numerator equation for one target pair is not identically zero in that pair's four free target-coordinate parameters: if no first target chord is live, the incidence is empty at this center. The three specialties have independent outer variables, twelve in total. Thus the total affine live incidence of three such surfaces has dimension at most \(3+3(4-1)=12\). Over the characteristic-zero rational function field in the twelve parameters, the generic live intersection is zero-dimensional or empty. This dimension argument does not use an assertion that three polynomials with one arbitrary nonzero specialization have finite intersection.

Explicitly adjoin an inverse variable \(v\) and equation \(vU-1=0\) to the three cleared equations. Over the said rational function field, the affine quotient is finite-dimensional (or zero). Each multiplication operator by a center coordinate there satisfies a nonzero monic polynomial (take 1 in the unit-ideal case). The three polynomial equations are in the generated ideal, with coefficients in that rational function field. Clear all coefficient denominators in these ideal identities. The product \(\mathscr P\) of the now-leading coefficients is a **nonzero** polynomial in the twelve outer-root coordinates at fixed \(\kappa\). Its degree and coefficient height are bounded by constants for the fixed cubic, since this is one fixed finite universal system, independent of \(n,M,q,h\) and all particular books. The same ideal identities after finite-field specialization prove
\[
 \text{a live positive-dimensional common center component attached to three pairs}
      \quad\Longrightarrow\quad
 q\mid\mathscr P(B_1,U_1,A_1,W_1,\ldots,B_3,U_3,A_3,W_3).
\]
After clearing rational coefficients this implication has no extra assumption that the same component lifts to characteristic zero. Neither the saturation nor the certificate reuses an outer leaf in the six-outer sample. Coefficients may depend on the fixed cubic and finite roles, not the record or the measuring prime.

## 3. A high critical square forces one live component contained in many actual boundaries

Write \(B=K(K-1)\) for the ordered distinct outer pairs, refine by the actual maximizing bounded role choice as in the six-outer inverse, and keep the original row populations \(N_{g(r)}\asymp G\). All normalized critical square contributions have weight \(\asymp G^{-8}\). Assume the critical square at the physical count scale is at least \(K^{4-\alpha}\), \(0<\alpha<1/3\). Deleting the paid critical-root centers above changes this by \(O(K^3)\) at count scale. Since any boundary has at most \(K\) centers, total incidence is \(\gg K^{3-\alpha}\). There is a dyad of \(m\) true distinct centers each incident to at least \(d\) boundaries, with \(m d\gg K^{3-\alpha}/\log K\). Put \(\rho=d/B\). Then
\[
     m\rho^j\gg K^{1-j\alpha-o(1)}
                  \quad(1\le j\le3),
     \qquad d\gg K^{2-\alpha-o(1)} .
\]
Indeed \(m\rho\gg K^{1-\alpha-o(1)}\) and \(m\le K\).

Start with the irreducible center affine space \(X\) and these \(m\) selected true centers \(S\). At every step, consider the actual boundaries for which the generic point of \(X\) is live and \(J_b\) vanishes identically on \(X\). If at least \(d/2\) do so, stop. Otherwise every center in \(S\) has at least \(d/2\) genuine live incidences with the remaining boundaries. By averaging find one remaining boundary with at least \(\rho |S|/2\) incidences. Its live open set meets \(X\), so no parameter in its chart product vanishes identically on \(X\). Its numerator is not identically zero on \(X\) (else the boundary would be in the stopped set). Intersect, choose one irreducible component containing a fixed fraction of those **actual live** centers, and continue with just those centers. Bounded-degree Bézout keeps all degrees and component counts bounded. Every new component has strictly smaller dimension. A third step would require \(\gg m\rho^3\) distinct centers in a bounded-degree zero-dimensional set, which is impossible. In the first or second step one may avoid any prescribed bounded list of outer leaves: they rule out \(O(K)\) boundaries, whereas \(d\gg K^{2-\alpha-o(1)}\). To maintain a uniform lower constant for that extra exclusion one can use the stopping threshold \(d/4\) and then retain at least \(d/2\) genuine incidences in the averaging step.

The output is **one** irreducible positive-dimensional center component \(X\), with
\[
  |X\cap S_{\rm physical}|\gg K^{1-2\alpha-o(1)},\qquad
  \#\{b:J_b|_X\equiv0 \text{ on a nonempty live open of }X\}
       \gg K^{2-\alpha-o(1)} .
\]
This is a geometric containment conclusion, not an assertion that every chosen center is live simultaneously for every boundary. The original dyadic degrees and original positive square support were the only input. By deleting at most \(2K\) other boundaries per used outer leaf, a greedy choice produces \(\gg K^{1-\alpha-o(1)}\) outer-disjoint ordered pairs in the stopped family. In particular there are many six-outer choices, rather than only one.

A little more follows from (1): if \(X\) is a curve, choose a point of it in the intersection of the finitely many nonempty live open sets for the contained boundaries (over the algebraic closure, not necessarily a common physical center). For each actual first target chord associated to a stopped boundary, the possible second target chords then lie on a proper bounded-degree curve, not a whole target plane. The same observation holds for a center surface. Because each leaf supplies at most four target chords, and root privacy makes distinct leaves' actual chord sets disjoint, there are \(\gg K^{1-\alpha-o(1)}\) first leaves with \(\gg K^{1-\alpha-o(1)}\) such second leaves each. This last statement follows by cutting degrees below a small constant times \(d/K\); at least a constant fraction of stopped boundaries remain. It does not assert a single affine line, a common fixed-feature line pencil, or a small parameter menu.

## 4. Projection boundary and verification

The existing asymmetric \(3+1/4+1\) dictionaries attach a modulus evaluated on *exposed roots of the same two old records*. Here the exterior polynomial depends on six distinct actual outer leaves, i.e. twelve exposed endpoints from those leaves. Fixing five outer chords as parameters is not free: their selection took place from the very same \(p,q,h\)-dependent book. Even if these coefficients are polynomial height, they cannot be passed as fixed-before-the-measured-prime to a four-root receiver. On the other hand the abundance in §3 means a future argument may eliminate those parameters using the genuine shared center curve/surface, or classify for fixed \(X\) the live outer-pair family on the common physical chord chart. In particular, merely certifying properness is not enough to meet the original \(n^5\) normalization.

On a synchronized book the actual native \(C\) alone already distinguishes centers (distinct original columns). A rank-drop theorem on this carrier is not required merely to bound the three-label \((\tau,Z,V)\) fibre with \(\tau=C_{\rm outer}-C_{\rm center}\) and a fixed actual outer. Without that extra label it does not bound unconditioned two-label collisions, cross-book overlap, or provide a same-strength coherent signed lower.

Run `node experiments/support-outer-jacobian-private-pole.js` for the exact finite-field regression. It verifies (1) and the regularized determinant identity at over 1,000 configurations, with source and first target from two exact real cubics at \(q=421,p=131,h=20629\); the full exact levels, nonzero transverse difference, and both original signed-injective masks are checked. The moving pole test naturally uses extra field values for \((A,W)\); it does not claim those are additional integer book leaves.
