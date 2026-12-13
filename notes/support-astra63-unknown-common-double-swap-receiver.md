# The unknown common double-swap secant parameter is power-small on the native stock

**Local upper bound on the original marked octets; no equality supply and no unrestricted eighth-moment claim.** At an old typical prime \(p\asymp n\), the two genuine transverse third-point parameters for orientations \({\rm id}\) and \((12)(34)\) can agree on at most
\[
                  O\bigl(Ln^2\sqrt W+Ln^4\bigr)
\]
original marked ordered octets, where \(W=\sum_{z,t}m_{z,t}^2\) is the full original marked stock and \(L=n^{o(1)}\) at polynomial height. **The common value need not be supplied, or chosen from an early menu.** Compare the [prescribed common value receiver](support-astra63-native-double-swap-modular-receiver.md) and the [two independently prescribed value decoder](../checkpoints/original-two-true-secant-readings-fifth-scale-decoder.md). This result does not price equality for adjacent orientations or arbitrary target-dependent changes of orientation.

## 1. Exact physical fibres and eliminant

Depress the fixed cubic to \(g(a)=a^3+\kappa a\), excluding the finite conductor primes. The original marked cell \(i=(z,t)\) has true integer score \(z\) (after fixed denominator clearing, when required), first binary field score \(t\), and complementary binary field score \(s=z-t\bmod p\). Denote its common real owner multiplicity by \(m_i\). On the geometric surface \(Z=E_t\times E_s\), write \(t_1=t,t_2=s\), where \(E_t\) is the plane cubic \(g(x)+g(y)=t\). In block \(j\), source \(P\) has sum \(u_j\) and difference \(r_j\) of its two roots; target \(Y\) has sum \(v_j\) and difference \(d_j\). Work over \(\overline{\mathbb F}_p\), \(p>5\). We first use \(t,s,t+s\ne0\), smooth binary curves, and \(r_j,u_j,d_j,v_j\ne0\); §5 prices the deleted stock. Write \(\tau=(12)(34)\).

Use the true secant quadratic \(Q_{P,\lambda}=A_P+\lambda B_P\) from the two-read checkpoint. Let signs \(+,-\) denote source-even and source-odd parts under \(\tau\), and set \(C_P=A_P+B_P\). Existence of a common finite slope implies the vanishing of \(D=A_+C_--A_-C_+\). This is a polynomial of degree at most three in each four-coordinate block separately. On \(Z\times Z\) its explicit formula is
\[
\begin{split}
2D(P,Y)&=\sum_{j=1}^2r_jd_j(Av_j-u_jC),\\
A&=\sum_j\big((u_j^2+r_j^2)/4+\kappa/3\big)v_j+
       (2\kappa/3)\sum_j u_j-(t+s),\\
C&=\sum_j\left(\frac{u_j}6v_j^2+\frac{2\kappa}3v_j+\frac{u_jt_j}{3v_j}\right)-(t+s),\\
d_j^2&=h_{t_j}(v_j),\qquad h_t(v)=\frac{4t-v^3-4\kappa v}{3v}.
\end{split}                                                      \tag{1}
\]
Indeed \(A_-=\sum_jr_ju_jd_j/2,\ C_-=\sum_jr_jv_jd_j/2\), and the unreduced even \(C\) has contribution \(u_j((v_j^2+d_j^2)/4+\kappa/3)+2\kappa v_j/3\). In particular the rational expression for \(C\) introduces no new affine equations on the good open.

It is important that the eliminant is antisymmetric even on secant basepoints. With \(\Delta=Y-P\), let \(\mathcal U(P,Y)=\sum\Delta_j^3\), \(\mathcal V(P,Y)=\sum (3P_j^2+\kappa)\Delta_j\), with all four raw slots in those sums. Then \(\mathcal U=-3B_P,\ \mathcal V=3A_P\) on the equal-score surface. Reversal sends \(\mathcal U\mapsto-\mathcal U,\ \mathcal V\mapsto\mathcal V-\mathcal U\) by expanding \(g(P+\Delta)\) at the two ends; this holds also for the primed orientation with source swapped or, equivalently, target swapped. Thus \(\mathcal V\mathcal U'-\mathcal V'\mathcal U\) changes sign under reversal. It is a fixed nonzero scalar multiple of \(D\), so \(D(Y,P)=-D(P,Y)\) on the whole surface. We bound the larger algebraic zero set, not a purported equivalence when both affine coefficients vanish.

## 2. All affine row components have balanced infinity

Use the smooth complete compactification \(E_t\times E_s\) of the binary elliptic product. Each binary boundary consists of the three points \(y/x=\rho\) with \(\rho^3=-1\). At the special point \(\rho=-1\), \(d=x-y\) has a simple pole and \(v=x+y\sim4t/(3d^2)\). At either other boundary, \(v,d\) have simple poles, \(d/v\to\zeta=(1-\rho)/(1+\rho)\) with \(\zeta^2=-1/3\). These formulae follow directly from \(v(v^2+3d^2+4\kappa)=4t\). By an infinity corner of a curve we mean the ordered pair of binary infinity points at a place on its normalization. Arbitrary finite ramification is allowed.

