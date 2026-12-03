# True joint-square-sum folds on the original A02 pad

**Proved on the exact original \(p,t\) data.** At a fixed common raw score level, and with the **actual first conditional chord residue** \(g\ne0\) retained, fixing the two absolute square sums modulo \(p\) has bounded geometric fibre (at most \(36\)). The unrestricted joint-square-sum fibre can be a genuine high-genus curve, and it has growing native finite-field realizations with full raw/signed-score privacy; no general subpower bound after forgetting \(g\) is inferred. On its real one-sign fixed-\(t\) counterpart, an actual exact affine relation between the two square sums has a new \(O(nM^{1/6+\varepsilon})\) bound away from the simpler horizontal, vertical, and slope-one cases. The old four-root endpoints and the original reciprocal weights are kept in each application with its stated data.

## 1. Exactly which old fold this is

For a true old row \(r=(x,w;y,z)\), put
\[
 Q_+=x^2+w^2,\quad Q_-=y^2+z^2,\quad
 C=f(x)+f(w),\quad g=f(x)-f(y),\quad
 t=C-f(y)-f(z),
 \qquad f(X)=X^3+\kappa X .
\]
Here \(g\bmod p\) is the original A01 conditional **first chord** row, not the common pair-score residue \(C\bmod p\). The [A01 weight](https://github.com/Su-long-ai/math/blob/research/a01-signed-dispersion/notes/a01-row-normalized-translation-criterion.md) of an actual diagonal record is \(1/(n^2N_g)\). In the old \((p,t)\) switch, the native centered product is a fixed unit times \((Q'_+-Q_+)(Q'_--Q_-)\), and \(\Delta C=C'-C\) is its old common additive coordinate. For a fixed \(\lambda\) the latter gives only old vertex gauges. A nonprincipal Mellin character of the former is exactly a two-dimensional translated Paley matrix in \((Q_+,Q_-)\bmod p\), of complete norm \(p\). The missing size is therefore the true **original weighted joint residue fold** on those two values. Keeping \(C\) in the three-code gives the older constant cell count \(36\), but forgetting \(C\) does not preserve it.

The [B09 CP12 slice audit](https://github.com/Su-long-ai/math/blob/af239b64168147177a20f07f45637fab9c877b4b/auxiliary/B09/checkpoint-12-phase-slice-summation-and-normalization-audit.md) folds the actual phase-line coordinates \((\lambda_+,\lambda_-,K)\) to \((\mu_+,\mu_-,-K)\) within its original \((g,\rho,\delta,S)\) data, then loses no factor in summing positive atomwise endpoint energies. It is not a joint-square-sum vertex fold for this A02 matrix, and does not bound the interference of distinct original \(g\)'s in the same \(Q\) bucket. The [original three-code Fourier--Mellin formula](https://github.com/Su-long-ai/math/blob/research/a02-resultant-incidence/notes/a02-three-code-fourier-mellin-bridge.md) does give an \(O(p)\)-folded average without this interference **when normalized Haar in its actual additive score index is already present**: write \(F_\lambda(Q)=\sum_C F(C,Q)e_p(\lambda C)\). Then the \(p\)-norm Paley bound gives \(|\mathcal M_{\lambda,\chi}|\le p\|F_\lambda\|_2^2\); averaging this via Parseval costs \(p\|F\|_2^2\). This is not an upper for an arbitrarily selected old \(\lambda\) or proof of a new Haar variable in CP12.

## 2. Uniform \((Q_+,Q_-,g)\) fibre, including true offsets

Work over \(k=\overline{\mathbf F}_p\), \(p>3\). Fix \(Q_+,Q_-,g\ne0\), and a common raw score level \(t_0=t\bmod p\). The exact equations in this residue chart are two conics and two cubics:
\[
 x^2+w^2=Q_+,\quad y^2+z^2=Q_-,\quad
 f(y)=f(x)-g,\quad f(z)=f(w)+g-t_0 .
 \tag{1}
\]
A positive-dimensional component contains a live curve on which \(x\) is nonconstant: fixing \(x\) fixes finitely many \(w,y,z\). At a place where \(x\) poles we have \(w/x\to I\in\{\pm\sqrt{-1}\}\); the cubics show \(y,z\) pole with leading ratios \(y/x\to\zeta,\ z/w\to\xi\in\mu_3\). The lower square sum forces \(\xi/\zeta\in\{\pm1\}\), so \(\xi=\zeta\). This reasoning also works on either isotropic line of a zero conic.

Write \(y=\zeta x+A/x+B/x^2+\cdots\), \(z=\zeta w+A/w+B'/w^2+\cdots\). The étale cubic root at the leading coefficient gives unique power-series expansions in \(x^{-1},w^{-1}\) even if the underlying place has larger pole order; compare terms in (1):
\[
 A=\frac{\kappa(1-\zeta)}{3\zeta^2},\qquad
 B=-\frac{g}{3\zeta^2},\quad B'=\frac{g-t_0}{3\zeta^2}.
\]
The \(x^{-1}\) coefficient of \(y^2+z^2\) forces \(B+B'/I=0\), so \(B'=-IB\) and \(t_0=(1-I)g\). In particular the unshifted \(t_0=0\) case is impossible because \(g\ne0\). To finish arbitrary shifts, the \(x^{-2}\) coefficients cancel since the cubic inverse coefficient of \(y\) at \(x^{-3}\) is independent of \(B\), and \(w^{-2}=-x^{-2}+O(x^{-4})\). The coefficient of \(x^{-3}\) in \(y^2\) is \(-2\kappa B/(3\zeta^2)\): this follows by matching the \(x^{-2}\) term of \(f(y)\). In \(z^2\) take the same coefficient with \(B'\) and \(w^{-3}\), and also use \(w^{-1}=I^{-1}x^{-1}(1+Q_+/(2x^2)+\cdots)\) in its first-order term. Thus the resulting \(x^{-3}\) coefficient in the sum is
\[
 -\zeta B(Q_++4\kappa/3).
\]
Consequently \(Q_+=-4\kappa/3\), and the constant term \(Q_-=\zeta^2 Q_++4\zeta A\) gives the identical \(Q_-\).

If \(\kappa\ne0\), these two special conics are still impossible on a curve: at \(Q=-4\kappa/3\) the exact identity
\[
 f(x)^2+f(w)^2=Q^3/16
\]
follows by expanding, since the product coefficient \(-3Q-4\kappa\) vanishes. The two corresponding score circles in \((f(x),f(w))\) are translates by the fixed nonzero vector \((-g,g-t_0)\). Subtracting their equations yields a line, so they meet in at most two points, contradicting nonconstant \(x\). Thus (1) is zero-dimensional, and Bézout gives at most \(2\cdot2\cdot3\cdot3=36\) isolated points. For \(\kappa=0\) the sole shifted geometric exception is \(Q_+=Q_-=0,\ t_0=(1-I)g\). It is genuine: set \(w=Ix,z=Iy\), \(y^3=x^3-g\). It cannot occur at native \(t_0=0\); over the rational field it needs split \(I\) for a nonzero score condition.

With one original raw-injective \(p\)-dictionary, each residue tuple in (1) reads the true four roots, and hence also their **exact** \(t\). Thus the at-most-\(36\) claim holds across all exact \(t\)'s in one fixed native residue strip, not merely for a preselected \(t\). At an actual p,t joint bin,
\[
 B_t(Q_+,Q_-)
 \le \frac{36}{n^2}\sum_{g\ {\rm actually\ present\ at\ that\ bin}}\frac1{N_g}.
 \tag{2}
\]
This is a real bound on original pads, but its sum over different genuine \(g\) rows cannot be replaced by one term. In particular for a root-scale \(p\asymp n\), a \(p\sqrt{B_SB_T}\) bound only saves if the **relative** fold is below \(1/p\) by a power. At the historical \(p\asymp n^2\) scale there may not even be an old \(>p\) thick vertex set. Neither regime is silently traded for the other.

There is also an absolute \(M^\varepsilon n^5\) cut for just **one** same-level square-sum alias in the root-scale bank, before any new per-bin criterion. At each fixed \(p\asymp n\), expose the first actual upper pair and one upper root of the second row at cost \(n^3\); equality of the upper square sums modulo \(p\) reads the other upper root in at most two ways. The exact upper score jump \(h\) is now fixed. Expose one lower root at cost \(n\); the mate of that row has score residue \(C-t_0\) minus this root's score, so has a bounded true lift by the old score/raw mask. The other lower pair score is then exact and fixed by the actual \(h\), and is divisor-thin in the original nonzero-score chart. Sum \(O(n^4M^\varepsilon)\) over the \(O(n)\) primes. This can trim the true repeated-code part of a super-fifth supplier, but yields only a relative excess-dependent saving, not a \(p^{-1-c}\) per-cell fold cap.

## 3. Nonlinearity and true limitations after forgetting \(g\)

**Joint \((C,g)\) spread.** At native \(t_0=0\), every growing live fixed-\(Q_\pm\) population has quadratic-sized difference support in its two actual numerical residues \((C,g)\). For this, project the bounded-degree score-paired conics to that plane. Constant \(C\) is finite by the old three-code; constant nonzero \(g\) by §2. Suppose a nonconstant component has an affine relation \(g=aC+b\). At a pole let \(w/x\to I\), \(z/y\to J\), with \(I^2=J^2=-1\). Then leading score asymptotics force \(a=(I-J)/2\), hence \(a=0,\pm i\). If \(a=I\ne0\), the map from upper to lower score-pair coordinates, apart from constants, is
\[
 \begin{pmatrix}1-I&-I\\ I&1+I\end{pmatrix}.
\]
It sends one isotropic pole direction \((1,-I)\) to the other one, but sends \((1,I)\) to a **nonisotropic** direction. If \(Q_+\ne0\), both pole directions occur on the upper conic and lift to any dominating component; contradiction. If \(Q_-\ne0\), apply the same argument to the inverse matrix. Thus both conics must be isotropic lines, \(w=Ix,\ z=-Iy\). If \(\kappa\ne0\), the identity
\[
 f(z)-I f(y)=-2\kappa I\,y=-2\kappa x+(1+I)b-t_0
\]
forces \(y\) to have leading coefficient \(-I\) times \(x\), whose cube disagrees with the required leading coefficient \(-I x^3\) of \(f(y)\). If \(\kappa=0\), the equations force \(t_0=(1+I)b\); at native \(t_0=0\), this gives \(b=0\) and \(f(y)=f(w)\), excluded by actual score privacy. Thus no affine component supports the live original set. A nonlinear plane curve of fixed degree has no nonzero translation stabilizer for \(p\) larger than its degree: a translation orbit would force it to contain a line by Bézout. Two bounded-degree projected components thus have at most one exceptional translation aligning them; all other differences have bounded multiplicity by Bézout. With the constant physical lift over each \(C\), this gives the asserted hereditary quadratic difference support. It would be useful if a low-doubling proof really retained **both** \(C\) and \(g\) on those literal rows. A canonical CRT lift of only the upper score does not.

**The modular fibre can be genuinely long and high-genus.** For \(Q_\pm\ne0\), each smooth conic has the score map \(f(x)+f(w)=\Phi(s,Q_+)\) with \(s=x+w\), a degree-six composition of a conic's degree-two sum with a cubic score. Its two infinity places have index three. Where the four finite critical values on each conic are distinct, the finite ramification contribution is six. The four values arise from \(s^2=2Q\) and \(s^2=Q+2\kappa/3\), with score values of opposite signs. If the two sets of finite critical values are disjoint after the \(t_0\) translation, the two Galois closures are linearly disjoint: they have groups in \(C_2\wr S_3\), hence are tame, and a common subextension branched only at infinity is trivial by tame Riemann–Hurwitz. The paired score fibre then has degree \(36\) and normalization genus \(13\): total ramification is \(36+36\) at finite places and \(12\cdot2\) at infinity. The latter count is four pairs of index-three places with three local branches per pair. At native \(t_0=0\) and \(Q_+=Q_-=Q\ne0\), after removing the repeated-pair diagonal \(S=T\), the two sums lie on \(S^2+ST+T^2=3Q+2\kappa\). Away from \(Q\in\{0,-2\kappa/3,-4\kappa/3,2\kappa/3,-2\kappa\}\) the two gap squares \(2Q-S^2,2Q-T^2\) have four private simple zeros each on the smooth conic, giving an irreducible biquadratic genus-five normalization. These statements give a geometric curve, not a high-degree polynomial-integer bound at a congruence-only modulus.

Even a growing genuine finite-field population exists in the same native \(Q_+=Q_-=0\) fold. For \(\kappa\ne0\) and \(p\equiv1\bmod4\), fix \(I^2=-1\), put \(w=Ix,\ z=Iy\) and \(x^2+xy+y^2=-\kappa I\). This is a nondegenerate conic on which the two raw score sums agree modulo \(p\). Its \(p+O(1)\) rational points permit an \(\asymp p\) subset with all four raw and score values signed-private across the entire subset. Indeed all within-point zero/alias equations cut only boundedly many points: at infinity \(y/x\) is a primitive cube root, so raw sign aliases and cross-isotropic score sign aliases cannot be identities by leading terms; the same-sign same-isotropic score differences reduce to \(\kappa(1-I)(x-y)\) or \(\kappa I(1+I)(x-y)\). The remaining opposite-sign cases have nonzero cubic leading term. Conflicts with each already selected point are bounded by the elementary degree bounds for a fixed root or score residue and the conic. A greedy independent set gives the stated size. This is an actual field configuration, **not** a construction with one true nonzero common integer level. Nor is it made by one-place polynomial sections in the roots: fixed nonzero square sum cannot have a nonconstant polynomial parametrization (\((x+i w)(x-i w)\) constant), and in the zero/zero case the cubic equality of nonconstant polynomial coordinates forces them proportional by leading-order comparison. That collapses to raw aliasing in the non-pure case, or score aliasing in the pure case at native \(t_0=0\). A multipole or genuine nonlinear integer lift remains a real issue.

## 4. An exact affine square-sum carrier upper

Now work over the integers with arbitrary actual roots of height \(M\), one exact nonzero \(t\), and the true equality
\[
 Q_-=m Q_++b,\qquad m,b\in\mathbf Q,\quad m\notin\{0,1\}.
 \tag{3}
\]
Then there are \(O_\varepsilon(nM^{1/6+\varepsilon})\) actual rows. Fix the true root \(x=a\), use \(w=u\), and write the opposite sum and gap as \(S=y+z,\ D=y-z\). Put \(H=m u^2+h_0\), \(h_0=m a^2+b\), and \(c_0=f(a)-t\). The genuine equations are
\[
 F_a(S,u)=S^3-(3H+2\kappa)S+2(f(u)+c_0)=0,\qquad
 D^2=2H-S^2.                                                     \tag{4}
\]
For all but finitely many \(a\), \(F_a\) is geometrically irreducible. A reducible cubic would have an affine line \(S=\sigma u+\tau\) (not \(u=\text{constant}\) by its monic \(S^3\)); the cubic leading equation is \(\sigma^3-3m\sigma+2=0\). Its roots are simple because \(m^3\ne1\). The second-degree coefficient forces \(\tau=0\), then the constant forces \(c_0=0\), at only boundedly many real \(a\).

On that plane cubic, the zero divisor \(D^2=0\) in (4) is cut by \(S^2=2H\) and \(S(H+2\kappa)=2(f(u)+c_0)\). Elimination gives
\[
 P_a(u)=4(f(u)+c_0)^2-2H(H+2\kappa)^2.
\]
This polynomial is squarefree for all but boundedly many \(a\), uniformly in \(m,b,t,\kappa\) as above. Indeed after scaling \(u=a v\), divide by \(a^6\) and specialize \(a^{-1}=0\), obtaining
\[
 P_\infty(v)=4(v^3+1)^2-2m^3(v^2+1)^3.
\]
The ratio \(2(v^3+1)^2/(v^2+1)^3\) has finite critical points with nonzero finite value only at \(v=0,1\), with values \(2,1\); at infinity it has value \(2\). This follows by differentiating after omitting its zeros and poles. Since \(m\) is rational and \(m\ne0,1\), \(m^3\) is neither \(1\) nor \(2\). Thus \(P_\infty\) is degree six and squarefree, proving a nonzero discriminant polynomial in \(a\) of bounded degree. At any simple root, \(H+2\kappa\ne0\), since a common zero with \(P_a\) would have multiplicity at least two. The two local equations then reduce to \(S=2(f(u)+c_0)/(H+2\kappa)\) and \(P_a(u)=0\) up to units. Hence \(2H-S^2\) has a simple zero on the smooth local cubic and is not a square in its function field. The actual lifted curve (4) is geometrically integral of degree six over \(\mathbb Q(u)\).

Choose a bounded integer \(j\) so that \(S+jD\) separates the six embeddings over \(\mathbb Q(u)\) (at most fifteen excluded values). The linear projection \((u,S,D)\mapsto(u,S+jD)\) has a geometrically integral plane curve of degree at most six by Bézout and projection, and of degree at least six because the second coordinate is primitive. Both integer coordinates have size \(O(M)\), and any projected point has at most a bounded number of original lifts by (4). [The affine integer curve bound of Binyamini–Cluckers–Novikov, Theorem 2](https://arxiv.org/pdf/2302.04209#page=7) costs \(O(M^{1/6+\varepsilon})\) per exposed root. For the boundedly many exceptional \(a\) choose \(u\) at cost \(n\), then recover the opposite pair from its exact score by divisors; a zero opposite score has at most three such \(u\)'s, and its fixed exact square sum has subpower Gaussian-norm lifts. This proves the bound. At critical \(M\asymp n^2\) it is \(n^{4/3+o(1)}\), not the full \(n^{1+o(1)}\) bound needed for an arbitrary small power saving.

For comparison, a fixed exact coordinate \(Q_\pm\) is divisor-thin by Gaussian norms and its opposite fixed score; \(m=1\) gives fixed signed square defect \(U\) and the existing [one-endpoint moment curve cut](support-uniform-true-moment-plane-curve-escape.md) gives \(O(nM^\varepsilon)\). A genuinely fractional-linear exact relation \(Q_-=(aQ_++b)/(cQ_++d)\), \(c\ne0\), has at most \(M^\varepsilon\) exact labels by
\((cQ_++d)(cQ_--a)=bc-ad\ne0\), for primitive bounded-height parameters (fixed-degree coefficient saturation by actual labels suffices). None of these exact statements can be applied to congruence-only \(Q\)-bins without an actual exact relation supply.


## 6. All exact levels together: sharp deletion in the original stationary pads

There is a stronger positive square-sum deletion if its relation is permitted to depend on the original \(p\) but **not** separately on each original exact level. Fix the genuine \(p\)-raw/score-injective dictionary, with \(N_g\) the old row denominator and original residue \(t_0=0\). If a nonzero \(H(U,V)\) over \(\mathbf F_p\) has total degree \(D\), then
\[
 \boxed{\quad
 \sum_t\sum_{\substack{r\ {\rm actual\ old}\ (p,t)\\
                    g(r)\ne0,\ H(Q_+(r),Q_-(r))=0}}
             \frac1{n^2N_{g(r)}}
     \ll \frac{Dp}{n^2}.
 \quad}                                                        \tag{7}
\]
The same bound holds with any extra deletion or unit weight phase on the retained rows. A union of actual menus \(H_1,\ldots,H_L\), selected however one likes after fixing \(p\), costs the sum of their degrees. One can further replace \(p\) by the number of **nonempty original** \(g\)-rows in the estimate (not by the active \(g\)-count of an arbitrarily conditioned normalized walk).

To prove (7), fix the real first source \((x,y)\) with \(g=f(x)-f(y)\ne0\); its actual opposite target \((w,z)\) satisfies \(f(z)-f(w)=g\) modulo \(p\). The plane cubic \(f(z)-f(w)=g\) is geometrically irreducible. A linear factor cannot be vertical, and on a nonvertical line \(z=\zeta w+b\) the \(w^3\) and \(w^2\) coefficients force \(\zeta^3=1,b=0\), contradicting \(g\ne0\) from the constant term. Its smooth closure at infinity has the three distinct points of slopes \(\zeta\). On normalization \(w,z\) each has a simple pole at each such point.

Its square map is generically birational: the \((A,B)=(w^2,z^2)\) values leave only the four sign choices (and the extension is separable), and the nonzero \(g\) equation picks only one sign combination at a generic point. Indeed negating both changes \(g\) to \(-g\); negating just one can preserve \(g\) only if that score vanishes. Each generic line in the square map's image pulls back to a function with total pole degree six, two at each of the three infinity points. Thus the image has degree exactly six, is geometrically irreducible, and its equation is
\[
 {\cal C}_{x,y}(U,V):
 \ [b_3-a_3]^2-2g^2[b_3+a_3]+g^4=0,\qquad
 a_3=(U-x^2)(U-x^2+\kappa)^2,\quad
 b_3=(V-y^2)(V-y^2+\kappa)^2 .
\]
This follows as well by eliminating the signs from \(f(z)-f(w)=g\); the displayed polynomial has degree six, so the irreducible image accounts for all of it.

There is no unbounded multiplicity of source sextics. With the displayed leading normalization \((V^3-U^3)^2\), the homogeneous degree-five part is
\[
 2(V^3-U^3)
   \big[(2\kappa-3y^2)V^2-(2\kappa-3x^2)U^2\big].
\]
It recovers \(x^2,y^2\) uniquely. After these shifts are fixed the degree-three part then recovers \(g^2\). In particular a specified sextic comes from at most four ordered true source pairs after raw injectivity; two inequivalent sextics meet in at most \(36\) geometric points.

Unless \({\cal C}_{x,y}\) is a component of \(H=0\), Bézout, applied to the original target cubic and \(H(x^2+w^2,y^2+z^2)\), gives at most \(6D\) targets, each residue reading at most one actual target. In a nonexceptional old row there are at most \(N_g\) sources, so \(1/(n^2N_g)\) cancels that factor exactly. There are at most \(4\lfloor D/6\rfloor\) exceptional sources **in all rows combined**. Give each its complete \(N_g\) target menu; each still costs only \(1/n^2\). This proves (7) with no lower bound on \(N_g\), no thick-vertex assumption, no change of rows, and no inserted additive average. An affine relation in \(Q\) has no exceptional source.

At \(p\asymp n\), bounded \(D\) therefore costs \(O(n^{-1})\) of the original full positive pad, and \(D\le n^{1-c}\) still gives a power. At the historical fixed-ratio scale \(p=n^{2-o(1)}\), (7) alone gives no uniform power. It can delete the full p-only discriminant loci of the preceding joint modular curves, not just their conditional vertices. It does not give a relative cap normalized by an individual \(W_p(t)\), and applying it to many unrelated level-specific \(H_t\) costs their total degree. Those distinctions are necessary for the original positive or signed lower.

The \(p/n^2\) factor is sharp already on real integer data at root scale. Take pure \(f\), primes \(p\equiv2\bmod 3\), and \(A=[1,p]\), so the scores and roots are injective modulo \(p\), \(n=p\), and every nonzero \(N_g=p\). The simple line \(Q_+=1\) has \(p+O(1)\) ordered genuine upper pairs by the finite-field norm count (or the rational conic parametrization). For each, choosing one true lower root determines the other uniquely. Only boundedly many choices repeat a root, and at most \(M^\varepsilon\) have exact \(t=0\) by the divisor bound for positive sums of cubes. Thus there are \((1+o(1))p^2\) actual fully private nonzero exact-level records, each carrying \(p^{-3}\). [Exact stationary replay](../experiments/verify_support_joint_square_source_sextics.js) checks 54,544 generated image points and the reverse physical-lift test over 52,160 sextic values, and at \(p=1019\) reads 1,036,312 literal live integer rows giving \(p\) times exact pad mass \(0.9980266\ldots\). These rows lie on many exact \(t\)'s, as required by the scope of (7), and are not an exact-level obstruction.

[Exact finite replay](../experiments/verify_support_joint_square_fold_native.js) checks the true old fixed-carry square-sum lattice, the nonlinear projection and the honest shifted exceptional pole coefficients, and tests the exact rational-slope discriminant leading form. It is not an asymptotic finite-field-to-integer lift. The remaining target is the cross-\(g\) original weighted fold or a genuinely signed A02 estimate that bypasses it; the unrestricted scalar eighth is open.
