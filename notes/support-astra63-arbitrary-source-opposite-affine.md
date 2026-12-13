# Fully source-adaptive affine tests of two opposite genuine readings, on the original balanced prime

**Proved receiver; no affine relation or point menu supplied.** This improves the [source-ratio variant](support-astra63-native-source-ratio-difference-receiver.md) to arbitrary dependence on the **entire actual source**, and from differences to every affine line. It uses the genuine readings at the old balanced prime, not an auxiliary chart or an averaged choice of coefficients. The proof through the origin uses simultaneous two-shore corners and a bounded elliptic torsion gate.

Keep the notation and good-reduction conventions of [opposite readings, §§1–4, 9–10](support-astra63-old-prime-two-reading-fixed-curve.md) and [unknown equality](support-astra63-unknown-common-double-swap-receiver.md). Use the true four-root integer level and the first binary score modulo \(p\asymp n\); denote those cells by \(i\), their physical owner counts by \(m_i\), and \(\sum m_i^2=W\). Throughout, \(M\le n^{C_0}\), \(L=n^{o(1)}\), and we impose the same typical-prime raw collision estimate \(E_p(A)\le Ln\). We count regular finite readings \(l_+,l_-\) between original ordered owners \(P,Y\) in one cell, in orientations \({\rm id},(12)(34)\). A different opposite pair follows by permutation inside the binary blocks.

**Theorem.** After seeing \(P\) (including the integer lift, cell and prime), choose any nonzero affine equation
\[
                    a(P)+b(P)l_++c(P)l_-=0 .
\]
The number of passing actual marked octets is
\[
                          \ll_f L n^2\sqrt W+Ln^4 .                         \tag{1}
\]
For a list of \(J\) choices one has \(LJ n^2\sqrt W+Ln^4\), since the discarded gates are common. Equations can change completely from one source to the next. In particular this applies to a single nonzero reading, to an arbitrary guessed difference or ratio of the two readings, and to a line containing both diagonal endpoints. The same upper applies to the absolute value of any signed subcount with weights bounded by one. If \(W=n^{4+\delta+o(1)}\), even \(J\le n^{\delta/2-\epsilon}\) is power-small relative to \(W\). It is not asserted that a source-early list of this size covers a substantial part of an original excess.

## 1. Geometry needed for an arbitrary assignment

Work over the algebraic closure, outside finitely many characteristics. In depressed coordinates \(g(x)=x^3+\kappa x\), write the two true reduced binary scores as \(t,s\), with \(Z=t+s\). The ambient surface on either shore is \(E_t\times E_s\), where a binary point with sum and difference \((u,r)\) satisfies
\[
             u(u^2+3r^2+4\kappa)=4t,\qquad r^2=h_t(u).
\]
Use \((u_j,r_j)\) for the source binary points and \((v_j,d_j)\) for the targets, \(t_1=t,t_2=s\). As before
\[
 \begin{split}
 A_\pm&=\sum_j\left[\left(\frac{u_j^2+r_j^2}{4}+\frac\kappa3\right)v_j
                 +\frac{2\kappa}3u_j \ \pm\ \frac{u_jr_jd_j}2\right]-Z,\\
 C_\pm&=A_\pm(Y,P),\qquad l_\pm=\frac{A_\pm}{A_\pm-C_\pm}.
 \end{split}                                                               \tag{2}
\]
In particular the even coefficient of \(v_j\) is \(u_j^2/6+t_j/(3u_j)\). We keep the usual smooth, nonzero and distinct/nonopposite level gates, the good affine opens, and exclude the scalar/Fermat-equivalent binary points of the earlier receiver. A further bounded-degree proper level gate in §5 is paid in §6.

For an irreducible good target curve \(\Gamma\), suppose a curve of good sources has nontrivial row relations on \(\Gamma\), with the denominator product not identically zero there. We may take the relation coefficients **rational on this source curve**. Indeed, clear denominators in \(1,l_+,l_-\), expand the three columns in any basis of restrictions of bounded-degree polynomials to \(\Gamma\), and take a kernel vector on the stratum of generic rank. The source equations and inequations of this rank test have bounded degree, independently of the chosen coefficients. It will suffice to forbid such a pair of curves. No bounded degree of the coefficients as a function of a *physical* source is assumed anywhere.

