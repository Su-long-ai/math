# A linear two-colour weighted bridge and its exact sparse matrix trace

This continues [the corrected native/switched supplier](support-native-switched-prime-rectangle.md). For a fixed-cubic hereditary power counterexample let T=n^(5+δ+o(1)), work on its maximal band of amplitude λn, and take one native prime p of scale P and one distinct switched prime q of scale Q, both in fixed-width disjoint polynomial banks. For definiteness 1+μ<1+δ and P,Q may both be of size n^(1+μ) with μ<δ and slack. More generally use P≤cλ⁴n²/D, Q≤n^(1+δ−ε). The native walk here is p-only and uses a padded denominator from the beginning. It can be used at a SMALLER scale P than the full available budget: the signed Jensen mean stays ≫λ⁴, zero score costs DP/n², and the number of labels P/log n and reciprocal padding n²/P still cancel exactly on unweighting. Optional extra marks are not necessary in this note.

Use the same full actual nonzero first-chord multiset at both primes; r(v) its positive multiplicity at true score v, r(v)≤D=n^o(1), total ≤n². Define
\[
 N_{p,g}=\sum_{v\equiv g(p)}r(v),\quad
 H_{p,g}=\max\{N_{p,g},\lceil n²/P\rceil\},\quad
 H_{q,s}=\max\{N_{q,s},\lceil n²/Q\rceil\}.
\]
The denominators include all original eligible nonzero physical chords, before label-specific cleaning and all random selectors, hence are compatible with both orientations. At p both the original positive walk (using these H) and the earlier all-band argument are valid because Σ_g H_{p,g}=O(n²). A proof with different denominators or root roles must make this identification explicitly, not assume a signed comparison by domination.

## 1. Co-bin the *native weighted* coefficients

For a retained native (p,t,R) pool let ψ_i=1/H_{p,g_i} for its four-root record i with first chord scores a_i,b_i=a_i−t. The p-only signed argument, followed by its positive/row-size extraction, gives
\[
 n^{-4}\sum_{p,t,R}\big(\sum_i\psi_i\big)^2
 \ \ge P^2 T/n^8 \cdot n^{-o(1)}.
\]
Here p alone is the first mark, and there is one retained row dyadic, or logarithmically many disjoint dyadics. This is the natural normalization at actual scale P; if P~λ⁴n²/D the factor λ⁸ is already present in P², not an additional gain.

For a positive proportion of q in the new bank,
\[
 \sum_s H_{q,s}^2\ll n^{4+o(1)}/Q.
\]
Indeed, average the unequal-exact-score congruences over q, using bounded prime attachment for each v−v'≠0; equal exact scores contribute only D n² per q. The deterministic padding contributes O(n⁴/Q). For any fixed old (p,t,R), among typical eligible q not dividing t, group its record weights by s=a_i mod q, writing B_s=Σ_i ψ_i. Then the second chord has residue s−t, different from s. Cauchy gives
\[
 \sum_s \frac{B_s^2}{H_{q,s}H_{q,s-t}}
 \ge\frac{(\sum_s B_s)^2}{\sum_s H_{q,s}H_{q,s-t}}
 \gg Q n^{-4-o(1)}(\sum_s B_s)^2 .
\]
Original q masks/eligibility can be incorporated: record-by-record the excluded q have o(1) density independently of ψ_i, and the average selected total weight at remaining q is a constant fraction; use Jensen in q and the finite selector draws. Taking a typical positive-proportion q list before this argument is legal. Summing over ≫Q/log n primes now proves the following normalized weighted lower on true excessive, frozen, two-axis marked rectangles:
\[
 \boxed{\quad
 \frac1{n^4}\sum_{p,q}\ \sum_{a-b=c-d,\ a\ne c,\ a\ne b}
 \frac{r(a)r(b)r(c)r(d)\,
       1_{p\mid a-b,\,q\mid a-c}\,1_{\mathrm{retained}}}
 {H_{p,a}H_{p,c}H_{q,a}H_{q,b}}
 \gg (P Q)^2 T/n^{12}\cdot n^{-o(1)}.
 \quad}
\]
Subscripts are read modulo the indicated prime. The retained indicator can denote a subcollection of the actual ordered physical lifts (rather than all r(a)r(b)r(c)r(d) lifts); this distinction only enlarges the full-matrix upper below. Native p rows and switched q rows are different on each axis when using the globally p-injective specialization. The q covariance and the original p covariance have *both* true padded row factors and a single external n^-4. This is a LOWER consequence of excess, not a uniform upper.

