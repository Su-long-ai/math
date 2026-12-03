# Many shared pure-cube supersingular reductions on the true native transverse corpus

**This is a positive source on a hypothetical hereditary scalar excess, not an upper bound or the unrestricted proof.** It differs from the independent [ordinary-prime smooth quartic source](support-positive-native-peer-resultant-difference-on-smooth-quartic.md): the new primes are made to divide the original exact first scalar increment, so the pure quartic Jacobians are *supersingular* at them. The original root-scale transverse mark remains separate.

## 1. Statement and ordering of the marks

Let \(A\subset[1,M]\), \(n=|A|\), be the hereditary maximizer for a fixed-power failure of the pure-cube eighth-moment bound, as in the [paired-divisor lemma](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md). Starting with an arbitrary signed input instead, a one-sign subset retains a constant fraction in the eighth norm by the triangle inequality; reflect the negative side for the pure cubic, then take the hereditary maximizer. Write \(T=E_8(A)\ge n^{5+\delta-o(1)}\) with fixed \(\delta>0\) and \(M\le n^{O(1)}\). Use \(f(x)=x^3\). Fix \(1/2<a<1\), \(0<\theta<\delta/4\),
\[
 m=\lfloor(\log n)^{1-a}\rfloor,\qquad X=n^{\theta/m},
\]
and split the primes \(r\in[X,2X]\), \(r\equiv11\bmod12\), into \(m\) disjoint roughly equal banks, after dropping the few original hot primes specified below. Pick \(R=\prod_{i=1}^m r_i\) with one prime per bank, so \(R=n^{\theta+o(1)}\) and there are \(n^{\theta-o(1)}\) such choices. Fix two other disjoint root-scale banks \(p,q\asymp n\) as in the [original transverse source](support-native-transverse-excess-at-typical-prime-pairs.md). For nearly all \(R\) and nearly all pairs \((p,q)\), or equivalently outside a vanishing fraction of eligible triples, there are
\[
 n^{3+\delta-2\theta-o(1)}
\]
true eight-root-private scalar records with their original nonzero axes
\[
 t=T_{\mathbb Z}(x_+)-T_{\mathbb Z}(x_-)=T_{\mathbb Z}(y_+)-T_{\mathbb Z}(y_-),
 \qquad h=T_{\mathbb Z}(x_+)-T_{\mathbb Z}(y_+),\qquad
 pR\mid t,\quad q\mid h,
\]
where \(T_{\mathbb Z}\) is the exact binary sum of cubes. For the two corresponding signed four-root rows \(x,y\) the cross products \(K_x,K_y\) are distinct as integers, and
\[
 K_x\equiv K_y\not\equiv0\bmod r_i\quad(1\le i\le m).
\]
The pure quartic Jacobians \(E_K:v^2=u^3+432Ku-432t^2\) therefore have the same smooth supersingular curve over each \(\mathbb F_{r_i}\), with \(\#E_K(\mathbb F_{r_i})=r_i+1\). Both marked points \(Z=[2P-D_\infty]\) have order
\[
 > H=\left\lfloor \exp(c\log X/m)\right\rfloor
   =\exp\big(\Omega((\log n)^{2a-1})\big)
\]
at each such prime, for a sufficiently small fixed \(c>0\). This lower bound is sub-power in \(r_i\), not \(r_i^\gamma\). The exact points are nontorsion for all sufficiently large inputs, and the two Jacobians may additionally be required to be geometrically nonisogenous. In each individual four-root row the roots and their cube scores can also be made distinct up to sign at every \(r_i\) (see §6). This is not joint signed privacy of all eight roots. The two local points' group relations are not controlled, and \(q\) need not be another resultant mark.

The sum over \(p,q,R\) gives at least \(n^{5+\delta-\theta-o(1)}\) genuine records after forgetting all labels. Indeed \(p\mid t\ne0\) and \(q\mid h\ne0\) attach boundedly, while each exact \(t\ne0\) has \(O(\log M/\log X)=O(m)\) prime divisors in this \(X\)-range. Hence it supports at most \(O(m)^m=\exp(O(m\log m))\) such \(R\), and this is \(n^{o(1)}\).

## 2. Hereditary small-cell estimate on the one specified \(r\)-range

Retain the hereditary condition \(E_8(C)\le\mathcal E\,|C|^{5+\chi}\) for all \(C\subset A\), \(T=\mathcal E n^{5+\chi}\), with \(\chi>0\) fixed. For each prime \(r\) in the whole \(X\)-range let \(W_r\) count ordered distinct actual roots with equal cube score modulo \(r\). Since each such chord has nonzero integer score, its score has \(O(\log M/\log X)\) prime divisors in the range. Thus \(\sum_r W_r\ll n^2\log M/\log X\), **on the original actual \(A\)**. Fix \(0<\sigma<1/2\), and delete \(r\)'s with an original score cell exceeding \(nX^{-\sigma}\): each costs \(W_r\gg n^2 X^{-2\sigma}\), so the hot primes number \(O(X^{2\sigma}\log M/\log X)\), negligible beside the fixed-progression prime bank of size \(\asymp X/\log X\). Divide the surviving primes into the banks only now. The quantitative lower follows from the usual fixed-progression prime number theorem; no short-interval prime theorem is required (partition the ordered list of surviving primes into equal-cardinality sets).

Write \(G_r(\alpha)\) for the true nonzero chord Fourier polynomial of \(r\)-coincident score cells. On a cold prime, the same triangle inequality as in the paired-divisor lemma gives
\[
 \|G_r\|_4^4\ll \mathcal E\,(n X^{-\sigma})^\chi n^3 W_r .
\]
Indeed for each cell \(C\) of size \(s\ge2\) its centered chord polynomial has \(L^4\)-norm \(\ll\mathcal E^{1/4}s^{(5+\chi)/4}\); remove \(s^{\chi/4}\le(nX^{-\sigma})^{\chi/4}\), then use \((\sum s^{5/4})^4\le n^3\sum s^2\ll n^3W_r\). Let \(b(t)\) count the union of actual four-root rows of exact \(t\ne0\) admitting two disjoint opposite-sign actual nonzero chords both divisible by some such \(r\). For each fixed pairing their coefficient at \(r\) occurs in \(G_r^2\). Each counted \(r\) divides exact \(t\), so Cauchy over at most \(O(\log M/\log X)\) possibilities, then Parseval, yields
\[
 \sum_{t\ne0} b(t)^2\ll
      T X^{-\sigma\chi}(\log M/\log X)^2 .
\]
Pairing these rows with an arbitrary actual second row of the same exact level, and taking a finite union in orientation, costs at most \(T X^{-\sigma\chi/2}O(\log M/\log X)\). This argument is intentionally restricted to the \(r\)-range: it uses the exact prime-divisor count there, **not** a generic \(M^\varepsilon\) loss, which could overwhelm this subexponential saving. For this section no \(pR\mid t\) selection has yet been imposed, and the weight bound is on the original unmasked octuple source.

## 3. Pre-positivity coloring of the actual binary pairs

For a row \(x=(x_1,x_2;x_3,x_4)\), put \(L=x_1+x_2-x_3-x_4\), \(U=x_1^2+x_2^2-x_3^2-x_4^2\), and \(12K=L^4+3U^2-4tL\). On a good \(r\)-fibre with \(t=0\bmod r\), \(K\ne0\bmod r\), \(L\ne0\bmod r\), use \(z=U/L^2\). For \(z\ne0\), direct substitution in the [short model and actual mark](support-native-quartic-marked-short-relations.md#3-projective-interpolation-versus-modular-marked-point-relation) gives
\[
 u_Z/L^2=4(1+3z^2)/z^2,\qquad
 v_Z/L^3=-4(1+3z^2)(2+3z^2)/z^3 .
\]
If \(z=0\), the hyperelliptic involution fixes the moment point and the mark is the origin. For \(z\ne0\), after adjoining any fourth root \(b\) of \(1+3z^2\ne0\), the normalized model is \(V^2=X_0^3+36X_0\) with \(X_0^2=16(1+3z^2)/z^4\). Each fixed torsion point of this constant model gives at most four possibilities for \(z\), because the last rational function is nonconstant of degree four. The union of \(j\)-torsion for \(1\le j\le H\) has at most \(\sum_{j\le H}j^2\) geometric points. Therefore the set of \(z\in\mathbb F_r\) giving order at most \(H\) (on smooth fibres with \(L\ne0\)) is contained in a menu of size \(O(H^3)\); add \(0\) and close under \(z\mapsto-z\). These bounds are uniform in \(r\). The mark origin with \(U=0\) has already been included.

For each nonzero binary cubic score \(C\bmod r\), make a graph whose vertices are unordered raw residue pairs \(\{v,w\}\) of score \(C\) (allow repetition within a pair). Join distinct vertices if their comparison has \(L\ne0\) and \(U/L^2\) in the menu. Fix one vertex with ordinary sum \(b_0\) and square sum \(b_2\). For a second vertex of sum \(b\) and square sum \(b'_2=b_2-z(b_0-b)^2\), the score equation is
\[
 2C=-b^3+3b'_2b .
\]
For each \(z\) this is a nonzero polynomial of degree at most three in \(b\), since its constant term after moving \(2C\) to the right is \(-2C\ne0\). Each \(b,b'_2\) determines the unordered residue pair by its sum and product. Thus the graph has degree \(O(H^3)\), and admits a proper coloring with at most \(D_0=O(H^3)\) colors, padded to a common integer \(D_0\). No distinct vertices of common nonzero score \(C\) have \(L=0\): that common sum then determines the common product by \(C=b^3-3b\,v w\), with \(b\ne0\).

For a fixed \(R\) choose independently a single color for every \((r_i,C\ne0)\) and keep only the binary pairs on that color; disallow all zero local binary scores. These choices are made **before** enforcing \(pR\mid t\). The choices never introduce fictitious pairs, and all selections are symmetric in the two roots of a pair. Outside \(O(M^\varepsilon n^4)\) original octuples all four exact binary scores in the defining \(T_{\mathbb Z}(x_+)+T_{\mathbb Z}(y_-)=T_{\mathbb Z}(x_-)+T_{\mathbb Z}(y_+)\) are distinct; for each possible equality choose two free binary vertices and complete the other two at divisor cost. Exact zeros do not occur on the positive pure-cube tail. For each remaining original octuple only \(O(\log M/\log X)\) bad primes in this range can make its four scores collide or hit zero. A random \(R\) from the balanced banks encounters any such bad prime with probability \(O(m\log M/X)=o(1)\). Averaging first over \(R\) shows that for nearly all \(R\), at least half the original \(T\) has all four scores nonzero and distinct at every \(r_i\). On those records the color retention probability is \(D_0^{-4m}\), by independence of the four local score cells. Thus for each of these \(R\) there is a **fixed** mask, independent of \(p,q\), whose actual binary-pair polynomial \(B_R(\alpha)=\sum_{\text{kept pairs}}\exp(2\pi i T_{\mathbb Z}\alpha)\) has \(\int|B_R|^4\gg T D_0^{-4m}\).

The coefficients \(b_R(t)\) of \(|B_R|^2\) count literal signed four-root comparisons of the two kept pairs. At every \(p\), the subgroup averaging is still positive:
\[
 \sum_{pR\mid t} b_R(t)^2
 =\frac{1}{pR}\sum_{j\bmod pR}\int |B_R(\alpha)|^2 |B_R(\alpha+j/(pR))|^2\,d\alpha
 \ge \frac{T D_0^{-4m}}{C pR}.
\]
Here positivity is applied to the **selected pair polynomial**, not to a signed coloring of completed octuples. The \(t=0\) term is \(\ll M^\varepsilon n^4\), negligible pointwise at \(\theta<\delta/4\). For each comparison at \(r_i\), both pairs now have the same nonzero score and chosen color. If \(K=0\bmod r_i\), an opposite raw-root alias plus \(t=0\bmod r_i\) gives two disjoint opposite nonzero score chords divisible by \(r_i\) once true repeated roots are removed. If \(L=0\bmod r_i\) or a forbidden slope occurs with \(L\ne0\bmod r_i\), the two unordered raw residue pairs must coincide (the former by the score+sum fact, the latter by proper coloring) and again there are two disjoint opposite actual chords divisible by \(r_i\). A comparison avoiding all such raw-score incidences therefore has good \(K,L\) and order \(>H\) simultaneously at every \(r_i\).

## 4. Pay the hereditary loss before the transverse and resultant bins

The number of labels \((p,R)\) of any true raw octuple with \(t\ne0\) is at most \(O(m)^m\) times a fixed constant. Hence §2 marks a total bad mass \(T X^{-\sigma\chi/2}\exp(O(m\log m))\) after attaching any \(p,R\), even if the actual masks differ across \(R\). Original repeated-root records cost \(M^\varepsilon n^5\) before this attachment. The total lower from §3 over eligible \(p,R\) is
\[
 \gg T D_0^{-4m}\exp(-O(m\log\log n))(\log n)^{-O(1)} .
\]
In fact the count of product choices is at least \(n^\theta\exp(-O(m\log\log n))\), each \(R\le 2^m n^\theta\), and \(p\)-bank has the usual logarithmic density (any fixed logarithmic power suffices). Since \(a>1/2\), \(m\log\log n=o(\log X)\). Also \(D_0^{-4m}\ge\exp(-12c\log X-O(m))\). Choose \(12c<\sigma\chi/4\). The ratio of the hereditary bad total to this lower is then \(X^{-c'}\) for some \(c'>0\). For a pointwise comparison note that the displayed \(E/(pR)\)-scale lower varies at most \(O(2^m)\) across \(p,R\); the same factor is \(\exp(o(\log X))\). Markov therefore makes the bad loss negligible at nearly all \(p,R\). This also pays repeated roots before further binning; charge a pair with a repeated row independently, and the final cross-row repetition (if not a row-local defect) can be charged at the usual global fifth scale after both large marks. Integer-singular \(K\) fibres (at most three \(K\) per \(t\)) cost only \(M^\varepsilon\) rows per \(t\). At this point delete **vertices** with any of the single-row hereditary incidence, repeated-root or integer-singular defects; the cost just established bounds all actual ordered pairs using one. The remaining score inventory still has \(\sum_{pR\mid t\ne0} b_{p,R}(t)^2\gg T D_0^{-4m}/(pR)\) at each good \(p,R\).

Only **after** this step, for each fixed \(t\) re-bin by the two coordinates
\[
 (T_{\mathbb Z}(x_+)\bmod q,\quad K_x\bmod R).
\]
Cauchy over at most \(qR\) bins proves the stated per-\((p,q,R)\) lower, initially for all old \(q\)'s. It is literal \(q\mid h\), not \(q\mid t\), and \(R\mid K_x-K_y\) in addition to the first selector \(R\mid t\). For exact equal \(h\) there are only \(M^\varepsilon\) partner rows at fixed \(t\) by binary exact-score divisor bounds; for exact equal \(K\) use the exact \((t,K)\) divisor fibre. The same holds for geometric isogeny: at fixed nonzero \(t\), the function \(j(K)=1728\cdot64K^3/(64K^3+t^4)\) is nonconstant of degree three, so each \(j\) has at most three \(K\)'s. The rational CM \(j\)-values form a fixed finite list. In the non-CM case the geometric Hom between two isogenous rational models has rank one, so its primitive generator has Galois-stable kernel (Galois acts by signs). The resulting rational quotient brings its \(j\)-value into the rational isogeny class, of size at most eight by [Kenku's theorem](https://www.sciencedirect.com/science/article/pii/0022314X82900257). Thus geometric isogeny permits only a bounded number of actual \(K\)'s per true row. For each fixed \(p,q,R\) these cost \(n^{3+o(1)}\), using \(\sum_{p\mid t\ne0}b_{p,R}(t)\le n^{3+o(1)}\) on the usual good first primes. By [Mazur's torsion theorem](https://www.numdam.org/articles/10.1007/BF02684339/), exact marked torsion is impossible when \(H>12\), since order of reduction divides exact torsion order. Finally any retained ordered original octuple has bounded existing \(p,q\) attachments and \(\exp(O(m\log m))\) new \(R\) attachments as before. The legacy joint endpoint and cross-axis exclusions of global \(n^{5+o(1)}\) can therefore be removed at negligible cost in the aggregate \(n^{5+\delta-\theta-o(1)}\), or on nearly all eligible triples by the same Markov comparison. Important: the **subexponential** hereditary mask was spent before the extra \(qR\) Jensen cost; spending it against this final thinner mass would not justify the result.

On the resulting common model modulo \(r\), \(v^2=u^3+432K u\), the quadratic character terms at \(u\) and \(-u\) cancel for \(r\equiv3\bmod4\), giving \(r+1\) points counting infinity. This is the smooth supersingular \(j=1728\) family in that progression (equivalently, the Hasse-invariant exponent \((r-1)/4\) is not integral). In particular equality of Frobenius traces here is imposed by the first selector itself.

## 5. Genuine simultaneous reductions do not imply geometric isogeny or point-order control by themselves

Take actual integer rows
\[
 x=(u+11,u-11;\,9u+21,9u-21),\qquad
 y=(10u+2,10u-2;\,12u+18,12u-18).
\]
For \(u\) large they give eight distinct positive roots. Exact expansion gives
\[
\begin{aligned}
 t_x=t_y&=-208u(7u^2+111),&h&=-54u(37u^2-9),\\
 K_x&=(64u^2-100)(64u^2-1024),&
 K_y&=(4u^2-256)(4u^2-400),\\
 K_x-K_y&=48u^2(85u^2-1444).&&
\end{aligned}
\]
Given any squarefree product \(R\) of primes \(r>3059\) in the class \(11\bmod12\), choose \(u=c_R R\) with \(1\le c_R\le3059=7\cdot19\cdot23\) to have \(u\equiv2\bmod7\), \(u\equiv1\bmod19,23\). Take \(R\) large. Then each \(r\mid R\) has \(v_r(t)=v_r(h)=1\), \(v_r(K_x-K_y)=2\), at \(r\) both \(K\)'s are the unit \(102400\), and the eight raw residues \(\pm11,\pm21,\pm2,\pm18\) and their eight raw cube scores are distinct (cube map permutes this prime field). This is **not** privacy up to reflection; the signed pairs are present. Their derivatives are nonzero. Both reductions are smooth supersingular, and each actual mark reduces to \((0,0)\), of order two, because \(L=t=0\bmod r\) and \(U=-640\bmod r\). Thus co-selected smooth \(j=1728\) and raw endpoint/score privacy by themselves do not give the long orders in §3.

The exact rational marked points are nevertheless nontorsion. At \(19\), \(u=1\), the two points are \((10,16)\) and \((7,6)\), of orders \(18,23\) respectively. At \(7\), \(u=2\), the two points are \((4,6)\) and \((0,5)\), of orders \(5,10\) respectively; all four reductions are good. If the first point were torsion its order would be divisible by \(3\) from reduction at \(19\), but prime-to-\(7\) torsion injection forbids \(3\) at \(7\); the second point similarly has incompatible factor \(23\). This uses only the standard good-reduction prime-to-characteristic injection, not a torsion classification.

Nor are the exact rational elliptic curves geometrically isogenous. At \(23\), \(u=1\), one has \((t,K_x,K_y)=(20,14,18)\bmod23\). The normalized denominator test \(64K^3+t^4\bmod23\) is \(0\) for \(x\) and \(16\) for \(y\), and both \(K\)'s are units; hence \(j(E_{K_x})\) is nonintegral at \(23\), whereas \(j(E_{K_y})\) is integral. Potential good reduction is invariant under an isogeny after a finite local extension (the two rational \(\ell\)-adic Tate modules are isomorphic there); use the integral-\(j\) test and inertia characterization in [Silverman, Arithmetic of Elliptic Curves, VII.5.5 and VII.7.3](https://www.pdmi.ras.ru/~lowdimma/BSD/Silverman-Arithmetic_of_EC.pdf). For large \(u\) both exact \(K\)'s are positive and \(t\ne0\), so the exact models are nonsingular. The roots have height \(O(R)\); arbitrary many prescribed common supersingular primes are thus possible at polynomial height, even though the actual marked points are nontorsion and the two exact curves geometrically nonisogenous. This example does not claim a super-fifth scalar input, retain different native \(p,q\) labels, or refute the stronger separately proved order filter.

An exact modular regression for the displayed growing CRT fixture is [available here](../experiments/check_support_pure_supersingular_axes.js). It does not simulate or substitute for the abstract positive source.

## 6. Within-row signed root and score privacy at the same supersingular primes

The construction can require that the four residues in **each individual true four-root row** are pairwise distinct even up to sign at each \(r_i\), also for their cube scores. Before the pre-positivity mask, disallow any binary pair having equal or opposite raw residues. This exclusion does not cost a power on the initial raw scalar corpus: after discarding repeated actual roots, each of the finitely many nonzero exact root sums or differences is divisible by only \(O(\log M/\log X)\) primes in the range, so averaging over the same random \(R\) establishes the §3 input with this added predicate.

In the proper-color graph on binary residue pairs of a given common nonzero score \(C\) at \(r_i\), add an edge between distinct vertices whenever they share a residue up to sign. For a pinned vertex there are at most four possible shared-residue choices for the other pair. Once that residue \(v\) is prescribed, \(w^3=C-v^3\) determines the companion (at most three even without the assumed bijective cube map), so these added edges have bounded degree. The same \(D_0=O(H^3)\) bound and all positivity budgets remain valid. For an actual \(pR\)-row its two pair residue vertices must have the same color, hence cannot share a signed residue unless they are identical; identical vertices are precisely among the already-paid hereditary opposite raw aliases. Thus all four signed root classes are distinct. Since these primes satisfy \(r_i\equiv2\bmod3\), the cube map is a bijection and preserves the involution of negation, which gives the same conclusion for cube-score classes. This is a property inside each four-root row only, and no comparison between the signed residue sets of the two different rows is implied. The obstruction of §5 to deducing local order *without* a filter remains valid at the raw, unsigned level, not under this stronger filter.

## 7. Power marked orders on an arbitrarily large common fraction via composite hereditary witnesses

The growing all-axes bound in §1 deliberately gave only \(r_i^{o(1)}\) order. There is a different stronger tradeoff. For any fixed \(0<\epsilon<1/4\), choose a sufficiently small **fixed** \(\gamma>0\). On the same genuine pure source and with unbounded \(m\) as above, one can require both actual marked points to have order \(>2^{-\gamma} r_i^\gamma\) at each of at least \((1-2\epsilon)m\) common \(r_i\)'s. At all of these good \(r_i\)'s they are on one smooth supersingular \(j=1728\) curve with within-row signed privacy as in §6. The exact marks \(pR\mid t,\ q\mid h,\ R\mid K_x-K_y\ne0\) still hold for the full product \(R\). The positive lower is now \(n^{3+\delta-2\theta-12\theta\gamma-o(1)}\) per typical \((p,q,R)\), hence \(n^{5+\delta-\theta-12\theta\gamma-o(1)}\) genuine original records in aggregate. We make no all-axes power-order claim. When \(m\) is held fixed instead of growing, the same §1 parameter choice \(H=X^{c/m}\) already gives a genuine positive power of \(r_i\) **on every axis**, for a fixed exponent decreasing with \(m\).

To prove the growing statement put \(H=\lfloor X^\gamma\rfloor\) in the same pair-color graph of §§3,6. This time the fixed pre-positivity mask costs \(D_0^{-4m}\ge n^{-12\theta\gamma-o(1)}\). The initial unmasked averaging over \(R\), independent choices per local score, and the actual pair-polynomial positive \(pR\)-capture are unchanged. One cannot remove the union of *all* individual bad primes by the one-bank §2 estimate after this polynomial-sized mask loss. Instead use a composite witness for a row with many bad primes.

For the same inherited original set \(A\), let
\[
 \mathcal H_*=\{d\ge2:\text{a score cell modulo }d\text{ in the original }A
              \text{ has size }>n^{1-\sigma_*}\}
\]
with \(0<\sigma_*<\theta\epsilon/16\) fixed. The [original composite hereditary theorem](https://github.com/Su-long-ai/math/blob/main/notes/hereditary-scalar-gcd-pruning.md) gives \(|\mathcal H_*|\le n^{2\sigma_*+o(1)}\) (or \(n^{2\sigma_*+\eta}\) with separately chosen small fixed slack), and a total cost \(Tn^{-\sigma_*\chi/4+o(1)}\) for original octuples containing two vertex-disjoint nonzero opposite-sign chords with a common divisor outside \(\mathcal H_*\). The relevant parameter is a fixed \(\sigma_*\) here, not the subexponential boundary of §2; any \(M^\eta\) in this application can be made smaller than a specified fixed power of \(n\) because \(M\le n^{O(1)}\).

Put \(\ell=\lceil\epsilon m/2\rceil\). Almost every admissible \(R\) has no subproduct of \(\ell\) distinct primes in \(\mathcal H_*\). Indeed, for each given \(d\in\mathcal H_*\) which is such a potential product, its primes already specify a unique \(\ell\)-subset of banks. The probability that random \(R\) contains all of them is at most
\[
 (\min_i|{\cal B}_i|)^{-\ell}\le n^{-\theta\epsilon/2+o(1)}
\]
for the balanced prime banks \({\cal B}_i\). A union bound using the displayed size of \(\mathcal H_*\) suffices. This optional choice of typical \(R\) can be intersected with the initial raw-pair cleanliness event before any p-positivity is used.

Now consider a retained true row with four distinct physical roots after \(pR\mid t\). If a prime \(r_i\) fails the unit \(K\), nonzero \(L\), long-order, or within-row signed-privacy conditions, the two unordered binary residue pairs must be **identical**. For \(K=0\), one opposite raw alias gives a same-score alias, and the complementary opposite cube scores are also equal because \(r_i\mid t\); cubing is bijective at these \(r_i\equiv2\bmod3\), giving the full raw matching. For \(L=0\) use the common nonzero score and ordinary sum to recover the product as before. In the remaining two cases, the graph of §§3,6 excluded distinct vertices of the same chosen color. For each such bad prime there is therefore a matching of both plus roots to both opposite roots, each matched difference divisible by that prime. There are only two fixed matchings of the physical slots. If at least \(\epsilon m\) primes are bad, at least \(\ell\) choose the same matching; their product \(d\) divides **both** actual nonzero opposite score differences on that matching. This triggers the just-stated hereditary theorem, because our chosen \(R\) has no hot subproduct of size \(\ell\). It is an original octuple defect depending on one row, so we may delete that row **before** further Jensen binning. All \((p,R)\) attachments here still have only \(n^{o(1)}\) multiplicity via nonzero \(t\); no \((q,K)\) thinning was used to pay this loss.

Thus choose, for example,
\[
   0<\gamma<\min(1/100,\sigma_*\chi/(200\theta)).
\]
The polynomial saving on marked bad rows is stronger than the \(n^{-12\theta\gamma-o(1)}\) mask loss. Aggregate Markov, or the pointwise lower whose possible \(pR\) size ratio is \(n^{o(1)}\), gives the row-pruned first-stage lower at nearly all \(p,R\). Each surviving row has fewer than \(\epsilon m\) bad primes. Finish §4 with the same \(q,R\) co-bins. This leaves at least \((1-2\epsilon)m\) good prime factors for both rows on every counted octuple and preserves the exact labels on the full \(R\). The remaining global fifth-scale exceptions are negligible since \(\theta<\delta/4\) and \(\gamma\) was chosen small. This supplies genuine power point orders at unboundedly many jointly supersingular primes without asserting how the two high-order points are related inside their common group of size \(r_i+1\).

## 8. Sharp relative-order obstruction with all eight signed slots, native transverse marks, and power local orders

Section 5's elementary fixture lacked signed separation, and its marked points had order two. Here both defects are removed, and one retains independent original \(p,q\) marks as well. **Genuine true-point equality across the two curves at every new supersingular prime is compatible with all these strict local predicates and with geometric nonisogeny of the exact curves.** This is a construction of actual sources of records, not of a fifth-power counterexample.

Start with two rational positive signed rows of exact \(t=0,L=-6,U=-36,K=432\):
\[
 A_0=(1,12;\,9,10),\qquad
 B_0=\left(\frac{27612}{29141},\frac{29141}{2301};
                 \,\frac{80350}{7059},\frac{78171}{9499}\right).
\]
Their eight positive rational magnitudes are distinct. Direct substitution verifies the equal signatures. One way to find the second row is to pin its first root \(x\): then \((y-z)(y-w)=6x\), \((x-z)(x-w)=72/x\) and \((x-z)+(x-w)=x-6-12/x\), so the discriminant is a square precisely when
\[
 W^2=x^4-12x^3+12x^2-144x+144.
\]
At \(x=1\) take the quadratic Taylor approximation to the square root with value one; it is \(-76x-2897(x-1)^2+77\). Subtracting its square leaves \(-288(x-1)^3(29141x-27612)\), producing the other displayed root and hence its three companions.

Let \(D=67053441\) clear the denominators. For integers \(s\gg u>0\) set
\[
 A=D(s A_0+6u),\qquad
 B=D((s+u)\operatorname{swap}(B_0)-6u),
\]
where a scalar added to a row is added to each root, and \(\operatorname{swap}\) exchanges its two sign pairs. For \(s>C u\) with a fixed sufficiently large \(C\), these are eight distinct positive integers. By the cubic translation formula \(t_{\rm new}=t_{\rm old}+3bU_{\rm old}+3b^2L_{\rm old}\), both exact rows have
\[
 t=-648D^3s\,u(s+u),\qquad K_A=432D^4s^4,\qquad K_B=432D^4(s+u)^4 .
\]
In particular \(t\ne0\) and \(K_A\ne K_B\). At any good prime \(r\mid u\) with \(s\equiv1\bmod r\), the literal reductions are \(D A_0\) and \(D\operatorname{swap}(B_0)\); outside a fixed set the eight residues are nonzero and distinct up to sign. At \(r\equiv11\bmod12\) this is true also of all the cube scores by bijectivity of cubing. The reduced moments of the second row are the simultaneous negatives of \(L,U\) of the first one, with the same \(K,t=0\). The formulas in §3 give the **identical** short-model point on both curves. Upon scaling by \((6D)^2,(6D)^3\), this is the constant rational point
\[
 P_*=(16,-80)\quad\text{on}\quad E_*:y^2=x^3+144x .
\]
It is nontorsion: doubling gives \(x([2]P_*)=49/100\), contrary to [Lutz–Nagell, Silverman VIII.7.2](https://www.pdmi.ras.ru/~lowdimma/BSD/Silverman-Arithmetic_of_EC.pdf) if \(P_*\) were torsion. For any fixed \(0<\gamma<1/3\) and \(r\in[X,2X]\), all but \(O(X^{3\gamma}/\log X)\) candidate primes have \(\operatorname{ord}(P_*\bmod r)>r^\gamma\). Indeed \([j]P_*\ne O\) has logarithmic height \(O(j^2)\) on this fixed exact curve, and its reduction can be \(O\) at at most \(O(j^2/\log X)\) good primes in the range (the reduced \(x\)-denominator must be divisible by \(r\)); sum over \(j\le(2X)^\gamma\). Thus arbitrary growing banks of the sizes in §1 are available. The exact points on the two varying curves are also nontorsion whenever at least one such order exceeds the rational torsion bound.

The two exact curves are nevertheless geometrically nonisogenous on the fixed congruences \(s=1,u=6\bmod31\), with \(31\nmid D\). Divide \(t\) by \(D^3\) and \(K\) by \(D^4\) for this check. The reduced \((t,K_A,K_B)=(2,29,3)\), with normalized discriminant terms \(64K^3+t^4\) equal to \(0,8\) respectively. Thus \(j_A\) is nonintegral at 31 and \(j_B\) integral; the same potential-good-reduction argument as §5 excludes geometric isogeny.

Finally we can include both independent old transverse selectors, with the all-eight signed root/score privacy at those selectors too. For \(\nu=u/s\), let \(H(\nu)\) be the primitive integral multiple of \(h/(s^3D^3)\), the actual upper pair score difference of the two displayed rows:
\[
\begin{split}
 H(\nu)={}&79884006950514631667065901\,\nu^3
 +88014214108923458824029201\,\nu^2\\
 &+19556042665393704074766801\,\nu
 -91379957566003522801782760 .
\end{split}
\]
It is irreducible modulo 37 (check its 37 values). Each of the 112 polynomials obtained by a signed difference of two of the eight affine raw forms in \(\nu\), or of their cube forms, has nonzero remainder modulo \(H\) over \(\mathbb F_{37}\), so is coprime to \(H\) in characteristic zero. The same check works for both \(64K^3+t^4\) polynomials at \(s=D=1\). Each coordinate is a nonzero affine form and \(H(0)H(-1)\ne0\). Thus outside a finite set of primes, at any root \(\nu\bmod q\), the eight raw residues and cube scores are nonzero and signed-distinct, \(t\not\equiv0\bmod q\) when \(s\) is a unit, and the two reduced quartic models are good. A nonconstant integral polynomial has infinitely many prime divisors of its values: otherwise take a value \(H(a)\ne0\), the product \(M_0\) of all proposed prime factors, and evaluate \(H(a+k M_0 H(a))/H(a)\equiv1\bmod M_0\) for large integer \(k\), a contradiction. This elementary Schur argument supplies arbitrarily large good roots \(q,\nu\) without an appeal to a distribution theorem for splitting fields.

For such \(q\), choose a distinct \(p\equiv11\bmod12\) comparable to \(q\), put \(n\asymp q\), and choose a product \(R=n^{\theta+o(1)}\) of growingly many primes with the base point's order bound above, all disjoint from \(p,q,31\). Set \(u=c\,pR\) with bounded positive \(c\) making \(u\equiv6\bmod31\). Choose \(s\equiv1\bmod31R\), \(s\equiv u/\nu\bmod q\) and increase it by multiples of \(31Rq\) until \(s>C u\) and \(p\nmid s\). This is possible at height \(O((p+q)R)\) since the allowable step is a unit modulo the distinct \(p\). Now \(pR\mid t,\ q\mid h,\ p\nmid h,\ q\nmid t\); the nonzero \(h\) follows by taking \(C\) large (\(H(0)\ne0\)), and \(R\mid K_A-K_B\ne0\). Every new prime has identical true marked points of power order, full signed privacy of **all eight** roots and scores, and smooth common supersingular reduction. All eight actual roots have height \(n^{1+\theta+o(1)}\), below the critical \(n^2\) scale for fixed \(\theta<1\) (one may pad \(A\) harmlessly to cardinality \(n\) for this fixture). This is not a large-energy construction on an arbitrary \(n\)-point set. It proves that a main-proof argument cannot infer relative short-relation exclusion from those local predicates alone; an additional quantitative restriction on their prevalence in the original corpus is necessary.

The exact arithmetic, 112 polynomial nonalias checks modulo 37, and five growing CRT instances with independent \(p,q\) and up to twelve new primes are checked in [this regression](../experiments/check_support_full_private_supersingular_alias.js).
