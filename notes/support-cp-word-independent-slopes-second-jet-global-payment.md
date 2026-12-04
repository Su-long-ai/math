# Independent two-slope score profiles pay globally above the cubic sampling threshold

On the original common globally \(q\)-private actual signed bank, fix the true nonzero integer level \(h\), its existing prime \(q\mid h\), and let \(m=m_{h,q}\) be the size of the physical complete-vertex pool at this level. Suppose actual original canonical \(p,q,h\) cells give genuine private complete centre witnesses of size \(A\) on two same-head score-affine profiles
\[
 P(x)-P(y)=\alpha(x-y)+\beta,\qquad
 P(x)-P(z)=\gamma(x-z)+\delta\quad\bmod q.                       \tag{1}
\]
There is **no relation required between \(\alpha\) and \(\gamma\)**, and each profile may depend on its actual original \(p\)-cell. If \(A^3\ge C m\) for a sufficiently large absolute constant (or a fixed-power margin), and \(A\) is power-sized, the original marked witness-pair count at this \(h,q\) is \(L n m\). The whole cell of actual size \(a\) costs the real factor \(O((a/A)^2)\). Hence these witness pairs sum to \(L n^5\) over all original exact levels and primes. In particular the charge applies to genuine near-full witnesses of size \(K^{1-o(1)}\) when \(K\ge n^{2/3+\varepsilon}\), since \(m\le L n^2\). This is independent of the [equal-slope six-cycle payment](https://github.com/Su-long-ai/math/blob/7d35fa7d499d9f2f6d58f96147e26acdadea506d/notes/support-cp-word-moving-slope-six-cycle.md), which needs no such size threshold when its exact slope equality is actually available. No weak phase lower or unrelated slope relation is promoted to a source.

## 1. Physical pool, calibrated degree, and why the thinning is useful

Use \(R=(x,w;y,z)\) with literal \(P(x)+P(w)-P(y)-P(z)=h\) and one common \(q\)-clean bank \(B_q\) across all marked first primes. The projection to raw \((x,y,z)\) is injective on the actual vertices, since it fixes the fourth actual score by the **exact** level, and the residues of the three raw roots are already injective. All directions below concern these actual points in affine 3-space over the native field. Also, each exact upper score \(P(x)+P(w)\) and its fixed nonzero \(h\)-translate has only \(L\) physical binary representations, on the strict private tail; if necessary the zero signed sum is explicitly excluded. It follows that \(m\le L n^2\).

For fixed params (1), each irreducible native component in \((x,y,z)\) has degree at most 9, and projects finitely to \(x\) by the two monic cubics. In any admitted component \(x,y,z\) all vary: if \(y\) or \(z\) were constant, its monic \(x\) equation would make \(x\) constant too. Discard components identically violating the physical raw/distinct-score conditions. A live geometric component cannot arise from two different full profiles (1): subtracting their first equations would fix both the actual gap \(j=x-y\) and the score \(G=P(x)-P(y)\) unless \((\alpha,\beta)\) agree. When \(j\ne0\), this fixes the square of the raw midpoint and hence leaves only finitely many \(x,y\) even geometrically; \(j=0\) is a repeated physical root, excluded. The same argument applies to the second profile. Thus a true rich component has a unique profile label even when its witness unions span many p-cells. Every full original parent witness of size at least \(A\) has a constant-proportion component witness. Assign one per cell, and for each actual profile component take the union of all of its true marked witnessed vertices. We count actual pair comparisons from these unions only at the end; we do not suppose all pairs in each union share one p.

Fix a dyad \(B\le b<2B\) of actual witness-union sizes. Assume \(B^3\gg m\) with large enough constant, as ensured by the stated \(A^3\) condition. Choose an integer \(D\asymp \max\{\sqrt{m/B},\log n\}\) with a sufficiently large constant, so that \(D\ll B\), \(D^2\ll L m/B\) and \(q>100 D\) for all sufficiently large \(n\) (the native bank has \(q\asymp n\) or larger; \(m\le Ln^2\)). Sample each actual vertex at probability \(\min\{1,cD^3/m\}\), with small absolute \(c\) and with the constant in \(D\) chosen big enough. If the probability is less than one, the expected total sample is \(cD^3\), and each true witness union has expected sample at least \(c D^3 B/m\gg D\). The maximum number of native parameter choices and geometric components to consider is polynomial in \(n\) (at most \(9q^4\) in this chart, with \(q\) of polynomial height/specified root scale). Chernoff and the extra \(\log n\) term ensure there is one actual sample with fewer than \(\binom{D+3}{3}\) points and more than \(9D\) points in each relevant actual component witness list. If the probability is one then \(m\le cD^3\) and \(B\gg D\) give the same conclusion deterministically. These choices are simultaneous across all p-cells at this fixed \(h,q,B\).

Pick a nonzero polynomial \(F\) of degree \(\le D\) vanishing on this actual sample. By Bézout it contains **every** geometric witness component in this size dyad. Let \(S\) be an irreducible factor of its reduced geometric support. Because \(\sum_S\deg S\le D\), components of pairwise intersections of its distinct surfaces total \(O(D^2)\). The thinning matters: using all \(m\) actual points from the start would cost degree \(m^{1/3}\) even at large \(B\), while here the squared-degree exception budget is \(O(Lm/B)\).

## 2. A second-jet constraint on a noncylinder surface

At a smooth chart point of a profile curve use \(x\) as parameter, writing \(u=dy/dx\), \(v=dz/dx\). Delete the \(O(1)\) points per profile curve where \(P'(y)=\alpha\) or \(P'(z)=\gamma\) (neither identity holds identically because the raw values vary); no true signed-root pair or root-score match is restored by doing so. The derivatives \(P'(x),P'(y),P'(z)\) are pairwise different on the actual signed-private input, since \(P'(s)=3s^2+\kappa\). The slope parameters are separated by
\[
 u=\frac{P'(x)-\alpha}{P'(y)-\alpha},\quad
 v=\frac{P'(x)-\gamma}{P'(z)-\gamma},\qquad
 y''=\frac{2(1-u)(x-yu^2)}{y^2-x^2},\quad
 z''=\frac{2(1-v)(x-zv^2)}{z^2-x^2}.                           \tag{2}
\]
The last two formulas follow by differentiating the affine-score equations a second time and eliminating the slopes using the first two identities. In particular different slope pairs give different tangents at the true vertex; the intercepts are then fixed by the vertex itself.

If \(S_y,S_z\ne0\), the tangent equation gives \(v=a u+b\), \(a=-S_y/S_z\ne0\). Along a curve contained in \(S\), the second derivative of \(S(x,y,z)\) is the directional Hessian (quadratic in \(u,v\)) plus \(S_y y''+S_z z''\). Substituting the tangent relation makes this a cubic polynomial in \(u\) whose leading coefficient is
\[
 2aS_z\left[-\frac{y}{y^2-x^2}+\frac{z a^2}{z^2-x^2}\right].
\]
Thus this point has at most three admitted profile choices on \(S\) unless
\[
 \Psi_S=z(y^2-x^2)\,S_y^2-y(z^2-x^2)\,S_z^2=0 .                 \tag{3}
\]
The tangent/Hessian argument is carried out at actual true points with the original fixed score conventions; \(w\) does not supply a new parameter.

## 3. Why the cubic leading obstruction is not an entire live noncylinder

Assume \(S\) does not have an identically vanishing \(S_y\) or \(S_z\), and that (3) vanishes identically on \(S\). Work over an algebraic closure of \(k(x_0)\) at a generic nonzero fixed \(x=x_0\). On a geometric component \(C\) of the generic fibre the two projections \(y,z\) are nonconstant and of degree \(\le\deg S\). To see this when the generic fibre splits geometrically: its irreducibility over \(k(x_0)\) and \(\deg S<q\) make the two nonzero partials coprime to its polynomial, so no geometric component is lost to them. The low-degree projections are separable. Thus
\[
            \frac{y\,dy^2}{y^2-x_0^2}
            =\frac{z\,dz^2}{z^2-x_0^2}
\]
as quadratic differentials on the normalized curve. Adjoin square roots of \(y(y^2-x_0^2)\) and \(z(z^2-x_0^2)\) (degree at most four) and normalize to a smooth projective curve \(C'\). This gives actual maps of curves \(f,g:C'\to E\) of degrees \(\le4\deg S\), where
\[
               E:\ v_E^2=u_E(u_E^2-x_0^2),\qquad
               \eta=u_E\,du_E/v_E .
\]
After replacing \(g\) by its elliptic negative if needed, the squared differential identity is \(f^*\eta=g^*\eta\) exactly. Both sides nonzero by separability. The operation \([-1]\) on E changes the sign of \(\eta\) but not its raw \(u_E\)-coordinate.

Here is the characteristic check. At the unique infinity \(O\), \(\eta\) has a double pole with zero residue, and at finite branches it is regular. Its local primitive has a nonzero simple polar term (one may take \(2/t\) up to sign for a standard local coordinate), which gives a nonzero Cech projected class in \(H^1(E,\mathcal O_E)\): otherwise a rational function on the elliptic curve would have a single simple pole. Thus \([\eta]\ne0\) in algebraic \(H^1_{\rm dR}(E)\). This is the local-principal-part Cech construction, not the possibly false positive-characteristic assertion that all meromorphic second-kind classes modulo exact forms model de Rham cohomology. When pulling back by \(f\) and \(g\), all local-primitive polar orders are at most the corresponding ramification indices, \(<q\). If the actual pullback forms agree, two local primitives differ by a rational function with regular derivative; any pole of order \(e<q\) would leave a nonzero pole in its derivative, so the difference is regular. Hence their algebraic de Rham classes really do agree.

By the [de Rham Künneth formula](https://stacks.math.columbia.edu/tag/0FM9), every \(H^1_{\rm dR}(E)\) class is primitive under elliptic addition: restrict its pullback under addition to the two axes of \(E\times E\), whose two \(H^1\) terms exhaust the direct sum. Accordingly \((f-g)^*[\eta]=0\). If \(y=z\) as functions we already have the forbidden equality. Otherwise the group addition formula
\[
          u_E(f-g)=\left(\frac{v_E(f)+v_E(g)}{y-z}\right)^2-y-z
\]
bounds the degree of a nonconstant \(f-g\) by \(6(\deg f+\deg g)\le48\deg S<q\): the degrees of the poles of \(u_E,v_E\) are respectively 2 and 3, and the zeros of \(y-z\) total at most the sum of its pole bounds. Such a map is tame and has invertible degree. Pullback is injective on de Rham \(H^1\) by trace splitting. In this curve case the trace on functions and differentials commutes with \(d\) and preserves regularity locally: at a tame branch choose \(t=s^e\), and tracing a power series differential \(s^jds\) keeps only \(j+1\) divisible by \(e\), giving a regular power of \(t\) times \(dt\) for \(j\ge0\). The trace of pullback is the degree times identity, and hence gives the splitting on the two-term complexes. Thus \(f-g\) must be constant. Translation then preserves \(\eta\) by separable pullback injectivity for rational forms, and its unique pole forces the translation to be zero. This makes the two raw coordinates equal, also if we changed the sign of \(g\).

We obtain \(y=z\) identically on every such generic fibre component, so \(S\) cannot support live three-private vertices. This disproves (3) as an identity on each noncylindrical live \(S\). All degree and separability restrictions used here are \(O(D)<q\), not an assertion about wild arbitrary-coordinate maps.

## 4. Exceptional curves, cylinders, and return to the marked positive comparisons

For each noncylinder factor \(S\), its exceptional sets
\[
        S\cap\{S_y=0\},\qquad S\cap\{S_z=0\},\qquad S\cap\{\Psi_S=0\}
\]
are proper, with total geometric curve degree \(O((\deg S)^2)\). Include pairwise factor intersections. Therefore over all surfaces there are \(O(D^2)\) possible profile components wholly contained in these exceptional sets; a complete live geometric profile component belongs to one unique label as observed in §1. Count such profile unions outright: their sizes are \(\le 2B\), so their true marked comparisons are bounded by \(L D^2 B^2\ll L m B\le L nm\).

On any remaining profile curve, remove its \(O(D)\) points lying in the corresponding exceptional sets, other surfaces, or the finitely many first-derivative exceptions of (2). With the stated margin \(B\gg D\) it retains a constant fraction of its witnesses. For noncylinder components, each remaining actual point lies on only one surface and has at most three profile slopes by (2)–(3), hence at most three profile incidences. Summing their \(b^2\) pairs costs \(O(nm)\), since one full profile has \(\le9n\) true complete rows.

If \(S_y\) or \(S_z\) is identically zero, \(\deg S<q\) implies the corresponding variable is absent. Its remaining nonconstant plane curve depends on \(x\) and one true tail (otherwise it cannot support these profile curves). For definiteness if \(S_z=0\), every profile component there projects dominantly to this same \((x,y)\) curve, and the first affine parameters \((\alpha,\beta)\) are thereby fixed: two different ones force a fixed gap and score with only finitely many \(x,y\), or a repeated root. At any such fixed first profile each true head allows at most three physical \(y\)'s modulo \(q\); the complementary **nonzero exact** binary difference \(P(w)-P(z)=h-P(x)+P(y)\) has \(L\) lifts. Thus the whole actual cylinder pool is at most \(Ln\), not its ambient \(q\)-curve size. The same argument applies to \(S_y=0\). After the curve-intersection trimming each point is counted in at most one cylinder. Irrespective of how many second profiles are chosen, a witness pair in a cylinder is a pair of vertices in this common fixed first-profile pool, so its summed charge is at most \(L n\,m_{\rm cyl}\). This is the single-fixed-slope reasoning, which really does not require the other slope to be fixed across p.

Finally each counted genuine original pair has unequal literal upper \(S,S'\) (its canonical distinct columns) and only \(O(1)\) available original large \(p\mid S-S'\ne0\), with at most one cell per \(p\) on the same \(h,q\). This converts all uniform witness pair bounds above to original positive mass without asserting p-divisibility for artificial algebraic/point incidences. If individual original assigned witnesses suffered deletions, an \(O(D)\) bound per component and the uniform \(A\gg D\) in the stated strong-threshold sector leave \(\gg A^2\) live witness pairs; if analyzing different union dyads, use the actual per-cell witness size to decide the strong-threshold cut. Thus the original comparison of whole parent cells uses its literal \((a/A)^2\) cost. Summing \(h,q\) is legitimate since nonzero \(h\) attaches to boundedly many large \(q\)'s and \(\sum_h |V_h|=n^4\). Original comparable reciprocal weights remain dyadic factors, never a new harmonic lower.

This does not pay arbitrary independently varying slopes below \(A^3\gg m_{h,q}\), or supply these complete witnesses from the scalar excess. The main scalar theorem is open. The [regression](../experiments/check_support_cp_word_independent_slopes_second_jet.py) independently checks the jet formulas, signs of the cubic obstruction, and the pole/elliptic addition degree arithmetic. The geometric argument is proved above, not inferred from finite regressions.
