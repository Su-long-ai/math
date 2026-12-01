# Broad actual cubic sets from independently placed ordinary clusters

This uses the tightened actual anchor estimate in fixed-level-typical-centers (B), not a generic bound for a prescribed set of placements. Fix in advance a fixed integral cubic \(P(x)=ax^3+bx^2+cx+e\), \(a\ne0\), integer pattern sets \(B_i\subset[0,H]\), sizes \(b_i\ge1\), \(n=\sum_i b_i\), and \(b_*=\max_i b_i\). Set \(X\asymp n^2\). Choose the center vector **uniformly over the feasible hard-core family** \(\mathcal S\) of integer centers \(C_i\in[X,2X]\) where
\[
             |C_i-C_j|>C_P(H+1)\quad(i\ne j).
\]
Here \(C_P\) is a fixed sufficiently large constant. Take \(H\ll n^{3/2}\) and \(K(H+1)\le c_P X\) with a fixed sufficiently small constant for the K patterns. We neither assume independence after conditioning nor require the full separation event to have positive proportion in the unrestricted product. The sets \(C_i+B_i\) are then disjoint sets of actual positive integer roots. The resulting union A satisfies
\[
  \mathbb E_{\mathcal S} E_8(P(A))
   \ll_{P,\eta} X^\eta \left[
         n^4\!\left(1+\frac{b_*^2}{X}\left(1+\frac{H^2}{X}\right)\right)
         + X^{-5/3}(n^3 b_*^5+n^4 b_*^3)\right].                  \tag{*}
\]
A slightly simpler proof gives \(X^{-5/3} n^4b_*^4\) in place of the last expression. Both reach the actual \(X^\eta n^5\) eighth scale on this whole placement family in mean, and by Markov with power-small exceptional fraction at any given fixed power loss. Both allow arbitrary index patterns inside each cluster, no fourth-fold scalar score window separation, and no simultaneous claim over the patterns or over adversarially chosen centers.

For example \(K\asymp n^{1/2}\), \(H\asymp n^{3/2}\) with adequately small fixed constants, and balanced sizes \(b_i\asymp n/K\), give the diagonal mean \(O(X^\eta n^4)\). Short intervals of length O(H) cannot contain a fixed proportion of the roots: they meet O(1) clusters, of size only \(O(n/K)\). This is a genuinely broad positive placement example, not a deduction about generic broad inputs.

## 0. Hard-core counting without division by the global separation probability

Given any choice of coordinates from a feasible vector, at each step of extending it the already chosen centers exclude at most \(K(2C_P(H+1)+1)\) integer positions for an additional coordinate. This is at most a fixed small fraction of X. In particular \(\mathcal S\) is nonempty by greedy placement. Fix all other centers and allow any supplied r coordinates to vary. Their feasible set has at least \((cX)^r\) choices by a sequential greedy count, and the conditional distribution on that set is uniform. Any fibre with at most \(Q\) ordered r-tuples therefore has conditional probability \(O_r(Q/X^r)\), without division by the unrestricted probability of \(\mathcal S\). The same one-coordinate bound holds when conditioning on only some of the other coordinates, by the tower rule. Applying it successively gives pointwise joint density \(O_r(X^{-r})\) for any r-coordinate marginal. Only bounded r is needed (r≤6 in the proof below); an exponentially small unrestricted separation probability thus causes no loss.

## 1. Occupancy labels and nonzero balance

Use the actual expansion of the fourth power of \(\sum_{x\in A}e(\alpha P(x))\) against its conjugate. In a chosen ordered eight-tuple of cluster/within-cluster slots, let \(r_i\) be the number of all occurrences in cluster i and \(m_i\) its signed count, positive minus negative. Define \(h_i,k_i,\ell_i\) as its signed moments of actual indices. The scalar equation is
\[
 \sum_i F_i(C_i)=0,\qquad F_i(T)=\sum_{j\ \mathrm{in\ its\ slots}}\epsilon_j P(T+j).
\]
When \(m_i\ne0\), leading coefficient is \(a m_i\) and next coefficient is \(3a h_i+b m_i\). When \(m_i=0,h_i\ne0\), the degree is exactly two. Call these two cases nonlinear; constant or linear cluster terms are permitted elsewhere. On \(\mathcal S\) all counts are genuine original root counts. We estimate the expectation of every chosen actual tuple in the hard-core measure by pinning the requisite other centers as in section 0.

