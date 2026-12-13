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

**Strengthening.** Section 8 removes one of the two nonvanishing conditions in (1) for cellwise tests. An arbitrary fixed affine line is covered, including equality. Section 5 is a separate source-adaptive extension with its stated leading hypotheses.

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

This completes the fixed-curve receiver with a single diagonal endpoint allowed. No assertion is made for arbitrary nonlinear curves through **both** diagonal endpoints, or for a source-adaptive curve passing an endpoint without the leading hypotheses in §5. Section 7's affine one-endpoint argument was independently checked by the secant-algebra line.