For a fixed good source, a target component of \(D=0\) cannot develop a pole in only one factor, nor different pole orders in the two factors (the order in either factor is that of its raw first coordinate). Otherwise its dominant cubic leading term is contributed by that one factor alone. At the special infinity the term in \(2D\) is \(-r_j u_j^2d_j^3/4\); at another infinity, writing \(t_j=u_j(u_j^2+3r_j^2+4\kappa)/4\), it is
\[
 r_j\zeta v_j^3\left((u_j^2+r_j^2)/4+\kappa/3-u_j^2/6\right)
                  =r_j\zeta v_j^3 t_j/(3u_j).
\]
The coefficients are nonzero. For this calculation at a special infinity, use the unreduced polynomial expression for \(C\), so \(u_jt_j/(3v_j)\sim u_jd_j^2/4\). Cross terms with a smaller pole order cannot cancel either cubic leading term. In particular the row polynomial is not identically zero, and every curve component meeting the good affine open projects nonconstantly onto both binary curves. Its complete normalization is onto each, so its corner graph covers all three choices of either factor, with equal pole orders at every corner. By antisymmetry this also holds for any source curve in a forbidden product.

## 3. Excluding products: special-special corners

Suppose \(D=0\) contains a product of two irreducible curves each meeting the good affine open. If either has a corner \((-1,-1)\), reverse shores as needed so the source does. At this place write \(r_1\sim2H,\ r_2\sim2bH\), where \(b\ne0\) and \(H\) has a pole. Then
\(u_1\sim t/(3H^2),\ u_2\sim s/(3b^2H^2)\). The leading source coefficient of (1) forces the target into one factor of
\[
                        (v_1+b^2v_2)(v_1d_1+b v_2d_2)=0.         \tag{2}
\]
Indeed \(A/H^2\to v_1+b^2v_2\) and \(C=O(1)\) with target fixed. Neither factor permits a corner with exactly one special infinity: there one of \(v_j\), respectively \(v_jd_j\), vanishes and the other diverges. Surjectivity of both projections now forces a target special-special corner. At it write \(d_2\sim Jd_1\), \(J\ne0\). The leading expression of the first factor in (2) gives \(J^2=-b^2s/t\); the second gives \(J=-bs/t\).

Keep the target at this corner, and next extract the top target coefficient in the original \(2D\). Since \(A/d_1^2\to0,\ C/d_1^2\to(u_1+J^2u_2)/4\), it forces the irreducible source into one factor of
\[
                      (u_1+J^2u_2)(r_1u_1+Jr_2u_2)=0 .
\]
Evaluate at its original source corner. The first factor gives \(t+J^2s/b^2=0\), the second \(t+Js/b=0\). Combining with either target equation gives
\[
                             (s/t)^2=1\quad\text{or}\quad (s/t)^3=-1.
\]
These are fixed finite level ratios and are paid in §5. The argument does not need to remove scalar-equivalent raw blocks, and does not require an irreducibility theorem for a separated quartic. This two-sided corner shortcut was independently obtained by the secant-algebra line.

## 4. Excluding products: two opposite special corners

Assume neither product curve has a special-special corner. By §2 each has both a corner with first factor special and second nonspecial, and one with second special and first nonspecial. At the first such source corner, use leading \(r_1/2=H,\ u_1=O(H^{-2}), u_2\sim UH,\ r_2\sim RH\), where \(R^2=-U^2/3\). Set \(b=R/2\ne0\). The coefficient of \(H^3\) in \(D\) gives on the whole target curve the first equation below. Use the other source corner, scaling its special block similarly and denoting the other raw difference constant divided by two by \(c\ne0\), to get the second:
\[
\begin{split}
  v_1(v_1-2b^2v_2)d_1+
            b(v_1v_2+4b^2s/v_2)d_2 &=0,\\
  v_2(v_2-2c^2v_1)d_2+
            c(v_1v_2+4c^2t/v_1)d_1 &=0.                         \tag{3}
\end{split}
\]
For example the first normalized leading expression before simplifying is
\((v_1+U^2v_2/6)(v_1d_1+(R/2)v_2d_2)-(UR/2)d_2\,U(v_2^2/6+s/(3v_2))\); use \(U^2/6=-2b^2\). No lower order source jet is used.

