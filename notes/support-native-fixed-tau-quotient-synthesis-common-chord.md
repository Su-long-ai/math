# Fixed-shift center synthesis for the actual quotient phase and a common-chord supplier

This note addresses an original word operator rather than a same-leaf auxiliary phase. The first theorem synthesizes **all matched center pairs at one fixed native score shift** before squaring, on two independent outer leaves and with the original reciprocal-row atom weights. The second theorem supplies compatible chord choices at the original positive stage for every fixed cubic on the original inert native score-private strip. It is not a transfer from an already-established lower on a different signed/port selector.

Work on a root/score-private native strip at a good inert measuring prime \(q\), with the exact cubic, the original two true source ports per full center and the old live quotient \(\nu\). One fixed native center-score translation \(\tau\ne0\) defines a matching of actual ordered center pairs: each end score column, and hence each actual center record, occurs only once on each shore. All original weights and root roles remain attached. A bounded matching multiplicity only costs bounded factors below. Denote its size by \(B\) and the sizes of the two independent target books by \(L,R\).

## 1. Quotient-only synthesis in the fixed-\(\tau\) matching

Assume the original left target selector uses a **common actual target chord for the two sources in each partner comparison**. It may still choose that chord differently as the partner or target leaf varies. The right leaf remains independent, with any original live deterministic chord rule. On each left chord, the original partner \(f=(c,c')\) contributes the relative multiplicative quotient
\[
 \ell_f(s)=\bigl[\nu_{c'}(d(s))/\nu_c(d(s))\bigr]^{\varepsilon_L}.
\]
Use the exact right phase \(\rho_f(u)\) in its original orientation. No new averaging coordinate is inserted.

First fix one of the four canonical left chord dictionaries, the same on all partners. For the moment work with unweighted counts and arbitrary masks. For one partner \(f\), level sets \(\ell_f(s)=m\) lie on bounded-degree native target curves: the phase ratio of distinct head-score-private source chords is nonconstant on the full plane, as in [the three-center theorem](support-native-three-center-word-quotient-saving.md). On an irreducible target curve with both coordinates nonconstant, [the fixed-target rigidity theorem](support-native-relative-phase-common-target-curve-rigidity.md) gives a bounded menu of *paired source heads* whose quotient becomes constant on that component. Because \(f\) ranges over the original matching and heads are native-private, this costs \(O(1)\) partners in total on that component. Horizontal/vertical components and non-native components already contain boundedly many actual target chords by root privacy and Frobenius–Bézout. For any other partner \(g\), prescribing its phase \(\ell_g=m'\) intersects the first phase curve in boundedly many true target chords. Already-removed residues and masks take no further part.

Let \(M_m\) be the number of actual left leaves in the \(m\)-level of \(f\), and let \(E^L(f,g)\) count collisions of the two phases \((\ell_f,\ell_g)\) on exactly the same leaf arguments. At fixed \(f,m\), summing the quantity over \(g\) costs
\[
 O(B M_m+M_m^2).
\]
Hence, summing over \(f,m\),
\[
 \sum_{f,g}E^L(f,g)\ll B^2 L+B L^2.
 \tag{1}
\]
Let \(b(s,t)\) count partners on which \(\ell_f(s)=\ell_f(t)\). Equation (1) is precisely \(\sum_{s,t}b(s,t)^2\) on this canonical dictionary. By Cauchy over at most \(L^2\) old leaf pairs,
\[
 \sum_f\|\mu_f^L\|_2^2
 \ll B L^2\big(L^{-1/2}+B^{-1/2}\big),
 \tag{2}
\]
where \(\mu_f^L\) is the multiplicative phase-counting measure.

For the actual choice, partition each left measure by the up to four common actual chord positions. The square of its sum is at most four times the sum of the four squares. On each position enlarge to its canonical dictionary with all live edges; the positivity of the counting measures makes this an upper. Thus (2) holds for arbitrary per-partner common physical choices, without requiring the same role across different partners.

For fixed \(f\), the actual two independent leaves give the word quotient
\[
 Q_f(s,u)=\ell_f(s)\rho_f(u)
\]
and corresponding measure, a deletion of \(\mu_f^L*\mu_f^R\), where \(\|\mu_f^R\|_1\le R\). Word deletions include additional genuine old compatibility conditions and removal of repeated roots. The right chord may be chosen dynamically per partner/leaf, since Young uses only its mass. Use \(\|\sum_f\sigma_f\|_2^2\le B\sum_f\|\sigma_f\|_2^2\) and then Young with (2). This bounds **the synthesized physical word energy** at the fixed \(\tau\), not its direct sum over center pairs:
\[
 \boxed{\displaystyle
 \sum_{Q}\left(\sum_{\substack{f,s,u\\Q_f(s,u)=Q}}w_{f;s,u}\right)^2
 \ll
 w_*^2 B^2L^2R^2\big(L^{-1/2}+B^{-1/2}\big).}
 \tag{3}
\]
Here \(0\le w_{f;s,u}\le w_*\) are the exact old positive word coefficients; the uniform envelope is used only by domination of the original cell masses. A scalar outer normalization survives as the same factor on both sides. Fixed reciprocal-row dyadic shelves are allowed, in particular the center weights remain squared as in the original four-edge word. Absolute domination also covers a bounded unit edge multiplier on the upper side. Keeping \(H\) as well as \(Q\) only reduces the energy. No orthogonality across different values of \(\tau\) is being asserted. The same proof, however, works on any actual admissible ordered center-pair graph of \(B\) edges and maximum endpoint degree \(\Delta\): every bounded exceptional head slice of the target-curve theorem now meets the graph in \(O(\Delta)\) edges, rather than \(O(1)\). Thus (1) has upper \(B^2 L+B\Delta L^2\), and the actual **fully untagged** synthesis over that graph has upper
\[
 \boxed{\displaystyle
 E^{Q}_{\rm graph}\ll w_*^2 B^2L^2R^2
       \left(L^{-1/2}+\sqrt{\Delta/B}\right).}
 \tag{3a}
\]
For all live pairs of an approximately \(K\)-center cohort, \(B\asymp K^2\), \(\Delta\ll K\), and \(L,R\asymp K\), this is a genuine \(K^{-1/2}\) gain over the coherent \(K^8\) scale; no \(\tau\)-coordinate was inserted. For a sparse matching, use \(\Delta=O(1)\).

## 2. A near-full common-chord supplier for the original native strip

This part explains when the explicit premise of §1 can be built at the **positive** stage. Use \(P=X^3+\kappa X\) in the native field and assume all four signed raw root residues and all four signed score residues are distinct units in the actual target record. In addition use the canonical strip's bounded number of actual records per native upper score column (normally one). Its signed four-root level is divisible by \(q\), so for the true positives \(a_1,a_2\) and negatives \(v_1,v_2\) one has
\[
 P(a_1)+P(a_2)=P(v_1)+P(v_2)\quad\bmod q.
 \tag{4}
\]
For the four physical chord choices put
\[
 r_{ij}=a_i-v_j,\quad D_{ij}=P(a_i)-P(v_j),\quad
 A_{ij}=D_{ij}/r_{ij}^2.
\]
Use exact original source gap \(j\), score \(G\) and normalized score \(A_c=G/j^2\), reduced at this same native prime. On the separated native raw/score-private chart the remaining forbidden zero factors of the absolute B04/B09 leg are exactly
\[
 j=r_{ij},\qquad G=D_{ij},\qquad A_c=A_{ij},\qquad C_c(a_i,v_j)=0 .
 \tag{5}
\]
The first two ensure live additive labels and the last two live nonzero quotient (all raw differences and endpoint score differences remain on the original masks).

### Cross-type exceptions and within-type patterns

For one fixed target quartet, the number of native source chords reacting to **two different label types** among \(j,G,A_c\), anywhere in its four choices, is \(O(1)\). Indeed two of \(j,G,A_c\) prescribe at most two possible gaps and then at most two source midpoints on every live nonzero chord. There are only boundedly many candidate combinations. On the physical matching these cost \(O(1)\) partner deletions per leaf.

For a remaining source, its forbidden choices from the first three tests of (5) therefore belong to a single type.

- The genuine \(D_{ij}\) are all distinct. Opposite score differences are negatives by (4); any opposing equality forces zero, while same-row or same-column equalities contradict score privacy. Thus the score type deletes at most one chord.
- The \(r_{ij}\)'s admit at most one repeated opposing pair of choices. No adjacent equalities are possible; two different opposite equalities together would force a repeated positive or negative root.
- The normalized values \(A_{ij}\) can repeat at some primes, so simply treating their opposite choices as always different would be false. The exceptional repeat patterns which could obstruct a physical common choice are instead payable by a fixed-label incidence.

**Three equal normalized scores.** By row and column swaps, suppose \(A_{11}=A_{12}=A_{22}=\alpha\ne0\). Fix the threatening source label \(\alpha\), scale the target raw roots by \(1/\alpha\), and in these normalized variables put \(s=a_1+a_2,\ t=v_1+v_2,\ K_0=\kappa/\alpha^2\). The normalized target derivative cofactor is \(X^3+K_0X\); the three specified normalized scores equal \(1\). Comparing the two roots in each repeated row and column gives the four normalized raw roots
\[
 (-t-1,\ s+t+1;\ s+t-1,\ 1-s).
\]
The normalized slope constraint is
\[
 F=s^2+st+t^2-2s+2t+3+K_0=0.
\]
The exact native score condition is the cubic \(H=0\) obtained by summing the two positive normalized cubes plus \(K_0\) times their sum and subtracting the negative equivalents. Directly
\[
 H-(s-t)F=5s^2+8st+5t^2 .
\]
A nondegenerate \(F\) is geometrically irreducible, and the quadratic correction is not a scalar multiple of it in characteristic greater than three. If \(K_0=1\), then \(F\) is the homogeneous nondegenerate quadratic form centered at \((2,-2)\); neither of its two geometric lines passes through the origin, whereas the nonzero homogeneous correction factors through the origin. So in every case the two equations have boundedly many solutions. For a fixed actual \(\alpha\) there are therefore \(O(1)\) possible target raw residue quartets, hence upper score columns. Delete the pair–leaf incidence whenever one of its sources attempts this triple repeat with its normalized score. Since each source carries just one such \(\alpha\), over the actual matching this costs \(O(B)\), with the bounded native upper-column multiplicity. This does not delete all physical targets on one of these scaling families.

After this deletion, regular-source forbidden sets from any type have size at most two. Only complementary two-sets can obstruct the existence of a common choice. Two gap-type pairs cannot complement. The remaining possibilities are as follows.

**Two complementary opposing normalized pairs are impossible.** Opposing score differences are negatives by (4). If \(-1\) is a nonsquare, no opposing normalized repeat occurs. Otherwise write \(r_{11}=\epsilon i r_{22},\ r_{12}=\eta i r_{21}\) with \(i^2=-1\) and \(\epsilon,\eta=\pm1\). The equality \(r_{11}+r_{22}=r_{12}+r_{21}\) forces \(r_{22}=r_{21}\) if \(\eta=\epsilon\), or \(r_{11}=r_{21}\) otherwise. Each would repeat a physical raw residue, forbidden.

**Two complementary adjacent normalized pairs.** These are both rows or both columns. For both rows, write \(s=a_1+a_2,\ t=v_1+v_2,\ B_+=a_1a_2,\ B_-=v_1v_2\) without scaling. The true two mates on row \(i\) solve
\[
 v^2+(a_i+A_{i1})v+a_i^2+\kappa-a_i A_{i1}=0 .
\]
Thus \(B_-=2a_i^2+a_i t+\kappa\) for both heads, giving \(t=-2s,\ B_-=\kappa-2B_+\). Because \(s\ne0\) by signed privacy, (4) gives
\[
 B_+=\kappa/3-s^2,\qquad B_-=\kappa/3+2s^2.
\]
For either repeated source value \(A=\alpha\) one head is \(a_i=2s-\alpha\). Plugging this and the other head \(s-a_i\) into \(B_+\) gives \(s^2-3\alpha s+\alpha^2+\kappa/3=0\). Thus a fixed threatening source value \(\alpha\) hits only boundedly many target raw residue quartets and score columns. Both columns follow by exchanging shores and reversing signs of the normalized values. Delete just these common-slot obstructing \(A\)-incidences, costing \(O(B)\).

**A gap pair and the complementary normalized pair.** After reordering the roles, a gap repeat is \(r_{11}=r_{22}=r\ne0\), hence \(a_i=v_i+r\). Put \(t=v_1+v_2,\delta=v_1-v_2\). The opposing normalized pair can repeat only if
\[
 (r+\delta)^2+(r-\delta)^2=0,\qquad\delta^2=-r^2.
\]
The true native equality (4) for the two translated pairs gives
\[
 3(t+r)^2+3\delta^2+r^2+4\kappa=0,
\]
so \(3(t+r)^2-2r^2+4\kappa=0\). For fixed threatening source gap \(r\), the bounded menus of \(t,\delta\) fix the actual residue quartet and upper score column. Delete incidences with the gap-reacting source here, again \(O(B)\). An adjacent normalized pair could not complement an opposing gap pair in the first place.

This exhausts the complementary obstructions. The first three tests of (5) now leave at least one common good choice for the two sources in every remaining comparison.

### The remaining bracket exceptions are power-small before positivity

For fixed distinct source chords the plane curves \(C_c(a,v)=0\) are geometrically irreducible distinct cubics, as in the branch-value proof for the relative pencil. Two such source curves have at most nine common target chord points. From the actual \(L\)-leaf list there are at most \(4L\) targets under the four finite dictionaries. With bounded native chord multiplicity, Cauchy on target degrees gives \(O(L+B\sqrt L)\) incidences for the \(O(B)\) live source legs belonging to the matching. Throwing away even **every** pair–leaf incidence where either left source has any such forbidden candidate therefore removes only \(O(L+B\sqrt L)\) pair–leaf incidences. Add the \(O(L)\) cross-type and \(O(B)\) fixed-label exceptional deletions. The identical argument on the right costs \(O(R+B\sqrt R+B)\). The left deletions cost \(O((L+B\sqrt L+B)R)\), and the right cost \(O((R+B\sqrt R+B)L)\), together \(O(K^{5/2})\) when \(B,L,R\asymp K\). Arbitrary existing physical masks may be retained; a positive lower already comparable to \(B L R\) on a dyadic weight shelf survives these deletions.

Choose a common valid actual chord before extracting the actual quotient on each surviving port comparison. No root, exact score, prime, or original weight is replaced. Both independent genuine leaves are still present. This produces a near-full eligible physical reservoir for (3), without treating the old left/right role diagonal as live. If the old signed phase has already been fixed by a different chord selector, a lower for it must not be transferred after the fact; instead (3) applies to the newly chosen legitimate old-role comparison when the positive supplier is rebuilt before signing.



The supplier also applies to the general graph in (3a), with left loss \(O(\Delta L+B\sqrt L+B)\) among old partner–leaf incidences (and the corresponding right loss). Cross-type bad source chords cost \(O(1)\) per target and thus \(O(\Delta L)\); each fixed-label pattern costs \(O(1)\) per source chord, so weighted by original graph degree their total is \(O(B)\). For bracket exceptions give each source curve weight equal to its actual graph degree, at most \(\Delta\), with total \(O(B)\). The weighted incidence \(I\) obeys \(I^2\ll L(\Delta I+B^2)\) because distinct source curves meet in boundedly many native target chord points. This proves the quoted bracket part and no sparse-to-dense extrapolation is needed. When \(B\asymp K^2,\Delta\ll K,L,R\asymp K\), the discarded full word count is \(O(K^{7/2})\) out of approximately \(K^4\), again a power-small fraction before signing.

## 3. If the old matched center pairs themselves lie on a bounded-degree native curve

Suppose, on one actual matching shelf, the original partner rows lie on one geometrically integral bounded-degree **source** curve \(\mathcal F\) with both source heads varying and original live score/denominator masks. This is not a required hypothesis for (3). It gives a stronger, mechanically checkable conditional successor:
\[
 \sum_f \|\mu_f^L\|_2^2\ll L^2+BL,\qquad
 \boxed{\displaystyle
 E_{\tau}^{Q}\ll w_*^2 B R^2(L^2+BL).}
 \tag{6}
\]
A union of \(J\) such native curves gives \(J L^2+BL\) in place of \(L^2+BL\). On a source component where one head is fixed, native source-head privacy and the matching allow only boundedly many old pairs, so charge it directly. Non-native components with actual rational points are paid by Frobenius–Bézout as before.

Proof: within one common canonical left dictionary, fix a target \(d\). For a second target \(d'\), the equality \(\ell_f(d)=\ell_f(d')\) is a rational equation of bounded degree on \(\mathcal F\). It has boundedly many source pairs unless it holds identically. The **equal-function** locus of such exceptional \(d'\) has bounded complexity by clearing denominators and taking coefficients of a basis of the resulting functions on \(\mathcal F\), as in the earlier curve rigidity proofs. If it had a geometrically integral native curve of varying target head and mate, then for every live generic \(f\in\mathcal F\), \(\ell_f\) would be constant as a function of \(d'\) on that same target curve. This contradicts the fixed-target rigidity theorem, since both source heads move. Axis curves and non-native components contain only boundedly many actual target chords. Thus for a fixed \(d\) there are only boundedly many actual \(d'\)'s in the exceptional locus. Summing both cases gives \(O(L^2+BL)\). The same finite catalogue device gives this with arbitrary per-partner common left target choices; Young and synthesis over \(B\) partners prove (6).

At comparable \(B,L,R\asymp K\), (6) yields \(K^{-1}\), rather than \(K^{-1/2}\), strictness for the original untagged-within-\(\tau\) **one physical quotient** collision. The native-source-curve premise requires an actual supplier. A few fixed target leaves or a dimension count for a fibre after assigning their output values is not yet such a supplier, and no characteristic-zero lift is asserted or needed for (6).

## 4. Scope

The common-choice supplier uses the original native nonzero score and raw-root masks and bounded native upper-column population, to charge each fixed exceptional source label only boundedly many actual target leaves. It is not a uniform assertion that all individual modular target patterns are absent. The earlier pure \(11\bmod12\) shortcut is not required. It does not identify CP20’s quotient with CP50’s extra source-target gauges, and does not prove that the hard scalar failure supplies a signed lower above (3).

[Exact identities and exhaustive native quartet regression](https://github.com/Su-long-ai/math/blob/f03847c406a89de722f9d8d9869e13ce538e3cfc/experiments/check_native_fixed_tau_common_chord_supply.py).