To see that all cuts remain payable on this normalization, on any atom after the outside n^-4 each of the four inverse denominators is bounded by the corresponding P/n² or Q/n². Equal-score pairs a=c can have O(Q) q labels but cost O(Q D² n⁴) before these weights. All other excluded octuples (frozen, hereditary genericity, or old-p-row equality when p is globally clean) are power-small versus T before weighting and have bounded p,q label overlap by t,u≠0. Comparing with (P Q)²T/n^12 proves precisely the same range. No positivity of a previously signed expression under adding records back is used.

## 2. An exact trace for the ordinary original linear eight-root sum

For the fixed true multiset of all chords and fixed (p,q), put
\[
 K_{gs}(\alpha)=
 \frac{\sum_{v\equiv g(p),\ v\equiv s(q)}r(v)e(\alpha v)}
 {\sqrt{H_{p,g}H_{q,s}}}.
\]
Expand and integrate the genuine rectangular trace:
\[
 \int_0^1\operatorname{tr}\big((K K^*)^2\big)\,d\alpha
  =\sum_{\substack{g,h,s,z\\a\in(g,s),\,b\in(g,z)\\
                     c\in(h,s),\,d\in(h,z)\\a-b=c-d}}
     \frac{r(a)r(b)r(c)r(d)}{H_{p,g}H_{p,h}H_{q,s}H_{q,z}}.
\]
This counts **linear** eight-root atoms once per marked orientation. The portion with g≠h, s≠z consists of genuine rectangles using four distinct row-pair cells, with p|t,p∤u,q|u,q∤t. It is nonnegative *after integration*; no arbitrary pointwise deletion of terms from a signed trace is used. It contains the above supply, including its original weights. A relative saving on this two-colour trace must apply to this explicit normalized operator rather than to a Cauchy square of two covariance atoms sharing an outer pair.

**Exact outstanding scale.** A bound on the integrated different-row/different-column piece, summed over p and q and *before* the outside n^-4, of
\[
                  (P Q)^2 n^{-3+o(1)}
\]
would contradict the counterexample in this range. It does not follow from mere matrix contraction. Indeed |K(α)| is entrywise bounded by the normalized nonnegative intersection matrix for the two partitions of the actual chord multiset, which has operator norm ≤1 by two applications of weighted Cauchy (equivalently these are compositions of conditional expectations; padding further contracts). Hence the full trace is at most its squared Hilbert–Schmidt norm. Integrating, distinct exact chord frequencies separate and give
\[
 \int\|K\|_{\rm HS}^2
 =\sum_v \frac{r(v)^2}{H_{p,v}H_{q,v}}
 \le D n^2(P/n²)(Q/n²)
 \ll P Q\,n^{-2+o(1)} .
\]
Over all pairs this elementary bound is (P Q)^2 n^(-2+o(1)), **one n too large**. The exact scalar condition a+d=b+c in the off-diagonal trace, or arithmetic of the sparse actual entries, must supply that extra power. Conditional expectation contraction, a fixed-prime class norm, or identifying the two primes is insufficient. The fully frozen subtrace can be smaller than the full off-diagonal trace, so a specialized estimate on the retained subset also suffices.

The previous proof gave at fixed globally score-injective (p,q) a degree-≤n *physical* adjacency via the four alternating pair-sum constraints. This and the trace identity are compatible; neither justifies summing a fixed-pair estimate for free. In particular, being able to force both axes, or a clique of individual record labels, is not itself the missing n-saving.

[Exact small regression](../experiments/support_two_colour_trace.js) uses true cubic chords, computes the integrated trace by exact integer-frequency convolution, independently recomputes it by native equal-t and switched equal-row grouping, checks the off-diagonal count, and compares to the Hilbert–Schmidt bound. The main theorem remains OPEN.