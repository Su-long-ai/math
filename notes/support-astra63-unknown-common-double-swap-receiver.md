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

## 3. Excluding products: a source special-special corner

Suppose \(D=0\) contains a product of two irreducible curves, each meeting the good affine open. If either has a corner \((-1,-1)\), reverse shores if necessary and use it on the source. Normalize the leading first block raw source pole to \(H\); the leading raw poles in the two blocks are then \((H,-H)\) and \((wH,-wH)\), \(w\ne0\), in the sense of ratios of leading coefficients. Pass to the leading degree in that source pole while keeping the target finite. In (1), \(u_1,u_2=O(H^{-2})\), \(A/H^2\to v_1+w^2v_2\), and \(r/(2H)\to(1,w)\); thus the irreducible target curve must satisfy one factor of
\[
                 (v_1+w^2 v_2)(v_1d_1+w v_2d_2)=0.               \tag{2}
\]

**Linear factor.** Write \(v_2=k v_1\), \(k\ne0\). The quartic-style parametrization of the binary curves by \(v,d\) gives two quadratic radicals \(d_1^2=h_t(v_1), d_2^2=h_s(kv_1)\) over \(\overline{\mathbb F}_p(v_1)\). Both are nonsquares because of the simple pole at zero. If their square classes are independent, linear independence in (1) gives \(Av_j=u_jC\) separately for any fixed good source on the product. The constant term \(-(t+s)\) implies \(C\not\equiv0\), hence \(u_2=k u_1\). But the \(1/v_1\) coefficient of \(C\) is then \(u_1(t+s)/3\ne0\), contradicting \(Av_1=u_1C\). Otherwise the ratio of the two radicals' squares is a square. Their cubic numerators have simple nonzero zeros on the smooth levels; the odd valuations thus force equal root sets. Coefficient comparison gives \(s=k^3t,\ \kappa k^2=\kappa\) and \(d_2=\pm k d_1\). This is precisely scalar-with-optional-swap equivalence of the two raw target blocks and was removed.

**Quadratic-feature factor.** Write \(v_2d_2=k v_1d_1\), \(k\ne0\). Then the target image in \((v_1,v_2)\) lies on
\[
 F_s(v_2)=k^2F_t(v_1),\qquad F_t(v)=v^2h_t(v)=(-v^4-4\kappa v^2+4tv)/3.
\]
The image dominates an irreducible component, and division by \(d_1\) in (1) yields on that component
\[
 A v_1v_2(r_1+kr_2)=C(r_1u_1v_2+kr_2u_2v_1).
\]
There is no point above \(v_1=0\) with \(v_2\ne0\), by the nonzero pole \(u_1t/(3v_1)\) on the right (on the normalization it is still a pole). Projection in \(v_1\) from the affine quartic is finite; at the sole possible point \((0,0)\) it is smooth and unramified because \(F_s'(0)=4s/3\ne0\). Thus the projection on this component has degree one. Its coordinate ring is a finite integral subring of the fraction field of the normal ring \(\overline{\mathbb F}_p[v_1]\), so is that ring. Hence \(v_2=k_0v_1\): a polynomial graph, degree one by the quartic identity, and with zero constant term. Now leading and other coefficients give \(k^2=k_0^4,\ s=k_0^3t,\ \kappa k_0^2=\kappa\), and \(d_2=\pm k_0 d_1\), again removed. This argument uses neither generic quartic irreducibility nor a claim about how many components occur over exceptional levels.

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

Let \(d_a\) be the true raw residue counts; a typical old \(p\) has \(E_p(A)=\sum d_a^2\ll Ln\). For any binary field score \(t\) its true inventory \(R_t\le3E_p(A)\): each residue in the bipartite binary-score graph has degree at most three, and use \(2d_ad_b\le d_a^2+d_b^2\). The fixed true binary integer-score divisor estimate is \(O(L)\), so \(m_{z,t}\le L R_t\le Ln\). It applies on the eventual positive tail by the standard \((u,r)\) factorization; finitely many other roots do not affect the uniform binary estimate because fixing such a root leaves at most three raw solutions. Cells with either level in a fixed finite set (zero and the finitely many singular levels) or one of the finitely many relations \(s/t\) above, including \(s=-t\), have at most \(Ln^3\) owners total: one binary block is unrestricted, the other has boundedly many field scores. Their complete marked square costs \(Ln^4\). Smoothness excluded only \(t=g(x)+g(y)\) at \(g'(x)=g'(y)=0\); at infinity one partial derivative is always nonzero. The omitted repeated nonzero roots of a numerator of \(h_t\) would force an affine singularity at \(d=0\), so do not need a second gate.

Further discard binary repeated raw residues in either shore and raw scalar-with-optional-swap equivalences between the two blocks in either shore. The [prescribed common value note, §3](support-astra63-native-double-swap-modular-receiver.md#3-an-absolute-deletion-that-includes-scalar-relations-varying-with-the-cell) gives total cost \(Ln^2\sqrt W\) using the genuine cell inventory. A binary opposite pair would have level zero already. If a geometric scalar equivalence has an actual good \(\mathbb F_p\) point, its scalar is \(v_2/v_1\in\mathbb F_p\); thus these algebraic deletions match the paid real stock.

On each remaining cell every source row is a union of at most \(O(1)\) algebraic curves and points. A target curve \(C'\) in such a row can be carried by only \(O(1)\) good source residue points: containment of \(C'\) is an algebraic condition obtained by expanding the restriction of \(D(P,\cdot)\) in a basis of the restrictions of the finitely many degree-at-most-three target monomials. Coefficients are bounded-degree polynomials in \(P\). A positive-dimensional good locus would yield an excluded product; the number of zero-dimensional points in the remaining open is bounded by bounded-degree affine Bézout. Consequently the graph of pairs of source residues sharing a good curve component has bounded maximum degree. Every other pair of source residues has \(O(1)\) common good target residues, again by Bézout after deleting common components supported entirely outside the good open. Diagonal source pairs may be included in the bounded-degree graph.

With original physical source residue weights normalized by \(m_i\), write \(\ell_i^{\rm src}\) for their collision. The weighted bad source pairs comprise \(O(\ell_i^{\rm src})\), since \(2xy\le x^2+y^2\) along a bounded-degree graph. Dyadize the target multiplicity: among \(R\) distinct target residues of weight in \([h,2h)\), total \(U\asymp hR\), Cauchy in the \(R\) distinct residues gives
\[
 O\!\left(hm_i\sqrt{R(1+\ell_i^{\rm src}R)}\right)
   \le O\big(m_i^2(\sqrt{\ell_i^{\rm tgt}}+\sqrt{\ell_i^{\rm src}})\big),
\]
since \(hU\le m_i^2\ell_i^{\rm tgt}\). Summing dyads costs a logarithm and \(\sum_i m_i^2\ell_i^{\rm shore}\le E_p(A)^4\ll Ln^4\). Cauchy over the original cells and the explicit deletions now give the claimed \(Ln^2\sqrt W+Ln^4\). This also bounds any sum restricted to these true agreeing-slope octets with weights of absolute value at most one. For true marked \(W=n^{5+\delta+o(1)}/p\) the loss relative to \(W\) is \(Ln^{-\delta/2}\). No count is inferred at a neighboring angle, and no conclusion is drawn that the equality branch occurs on a significant fraction of arbitrary original surplus.

## Verification scope

The proof is an algebraic receiver on the old prime against real multiplicities. Arithmetic and small-field regression, when recorded separately, only test identities and finite incidences; they cannot prove that a missing family of true outlying octets enters this branch. Main target remains open.