A fixed good source cannot have a row equation identical on the entire target surface. At a free simultaneous special-special target corner, write \(d_1=2J,\ d_2\sim2wJ\). For generic nonzero \(w\), \(A_\pm/J\to\pm B,\ C_\pm/J^2\to U\), where
\[
                        B=u_1r_1+w u_2r_2,\qquad U=u_1+w^2u_2 .
\]
Both readings tend to zero, with opposite nonzero first terms. Thus only \(l_++l_-=0\) could hold identically. Its second-order numerator would require \(B^2+((2\kappa/3)(u_1+u_2)-Z)U=0\) for all \(w\), impossible by the linear term in \(w\). This also follows by taking the exact special branches with \(d_2=2wJ\).

In a product of curves, the identically zero reading case \(A_\pm=0\) is separately impossible. For \(\Gamma\) constant on one binary factor, the other is the full binary curve, and the two corresponding linear coefficients of \(A_\pm\) would both vanish, making that source block critical, excluded by smoothness. Otherwise both projections are onto. If its affine span has dimension two, each projection identifies this plane with a full binary plane; the resulting affine equivalence of binary curves has zero constant term by comparing degree two in the two cubics. Its linear part preserves \(X^3+Y^3\) up to scale, hence permutes the two axes by the Hessian determinant. This is a scalar or Fermat equivalence, already excluded. If the span has dimension at least three, at most one projective affine linear form can vanish there. In either binary block the raw coefficient ratio \((x^2+\kappa/3):(y^2+\kappa/3)\) is nonconstant on the smooth cubic (a conic cannot contain it). This permits only finitely many sources. We thus deal below with nontrivial relations where neither reading is identically zero.

## 2. Poles, and a centered source obstruction

At the special infinity, \(u\sim4t/(3r^2)\), while at a nonspecial infinity \(r/u\to\zeta,\ \zeta^2=-1/3\). Pole orders always refer to a raw affine coordinate on a normalization; arbitrary ramification is allowed. Call a curve balanced if the two raw pole orders agree at every pole. Such a nonconstant curve projects onto both factors.

A centered source line \(u_2=k u_1\) cannot occur if the target is balanced and has a special-special corner with \(d_2/d_1\to w\), \(k=-1/w^2\). Indeed the independent quadratic radicals of \(h_t(u_1),h_s(k u_1)\) give both signs
\[
     r_1=2H,\quad r_2/(2H)\to a,\qquad a=\pm\sqrt{s/(kt)}
\]
at source special-special corners. If the radical square classes coincide, equality of the nonzero finite branch loci gives \(s=k^3t\) and either \(k^2=1\) or \(\kappa=0\), with scalar-equivalent points, excluded. Neither radical is square by the simple pole at zero. In the independent case each sign above occurs: the quotient of the two radicands has a nonzero finite leading value at zero and is a local square, with both choices represented in the biquadratic cover.

Write \(R=v_1+a^2v_2,\ T_a=v_1d_1+a v_2d_2,\ D_0=(2\kappa/3)(v_1+v_2)-Z\). If \(R\equiv0\) on the target, its centered ratio is \(-1/a^2\); comparing at the stated target corner gives \(w^2=-a^2s/t\), hence \((s/t)^2=1\). Otherwise from (2),
\[
   H(l_+-l_-)\ \longrightarrow\ 2T_a/R,\qquad
   H^2(l_++l_--2)\ \longrightarrow\ 2(T_a^2/R^2+D_0/R).             \tag{3}
\]
Here \(A_\pm/H^2\to R\), their odd parts are \(O(1/H)\), and the even part of \(C_\pm\) tends to \(D_0\); no unprescribed second coefficient of either radical enters. At a target first nonspecial pole of raw order \(m\), one of the two signs of \(a\) makes \(T_a\) have pole order \(2m\). For that sign \(R,D_0\) have pole order at most \(m\). Thus \(T_a/R\) has positive pole order, and the second expression on the right has *twice* this pole order. It follows that 1 and the two functions on the right of (3) are linearly independent over the constants. But \(1,l_+,l_-\) dependent over the source function field would imply dependence of the three limiting functions: change basis as on the left of (3), scale a relation by a local uniformizer so its coefficients are integral and not all zero modulo the uniformizer, and reduce. This is a contradiction.

