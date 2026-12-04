# First-order dual gap aliases are sparse, and the original additive word has three distinct large poles

We strengthen the original [tangency-graph removal at 2a5a3321](https://github.com/Su-long-ai/math/blob/2a5a3321cbef641fc8cca9d84fdc34a562b3cd67/notes/original-gap-tangent-neighbour-inverse-sieve.md): no squared matching-product contact, derivative condition or additive integrality is needed. We use its true graph-sampling argument with the prior [exact gap-curve receiver at 83f908ae](https://github.com/Su-long-ai/math/blob/83f908ae43ad94752c46d67b4ea2584b24c4eb5c/notes/support-weighted-native-gap-inverse-and-full-crt.md) and a degree-uniform high-degree curve count. Then a real re-pair of the original eight roots supplies **distinct** own ordinary primes and three simultaneous denominator factors of the exact additive checkerboard. No conclusion about a multiplicative lower, or the unrestricted cubic eighth bound, is asserted.

Use actual directed chords in a strict injective one-sign sector of the fixed integral depressed cubic \(f(z)=z^3+\kappa z\), \(M\le n^C\), and \(L=M^{o(1)}\), allowing fixed powers of L to increase. Original weights below are unweighted positive record counts up to true divisor labels, as in the linked sources.

## 1. Uniform first-order graph estimate

Fix a nonzero exact level t, optionally a fixed shared mark \(\ell\mid t\). Let the two-gap projection of a genuine (possibly divisor-tagged) row \(E=(e,i)\) be \((j,k)\), where \(g(e)-g(i)=t\). Restrict to nonzero chord gaps and nonresonant rows; specifically the zero right side of
\[
       3j B_e^2-3k B_i^2
           =4t-j^3+k^3-4\kappa(j-k)
\]
is deleted, with \(B_e,B_i\) the two midpoint sums. At most \(Ln\) rows on a fixed t are deleted: the zero case has \(j-k\ne0,\ j-k\mid4t\), and each such defect fixes \(jk\) and then at most two ordered gap pairs. For each choose one real upper head, then its mate by the gap, and the complementary exact score at divisor cost. Off this branch, every true gap pair has at most L actual rows, by the nonzero binary quadratic norm; the tags attach to nonzero true integers. Always \(U\le Ln^2\) for the roster size U, by choosing one whole true chord and then its fixed opposite nonzero score.

The edge condition is only this: \(E=(j,k)\) and \(F=(r,s)\) have \(j-r\ne0\) as integers, and some prime \(q\asymp X\), \(X\ge n^{1+\theta}\) for fixed \(\theta>0\), for which
\[
                       j\equiv r,\quad k\equiv s\pmod q.        \tag{A}
\]
All eight roots are ambient raw-isolated at their witnessing q (signed isolation is more than enough). No condition is put on \(v_q(jk-rs)\); even \(k=s\) as integers may be allowed. The total number of edges on these real two shores, summed over the actual names q, is
\[
                          \ll L U^{3/2}\sqrt n .               \tag{B}
\]

Choose one witnessed q per unordered pair, consistently in its two directions. Since q divides the nonzero polynomial-height integer \(j-r\) and is larger than n, the bounded number of choices costs \(O_C(1)\). For a fixed actual vertex and its specified q, there are at most \(T_0=Ln\) neighbors: choose the opposite upper head; its gap residue is prescribed, and its q-isolated raw mate is then found at most once in the full A. The exact true t fixes the other chord score and leaves only L physical lifts/marks. This is a roster capacity, not a count of solutions in a full ambient lattice.

Write \(\rho U^2\) for the oriented edges. If \(\rho^2 U\ll Ln\), (B) already holds. Otherwise use \(m=\lceil A_C/\rho^2\rceil\) actual vertices sampled independently with replacement, \(A_C\) a sufficiently large fixed constant. An elite vertex has degree \(d_v\ge\rho U/2\); such vertices carry at least half of all edge ends. Its number of sampled neighbors has mean \(m d_v/U\). The expected number of coincident-prime sample pairs is at most
\[
 \frac{m^2}{2U^2}\sum_q d_{v,q}^2
      \ \le\ \frac{m T_0}{2U}\,\frac{m d_v}{U}.
\]
In the large-density case \(mT_0/U\) can be made as small a fixed constant as needed. Binomial concentration and Markov then give probability bounded below that v sees \(\gg m\rho\) distinct witnessing names. Average with weight \(d_v\); a single actual sample gives such vertices carrying \(\gg \rho U^2\) edge ends, and therefore at least \(\gg\rho U\) actual vertices.

A nonzero integer polynomial P of degree \(d=O_C(\sqrt m)=O_C(1/\rho)\) vanishes at the sampled true gap pairs, with coefficient height \((3M)^{O(d)}\). Explicitly, choose at least \(2m\) and \(O(m)\) monomials in degree d, and pigeonhole coefficient boxes to prescribe identical integer evaluations at the m points. Each evaluation is bounded by \((3M)^{O(d)}\). For each good elite, every one of its distinct sampled prime names divides the **same integer** \(P(j,k)\), by (A). Since \(m\rho/d\gg\sqrt {A_C}\) and \(\log M\le C\log n\), their product exceeds its possible nonzero magnitude when \(A_C\) is large enough. This is exactly graph sampling, not an assertion that an arbitrary row sees a positive fraction of all primes.

## 2. The sample polynomial cannot contain that many true row points

Fix an integer cutoff \(D_0>4C\). By [Binyamini–Cluckers–Novikov, arXiv:2302.04209, Theorem 2 (27)](https://arxiv.org/pdf/2302.04209#page=7), every integral affine plane curve of degree \(d_i\) has \(O(d_i^2 (2M)^{1/d_i}(\log(3M))^\kappa)\) integer points in the gap box, with coefficient-independent constants. For the irreducible rational factors of P of degree \(>D_0\), sum \(d_i^2\) to at most \(d^2\) and use the L true row lifts per gap pair. This gives at most \(L n^{1/4}/\rho^2\) true rows. Under \(\rho^2 U\gg Ln\) and \(U\le Ln^2\) this is \(o(\rho U)\): the ratio is bounded by \(L n^{1/4}/(\rho^3 U)\le L^{O(1)}n^{-1/4}\). The theorem applies to integral affine curves over \(\mathbb Q\), including irreducible rational factors not geometrically integral; or their rational points can be paid directly by Bézout of conjugate factors.

Every remaining degree-\(\le D_0\) irreducible \(\Gamma\) supports at most \(Ln\) true rows, by the fixed-level gap-curve receiver. Here are its exact reasons, including coefficient heights. If it has only \(O_{D_0}(1)\) actual gap points this follows from the nonresonant cap. Otherwise it is geometrically irreducible (rational points of a nongeometric rational curve lie in intersections of conjugate components), and more than \(d_\Gamma^2\) distinct true points determine its defining degree-\(d_\Gamma\) coefficient vector uniquely up to scale by Bézout. Linear-algebra interpolation at these polynomial-height integer points gives primitive coefficients of height \(M^{O_{D_0}(1)}\). If \(\Gamma\) is a horizontal or vertical line, fixing one exact chord gap leaves at most n true heads and L companion lifts. Otherwise \(V(J)=\Gamma(J,0)\) is nonzero (the excluded zero-gap factor is immaterial). For each fixed actual upper head x, let
\[
 G_x(J)=f(x)-f(x-J)-t .
\]
A true row satisfies \(k\mid G_x(j)\) and \(k\mid V(j)\), by the score identity and \(\Gamma(j,k)=0\). Except for \(O_{D_0}(1)\) whole x values, \({\rm Res}_J(G_x,V)\ne0\): every root \(J_0\ne0\) of V makes \(G_x(J_0)\) a genuine quadratic in x, and \(G_x(0)=-t\). The integer resultant attaches k to a known nonzero polynomial-height integer at this x. For each such k, \(\Gamma(J,k)\) is a nonzero bounded-degree polynomial (or a separately handled horizontal curve), so j, the upper mate, and then the actual lower chord lifts, have only L possibilities. For the exceptional finitely many heads use n possible upper mates and binary score lifts. This proves the uniform \(Ln\) per low-degree factor.

Thus all low factors together contain \(\ll dLn\ll Ln/\rho\) true vertices, contradicting their required \(\gg\rho U\) under the large-density assumption with a sufficiently large constant. This proves (B) at arbitrary polynomial height. There was no product tangency, and there is no assertion that a fixed row has few partners when both true coordinates are not attached.

## 3. An honest re-pair pays all equal own ordinary primes

Use the actual positive [two-own-ordinary-prime source](https://github.com/Su-long-ai/math/blob/fbecf8164130ebea01ffd37331a7fb9a8231a23d/notes/original-both-ordinary-marks-and-shared-cubic-axis.md), tracking a band and dyad carrying \(T/L\), where \(T=\int|\sum_{x\in A} e(\alpha f(x))|^8d\alpha\) is the full actual original count. This can be achieved by taking a maximal amplitude band and a maximal retained roster-size dyad (a collection of levels, not one chosen t), losing only subpower factors. We use real nonzero \(m_E=j-k,m_F=r-s\) and primes \(p_E\mid m_E,\ p_F\mid m_F\), with each true row ambient signed-isolated at its own prime. When \(p_E=p_F=p\), **all eight roots** are ambient-isolated at p.

Re-pair the same actual chords as \((e,c)\) and \((i,d)\) at exact horizontal level \(\Delta=g(e)-g(c)=g(i)-g(d)\). Their gap points are \((j,r)\) and \((k,s)\), satisfying (A) at p, and \(j-k\ne0\) ensures divisor attachment. At \(\Delta=0\) two exact nonzero binary score equalities give \(Ln^4\) atoms. The resonant rows of this **new** level, not just those of t, cost at most \(Ln\) per \(\Delta\). If \(U_\Delta\) denotes the full actual row population in this re-pair, summing their contribution to eight atoms costs at most \(Ln\sum_\Delta U_\Delta\le Ln^5\). Apply (B) to all other recut rows. Since \(\sum_\Delta U_\Delta\le n^4\) and \(\sum_\Delta U_\Delta^2\le T\), Cauchy gives
\[
 \sum_\Delta L\sqrt n\,U_\Delta^{3/2} \ \le\ L n^{5/2}\sqrt T .
\]
All previously selected nonzero labels may be attached afterwards, at L cost; free labels at exact equalities must have been separately removed. This is \(o(T/L)\) on fixed excess \(T\ge n^{5+\delta-o(1)}\). Consequently both original own **ordinary** large primes can be required different while keeping the full original positive exponent. This does not identify either prime with an own curvature prime of a separately sourced multiplicative word.

## 4. Three different poles of the *same* original additive word

The actual additive checkerboard of the [pole-split source](https://github.com/Su-long-ai/math/blob/4274097de0cd3c1d445f2112aa7b50444ea34853/notes/original-two-phase-poles-or-square-matching-product.md) is
\[
 {\mathfrak H}=\Delta\left(\frac r{j-r}+\frac k{k-s}\right)
                    +t\left(\frac k{k-j}+\frac r{s-r}\right).
\]
On the original **ordinary** source take banks \(p_E,p_F\asymp P=n^{1+\beta}\), optional shared \(\ell\asymp n^\sigma\mid t\), with \(2\beta<\delta,\ \beta+\sigma<\delta\). Insert two physical protections.

1. Before the first positive Fourier extraction, add the per-chord ordinary-gap rival cap at p from [b2cad8f1](https://github.com/Su-long-ai/math/blob/b2cad8f1459be8802d365cf55e49dae4fab8c7f0/notes/support-mixed-ordinary-cubic-ambient-lookup.md): at most \(Ln^2/P\) ambient chords with a different actual gap but the same p-residue, by the nonzero-difference divisor sum and Markov. Including the exact-equal-gap family costs at most another n. Thus after complete pairing, each real first row with own p has at most \(Ln\) bad companions where p divides a horizontal gap difference (one of its mate chords comes from that physical roster, then true t reads the other), at total \(Ln^5\) over all first rows and divisor tags. No ambient p-clean condition on the other row is silently added.
2. On each honest \((\ell,t)\) row reservoir before its square/co-binning, randomly colour the entire large ordinary prime bank red/blue. Retain a row if its own p is red and every **other** bank divisor of its nonzero m is blue. Its probability is uniformly bounded below, since only \(O_C(1)\) such superlinear prime divisors exist. Jensen on the row-count squares gives a single colouring with full-exponent mass, and subsequently a different red own p cannot divide the other row's ordinary defect. This is not deletion of an arbitrary previously paired edge mask.

On a surviving true hard dyad add a disjoint superlinear q bank \(X=n^{1+\theta}\), \(0<\theta<\delta\), with q screened on each row for ambient signed raw/score isolation and \(q\nmid (j-k)t\). Co-bin in \(j\bmod q\) and sum the actual bank as in 4274097. The free-name exact \(j=r\) diagonal is \(LXn^4\) globally, by the exact fixed-Δ zero-ordinary foliation. After this deletion all marks attach, so the preceding horizontal p-protection cuts, same-p deletion, and the new simultaneous first-order alias estimate (B) can all be applied at their true weights. The last deletes **all \(q\mid k-s\)**, not merely the former integral subcase. Thus the true underlying ordinary-source pairs still have full exponent.

At \(p_E\), the only term with a possible denominator factor p is \(t k/(k-j)\): the other vertical term is integral by red/blue separation, and the horizontal denominators are units by the true rival cuts. Its numerator is a unit by own signed isolation and the same-gap formula \(t\equiv3(x-y)(x-u)(y+u)\pmod {p_E}\) for \(e=(x,y),i=(u,v)\). At \(p_F\) the symmetric \(t r/(s-r)\) is the uniquely nonintegral term. At q the only term with a q denominator is \(\Delta r/(j-r)\): j,r units and matched gaps make \(\Delta\) a unit, since equal scores plus equal raw gaps would give the same two roots or the signed reflection, excluded in the true q dictionary. The other horizontal denominator \(k-s\) is a unit by (B). Hence
\[
                 p_Ep_Fq\mid\operatorname{den}({\mathfrak H})
\]
with three distinct genuinely present superlinear primes on the same original eight integer roots. This is an **additive** conclusion, not the assertion that the separately proved curvature V-denominator support is present at these ordinary primes. At q the exact pole depth is \(w=v_q(j-r)\), and for \(a=(j-r)/q^w\) the normalized residue is \(q^w{\mathfrak H}\equiv\Delta r/a\bmod q\). When \(q^2>\max|j-r|\) (in particular in the critical-height regime), \(w=1\).

[Regression](../experiments/support-first-order-gap-alias-and-three-additive-poles.js) checks a real eight-root **first-order** simultaneous alias with \(q^2\nmid jk-rs\), and a different real fully isolated original eight-root record with three distinct true poles of the very same literal additive rational value. It tests the exact arithmetic admissions; the asymptotic removal is the graph argument above. The global missing step is still a signed transfer or precise accounting of the actual labels, not the existence of poles.