If the m's are not all zero, \(\sum_i m_i=0\) forces opposite nonzero labels. In fact there must be at least three nonzero labels in any admitted collision. Otherwise the two labels are \(m,-m\) and the scalar equation forces
\[
       a m(C_i^3-C_j^3)=O_P((H+1)X^2).
\]
This follows by replacing each of the eight actual terms \(\pm P(C_i+j)\) by its macro leading term \(\pm a C_i^3\), with a per-term error \(O_P((H+1)X^2)\). The real cubic derivative on \([X,2X]\) is \(\gg X^2\), and \(|m|\ge1\), so the centres would be \(O_P(H+1)\) apart, excluded by \(\mathcal S\).

Pick two oppositely unbalanced clusters of one such fixed tuple, and pin all other centers. The remaining equation in two free centers has cubic leading form \(a m_i U^3+a m_j V^3\), both coefficients nonzero. A rational line factor cannot be vertical or horizontal and has slope \(s\) with \(s^3=-m_i/m_j\). Since \(1\le |m_i|,|m_j|\le4\) and the ratio is positive, the only rational cube possibility is \(s=1,\ m_i=-m_j\). Its intercept is \(O(H)\) by comparing quadratic coefficients, hence all its points are excluded by \(\mathcal S\). Nor does its residual conic obstruct the argument: shift each univariate cubic to remove its own quadratic term, with shifts \(O_P(H+1)\). The line is then \(V=U\) in shifted variables, by comparing quadratic terms again, and this forces cancellation of linear and constant terms along that line. The residual factor is
\[
              a m_i (U^2+UV+V^2)+\nu,
               \qquad |\nu|\ll_P 1+H^2 .
\]
In our positive macroscale \(U,V\asymp X\), this does not vanish for sufficiently large n since \(H=o(X)\) under the hypothesis. Equivalently, without that last sign estimate the residual conic is a fixed definite binary norm, with subpower possibilities after clearing the bounded denominators in the two shifts. A factor not defined over Q has only boundedly many Q-points (intersect with a distinct algebraic Galois conjugate, Bézout). If there is a degree-two factor defined over Q, its complementary degree-one factor is also rational, already treated. Thus the only remaining positive-dimensional case is an absolutely irreducible cubic. The uniform integral-point theorem [Bombieri–Pila, *The Number of Integral Points on Arcs and Ovals*, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf), gives \(O_\eta(X^{1/3+\eta})\) in a square of side O(X), uniformly in the cubic coefficients. The conditional feasible two-coordinate fibre has cardinality \(\gg X^2\) by section 0, so this one true unbalanced tuple has probability \(O(X^{-5/3+\eta})\) in the hard-core measure.

## 2. Two frequent configurations with the stronger independent saving

If one tuple has two singleton clusters (each occurs in exactly one slot), pin all other centers. The remaining equation is \(P(C_i+t_i)\pm P(C_j+t_j)=d\) with known d. On the positive branch and the separation event a same-sign sum is nonzero, and a difference cannot vanish since the two actual roots cannot be equal and P is strictly monotone there. The usual binary cubic divisor bound solves this at subpower cost. For the sum one may depress a fixed general cubic by an injective affine coordinate change, preserving polynomial heights; the shifted positive ordinary sum divides the resulting nonzero score and fixing it gives a quadratic. For the difference no depression is needed: the nonzero gap divides the exact score, then one endpoint satisfies a genuine quadratic. Thus these tuples have probability \(O(X^{-2+\eta})\) and their total contributes \(O(X^\eta n^8/X^2)=O(X^\eta n^4)\).

