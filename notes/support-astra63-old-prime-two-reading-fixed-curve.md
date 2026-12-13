# A fixed curve in two unknown double-swap readings is sparse on the native marks

**Local receiver, not a source-menu supplier or resolution of the eighth moment.** Use the identical physical marked cells \(i=(z,t)\), with \(s=z-t\bmod p\), of the [unknown common double-swap receiver](support-astra63-unknown-common-double-swap-receiver.md), at \(p\asymp n\). Write \(W=\sum_i m_i^2\) and \(L=n^{o(1)}\) at polynomial height. Within each cell let \(\Phi_i\) be any fixed nonconstant polynomial in two secant parameters of bounded bidegree, with
\[
                             \Phi_i(0,0)\Phi_i(1,1)\ne0.          \tag{1}
\]
This can depend arbitrarily on the true cell and old prime, but must be fixed within the cell. The number of original marked records whose two actual readings \(l\) and \(l'\) in orientations \({\rm id},(12)(34)\) lie on \(\Phi_i(l,l')=0\) is at most
\[
                             O\big(Ln^2\sqrt W+Ln^4\big).
\]
A fixed list of \(J\) polynomials costs a factor \(J\) in the first term; the second pays a common geometric deletion. This includes \(l'-l=\eta\) for **every** fixed difference \(\eta\): for nonzero \(\eta\) use (1), and at zero use the previous cubic receiver. It also includes \(l+l'=1\) and every centered affine relation \(l'-\tfrac12=k(l-\tfrac12)\) with \(k\ne1\). Any fixed pair of opposite orientations, including \((12),(34)\), follows by swapping either shore within its binary levels. The polynomial need not be symmetric, irreducible, or inherited from an a priori model.

**Strengthening.** Section 8 removes one of the two nonvanishing conditions in (1) for cellwise tests. Section 9 removes both; §10 gives a linear dependence on the total degree. Section 5 is a separate source-adaptive extension with its stated leading hypotheses.

## 1. Optical leading terms of the exact elimination

As in the companion, \(Q_{P,l}=A+lB\), \(C=A+B\), so \(l=A/(A-C)\); write primes for source \(\tau P=(12)(34)P\). We continue to use \(P\)'s binary sums/differences \(u_j,r_j\) and \(Y\)'s \(v_j,d_j\). On \(E_t\times E_s\), \(C(P,Y)=A(Y,P)\); the same reversal interchanges \(A',C'\). The separate source/target degrees of \(A\) are \((2,1)\) and of \(C\) \((1,2)\), with constant true level in that cell. For bidegree \((a,b)\) homogenize the test:
\[
 (A-C)^a(A'-C')^b\,\Phi_i\!\left(\frac{A}{A-C},\frac{A'}{A'-C'}\right)=0. \tag{2}
\]
Bound its entire zero set. Its leading term in the source variables is
\(\Phi_i(1,1)A_{\mathrm{top}}^a(A'_{\mathrm{top}})^b\); in target variables it is \(\Phi_i(0,0)(-C_{\mathrm{top}})^a(-C'_{\mathrm{top}})^b\). These top parts are statements after taking actual local leading coefficients of the relevant quadratic forms. They hold at a pole even if a particular factor vanishes, in which case that lowest necessary leading equation is zero; no division by that factor is used. In particular one can apply (2) to true rational data by clearing denominators first, instead of claiming all rational parameter residues are defined at exceptional primes.

Besides the companion's finite-level/repetition gates, delete blocks with \(u^2+3r^2=0\) (and likewise in the target). This is at most two fixed raw scalar lines \(a^2-ab+b^2=0\) and costs \(LE_p(A)n^2\ll Ln^3\) physical owners by Cauchy in raw residue counts, hence \(Ln^4\) original marked pairs by \(m_i\le Ln\). If \(\kappa=0\) this deletion is redundant when the level is nonzero. For fixed good source, a one-sided pole, or the uniquely fastest pole, contributes to \(C,C'\) a quadratic leading coefficient whose product is nonzero. At the special binary infinity \(v\sim4t/(3d^2)\), both leading terms are \(u d^2/4\); at a nonspecial one with \(d/v\to\zeta,\ \zeta^2=-1/3\), their product is \(v^4(u^2+3r^2)/36\). So neither factor vanishes. By the top target term of (2), the row polynomial cannot be identically zero and both projections of every good affine row component are nonconstant and balanced at infinity. The top source term yields the same statement in reverse. These are the exact same projection properties as in the previous note; no extra lower-order secant calculation is needed.

## 2. A special-special corner forbids all but finite ratios

If a source curve in a hypothesized product has a special-special corner, scale its two raw differences as \(r_1\sim2H,\ r_2\sim2wH\), \(w\ne0\). The top source part of \(A\) and \(A'\) then agrees and is \(v_1+w^2v_2\). Thus the target lies in \(v_1+w^2v_2=0\). That equation disallows both offcorners with exactly one special binary infinity. Both target projections are onto; so it has a special-special corner. There write \(d_2\sim Jd_1\), giving \(J^2=-w^2s/t\). At this target corner the top parts of \(C,C'\) are \((u_1+J^2u_2)/4\). Therefore the source satisfies \(u_1+J^2u_2=0\). Return to its original corner where \(u_2/u_1\to s/(w^2t)\); this requires \((s/t)^2=1\). The same proof works starting on the target by exchanging \(\Phi_i(0,0)\) and \(\Phi_i(1,1)\) in the leading analysis. Hence outside the finite ratios neither curve has a special-special corner.

## 3. Offcorners force incompatible linear planes

The two source projections are onto with no special-special corner. Use a source corner with the first factor special and second nonspecial, scaled by \(r_1/2\sim H,\ r_2\sim RH,\ u_2\sim UH,\ u_1=O(H^{-2})\), \(R^2=-U^2/3\). The top source parts of \(A,A'\) are
\[
                    v_1+(U^2/6)v_2\ \pm\ (UR/2)d_2 .
\]
The irreducible target selects a vanishing one of these factors that is present in (2). It follows that \(d_2=\alpha v_1+\beta v_2\), with \(\beta/\alpha=U^2/6\) and \(\beta^2=-1/3\). The opposite source corner similarly yields \(d_1=\gamma v_1+\delta v_2\) with \(\gamma^2=-1/3\). All four coefficients are nonzero. Put \(h=v_1v_2\) on the target curve. The exact binary equations are now
\[
 \begin{pmatrix}
 4\kappa+6\gamma\delta h & 3\delta^2 h\\
 3\alpha^2 h & 4\kappa+6\alpha\beta h
 \end{pmatrix}
 \binom{v_1}{v_2}
 =\binom{4t}{4s}.                                                 \tag{3}
\]
Here \(h\) is nonconstant: if it were a nonzero constant, the first row gives a nontrivial affine line (its second coefficient is nonzero) whose intersection with \(v_1v_2=h\) is finite; and \(h=0\) does not occur identically on a good curve.

For \(\kappa\ne0\) the determinant of (3) is nonzero at \(h=0\), so scalar inversion in the rational function field of \(h\) gives \(h=N_1(h)N_2(h)/\det(h)^2\). This cannot be an identity because \(N_1(0)N_2(0)=256\kappa^2ts\ne0\). This does not assume that the \(h=0\) point is on the affine good curve; it compares polynomials at zero because \(h\) is nonconstant. For \(\kappa=0\), if the constant matrix after stripping \(h\) is invertible, \(v_1,v_2\) are constant multiples of \(1/h\), also impossible. In the rank-one case (3) forces
\[
                       \alpha\delta=4\beta\gamma,\qquad
                       s/t=\frac{\alpha^2}{2\gamma\delta}
                           =-\frac{3\alpha^3}{8\beta}.             \tag{4}
\]

Now a target corner with the first factor special exists. On it \(d_1/v_2\to\delta\) and \(d_2/v_2\to\beta\) by the two target linear equations. At this corner, used in reverse, the normalized raw leading coefficients are \(U'=2/\delta,\ R'=2\beta/\delta\). The source counterpart of the first linear equation thus has \(\beta'/\alpha'=(U')^2/6=2/(3\delta^2)\) and \((\beta')^2=-1/3\). Use the opposite target corner as well. The same necessary rank-one calculation for the original source gives
\[
             s/t=-3(\alpha')^3/(8\beta')
                     =27\delta^6/64=64/(27\alpha^6),
\]
where the last step uses \(\alpha\delta=4\beta\gamma\). But (4) gives \((s/t)^2=-27\alpha^6/64\). Thus \((s/t)^3=-1\), a fixed finite level-ratio gate. This completes product exclusion for both pure and nonpure cubics; it is the ratio, not the actual coefficients of an adapted polynomial, that specifies the discarded cells.

## 4. Counting on the original physical stock

Only the fixed finite \(s/t\) exceptions, singular levels, repeated raw residue and fixed scalar quadratics were removed, costing \(Ln^4\) as above and in §5 of the companion. On the remaining good open, uniform bounded bidegree of (2) gives bounded row-component degree; any good target curve can lie in only boundedly many good reduced source rows, else a product would exist. The identical bounded-degree graph, physical target multiplicity dyads and \(\sum_i m_i^2\ell_i\le E_p(A)^4\) from the companion apply. They yield \(Ln^2\sqrt W\), and any true signed sum with absolute weights \(\le1\) is bounded by this positive upper with the deletions.

The argument up to this point does not directly permit a polynomial selected independently for every actual source, unbounded complexity, or relations passing a diagonal endpoint except the separately proved equality case. A significant true overcount captured by a small cellwise list of difference residues or polynomial curves would be excluded here, but no such capture follows from the eighth-moment excess by this argument.

## 5. A nonconstant early source reading can adapt the relation

Fix a bounded-degree rational function \(X\) on the first source binary curve, with a pole at **each** of its three infinities. A raw root or the raw binary difference is admissible. Their finite-value fibres are uniformly bounded; the same is true for any such fixed degree-bounded rational function. Allow
\[
                      \Phi_X(l,l')=\sum_{j,k}G_{jk}(X)\,l^j(l')^k                   \tag{5}
\]
with all degrees bounded. The functions of \(X\) may be rational before a common-denominator clearing, and may vary arbitrarily from old cell to old cell. Write \(D_X=\max_{j,k}\deg G_{jk}\). Require \(G_{00}\not\equiv0\) and
\[
               \sum_{j,k}[X^{D_X}]G_{jk}\ne0.                                      \tag{6}
\]
These hypotheses replace (1) for source-dependent data; for fixed source polynomials the same proof works with no dependence on \(X\). For instance \(l'-l=h(X)\) with a nonzero fixed bounded-degree rational \(h\) whose numerator degree is at least its denominator degree satisfies them. For constant zero use the equality companion. In the example, clear denominators: the constant coefficient is \(-{\rm num}(h)\), and the sum of leading coefficients is the nonzero leading coefficient of \(-{\rm num}(h)\). This allows a real early per-source variation, but not an arbitrary prescribed value for each actual source or a rational adaptation vanishing at infinity.

Delete the source owners where \(X\) is not finite-defined or \(G_{00}(X)=0\); for each cell there are only boundedly many raw residue vectors in the first block to delete. Poles of any earlier common denominator can be omitted in the same way. Write \(m_{i,R}\) for the true first-block residue multiplicity in cell \(i\). Then
\(\sum_{i,R}m_{i,R}^2\ll L E_p(A)^2 n^2\ll Ln^4\): match the two physical first-block pairs positionwise modulo \(p\), fix one complementary physical pair, and use the true binary divisor bound for the other at the required exact score. This does not drop the same true integer sum. Cauchy over old cells pays these deletions by \(Ln^2\sqrt W\). Field-geometric dichotomies requiring a zero or pole of \(X\) on an entire source curve are thereby paid: a constant finite value is allowed unless it is one of the finitely many failed coefficient or domain values. These \(X\)-dependent deletions may cost \(JLn^2\sqrt W\) for a list of \(J\) tests.

For the proof, homogenize (5) as before. At a fixed good source the leading target term still has nonzero coefficient \(G_{00}(X)\), so every good target curve in a hypothetical product is balanced with both projections onto. **Start at the target corners**, not at arbitrary source poles where one might not control the relative coefficient orders. At a target special-special corner, its leading term forces the same relation \(u_1+J^2u_2=0\) on the source. The source first projection cannot be constant, for then \(u_2\) is constant, and the other source binary difference has only finitely many possibilities. At a source place over its first special infinity \(u_1\to0\); then \(u_2\to0\) forces the second block special as well, since its nonzero score forbids a finite affine point with \(u_2=0\). Pole orders agree. As \(X\to\infty\) there, normalize the source coefficients by \(X^{D_X}\); condition (6) gives a nonzero top source term \(A^a(A')^b\). The two-sided special-special argument again gives \((s/t)^2=1\).

If there is no special-special target corner, its opposite offcorners force the two linear equations \(r_2=\alpha u_1+\beta u_2\), \(r_1=\gamma u_1+\delta u_2\) on the source with nonzero coefficients as in §3. **The source plane itself forces balanced poles.** A uniquely fastest nonspecial first-block pole would force \(r_2\) to have its pole order through \(\alpha u_1\); a fastest special first-block pole would force \(u_2\) through the equation for \(r_1\). The same argument with sides exchanged excludes a uniquely fastest second-block pole. A special-special pole is also impossible, as both sums would vanish while the differences diverged. It follows both projections are onto, with opposite offcorners, and at each the first source block is at infinity, so \(X\) has a pole. The normalized leading source limit from (6) now supplies the reciprocal plane on the target. The exact argument of §3 applies to these two planes and again leaves only \((s/t)^3=-1\) in the pure case. No coefficient interpolation at arbitrary source poles was assumed.

All row and source containment equations have uniformly bounded degree after clearing the denominator of \(X\). Therefore the same physical collision/dyad argument proves \(O(Ln^2\sqrt W+Ln^4)\), or \(O(JLn^2\sqrt W+Ln^4)\) for a finite early list.

## 6. Consequence for true angular reads

For each cell let \(R_i(a)\) count good original records whose difference of actual readings is \(a\bmod p\). The nonadaptive fixed-curve result plus equality imply
\(\sum_i\max_a R_i(a)\ll Ln^2\sqrt W+Ln^4\). Therefore on any original old-prime grid where \(\sum_{a\bmod p}H(d_i+a/p)\le K T\), even with an arbitrary cell-specific center \(d_i\), the average difference-angular transfer is bounded by
\[
 \frac{\sum_{i,a}R_i(a)H(d_i+a/p)}{TW}
        \ll K L\big(n^2/\sqrt W+n^4/W\big).
\]
One can use any nonnegative grid readout of the same \(\ell^1\) norm. This is genuine anti-concentration for an unknown parameter displacement; it does not assert a transfer from, or upper bound on, an untouched central winner.

The analytic upper line independently checked §3, including the pure rank-one and reciprocal sign/ratio calculation. Finite arithmetic tests are distinct from this product-curve proof.

## 7. All fixed affine lines, including those through a diagonal endpoint

For regular finite nonendpoint old-field readings the count of §4 in fact holds on **every affine line** in the two reading coordinates, including arbitrary slopes and intercepts fixed per exact marked cell. Lines through neither diagonal endpoint are covered by §1, and a line through both is equality, covered by the companion. Vertical/horizontal endpoint lines do not occur among such readings; the other vertical/horizontal lines already satisfy (1). Any remaining line, swapping or reversing the two orientations/physical shores as appropriate (\(l\mapsto1-l,\ l'\mapsto1-l'\) under reversal), reduces to \(l'=k l\) with \(k\ne0,1\). Its eliminant is
\[
                         (1-k)AA'+kAC'-A'C=0.                    \tag{7}
\]
The top source term is \((1-k)AA'\), so **the source** still has onto balanced projections in any good product (use the target gate \(v^2+3d^2\ne0\)). No analogous target-leading quartic is assumed.

**Special-special case.** At a source special-special corner \(r_1\sim2H,\ r_2\sim2wH\), the leading quartic gives \(v_1+w^2v_2=0\). The target first projection cannot be constant, for otherwise both sums and hence both differences have only finitely many possibilities. At its first special infinity the second binary sum also vanishes, forcing balanced special-special; write \(d_2\sim Jd_1\) and obtain \(J^2=-w^2s/t\).

Put \(U=u_1+J^2u_2,\ V=r_1u_1+Jr_2u_2\). At that target corner, \(A_-/d_1\to V/2,\ C_+/d_1^2\to U/4\), \(A_+\to a_0=(2\kappa/3)(u_1+u_2)-(t+s)\), and \(C_-=O(1/d_1)\). If \(k\ne-1\), the cubic term of (7) forces \(UV=0\) along the source, so evaluation at its original corner gives \(t+J^2s/w^2=0\) or \(t+Js/w=0\). Together with the condition for \(J^2\) this leaves \(s/t\) in a bounded set as before. For \(k=-1\), write (7) as \(2(A_+^2-A_-^2-A_+C_++A_-C_-)\). Its \(d_1^2\) coefficient forces \(V^2+a_0 U=0\) along the source. There
\[
 V\sim\frac{2}{3H}(t+Js/w),\qquad
 U\sim\frac{1}{3H^2}(t+J^2s/w^2),\qquad a_0\to-(t+s)
\]
in the sense of the displayed normalized leading coefficients, allowed to be zero. Put \(j=J/w\), so \(s/t=-j^2\); the leading identity implies
\[
                           4(1-j^3)^2-3(1-j^2)(1-j^4)=0.
\]
Its top coefficient is 1, so it discards only a bounded number of ratios.

**Offcorner case.** The two source offcorners force the same target plane \(d_2=\alpha v_1+\beta v_2,\ d_1=\gamma v_1+\delta v_2\) as in §3. The plane itself is balanced, forbids special-special, and has both projections onto, by the pole argument of §5. The same exact linear system (3) disposes of \(\kappa\ne0\) and gives (4) if \(\kappa=0\). We now use the *opposite* corners on the two sides to get the extra pure relation, without applying a source quartic argument at a target corner.

At the target first-special corner, \(d_1/v_2\to\delta,\ d_2/v_2\to\beta\), with \(v_1\) vanishing. The leading target coefficient of (7) is \(k(a+b)(c-d)-(a-b)(c+d)\), where
\[
 a=(u_2^2+r_2^2)/4,\quad
 b=(\delta u_1r_1+\beta u_2r_2)/2,\quad
 c=\delta^2u_1/4+u_2/6,\quad d=\beta r_2/2 .
\]
Now evaluate at the source **second-special** corner with \(r_2\sim2H,\ u_1\sim U_1H,\ r_1\sim R_1H,\ u_2=O(H^{-2})\). Here \(R_1^2=-U_1^2/3\), and the original source-top plane coefficient is \(\sigma=\delta U_1 R_1/2\in\{1,-1\}\), with \(\delta=6\gamma/U_1^2\). The leading coefficients \(a/H^2,b/H^2,c/H,d/H\) are \(1,\sigma,-3/U_1^3,\beta\). As \(k\ne0\), either sign forces \(-3/U_1^3=\sigma\beta\). It follows \(U_1^6=-27\) and \(\delta^3=(8/3)\gamma\). From (4), \(\alpha^3=(8/3)\beta\), whence \(s/t=-1\), already excluded. This handles all affine lines through exactly one diagonal endpoint. The fixed exceptional-ratio list and physical count stay uniform as the slopes and intercepts vary by old cell. This argument alone does not cover general curved relations through an endpoint.

## 8. Every bounded-degree relation touching at most one diagonal endpoint

The fixed cellwise polynomial receiver holds for **every** nonzero bounded-degree curve \(\Phi(l,l')=0\) missing at least one of \((0,0),(1,1)\), not just affine. If it misses both, see §1. For exactly one endpoint, reverse shores to assume \(\Phi(0,0)=0,\ \Phi(1,1)\ne0\) (reversal carries the affine readings to \(1-l,1-l'\)). The top source term of (2) still forces both projections of the source curve in a putative good product onto, balanced at all poles. Unlike the earlier two-sided case, no top target quartic is assumed. In this section also pay the raw scalar-equivalent block relations in either shore by the already established \(Ln^2\sqrt W\) deletion (see §3 of [the prescribed receiver](support-astra63-native-double-swap-modular-receiver.md)). The same coefficient \(L\) covers the bounded exceptional ratios below.

### 8.1 Two offcorners: no vertical or horizontal limiting tangent survives

If the source has no special-special corner, its two opposite offcorners force the exact plane \(d_2=\alpha v_1+\beta v_2,\ d_1=\gamma v_1+\delta v_2\) on the target as in §3. By that section and the plane pole argument (§5), only the pure rank-one case (4) remains, on a balanced target curve with both opposite offcorners.

At its first-special corner, set the local pole scale to \(v_2\); the \(A,A'\) coefficients at order one are \(a+b,a-b\) and \(C,C'\) at order two are \(c+d,c-d\), with \(a,b,c,d\) the expressions in the last subsection of §7. The two \(c\pm d\) do not vanish identically along the source: otherwise at the opposite source second-special corner their leading coefficients are \(-3/U_1^3\pm\beta\), so \(U_1^6=-27\). Exactly as in §7, this gives \(\delta^3=(8/3)\gamma,\ \alpha^3=(8/3)\beta\), and then \(s/t=-1\).

Likewise neither \(a+\epsilon b\), \(\epsilon=\pm1\), vanishes identically along the source. To see this use the source **first**-special corner, with \(r_1\sim2H,\ u_1\sim t/(3H^2),\ u_2\sim U_2H\). At its nonspecial second block,
\[
                  r_2=\zeta u_2+\frac{2s}{3\zeta u_2^2}+O(u_2^{-5}),
                           \qquad \zeta^2=-1/3 .
\]
As \(a=u_2^2/6+s/(3u_2)\), cancellation of the leading term in \(a+\epsilon b\) forces \(\epsilon\beta\zeta=-1/3\), hence \(\epsilon\beta/\zeta=1\). The next coefficient is \((2s/U_2+\epsilon\delta t)/(3H)\), so a vanishing identity would give \(s/t=-\epsilon\delta U_2/2=-\epsilon\gamma U_2^3/3\), using \(\delta=(2/3)\gamma U_2^2\) from (4) and \(\alpha=6\beta/U_2^2\). On the other hand (4) gives \(s/t=27/U_2^6\). Squaring the first equation and multiplying by the second gives \((s/t)^3=-1\), already an excluded fixed ratio.

Both parameters therefore tend to zero at the same nonzero first order for generic points of the source curve. Their leading ratio \(l'/l=k\) must be a fixed root of the lowest nonzero homogeneous part \(\Phi_m(1,k)\), with \(k\ne0,\infty\). Equivalently on the source,
\[
                     k(a+b)(c-d)-(a-b)(c+d)=0 .
\]
Evaluate at the opposite source second-special corner, just as in §7. The two cases \(\delta U_1R_1/2=\pm1\) give \(-3/U_1^3=\pm\beta\), whence \(s/t=-1\). This concludes the case without assuming nonzero tangent coefficients for an arbitrary curve.

### 8.2 Special-special: two curvature readings prevent a product

At a source special-special corner \(r_1\sim2H,\ r_2\sim2wH\), the leading source term forces the target into \(v_2=k_0v_1\) with \(k_0=-1/w^2\ne0\). Let \(v=v_1\); \(h_t(v)\) and \(h_s(k_0v)\) are nonsquares because each has a simple pole at zero. If their square classes are dependent, their nonzero simple cubic numerator roots coincide (the levels are smooth), yielding \(s=k_0^3t,\ \kappa k_0^2=\kappa\) and \(d_2=\pm k_0 d_1\). That is the paid scalar-with-optional-swap equivalence. Otherwise the target function field is biquadratic over the rational function field in \(v\). Above \(v=0\) there are **two** branches with
\[
              d_2/d_1\to\pm J,\quad J^2=s/(t k_0)=-w^2s/t.
\]
Indeed the quotient of the two radicals' squares is a unit in the formal local ring with two distinct square roots there, while either individual radical ramifies by its simple pole. Thus both signed branches on the normalization are available on the same irreducible target curve. There is no need to assume that the ramification index in each original projection is one.

Put \(U=u_1+J^2u_2,\ V_\pm=r_1u_1\pm J r_2u_2,\ a_0=(2\kappa/3)(u_1+u_2)-(t+s)\). None of \(U,V_+,V_-,a_0\) vanishes identically along the source outside the fixed ratios: at its stated special-special corner a zero of \(U\) requires \(t^2=s^2\), a zero of either \(V_\pm\) requires \(t^3+s^3=0\), and \(a_0\to-(t+s)\). At either target branch write \(D=d_1\) as the local pole scale. Then \(A_+\to a_0,\ A_-/D\to V_\pm/2,\ C_+/D^2\to U/4,\ C_-=O(D^{-1})\). Expanding \(l=A/(A-C)\) and the primed reading yields
\[
       l-l'\sim-\frac{4V_\pm}{U D},\qquad
       \frac{l+l'}{(l-l')^2}\longrightarrow
                                -\frac12-\frac{a_0U}{2V_\pm^2}.                     \tag{8}
\]
For example the leading sum is \(-8a_0/(UD^2)-8V_\pm^2/(U^2D^2)\); the possible vanishing of this coefficient is allowed.

Write the nonzero polynomial \(\Phi\) in the variables \(x=l-l'\), \(y=l+l'\) and take the initial terms of least weight for weights \((1,2)\). After dividing their identity at each branch by the corresponding leading power of \(x\), a nonzero polynomial in \(y/x^2\) remains: for the fixed least weight each power of \(y\) occurs with only one power of \(x\). Thus each curvature in (8) is a fixed constant along the source (possibly different for the two signs). Since \(a_0U\not\equiv0\), their comparison gives \(V_+/V_-\) constant, and hence \(r_2u_2=c_* r_1u_1\) with a fixed finite nonzero \(c_*\). Write \(F_t(x)=x^2h_t(x)=(-x^4-4\kappa x^2+4tx)/3\). We have on the source
\[
 F_s(u_2)=c_*^2F_t(u_1),\qquad
 \big((2\kappa/3)(u_1+u_2)-(t+s)\big)(u_1+J^2u_2)=c_{**}F_t(u_1)
\]
for a nonzero \(c_{**}\), by either curvature. Now take any source place over a nonspecial first infinity. There \(u_1\) has a pole; the first quartic equation forces \(u_2\) to have the same pole order. The second has at most twice that pole order on the left and exactly four times on the right, contradiction.

**Row orientation.** Apply the weighted incidence count in §4 with the physical target held fixed and the source as the curve variable when \(\Phi(1,1)\ne0\). It is exactly this orientation that guarantees a nonzero row equation by the one-sided highest source term. Interchanging the collision factors does not change the bound; no nonvanishing assertion for the row in the other direction is required. For a list, orient each test separately and take the union upper.

This completes the fixed-curve receiver with a single diagonal endpoint allowed. It does not by itself cover arbitrary nonlinear curves through both diagonal endpoints, or a source-adaptive curve passing an endpoint without the leading hypotheses in §5. Section 7's affine one-endpoint argument was independently checked by the secant-algebra line.

## 9. Completion for fixed curves through both diagonal endpoints

The fixed cellwise result actually holds for **any** nonzero bounded-degree polynomial, with no restriction on its zeros at the two diagonal endpoints. This section disposes of the two-endpoint case left in §8. Factor over the algebraic closure; in a hypothesized product choose an irreducible factor that vanishes on its rational readings. If the factor misses an endpoint §8 already applies. Retain the same good levels and binary repetitions/pole gates. In the pure case we also pay the finite Fermat linear equivalents in §9.4. Here \(Z\) always means the *same* ordered pair of binary levels \((t,s)\) on both shores.

### 9.0 Nonzero row polynomial without endpoint assumptions

For any fixed good source, use two independent special target directions with freely varying ratio \(\rho=d_2/d_1\). Formula (8) applies with \(U=u_1+\rho^2u_2,\ V=r_1u_1+\rho r_2u_2\). The curvature \(-1/2-a_0U/(2V^2)\) is a nonconstant rational function of \(\rho\) when \(a_0=(2\kappa/3)(u_1+u_2)-(t+s)\ne0\): the denominator has nonzero linear term while the numerator \(U\) has none. Thus the weighted initial polynomial of a fixed nonzero relation at \((0,0)\) cannot vanish on the whole target surface. Pay \(a_0=0\) in either shore absolutely: it is \(\sum_j (P_j^3+(\kappa/3)P_j)=0\bmod p\), with four raw slots. Fix two actual roots; the other binary residue graph for this cubic has maximum degree three and at most \(3E_p(A)\) true owners. This gives \(Ln^3\) owners and \(Ln^4\) marked pairs using \(m_i\le Ln\). For a pure cubic nonzero \(t+s\) already suffices. This guarantees uniform bounded row degree for the incidence transfer of §4.

### 9.1 No constant projection or unbalanced pole

Suppose at a target place one binary block has the unique fastest pole and this block is nonspecial, with \(d/v\to\zeta\), \(\zeta^2=-1/3\). Keeping source finite, the leading coefficients of \(A,A',C,C'\) (in the fastest \(v\)) are \(a+b,a-b,c+d,c-d\), respectively, with
\[
 a=(u^2+r^2)/4+\kappa/3,\quad b=ur\zeta/2,\quad c=u/6,\quad d=r\zeta/2 .
\]
If the corresponding source projection is nonconstant, all four leading coefficients are generically nonzero on it. The leading ratio \(l'/l\) must be a fixed value by the lowest homogeneous part of \(\Phi\) at zero. Its function \((a-b)(c+d)/((a+b)(c-d))\) on the binary curve is nonconstant: swapping its two roots sends it to the reciprocal, so a constant would be \(+1\) or \(-1\). The former would require \(bc-ad=-r\zeta t_j/(6u)\equiv0\), the latter \(ac-bd=t_j/6-\kappa u/9\equiv0\), both false. The argument reverses for source poles by using the endpoint one.

If one projection of an entire curve is constant, its other projection is nonconstant; a nonspecial pole in that varying block requires the opposing projection of the other curve to be constant. The product must then be crossed, say \(\{P_1\}\times E_s\) against \(E_t\times\{Y_2\}\). Send its two varying blocks to their special poles \(r_2\sim2H,\ d_1\sim2K\) at a freely chosen nonzero ratio \(R=K/H\). Both readings tend to the varying common \(v_2/(v_2-u_1R^2)\). Thus \(\Phi\) would be the diagonal, but the leading term of their actual difference is
\[
 \frac{2(v_2^2d_2-u_1^2 r_1 R^3)}{(v_2-u_1R^2)^2 H},
\]
which is nonzero for generic \(R\). The simultaneous limits used here and below are justified on independent normalizations of the two curves: choose formal arcs with common multiples of the two pole orders and move their leading coefficient ratio freely over the algebraic closure. Therefore all four projections are nonconstant and the uniquely fastest nonspecial case is excluded on both shores.

Next take a target first-special pole of order \(m\), uniquely fastest. If the second block has a slower nonspecial pole of order \(0<n<m\), then \(l-l'\) has order \(m\) of vanishing with leading \(-4r_1/d_1\), while \(l+l'\) has order \(2m-n\) with leading \(-8a_2 v_2/(u_1d_1^2)\), \(a_2=(u_2^2+r_2^2)/4+\kappa/3\). For the latter, \(A_+C_+\) dominates \(A_-C_-\) and the squared expansions, because \(n<m\). The initial polynomial in these two coordinates with weights \((m,2m-n)\) forces a fixed ratio of powers of their leading coefficients, hence \(a_2^m=\mathrm{const}\cdot u_1^m r_1^{2m-n}\) on the source, with nonzero constant (one can first divide the weights by their gcd). Go to a source nonspecial second pole of order \(h\). A finite or slower first block would leave this nonspecial pole uniquely fastest, which was excluded. If the first block is special (possibly faster), the right side tends to zero since its pole order there is \(-n\) times that block's raw pole order. If it is nonspecial, both must have the same pole order \(h\) by the first exclusion. The left has pole order \(2mh\), the right \((3m-n)h\), contradiction.

If the slower second block is special or finite, let \(v_*=0\) or its finite sum limit respectively. The same weight-\((1,2)\) calculation as (8) now forces
\[
        \left((2\kappa/3)(u_1+u_2)-(t+s)\right)+a_2v_*
                          =c_*u_1r_1^2
\]
for fixed \(c_*\), possibly zero. At a source first nonspecial pole, balance is already known whenever a nonspecial pole is fastest; even if its special partner were faster, the present slower-nonspecial case has just been excluded. Thus the other pole order is equal. If \(c_*\ne0\), the right has order three times the pole order, since \(u_1r_1^2=(4t-u_1^3-4\kappa u_1)/3\); the left has at most twice the order. So \(c_*=0\). A source nonspecial second pole then forces \(v_*=0\) by the unique quadratic order of \(a_2\). The finite-second case is excluded, since a finite binary pair of nonzero score cannot have zero sum. In the slower special case the identity reduces to \((2\kappa/3)(u_1+u_2)=t+s\). This is impossible for a pure cubic or, otherwise, forces the second source sum to be nonzero finite at a first-special source pole. That case was just excluded. By reversal all poles in either curve are balanced.

### 9.2 A special-special corner

Suppose one curve has a special-special corner, say source, with \(r_1\sim2H,\ r_2\sim2wH\). By reversal apply (8) at this corner, viewing the target as the finite point. If \(U=v_1+w^2v_2\) or \(V=v_1d_1+w v_2d_2\) vanishes identically there, either identity forbids a target offcorner (exactly one special infinity). Otherwise the weighted curvature forces
\[
              \big((2\kappa/3)(v_1+v_2)-(t+s)\big)\,U=C_*V^2 .
\]
The first factor is not identically zero: if it were, a first-special place would have the other sum finite nonzero when \(\kappa\ne0\), contradicting balance (and a pure cubic has \(t+s\ne0\)). Thus \(C_*\ne0\), and at an offcorner the right has pole order four times the raw order while the left has at most twice, also impossible. The target therefore has a special-special corner and no offcorners; repeat in reverse to see there are no source offcorners. Consequently on each curve its two binary sum functions have identical divisors: each has a zero of twice the raw pole order at its special infinity, a simple raw pole at either other infinity, and no affine zeros. Thus \(u_2=b_0u_1,\ v_2=k_0v_1\) for nonzero constants.

If the two binary radicals are dependent on either of these lines, that shore has the paid scalar equivalence (the argument of §8.2), so assume both independent. Above their special places the source has both signed difference ratios \(\pm w\) and the target both \(\pm J\), with \(w^2=s/(tb_0)\), \(J^2=s/(t k_0)\). The two corresponding leading even coefficients \(v_1+w^2v_2\), \(u_1+J^2u_2\) cannot both vanish identically: this would require \((s/t)^2=1\), a fixed removed ratio. In the direction with nonzero even coefficient, use its two opposite signed branches on the other shore. Independence ensures both corresponding odd linear coefficients are nonzero as functions on the line; also the finite even \(a_0\) is nonzero by its limiting value \(-(t+s)\) at special-special. Formula (8) and the Newton argument give both curvatures constant, hence their two odd coefficients have constant ratio. That forces the two radicals to be proportional, contradiction. This settles this case for any two-endpoint relation, without genericity assumptions on its curvatures.

### 9.3 Opposite offcorners, nonpure

Otherwise each curve has opposite offcorners. At the target first-special offcorner \(d_1\sim Dv_2,\ d_2\sim\zeta_T v_2\) use \(a,b,c,d\) from §7, now with \(a\) including \(\kappa/3\). Along a source first-special offcorner, \(u_2\) has a pole and
\[
       r_2=\zeta_Su_2-\frac{2\kappa}{3\zeta_Su_2}
                    +\frac{2s}{3\zeta_Su_2^2}+O(u_2^{-3}).
\]
For the sign \(\epsilon\) with \(\epsilon\zeta_S\zeta_T=-1/3\), we have \(a+\epsilon b\to-\kappa/3\), \(c+\epsilon d\sim-\kappa/(3u_2)\); the other two coefficients are respectively asymptotic to \(u_2^2/3,u_2/3\). If \(\kappa\ne0\) all are nonzero as functions and the two ratios of leading coefficients tend to the same value after division by \(u_2\). Thus the target tangent forces the fixed leading ratio of the two readings to be 1 along the source. The opposite target offcorner yields the same. The two leading determinant equations on the source are precisely (3) of the [unknown equality companion](support-astra63-unknown-common-double-swap-receiver.md), now read in reverse; its two opposite source corners force the bounded level-ratio exceptions (4) there. No assertion of equality of the original finite readings was needed.

### 9.4 Opposite offcorners, pure

Consider two first-special offcorners on the source and target simultaneously, with \(r_1\sim2H,\ d_1\sim2K,\ u_2\sim U_2H,\ v_2\sim V_2K,\ r_2/u_2\to\zeta_S,\ d_2/v_2\to\zeta_T\). Let \(\epsilon\in\{\pm1\}\) be the sign with \(\epsilon\zeta_S\zeta_T=-1/3\), so it selects the cancelling orientation \(A_\epsilon,C_\epsilon\). Put \(q=V_2/U_2\), and take \(x=qK/H\) as a freely varying limiting ratio. The noncancelling orientation tends to \(l_{\rm other}=1/(1-x)\), hence \(r_{\rm other}=l_{\rm other}/(l_{\rm other}-1)=1/x\). The correct leading order for the cancelling orientation is **finite**, and the exact limits are
\[
\begin{split}
 3A_\epsilon &\longrightarrow
            (tq^2+s)x^{-2}+2(t\epsilon/q+s)x-3(t+s),\\
 3C_\epsilon &\longrightarrow
            (tq^{-2}+s)x^{2}+2(t\epsilon q+s)x^{-1}-3(t+s).
\end{split}                                                        \tag{9}
\]
For (9), first block \(A_\epsilon\) contributes \((t/3)(H^2/K^2+2\epsilon K/H)\). In the nonspecial second block expand the exact two differences as \(r_2=\zeta_Su_2+2s/(3\zeta_Su_2^2)+O(u_2^{-5})\), \(d_2=\zeta_Tv_2+2s/(3\zeta_Tv_2^2)+O(v_2^{-5})\). Its cancellation is exact at leading order for the actual sums \(u_2,v_2\), yielding \((s/3)(u_2^2/v_2^2+2v_2/u_2)\) before the common \(-(t+s)\). Reverse to obtain \(C_\epsilon\). This calculation tolerates arbitrarily ramified actual curves; no subleading expansion of \(u_2/H\) or \(v_2/K\) was assumed.

Since \(t+s\ne0\), the two functions in (9) are nonzero and do not coincide identically. Indeed equality would force their four distinct nonconstant coefficients all zero, which leads to \(q^2=1\) and \(s/t=-1\). Their ratio is nonconstant as well, since any proportionality must be equality by the common nonzero constant term. Thus the irreducible \(\Phi\) is forced to be this rational graph, of projection degree one onto the **noncancelling** reading. Its other projection has degree strictly larger than one: a Möbius graph through both diagonal endpoints would be \(r_\epsilon=K_0/x\) in the \(r=l/(l-1)\) coordinates; \(xA_\epsilon=K_0C_\epsilon\) fails by the nonzero \(x\) coefficient \(-3(t+s)\). Therefore every first-special/source and first-special/target corner pair has the **same cancelling orientation**. Otherwise one and the same graph would have projection degree one on both coordinates. The same argument at second-special corners likewise fixes one cancellation sign for that type.

For each shore, it follows that every first-special place has second block at **one fixed** nonspecial infinity (the particular sign of \(\zeta_S\) or \(\zeta_T\) is unique, since the other shore has at least one corner of this type). Similarly each second-special place has a single prescribed nonspecial first infinity. The two projection degrees are equal: in either factor the sum of pole orders of a generic raw affine coordinate is three times the projection degree, and these raw orders agree place by place. Therefore each prescribed inclusion of one special infinity's weighted fibre in the other factor's corresponding nonspecial fibre is an equality: all single infinity fibres have exactly the common degree. The remaining two infinity fibres (one per factor) also match as divisors, because the total weighted infinity divisors agree. Thus the two projections on each shore pair the three infinity fibres **by a bijection**.

On a pure Fermat binary cubic, the three linear forms \(y-\rho x\), \(\rho^3=-1\), each have divisor \(2P_\rho-P_{\rho'}-P_{\rho''}\). No finite zeros occur at nonzero level, and the order two at the matching infinity follows from the pure cubic equation. Corresponding pulled-back divisors on the curve now agree, so all three form ratios are constant. Two forms already imply that its two raw binary blocks are related by a fixed invertible linear map taking one three-point infinity set to the other. The projective group permuting these three lines is generated by the independent cube-root rotation of one raw coordinate and raw swap (these give all six permutations). Thus the raw relation is common scalar times independent cube-root factors and optional swap; writing its two coordinate scalars \(k_1,k_2\), \(k_1^3=k_2^3=s/t\) in the stated direction.

This is paid by the same genuine crossed binary convolution used for scalar deletion. For an actual reduced vector with both input coordinates nonzero the two scalars are in \(\mathbb F_p\). If one is zero, choose both scalars equal to the one fixed by the other coordinate for purposes of counting that record; both cannot be zero at nonzero level. Each ordered \((k_1,k_2)\) costs squared total \(\ll Ln^3\), using \(\|b_{k_1}*b_{k_2}\|_2^2\le\|b_{k_1}\|_1^2\|b_{k_2}\|_2^2\) on the true cross-pair score distributions of the prescribed receiver. There are \(O(1)\) scalars per marked cell and \(O(p)\) scalar pairs over all cells since \((k_2/k_1)^3=1\); hence the full exceptional square is \(\ll Ln^4\). Cauchy against \(W\) pays this deletion by \(Ln^2\sqrt W\). No raw multiplicity cap was introduced.

This completes the fixed bounded-degree polynomial receiver on the original marked stock for both types of cubic. The expansion (9) and the fibre-bijection shortcut were independently derived in parallel by the coordinating line; the balance argument had independent partial derivations by the analytic upper line. Source-dependent curves through both diagonal endpoints and adjacent swaps are not included. The original unrestricted scalar eighth moment remains open.


## 10. Uniform degree and a sharp complexity scale for the list bound

In fact, for any **nonzero polynomial test of total degree at most \(D\ge1\) fixed per cell** (not necessarily a fixed degree as \(n\) varies), the count for actual regular readings on the original stock is
\[
                        O_f\big(LD n^2\sqrt W+Ln^4\big).          \tag{10}
\]
This includes the union of a list by taking the product of its nonzero equations. The exceptional-ratio and physical scalar gates used above are independent of \(D\). The geometric arguments in §§8–9 do not differentiate a test polynomial, use separability of its branches or require \(p>D\): the initial homogeneous or weighted forms used there are nonzero over the algebraic closure, and a root of a nonzero univariate polynomial in a function field over an algebraically closed constant field is constant, whatever its multiplicity. When factoring, a product of two irreducible curves is irreducible over that closure, so an identity on it selects one factor. Work on the open where both readings are defined. A component of a row supported entirely in an undefined denominator locus carries no counted edges. Alternatively, an identity \(A-C\equiv0\) on a product is itself excluded by the two-sided leading proof of §§1–3: it has the two nonzero leading endpoint coefficients as a homogeneous test at infinity.

Here is the explicit degree accounting; a crude bound on the union of all bad rows need not give the same dependence. After deletions, in each cell let \(a_X\) be the actual multiplicity of a source residue \(X\), \(b_Y\) that of a target residue, both with sum at most \(m_i\). Write \(S_a=\sum_X a_X^2\), \(S_b=\sum_Y b_Y^2\). In a fixed row the cleared test has degree \(O(D)\) in either shore. On the smooth irreducible binary product surface, of bounded degree, its nonzero row equation cuts curves of total degree \(O(D)\) by Bézout. One may use the affine surface and discard boundary-only components. Every hit lies on such a curve, by the principal ideal theorem (on an irreducible surface a nonzero nonunit principal equation has only codimension-one components).

For a specified irreducible target curve \(\Gamma\), the locus of source residues whose row contains \(\Gamma\) is defined on the source surface by equations of degree \(O(D)\): expand in any basis of restrictions to \(\Gamma\) of the target monomials of degree \(O(D)\). Require also that the denominator product is not identically zero on \(\Gamma\); this is an open condition by the same argument, as are the fixed physical gates. A positive-dimensional component meeting this open would give a forbidden curve product. The number of possible remaining source residues is therefore \(O(D^2)\), uniformly in \(\Gamma\): take a nonzero linear combination of the equations and then a second combination not vanishing identically on any of its curve components not common to the entire system. The field is infinite, so the finitely many avoidances are simultaneous. Bézout on this bounded-degree surface bounds the isolated points, and components common to all equations miss the open. Scalar-equivalent points over the closure that actually lie in the base field have already been priced in §9.4.

**Assign each hit \((X,Y)\) to just one curve of its row passing through \(Y\)**, even at singular or crossing points. In a target dyad of \(R\) distinct residues of weights in \([h,2h)\), use \(A_Y=\sum_{X:\,(X,Y)\ \mathrm{hit}}a_X\). In \(\sum_Y A_Y^2\) the pairs assigned to different curves cost \(O(D^2 m_i^2)\): for each fixed ordered source pair sum the products of the component degrees, using Bézout for distinct irreducible curves. For the pairs at a fixed \(Y\) assigned to the **same** curve, Cauchy within each assigned group costs at most \(O(D^2)\) times the sum of its squared source weights, since at most \(O(D^2)\) sources can carry that curve. The groups partition the edges incident to \(Y\), so this part costs only \(O(D^2 R S_a)\), not another factor \(D\). Consequently the physical count in the dyad is at most
\[
  2h\sqrt{R\sum_Y A_Y^2}
            \ll D h\sqrt{R(m_i^2+R S_a)}
            \ll D m_i(\sqrt{S_b}+\sqrt{S_a}).
\]
Sum over dyads and cells using the actual same-cell collisions \(\sum_i(S_a+S_b)\ll Ln^4\). Restoring the earlier common gates proves (10).

For \(W=n^{4+\delta+o(1)}\), even equations of degree \(n^{\delta/2-\epsilon}\) capture a power-small fraction. This scale reflects genuine polynomial interpolation: \(R\) arbitrary prescribed reading pairs in a cell lie on a nonzero polynomial of total degree \(O(1+\sqrt R)\), by a homogeneous linear system with more coefficients than points. Thus (10) also gives the square-root dependence on the *number* of prescribed pairs without any injectivity hypothesis on the physical lifts. The equation still cannot be chosen independently for every actual source by this argument. Nothing here supplies a capturing relation from an arbitrary excess.
