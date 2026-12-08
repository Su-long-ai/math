# Polynomial-height uncut integer native matching at its own RMS

**Unrestricted scalar cubic eighth moment OPEN.** This improves the [genuine single-cell RMS obstruction obtained by rational lifting](https://github.com/Su-long-ai/math/blob/15346148d3bce9f0505fd3cf2c5575e104c326eb/notes/support-true-native-matching-rms-countermodel.md): every physical root now has height at most \(p^5\), with no denominator-clearing dilation. It still supplies one cell, not a batch with the hypothetical global \(n^{5+\delta}\) excess. Both the literal \(H',I\) and all unit physical edge counts stay unchanged. In particular, complete density, one true old superlinear \(p\), exact \(S\), privacy, native \(K_1,K_2\), and even polynomial height do not in themselves force any nonprincipal mode above the local physical self-scale by a fixed power.

**Statement.** Take fixed \(0<\alpha<1/2\), \(0<\beta<1\). For all sufficiently large primes \(p\equiv2\pmod3\), there is a positive integer alphabet of cardinality \(n\asymp p^{1/(1+\beta)}\), with all roots at most \(p^5\), and one exact \(S\ne0\bmod p\), native \(K_1,K_2=K_1-S\) both nonzero, whose entire distinct-root fixed-\((S,p,K_1)\) roster has \(m=\lfloor p^\alpha\rfloor\) rows. All \(m(m-1)\) offdiagonal pairs are fully private with true nonzero \(p\mid t\) and literal \(H',I\) live. For all nonprincipal \(\chi\bmod p\) and all \(\xi\),
\[
        \|A_{\xi,\chi}\|_{\rm op}\le p^{o(1)}\sqrt m,\qquad
        \|A_{\xi,\chi}\|_{S_4}^{4}\le p^{o(1)}m^3.
\]
Here \(A_{\xi,\chi}(E,F)=e_p(\xi H'(E,F))\chi(I(E,F))\) on all different physical rows, and zero at self. The physical self trace is \(m(m-1)(2m-3)\) while principal Mellin has \(\|A_{\xi,1}\|_{\rm op}=m-1\). Thus \(\xi\ne0\) with \(\chi=1\) is not a nonprincipal mode after the exact head–tail unary gauge: it is the principal matrix with the two actual gauges reinserted. There is no transverse prime or artificial edge distribution.

## 1. A congruence E8 estimate on the full interval

Let \(B\ge p^3\) be an integer, \(H=\lfloor (B-1)/p\rfloor\), and
\[
  V(\theta)=\sum_{\substack{1\le x,y\le B\\x\equiv y\pmod p}}
                 e\!\left(\theta\frac{x^3-y^3}{p}\right)
        =B+2\operatorname{Re} W(\theta),\qquad
  W(\theta)=\sum_{h=1}^{H}\sum_{x=1}^{B-ph}
                 e\!\left(\theta(3h x^2+3p h^2x+p^2h^3)\right).
\]
For \(\epsilon=(1,-1,-1,1)\), \(Q(z)=\sum_i\epsilon_i z_i^3\), and a residue vector \(b\in\mathbb F_p^4\), write \(N_{b,S}=\#\{z\in[1,B]^4:z\equiv b,\ Q(z)=S\}\). Orthogonality, and the even real \(V\) from both signs of all actual differences, give
\[
             \sum_{b,S}N_{b,S}^2=\int_0^1V(\theta)^4\,d\theta
                         \ \ll B^{o(1)}\,B^5/p^3 .                    \tag{2}
\]
The nontrivial gain in (2) is relative to applying an unrestricted E8 estimate to each individual progression. It uses the common raw residue *of each corresponding pair* and quadratic sums, not an asymptotic formula for four or eight cubes in prescribed progressions.

Here are full details. Denote by \(L=B^{o(1)}\) bounds formed from a fixed number of powers of \(\log B\) and the maximum divisor function on nonzero integers of size \(B^{O(1)}\); their constants are absolute. A nonzero integer \(p d\) given as \(x^3-y^3\) permits a bounded number of \((x,y)\) for each divisor \(x-y\), since substitution gives a quadratic with nonzero leading coefficient. Hence
\[
                    \int_0^1 |V-B|^2\ll L BH .
\]
Subtracting \(B\) here is necessary: the diagonal alone would lose a whole \(p\).

Dirichlet approximation gives relatively prime \(a,q\) with \(q\le HB\) and \(\theta=a/q+\gamma\) modulo one, \(|\gamma|\le (qHB)^{-1}\). If \(q\ge B\), Cauchy in \(h\) and one quadratic differencing in the inner \(x\) sum give
\[
 |W|^2\ll H^2 B+
          H\sum_{d\le HB}\tau(d)\min(B,\|6\theta d\|^{-1})
       \ll L H^2 B .                                                   \tag{3}
\]
Indeed the rational \(6a/q\) has reduced denominator \(q_0\ge q/6\). Inside blocks of length \(\max(1,\lfloor q_0/100\rfloor)\) consecutive \(d\)'s, the fractional parts of \(6\theta d\) have spacing \(\gg q_0^{-1}\) (compare two indices and use \(|6\gamma|\le6/(qHB)\)). The sum per such block is \(O(B+q_0\log(2q_0))\), including the one potentially very small fractional part. There are \(O(1+HB/q_0)\) blocks, and \(B/6\le q_0\le HB\). This proves (3) with the stated divisor cost.

If \(q<B\), expand the rational part of each inner quadratic sum by the exact Fourier transform modulo \(q\). Its complete quadratic Gauss coefficient before division by \(q\) has modulus \(\le \sqrt{q\,\gcd(q,6h)}\). This elementary bound follows by squaring the Gauss sum and summing first over the translated quadratic variable: only translations \(j\) with \(q\mid 6h j\) remain. Use symmetric representatives \(|\ell|\le q/2\) for the Fourier variable. In each resulting archimedean sum the derivative from \(\gamma\) shifts \(\ell/q\) by at most \(9/q\). For \(|\ell|>20\), monotonicity and the first derivative bound give \(O(q/|\ell|)\), including representatives near either endpoint \(\pm q/2\) since their distance from the nearest integer has the same lower bound up to a constant. For \(|\ell|\le20\), the quadratic second derivative bound and the trivial \(B\) give
\[
         O\!\left(B(1+|\gamma|h B^2)^{-1/2}\right).
\]
In the nontrivial range the usual term \(B\sqrt{|\gamma|h}\) is dominated by \((|\gamma|h)^{-1/2}\) because \(|\gamma|hB\le1/q\); \(\gamma=0\) just uses \(B\). The first and second derivative bounds used here are the ordinary one-dimensional exponential-sum tests. Summing in \(h\) and using \(\gcd(q,6h)\le6\gcd(q,h)\) yields
\[
 |W|\ll L H\sqrt B
           +L\frac{BH}{\sqrt q}(1+|\gamma|HB^2)^{-1/2}.                 \tag{4}
\]
For example, the \(h\)-sum with \(\sqrt{\gcd(q,h)}\) and monotone weight \((1+a h)^{-1/2}\) is at most
\(\sum_{d\mid q}\sqrt d\int_0^{H/d}(1+a d t)^{-1/2}\,dt
\ll L H(1+aH)^{-1/2}\).
The contribution of \(|\ell|>20\) summed in \(h\) is \(\ll L H\sqrt q\le L H\sqrt B\). This justifies (4) throughout the stated Dirichlet range, not only on narrower central arcs.

On \(|V-B|\) bounded by a constant times the first term of (4), integrate its fourth power by its **actual second moment** above. This includes (3). On the remainder it is bounded by a constant times the second term in (4) for a Dirichlet approximation with \(q<B\); sum this fourth power over all such arcs (extend the \(\gamma\)-integral to \(\mathbb R\)). The latter bound is
\[
 \ll L (BH)^4\sum_{q<B}\frac{\varphi(q)}{q^2}
                  \int_{\mathbb R}(1+|\gamma|H B^2)^{-2}\,d\gamma
       \ll L B^2 H^3.
\]
The former bound is also \(\ll L H^2 B\cdot BH=L B^2H^3\). Finally \(B^4\ll B^5/p^3\) by \(B\ge p^3\). This proves (2). The argument works for arbitrary primes in the estimate itself; inertness is used only below.

## 2. Uncut polynomial-height integer realization

Now set \(B=p^5\). Among all \(B^4\) exact true tuples remove those for which some native raw slot is zero, two native slots agree up to sign, or \(S K_1 K_2(K_1+K_2)=0\bmod p\), with \(K_i\) the two actual corresponding binary chord scores. Volume lost is \(O(B^4/p)\). Each bad raw condition has this density by counting residue vectors. For the score conditions, cubing is a permutation, so each is a nontrivial linear equation in the four cube residues. In each surviving \((b,S)\), require \(N_{b,S}\ge B/(p^3 L)\) for a suitably growing subpower \(L\). There are \(O(B^3p^3)\) potentially nonempty \((b,S)\), since \(S\) has length \(O(B^3)\) and is prescribed modulo \(p\) by \(b\). This threshold loses \(O(B^4/L)\) tuples. Cauchy and (2) leave at least \(B^3p^3/L\) occupied high-lift labels, with \(L\) increased by a subpower factor if necessary. Group by exact \(S\) and native \(K_1\), at most \(O(B^3p)\) groups. One such group therefore has \(\mathcal V\) of at least \(p^2/L\) native rows, all realizable with these many positive integer lifts at the **same exact** \(S\).

Use the complete private \(O(p^{3/2})\) Gram from [the original head–tail estimate](https://github.com/Su-long-ai/math/blob/587fd5710b85eef59e244d8774ab5a8371e16a2c/notes/support-head-tail-literal-I-high-order-gram.md#2-one-unconditional-private-kummer-divisor). Apply the same one-roster splitting and Chernoff proof as in [the initial obstruction, §1](https://github.com/Su-long-ai/math/blob/15346148d3bce9f0505fd3cf2c5575e104c326eb/notes/support-true-native-matching-rms-countermodel.md#1-sample-one-square-not-independent-planted-shores). At this slightly smaller palette density the normalized target column covariance is \(O(L)\), because the full sum still has norm \(O(p^2+m p^{3/2})\), and covariance restriction is PSD. For fixed red subset the summed covariance is \(O(Lm)\) and each rank-one norm is at most \(m\); choose threshold \(C L m\log p\) in the same Chernoff union bound. All failure probabilities for genuine nonzero factors and raw collisions are now \(O(Lm^2/p)=o(1)\). Thus a single native sample works for all \(\chi\ne1\) with operator norm \(p^{o(1)}\sqrt m\).

Require also that the only **ordered pairs of palette root slots** with cube-difference \(K_1\) or \(K_2\bmod p\) are the sampled upper and lower chords in their designated orientation. This extra event also fails with probability \(O(Lm^2/p)\): for slots in different rows, fix one row and then prescribe one coordinate of the other in the full product, leaving at most \(O(p)\) states. For cross chords of the same row, each of the two relevant coordinates varies independently on its own factor and has bounded fibres, so prescribing their cube difference again leaves \(O(p)\) states. The two within-chord reversals cannot be accidental hits because \(K_1 K_2(K_1+K_2)\ne0\) and \(p>2\). The same conditional-red argument still works: in bounding the chosen sample expectation, majorize the total good event by the red-only privacy event instead of conditioning blue on any of these extra pairwise events.

For each sampled state choose a physical integer representative with upper exact score different from those previously chosen. A previously used exact score allows at most \(B^{o(1)}\) reps: both binary chord scores are then nonzero prescribed integers (their residues are units) and each is divisor-bounded. Multiplying by \(m\) is smaller than the lower lift bound \(B/(p^3 L)\). Consequently all selected roots have polynomial height and all actual offdiagonal \(t\)'s are nonzero multiples of \(p\). There can be no unseen exact \(S\)-row in the alphabet: its ordered upper and lower native chord pairs must both be designated pairs; if they come from different sampled rows the upper exact score of one would have to equal the upper exact score of the other. Keeping the full true cell, the actual \(I,H'\) agree modulo \(p\) with the constructed sample and no phase or weight is changed. This yields the stated operator and trace bounds as before by \(e_p(\xi H')\) being two unary gauges and the Frobenius square being \(m(m-1)\).

To set the superlinear scale, add \(n-4m\) new roots in \([1,p]\) with fresh signed native residues and whose new ordered cube-differences with all old or already added roots never equal \(K_1\) or \(K_2\). Each existing root excludes only \(O(1)\) modular choices via the cube permutation, and \(n=o(p)\). Thus padding remains polynomial height, with no new cell rows. Optionally choose two consecutive fresh residues first: each previous root excludes \(O(1)\) choices for either member, and the mutual differences \((z+1)^3-z^3\) and their negatives forbid only \(O(1)\) further \(z\), as does \(z=-(z+1)\bmod p\). This gives primitive ambient gcd one. It is not a promise of simultaneous primitive gcd for all prescribed pairs of hidden roots.

## 3. What is and is not obstructed

This rules out the same full local implication as the first countermodel, **now even under polynomial height and superlinear \(p\asymp n^{1+\beta}\)**. It does not satisfy a global hypothesis of eighth-moment excess and does not address a lower requiring information spread across many true layers. The true cell has only \(m(m-1)\) edges; no new estimate for the surrounding true stock is claimed. \(\chi=1\) is entirely principal after the exact gauge, and an artificially introduced edge mask or test that follows each edge is not bounded by the stated operator estimate.

[Readback regression](../experiments/check_support_polynomial_height_native_rms.js) is independent of rational lifting: at \(p=251\), exact \(S=1196559\), \(K_1=73,K_2=31\), it finds six genuinely positive integer rows in a primitive 40-root alphabet of maximum 703 after native padding. It enumerates the entire exact cell, all 30 nonzero native lags and all 249 nonprincipal characters (max fourth trace \(434.586\), physical self \(270\)). It also verifies the exact marked Fourier moment identity independently on a short interval. Neither finite test is a substitute for the asymptotic argument.