Similarly, with four nonlinear center polynomials, pin all other centers. For each of the four chosen polynomials f, the \([X,2X]\) exponential sum in f has fourth moment \(O_\eta(X^{2+\eta})\): each nonzero difference has divisor-many actual integer representations by the nonzero gap and degree-one or degree-two completion, uniform for polynomial-height coefficients. The zero difference count is \(O(X)\) even without monotonicity, since each f-value has at most three preimages. Fourier expansion followed by Hölder gives at most \(O_\eta(X^{2+\eta})\) solution quadruples for the pinned target. Hence these tuples also have probability \(O(X^{-2+\eta})\).

Now count unbalanced tuples not yet paid by those two savings. They have at most one singleton, at most three nonlinear clusters, and (by the near-center exclusion) exactly three unbalanced clusters. They use at most four occupied clusters, since eight slots with at most one singleton cannot populate five. With three occupied clusters, the number of underlying tuples is \(O(n^3 b_*^5)\): for each partition of the eight role slots into three sets, \(\sum_i b_i^r\le n b_*^{r-1}\) bounds assignments of each set of size r (allowing duplicate assignments in this upper). With four occupied clusters and no singleton the sizes are (2,2,2,2). Its signed counts are −2,0,2 and cannot have exactly three nonzero ones summing to zero. With one singleton the sizes are (1,2,2,3). Its balanced cluster must be one 2-slot group; because this cluster must also be non-nonlinear, its signed first moment is zero. Thus those opposite roles have exactly the same actual index, losing one factor of its size. This leaves at most \(O(n^4b_*^3)\) tuples. Pay both remaining classes by the \(X^{-5/3+\eta}\) two-center bound from section 1. If no such refinements are needed, all at-most-one-singleton tuples have \(O(n^4b_*^4)\) size directly.

## 3. Occupancy-balanced term: no loss in the number of clusters

For all m's zero, exactly \(s_i\) roles of each sign belong to cluster i, with \(\sum s_i=4\). For unweighted local sum \(S_{i,C_i}\) the contribution of such an allocation is an integral of \(\prod_i |S_{i,C_i}|^{2s_i}\), nonnegative for each placement and depending on at most four centers. Section 0's four-coordinate marginal bound therefore majorizes its hard-core expectation by a constant times its full-product expectation. Hölder on the full product of the center probability space and the circle gives
\[
       \mathbb E\int\prod_i|S_{i,C_i}|^{2s_i}
         \le \prod_i(\mathbb E E_8(C_i+B_i))^{s_i/4}.
\]
The preceding true-anchor bound, summed over \(b_i^4\) nonzero-resultant local anchors, gives an upper \(X^\eta[b_i^4+b_i^6(1+H^2/X)/X]\) for their local mean. Local cancelled anchors cost \(O(b_i E_6)\). The raw fixed-parameter sixth proof at unit pitch gives local mean \(E_6\ll X^\eta[b_i^3+b_i^4(1+H^2/X)/X]\), with cardinality \(b_i\) and global center scale X kept separate. Its estimate only uses the number of four pins and the width of the actual ordinary moment; it does not assume \(X=b_i^2\) in this raw version. Consequently all local means obey
\[
 \mathbb E E_8(C_i+B_i)\ll X^\eta b_i^4
          \left(1+\frac{b_i^2}{X}\left(1+\frac{H^2}{X}\right)\right).
\]
For a fixed nonmonic P one can apply the depressed proof with fixed pitch \(|3a|\) and a center restricted to one fixed residue progression, using the unrestricted positive count to majorize its sum and adjusting constant number of centers; the derivative gcd is then uniformly bounded. The resulting constants depend only on P and \(\eta\).