Take a target corner where only its first block is special. Write \(v_1\sim4t/(3d_1^2),\ v_2\sim Jd_1,\ d_2\sim\zeta v_2\), with \(J\ne0,\zeta^2=-1/3\). The cubic leading term of the second equation is \(\zeta J^3+3c^3=0\), giving \(J=c\nu/\zeta\), \(\nu^3=1\). The finite leading value of the first is
\[
                 -2btJ+\zeta tJ^2+3b^2s\zeta=0,
\]
hence \(s/t=q^2-2q\), \(q=c\nu/b\). The other target corner gives \(t/s=(q')^2-2q'\) with \(q'=b\nu'/c,\ (\nu')^3=1\). Since \(q q'=\omega\), a cube root of unity, the level ratio is in a fixed bounded set:
\[
 (q^2-2q)((\omega/q)^2-2\omega/q)
       =\omega(q-2)(\omega/q-2)=1.                               \tag{4}
\]
For each \(\omega\), clearing \(q\ne0\) gives a nonzero quadratic (leading coefficient \(-2\omega\)). Thus at most six values of \(s/t\) over the algebraic closure can cause this case. We only use necessity; no existence claim is made. For \(\omega=1\) equation (4) forces \(q=1\), hence \(s=-t\), already excluded.

## 5. Restore full marks, real lifts, and signed majorization

Let \(d_a\) be the true raw residue counts; a typical old \(p\) has \(E_p(A)=\sum d_a^2\ll Ln\). For any binary field score \(t\) its true inventory \(R_t\le3E_p(A)\): each residue in the bipartite binary-score graph has degree at most three, and use \(2d_ad_b\le d_a^2+d_b^2\). The fixed true binary integer-score divisor estimate is \(O(L)\), so \(m_{z,t}\le L R_t\le Ln\). It applies on the eventual positive tail by the standard \((u,r)\) factorization; finitely many other roots do not affect the uniform binary estimate because fixing such a root leaves at most three raw solutions. Cells with either level in a fixed finite set (zero and the finitely many singular levels) or one of the finitely many level ratios from §§3–4, including \(s=-t\), have at most \(Ln^3\) owners total: one binary block is unrestricted, the other has boundedly many field scores. Their complete marked square costs \(Ln^4\). Smoothness excludes only \(t=g(x)+g(y)\) at \(g'(x)=g'(y)=0\); at infinity one partial derivative is always nonzero.

A single source or target block with repeated raw residue has at most \(E_p(A)\) possible physical binary owners, hence there are at most \(Ln^3\) such four-root owners. Multiplying by the maximal \(m_{z,t}\le Ln\) pays these exceptions by \(Ln^4\) as well. A binary opposite pair would have level zero already. No smaller common mark, pointwise raw cap, or independent resampling of physical lifts is used.

On each remaining cell every source row is a union of at most \(O(1)\) algebraic curves and points. A target curve \(C'\) in such a row can be carried by only \(O(1)\) good source residue points: containment of \(C'\) is an algebraic condition obtained by expanding the restriction of \(D(P,\cdot)\) in a basis of the restrictions of the finitely many degree-at-most-three target monomials. Coefficients are bounded-degree polynomials in \(P\). A positive-dimensional good locus would yield an excluded product; the number of zero-dimensional points in the remaining open is bounded by bounded-degree affine Bézout. Consequently the graph of pairs of source residues sharing a good curve component has bounded maximum degree. Every other pair of source residues has \(O(1)\) common good target residues, again by Bézout after deleting common components supported entirely outside the good open. Diagonal source pairs may be included in the bounded-degree graph.

With original physical source residue weights normalized by \(m_i\), write \(\ell_i^{\rm src}\) for their collision. The weighted bad source pairs comprise \(O(\ell_i^{\rm src})\), since \(2xy\le x^2+y^2\) along a bounded-degree graph. Dyadize the target multiplicity: among \(R\) distinct target residues of weight in \([h,2h)\), total \(U\asymp hR\), Cauchy in the \(R\) distinct residues gives
\[
 O\!\left(hm_i\sqrt{R(1+\ell_i^{\rm src}R)}\right)
   \le O\big(m_i^2(\sqrt{\ell_i^{\rm tgt}}+\sqrt{\ell_i^{\rm src}})\big),
\]
since \(hU\le m_i^2\ell_i^{\rm tgt}\). Summing dyads costs a logarithm and \(\sum_i m_i^2\ell_i^{\rm shore}\le E_p(A)^4\ll Ln^4\). Cauchy over the original cells and the explicit deletions now give the claimed \(Ln^2\sqrt W+Ln^4\). This also bounds any sum restricted to these true agreeing-slope octets with weights of absolute value at most one. For true marked \(W=n^{5+\delta+o(1)}/p\) the loss relative to \(W\) is \(Ln^{-\delta/2}\). No count is inferred at a neighboring angle, and no conclusion is drawn that the equality branch occurs on a significant fraction of arbitrary original surplus.

## Verification scope

The secant-algebra line independently checked the antisymmetry, both pole regimes, two-sided special-special limits, offcorners/exceptional ratios, and the physical dyadic transfer. [GitHub Actions 49122737234, job 151107511837](https://github.com/Su-long-ai/math/actions/runs/49122737234/job/151107511837) passed at 6a669b51881f9effe8df61b11bcd10942307b72e: 1,600 finite reduced identities, 240 offcorner-coefficient checks, and 64,008 samples grouped on exact original integer scores (including permutation records). A deliberately exceptional pure residue cell at p=197, t=1, s=−1 has a 196-point reduced product plate, including 37,632 genuine nonendpoint field pairs; the raw sum ratio 2 is not a scalar cubic equivalence. This plate is modular, not a true large eighth moment. Main target remains open. See also the [fixed polynomial-curve extension](support-astra63-old-prime-two-reading-fixed-curve.md) covering every fixed difference residue.