We shall also use this simple fact: on a balanced curve, an identity \(u_1r_1+w u_2r_2=0\) with \(w\ne0\) forces a centered line. Square it to relate the quartics \(u^2h_t(u)\) and \(v^2h_s(v)\) by a nonzero factor. Above the first sum zero, the second sum must also be zero: a nonspecial second infinity has diverging feature, and a finite second factor violates balance. The irreducible plane image in the two sums is unramified there since the second quartic has nonzero derivative at zero. There are no infinite second-sum points over the first sum zero. Hence the projection of this plane curve to the first sum has degree one (a unique simple point above zero); the second sum is a rational function with no finite pole, linear by quartic degree, and centered. In particular its two radicals are dependent, which is already excluded as above.

## 3. A relation with nonzero constant term

Normalize it to \(1+R_+(P)l_++R_-(P)l_-=0\). The target curve is balanced: at any uniquely fastest target pole the leading quadratic coefficients of both \(C_\pm\) are nonzero, by (2) and the fixed \(u_j^2+3r_j^2\ne0\) gates, whereas the \(A_\pm\) have smaller order. At a target special-special corner the same argument forces \(u_1+w^2u_2=0\), excluded by §2. Thus it has both types of offcorner, one block special and the other nonspecial.

Choose one of each type. At the first set \(d_1=2J,\ v_2=VJ(1+\epsilon),\ d_2/v_2\to\zeta\), where \(V\ne0,\ \epsilon\to0\). The two leading coefficients
\[
                      C_\pm/J^2\ \longrightarrow\
                         u_1+V^2(u_2/6\pm\zeta r_2/2)
\]
cannot both be generically nonzero. The other corner gives the analogous linear constraint with the blocks swapped. Thus the source satisfies the two planes
\[
    r_2=\alpha u_1+\beta u_2,\qquad r_1=\gamma u_1+\eta u_2,\qquad
                   \beta^2=\gamma^2=-1/3 .                           \tag{4}
\]
All four coefficients are nonzero. By [the two-plane calculation (3)–(4)](support-astra63-old-prime-two-reading-fixed-curve.md#3-offcorners-force-incompatible-linear-planes), this requires
\[
       \kappa=0,\quad \alpha\eta=4\beta\gamma,\qquad
                   s/t=-3\alpha^3/(8\beta).                         \tag{5}
\]
In this case the source is balanced: if either raw block has the uniquely fastest pole, the plane expressing its opposite difference with nonzero coefficient of this sum forces that sum not to have a pole, but its own plane then forbids a pole of its difference. Neither projection can be constant and there is no special-special corner by (4).

Interchange the orientation names at the first target corner if necessary so the cancelling sign is \(+\). Equivalently swap both source differences, also changing the signs in (4). Now \(\beta=\zeta,\ \alpha=6\zeta/V^2,\ \eta=2\gamma V^2/3\). Direct expansion gives
\[
\begin{split}
 C_+&=-u_1(2\epsilon+\epsilon^2)J^2-Z+O(J^{-1}),
       & C_-/J^2&\longrightarrow 2u_1+V^2u_2/3,\\
 A_+/J&\longrightarrow u_1 L_1,\qquad
       L_1=(\gamma-3/V^3)(u_1+2V^2u_2/3),&
 A_-/J&\longrightarrow-(\gamma+3/V^3)u_1^2-\eta u_1u_2+Vu_2^2/3 .
\end{split}                                                          \tag{6}
\]
For example \(d_2=\zeta v_2+O(v_2^{-2})\) in the pure case; substitute (4) in \(u_1r_1+V((u_2^2+r_2^2)/4+\zeta u_2r_2/2)\) for the first \(A\) limit. Both \(\gamma\pm3/V^3\) are nonzero, else \(V^6=-27\) and (5) gives \(s=-t\). The source sums do not have a fixed ratio (already their two opposite offcorners disallow it), so the three noncancelled limits in (6) are generically nonzero.

The limit \(e_1=\lim J(2\epsilon+\epsilon^2)\) must be finite, since otherwise both readings tend to zero. Thus \(l_+\to L_1/(L_1+e_1),\ l_-\to0\), giving
\[
                       R_+=-1-e_1/L_1 .                              \tag{7}
\]
At the second target corner the corresponding linear form \(L_2\) is a nonzero multiple of \(u_2+(4\gamma/\eta)u_1\), while \(L_1\) is a multiple of \(u_1+(4\beta/\alpha)u_2\). These directions are independent by (5). Each form has a pole at **both** source offcorners.

* If the two cancelling signs differ, (7) and its analogue give \(R_+,R_-\to-1\) at both source offcorners. Therefore the leading source term of the cleared relation forces \(A_{+,\mathrm{top}} A_{-,\mathrm{top}}=0\) identically on the target at each, since \(1+R_++R_-\to-1\). These are the two reverse plane equations of [the reciprocity calculation](support-astra63-old-prime-two-reading-fixed-curve.md#3-offcorners-force-incompatible-linear-planes), forcing \((s/t)^3=-1\), already excluded.
* If the signs agree, (7) in both directions forces \(e_1=e_2=0\) by independence, so \(R_+\equiv-1\). Hence \(R_-=(l_+-1)/l_-\). At the first corner \((2\epsilon+\epsilon^2)J^2\) must now have finite limit \(e'_1\): if infinite the displayed ratio diverges for generic fixed source by (6). Its value is
\[
          R_-=\frac{(u_1 e'_1+Z)(2u_1+V^2u_2/3)}
                 {(u_1L_1)(-(\gamma+3/V^3)u_1^2-\eta u_1u_2+Vu_2^2/3)} .       \tag{8}
\]
At a first-special source corner \(u_1\) vanishes with twice the pole order of \(u_2\). The right side has a finite nonzero limit: numerator and denominator both have the pole order of \(u_2\). But in the other target corner formula, obtained by interchanging the blocks in (8), the numerator has at most twice that order and the denominator exactly four times it. This is impossible.

This proves the asserted exclusion for every relation not through \((0,0)\). In particular it removes any algebraic restriction on a guessed nonzero difference, without using the next sections.


## 4. Relations through the origin: balance and offcorner equations

By §1 the remaining relation can be written \(l_-=h(P)l_+\), with neither reading identically zero. A constant \(h\) is already covered by the fixed-curve theorem. Suppose \(h\) is nonconstant.

If the target has a uniquely fastest special pole, \(l_-/l_+\to-1\) for a generic source, impossible. In particular both target projections are nonconstant: a nonconstant projection opposite a fixed one would have a special pole. A uniquely fastest **source** pole is impossible as well. Both \(l_\pm\) tend to 1; the first coefficient of \(h-1\), scaled by the raw pole, must be constant on the target. At a special pole it is a nonzero fixed multiple of the opposite difference \(d_j\). At a nonspecial one, up to sign it is
\[
 \frac{a+\zeta vd/2}{v/6+\zeta d/2}
   -\frac{a-\zeta vd/2}{v/6-\zeta d/2},
 \qquad a=v^2/6+t_j/(3v),
\]
with \(v,d\) on the opposite binary factor. This is a nonzero odd function in \(d\): after clearing denominators the numerator is \(-\zeta d\,t_j/(3v)\). Both calculations follow directly from (2); terms of smaller pole order do not enter the leading \(C_\pm/A_\pm\). Thus the source is balanced.

Nor can the target have a uniquely fastest nonspecial pole in block \(j\). In that case \(h\) equals the ratio
\[
        \frac{a-\zeta ur/2}{a+\zeta ur/2}
          \frac{u/6+\zeta r/2}{u/6-\zeta r/2},
                  \qquad a=u^2/6+t_j/(3u),
\]
in that source block (the generic coefficients are nonzero). At a source \(j\)-special pole this tends to \(-1\). But there both leading source \(A_\pm\) are nonzero as functions on the target: the term in \(v_j\) has nonzero coefficient and dominates the other block at the very target pole in question. Hence \(h\to1\), impossible.

A special-special target corner now either forces \(h=-1\), or one of \(U,B\) in §1 vanishes identically on the source. Both alternatives with a vanishing coefficient were excluded in §2. A special-special source corner would in turn force a special-special target corner: if \(R=v_1+a^2v_2\equiv0\) this is immediate. Otherwise the first-order expansion \(H(h-1)\to-2T_a/R\) from (3) still holds with that corner ratio \(a\), without any centered-source hypothesis. This requires \(T_a/R\) constant, impossible at a target first-special, second-nonspecial corner by pole orders. Thus only offcorners remain.

## 5. Simultaneous offcorners: a one-order refinement

Fix a first-special source corner. Use
\[
   r_1=2H,\quad d_1=2K,\quad u=u_2\sim UH,\quad v=v_2\sim VK,\quad
          r_2/u\to\zeta_S,\quad d_2/v\to\zeta_T
\]
at it and any first-special target corner. Let \(q=V/U,\ x=v/u\), and let \(\epsilon\in\{\pm1\}\) be the cancelling sign \(\epsilon\zeta_S\zeta_T=-1/3\). Here \(q\) is simply a nonzero leading ratio, not a prime. Take the two limits together with \(x\) tending to an arbitrary generic nonzero value. More formally, if the pole orders are \(m_1,m_2\), substitute a common local parameter to powers \(m_2,m_1\) times independently chosen units into the two completed local rings. Varying the units over the algebraic closure realizes each desired limiting ratio. In the asymptotic expressions use the **actual** \(x=v/u\) before taking this limit.

The noncancelling reading is \(1/(1-x)+O(H^{-2})\), since its cubic terms are nonzero, in ratio \(x\), and the next terms are at most linear. The cancelled terms are
\[
 \begin{split}
 A_\epsilon&=-\frac{\kappa u(1-x)^2}{3x}+A_0(x)+o(1),&
 C_\epsilon&=-\frac{\kappa u(1-x)^2}{3}+C_0(x)+o(1),\\
 3A_0(x)&=(tq^2+s)x^{-2}+2(t\epsilon/q+s)x-3Z,&
 3C_0(x)&=(tq^{-2}+s)x^2+2(t\epsilon q+s)x^{-1}-3Z .
 \end{split}                                                        \tag{9}
\]
The finite coefficients are those of [the pure two-shore expansion](support-astra63-old-prime-two-reading-fixed-curve.md#94-opposite-offcorners-pure). To check (9) in general, expand \(r_2=\zeta_S u-2\kappa/(3\zeta_S u)+2s/(3\zeta_S u^2)+O(u^{-3})\) and similarly \(d_2\). After cubic cancellation in (2), the three linear contributions to \(A_\epsilon\) are \(-\kappa v/3,-\kappa u^2/(3v),2\kappa u/3\); products of two lower corrections are \(o(1)\). The first block contributes \((t/3)(q^2/x^2+2\epsilon x/q)+o(1)\) before the common constant \(-Z\). Reversal gives \(C_\epsilon\). No subleading expansions of \(u/H,v/K\) are needed.

If \(\kappa=0\), the quotient of the cancelling and noncancelling readings would have to tend to a constant independent of \(x\). The functions \(A_0,C_0,A_0-C_0\) are nonzero by \(Z\ne0\) and the four nonconstant coefficients. Thus for a nonzero constant \(k_0\) one needs \((1-x-k_0)A_0+k_0 C_0=0\). For \(k_0=1\) the constant term is \(-Z\); otherwise the two negative powers of \(x\) force \(tq^2+s=t\epsilon q+s=0\), hence \(q=\epsilon,\ s=-t\). This is impossible.

For \(\kappa\ne0\) the leading quotient is indeed 1. The next coefficient, since \(h=l_-/l_+\), is
\[
            H(h-1)\ \longrightarrow\
              \frac{\epsilon\,3x(C_0(x)-xA_0(x))}
                        {\kappa U(1-x)^3}.                           \tag{10}
\]
The source alone determines this limit. The \(x^2,x\) coefficients of \(3x(C_0-xA_0)\) are \(3Z,-3Z\), so this numerator must be \(Z(1-x)^3\). Its constant term \(2t\epsilon q+s-tq^2\) forces \(q=\epsilon\). Thus the limit is \(\epsilon Z/(\kappa U)\). Since the source corner is fixed and \(Z\ne0\), the sign \(\epsilon\) is identical at **every** first-special target corner. In particular the opposite nonspecial target infinity is the same point there. The second-special argument, interchanging the two blocks, likewise fixes a unique opposite nonspecial infinity.

### A bounded torsion gate on a nonpure factor

The two projections of the normalized target curve have the same degree \(d\), because their total raw pole divisors coincide by balance and each raw binary coordinate has three simple poles. Each fibre has degree \(d\) with multiplicity. Thus the two inclusions just obtained between special and opposite nonspecial fibres are equalities of divisors; the remaining fibres also agree by subtracting from the total. Call these three divisors \(D_S,D_N,D_R\), with \(D_S\) the first projection's special fibre, \(D_N\) the second projection's special fibre. The divisors of \(v_1,v_2\) are respectively \(2D_S-D_N-D_R,\ 2D_N-D_S-D_R\). Hence \(3(D_S-D_N)\) is principal. Push forward to \(E_t\), using the norm of the function: \(3d(P_S-P_N)\) is principal there, with \(P_S,P_N\) the special and one nonspecial infinity.

Here \(d\le36\): the affine target curve is contained in a nonidentical row of degree at most four on the degree-nine surface, so its degree is at most 36, bounding a generic projection fibre by linear slicing. We may take the characteristic greater than 108. With \(X=4t/(3v_1),\ Y=X d_1\), the elliptic model becomes
\[
              Y^2=X^3-(4\kappa/3)X^2-16t^2/27 .
\]
The special infinity is its origin and the nonspecial point has \(X=0,\ Y=4t\zeta/3\). This section is not of any fixed torsion order over the generic \(t\) in characteristic zero. Indeed substitute \(t=T_0^{-3}, X=T_0^{-2}X',Y=T_0^{-3}Y'\). The good reduction at \(T_0=0\) has equation \(Y'^2=X'^3-16/27\), where the section reduces to a point of exact order three by its horizontal tangent. Finite torsion injects on this good reduction: in the formal parameter at the identity multiplication by a nonzero integer \(m\) begins with \(m z+O(z^2)\), so it cannot kill a nonzero point in the kernel of reduction in residue characteristic zero. But the original double has \(X=4\kappa/3\ne0\), ruling out order three.

Equivalently, for each \(1\le d\le36\) the division polynomial for \(3d\) evaluated at the section is a nonzero polynomial in \(t\) over the fixed coefficient field after clearing denominators. Take the product for both signs and all such \(d\); this gives a fixed nonzero bounded-degree gate remaining nonzero in all sufficiently large characteristics. Only boundedly many level values are discarded. This finishes the through-origin case, including all specializations of the source information.

## 6. Return to every actual source, without guessing its equation

The extra fixed proper level gate has \(O(p)\) pairs \((t,s)\) by the polynomial zero bound. Each binary residue level has at most \(3E_p(A)\le Ln\) physical ordered pairs. This gives \(Ln^3\) discarded owners and at most \(Ln^4\) discarded octets by the actual \(m_i\le Ln\) cap. The other common gates are paid as in the two cited papers: the scalar/Fermat-equivalence cost, if kept separately, is at most \(L n^2\sqrt W\). No coefficient-dependent deletion is used.

In each true cell and for each reduced source residue, we can give all its integer lifts whichever of their tests has the largest number of passing physical targets, as an upper bound on the count. Thus there is one row per residue. For any specified irreducible target curve meeting the good open, the admissible carriers on the source surface have bounded complexity by the three-column argument in §1, and dimension zero by §§1–5. Hence there are \(O(1)\) such reduced sources. As usual, components exclusively on the undefined domain of either reading carry no counted edges. The bounded-degree weighted row argument of [§10](support-astra63-old-prime-two-reading-fixed-curve.md#10-uniform-degree-and-a-sharp-complexity-scale-for-the-list-bound) now gives \(L n^2\sqrt W\) with actual square-lift counts, proving (1). Taking a union over \(J\) tests after the common gates proves the stated list variant.

The carrier exclusion here does **not** generalize formally to arbitrary higher-degree tests varying with the source: a fixed target curve can map to a different bounded-degree implicit reading curve for every source. Even for the affine theorem, dispersion conditional on a true excess does not force the excess onto one of these lines. The global upper remains open.

The [finite regression](../experiments/support-astra63-native-double-swap.py) checks actual raw Laurent jets in (6) and (9), the sign condition of (10), the elliptic coordinates and the residue-row majorant on genuine fifth-scale data. It does not certify the incidence theorem or a global supply.