Each balanced allocation therefore costs at most \(X^\eta \max_i(1+(b_i^2/X)(1+H^2/X))\prod_i b_i^{s_i}\). Its combinatorial coefficient in the ordered eighth moment is a squared multinomial of degree 4, bounded by a fixed number. The sum of the displayed products is at most \((\sum_i b_i)^4=n^4\) by the multinomial expansion. Thus there is no extra power of the number of clusters. This proves the balanced part of (*) and completes the bound. The same upper controls all bounded weights on the actual roots by dropping them in the collision expansion; this does not require the weights to be fixed before placement.

## 4. Genuinely different fixed pitches and regular centers

One may instead choose fixed actual cluster shapes \(d_i B_i\) with \(d_i\ge1,\ B_i\subset[0,H_i]\), and \(W=\max_i d_iH_i\). Assume \(W=o(X)\), \(K(W+1)\le c_PX\), and choose the hard-core gap \(C_P(W+1)\). Let the individually allowed center set for coordinate i consist of those \(C_i\in[X,2X]\) with the local derivative conductor
\[
 g_i(C_i)=\gcd(|3a d_i|,\; |3(3a C_i+b)^2+9ac-3b^2|)\le G_i ,
\]
where one can replace \(a,b,c\) by their common negation when making the depressed transformed centers positive. Assume each such individual regular set has \(\gg_P X\) centers with a uniform constant. This assumption follows, for example, for \(d_i\) of polynomial height and growing fixed-power \(G_i\), by the divisor sum and good-prime quadratic-root estimate for the fixed derivative: the exceptional proportion is \(O_{P,\eta}(X^\eta G_i^{-\nu})\), \(\nu=1\) for nonmultiple derivative roots and \(1/2\) in general, in the pitch range \(d_i\ll X\). For a singleton physical cluster the pitch may be set to one. This density fact is not needed if regular sets are supplied directly and already known dense.

Use the uniform hard-core family on the product of these individual regular sets. Their density and the same excluded length bound leave \(\gg X\) positions in every conditional coordinate, so sections 0–2 apply verbatim (replace the within-cluster indices j in polynomials by actual offsets \(d_i j\), hence \(H\) by W in the center-separation algebra). In section 3 use the fixed-pitch, retained-\(g_i\) local average instead: its raw eighth bound is \(X^\eta b_i^4[1+(b_i^2/X)(1+G_iH_i^2/X)]\). The raw sixth bound for cancelled anchors follows from the same fixed-pitch argument with four pins, and the depressed center progression is again a harmless fixed restriction. Consequently (*) holds with its balanced bracket replaced by
\[
                1+\max_i \frac{b_i^2}{X}\left(1+\frac{G_iH_i^2}{X}\right).
\]
No occupancy cap at a freely chosen prime and no independent separation of scalar score windows are assumed. The result is about the actual averaged placement family and does not require independently random choices after imposing the hard-core condition; the needed comparisons are the bounded joint and conditional densities just proved.

## 5. Individual fixed nonzero levels over the same hard-core family

Here take unit pitch for the simplest presentation. For an integer \(\lambda\ne0\) specified before placement, the same actual union has the uniform-in-value first moment
\[
 \mathbb E_{\mathcal S}c_\lambda(A)
 \ll_{P,\eta} X^\eta \left[
       1+\frac{n b_*^2}{X}
        +\frac{n b_*}{X}\bigl(1+\min(H,b_*^2)\bigr)
        + X^{-5/3}n^2b_*^2\right].                                 \tag{**}
\]
At \(X\asymp n^2,\ b_*\asymp\sqrt n,\ H\asymp n^{3/2}\), this gives mean \(O_\eta(X^\eta\sqrt n)\), and for \(|\lambda|\) beyond a sufficiently large constant times \(X^2H\), it gives \(O_\eta(X^\eta)\). There is still no simultaneous pointwise maximum over all values \(\lambda\).

Use four slots two per sign, with occupancy counts \(m_i\) defined as before. An unbalanced tuple has opposite nonzero m's. The two-center plane cubic proof stays unchanged when the RHS is \(\lambda\): reducible rational lines still have small intercepts determined by the degree-two coefficients; constants only determine whether the line really occurs. A pair of singleton clusters still gives \(O(X^{-2+\eta})\). Unbalanced four-slot tuples without two singletons must occupy at most two clusters; there are \(O(n^2b_*^2)\) underlying choices by the same product count as earlier. Their two-center cubic gives the last term of (**), and the tuples with two singletons contribute \(O(X^\eta n^4/X^2)\), which is \(O(X^\eta)\).

The balanced allocation across two different clusters has one positive and one negative root in each. Depress the fixed P, multiplying all scores by the same fixed nonzero integer and using the affine transformed physical values. For one pair let \(\delta=x-y\) be its actual fixed ordinary offset difference in those coordinates. Its score as a function of its local center is
\[
 \delta[3U^2+\delta^2/4+\kappa],
\]
with U the true midpoint of its two physical roots. When both gaps are nonzero, add the two such expressions at the prescribed transformed \(\lambda\). If the resulting binary quadratic norm has nonzero right side, the uniform inhomogeneous quadratic norm count gives subpower many center pairs, even when it is split or indefinite. This uses no squareclass assumption. Iterate over at most \(n^4\) underlying tuples and divide by \(X^2\) using the marginal bound in section 0. If the right side vanishes, then
\[
 4\lambda=\delta_i^3+\delta_j^3+4\kappa(\delta_i+\delta_j).
\]
The ordinary signed sum of the two gaps divides \(4\lambda\) and is nonzero, so divisor-many possible sums determine their product and the two gaps up to order. For each fixed gap the total number of underlying ordered chords across all patterns is at most \(\sum_i b_i=n\): fix one endpoint and the other follows at known ordinary difference (or there is no lift for that cluster's scale). There are therefore only \(X^\eta n^2\) exceptional tuples. Their conic has \(O(X)\) solutions (fix one center and solve a quadratic in the other), giving mean \(O(X^\eta n^2/X)=O(X^\eta)\). If one chord is identically zero, the other actual physical binary difference \(\lambda\ne0\) gives divisor-many physical ordered pairs in the full positive macroheight by the cubic binary bound. Each such pair has a known ordinary gap, so over all patterns there are at most n possible underlying chords giving it, each fixing its actual center. The free cancelled root accounts for at most n more choices, and the one-coordinate density gives the same \(O(X^\eta n^2/X)\) mean. This covers the entire two-cluster balanced term, regardless of the size of \(\lambda\).

It remains to put all four slots in one cluster i. The level is impossible unless \(|\lambda|\ll_P X^2H_i\) because the leading common center cancels. The genuine fixed-level norm proof in fixed-level-typical-centers(A) bounds the sum over its possible centers and four-distinct nonzero ordinary defect by
\[
             O_{P,\eta}\bigl(X^\eta b_i^2
                         (1+\min(H_i,|B_i-B_i|))\bigr),
\]
using the allowed-center width bound and the actual ordinary difference support ([actual support refinement there]). Any fixed P depression here has fixed pitch, so it changes constants only. For zero ordinary defect \(H_1=0\) with four distinct slots one can also get \(O_{P,\eta}(X^\eta b_i^2)\) **summed over centers**, rather than the crude subpower per center: \(r=K\ne0\) because equal side ordinary and squared sums would force equal multisets and zero score. In the notation of the two-pin identity (B) of fixed-level-typical-centers, with \(\delta=-h\ne0\), it becomes
\[
 r(12\delta C-6D k+3Dr)
     =\frac{4\delta\lambda}{D^2}
            -D(4\delta\ell+3k^2+\delta^4).
\]
It is again a true known divisor after clearing denominators, unless the RHS vanishes. At a completed tuple that equality would force \(r=2\delta(2C/D+u)\), which cannot hold for both negative endpoints at one actual positive endpoint; hence some selected pin configuration avoids it. This gives subpower completions and centers per \(b_i^2\) pins. Opposite repetition is similarly bounded across centers by the actual nonzero physical binary difference: choose the cancelled \(b_i\) root label, divisor-many physical pairs from the level, and at most \(b_i\) original index pairs at that actual gap, each fixing the center. Same-side repetition costs \(O(b_i^3)\) summed over centers: there are at most \(b_i^3\) underlying triples, and each associated polynomial in C solves the specified nonzero level at at most two centres. To check the latter, if both its ordinary and square defect vanish the two actual index sides have the same two-element multiset and the score polynomial is identically zero, not the required nonzero level. Thus no such constant polynomial evades the finite bound. Sum over clusters, divide the displayed incidence bounds by X via the marginal, and use \(\sum b_i^2\le n b_*\), \(\sum b_i^3\le n b_*^2\), \(|B_i-B_i|\le b_i^2\). This proves (**). Finally any balanced allocation, not just a single cluster, has all its leading center terms cancelled within each occupied cluster; its score is \(O_P(X^2H)\). At larger levels every balanced contribution disappears, leaving the two unbalanced terms already proved and giving the asserted subpower mean when \(b_*^2\lesssim n^{4/3}\).


## 6. A genuine diagonal asymptotic, not just the diagonal scale

In the unit-pitch hard-core family, suppose \(b_*\ll\sqrt n\) (and retain \(H\ll n^{3/2}\), \(X\asymp n^2\), \(K(H+1)\ll_P X\) as above). For **unweighted actual roots**,
\[
            \mathbb E_{\mathcal S} E_8(P(A))
                =24n^4+O_{P,\eta}(X^\eta n^3).                     \tag{***}
\]
The leading constant comes from the exact multiset diagonal: an ordered four-tuple of distinct roots has 24 opposite orderings of the same four roots, and tuples with a repetition are \(O(n^3)\). It suffices to bound genuine off-diagonal tuples, a nonnegative random variable. In particular Markov gives the same leading term with a power-saving error for almost all actual placements; for example one may take error \(O(n^{7/2})\) and exceptional fraction \(O(n^{-1/2+2\eta})\) with small positive \(\eta\).

**Unbalanced off-diagonal.** For a fixed underlying tuple with at least six singleton clusters, pin other centers and use the unconditional rectangle upper before applying the conditional six-coordinate density. Each selected variable exponential sum uses the same fixed cubic P on an interval of size X inside \([-O_P(X),O_P(X)]\). [Hughes–Wooley, *Discrete restriction for \((x,x^3)\) and related topics*, Theorem 4.1](https://arxiv.org/pdf/1911.12262) gives \(E_4\ll_{P,\eta}X^{2+\eta}\) and \(E_8\ll_{P,\eta}X^{5+\eta}\) on each such interval (indicator sequences in (4.1),(4.2)). Thus \(E_6\ll X^{7/2+\eta}\), \(E_5\ll X^{11/4+\eta}\) by Cauchy. Hölder on the six signed sums with the exact pinned score gives \(O(X^{7/2+\eta})\) allowed six-center tuples, hence probability \(O(X^{-5/2+\eta})\) and total \(O(X^\eta n^3)\). Exactly five singleton clusters occupy at most six clusters (the remaining three slots must share one group); there are \(O(n^6 b_*^2)\) underlying tuples. Fivefold Hölder as above gives probability \(O(X^{-9/4+\eta})\), yielding \(O(X^\eta n^{5/2})\). With at most four singletons there are also at most six clusters; those tuples having at least two singletons or four nonlinear center polynomials have probability \(O(X^{-2+\eta})\) from section 2, giving \(O(X^\eta n^3)\). All remaining unbalanced cases use the refined term \(O(X^\eta X^{-5/3}(n^3 b_*^5+n^4 b_*^3))\) from section 2, which is smaller.

**Balanced off-diagonal within one or two clusters.** In one cluster bound by its entire local mean \(E_8\). At \(b_*\ll\sqrt n,\ H\ll n^{3/2}\), the raw local estimate of section 3 is \(O(X^\eta b_i^4)\), so their total is \(O(X^\eta n b_*^3)\). In two occupied clusters some local center polynomial must be nonconstant in any off-diagonal equality. Indeed a balanced \(1+1\) or \(2+2\) local term whose first and second moments agree is identically zero, since its two index multisets coincide via elementary symmetric coefficients. A \(3+3\) group can have a nonzero constant after its first and second moments agree, but its only possible companion in the two-cluster case is a chord \(1+1\). To cancel a nonzero constant, that chord must itself be nonconstant. If the \(3+3\) constant is zero and the chord also vanishes identically, the two triples share all three power sums, hence their multisets coincide by Newton; this is global diagonal. Thus there is a true nonconstant local polynomial of degree at most two to solve after fixing the other center. Probability \(O(X^{-1})\) against \(O(n^2b_*^6)\) underlying choices gives \(O(X^\eta n^3)\).

**Balanced off-diagonal in three clusters (sign multiplicities 2,1,1).** If one of the two true chord groups cancels (same positive and negative index), the underlying count loses at least one factor of \(b_*\): use \(\sum b_i\) for that group rather than \(\sum b_i^2\), giving at most \(O(n^3 b_*^4)\) choices. A true off-diagonal still requires one nonconstant group (local \(2+2\) constant only if diagonal). Varying that center gives \(O(X^{-1})\) probability, costing \(O(X^\eta n^3)\). Otherwise select the two nonzero chord groups and pin the other center. Their pair of true score differences is the binary norm from section 5. If its RHS does not vanish, probability \(O(X^{-2+\eta})\) suffices for all \(O(n^3 b_*^5)\) tuples. If RHS vanishes, the two positive physical midpoints are nonzero, so their actual signed ordinary gaps must have opposite signs and the same absolute squareclass. By the actual co-anchor gap-class estimate (cross-gap-powerclass-matching, §1), summed in Minkowski over the distinct patterns, the selected chord pair has at most \(O(X^\eta(\sum_i b_i^{3/2})^2)\le O(X^\eta n^2 b_*)\) underlying possibilities. The remaining \(2+2\) group has at most \(\sum b_i^4\le n b_*^3\) possibilities. The homogeneous norm itself has \(O(X)\) ordered center pairs. After conditional normalization this costs \(O(X^\eta n^3b_*^4/X)\le O(X^\eta n^3)\). The class comparison here is **forced by homogeneous equality**, not an imposed global colour condition.

**Balanced off-diagonal in four clusters (four true chord groups).** At least two chord groups are nonzero: a single actual chord cannot give zero on the positive monotone branch. If exactly two are nonzero, the other two are actual cancellations, giving underlying count at most \(O((\sum b_i^2)^2(\sum b_i)^2)=O(n^4b_*^2)\). Varying a nonzero chord center alone gives probability \(O(X^{-1})\), enough. If at least three chords are nonzero, select two to form the same binary norm and leave one third nonzero chord center free; pin only the remaining center. For each value of the third, nonzero RHS in the binary norm gives subpower many center pairs, hence \(O(X^{1+\eta})\) triples over these third centers. A zero RHS fixes the third center to at most two values, since its genuine nonzero chord score is a nonconstant quadratic. That gives at most \(O(X)\) pairs for each such value, so the same bound on total triples. Divide by the \(\gg X^3\) conditional hard-core fibre size to get \(O(X^{-2+\eta})\) probability. Iterating over \(O(n^4 b_*^4)\) underlying choices is sufficient. These are all balanced allocations with four slots per sign, which proves (***).

The main-term statement remains a theorem about the actual averaged hard-core placements. It does not rule out exceptional placements with a larger scalar eighth, and it does not prove the arbitrary-set principal theorem.
