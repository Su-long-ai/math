# Height-separated fixed-gap payment and a far, dispersed true cubic boundary

This note gives an absolute same-stock fifth-scale payment for height-separated or predictably small-cancelling original words. It also constructs a physically far fixed-gap pure-cube roster that genuinely escapes short score windows at the critical pointwise size $q_c=n^{1+o(1)}$. It does not construct a counterexample to the unrestricted eighth-moment bound.

## 1. Actual height separation is already payable

Use the fixed integral cubic depression and the true gap graph $V_c$ of the [private rectangles](support-high-score-private-gap-rectangles.md). All raw sizes below refer to the depressed coordinate, and $f(x)=x^3+\kappa x$. Choose a fixed $c$ and a physical gap vertex. Designate one root from a largest signed magnitude dyad $D\le |x|<2D$, then one of the other roots $y$. Suppose the signed two-root score of the remaining pair is in a library of $J$ real intervals of length at most $S$, chosen after $c,y$ and the slot roles are known but **before** any remaining roots are read. The second root has at most $n$ actual choices. For each known $y$, the fixed gap equation puts the largest root's score in a translate, possibly a reflection, of one of these true intervals. Its derivative on either high monotone shell is $\gg_f D^2$, so each interval permits $O_f(1+S/D^2)$ actual largest roots. The remaining two-root exact noncentral fibre costs $L$. In particular
\[
 q_c^{\rm height/cancel}\ll L n J(1+S/D^2).
\]
If one interval is additionally restricted to one actual class modulo a known squarefree $R$, then the largest root lies in at most $L$ classes mod $R$ by the polynomial root count and CRT (fixed content primes cost a constant). The corresponding bound is $LnJ(1+S/(RD^2))$. This is uniform over early libraries; no residue is allowed to be selected from the unread largest or tail roots. Bounded $D$ costs only a fixed factor. At the exceptional exact two-root score, same-sign center is excluded from its physical binary pair, and a difference of equal scores with distinct roots of a depressed cubic gives only $O_f(1)$ pairs, since the remaining binary quadratic is positive definite up to a fixed constant. Equivalently one may work throughout on the stronger actual stock with no pair of equal or opposite absolute raw values.

Charge the original word by $\sum_c q_c^{\rm height/cancel} q_c$, using $\sum q_c\le n^4$. Thus $S\le D^2$ and subpower $J$ pay the whole class at $Ln^5$, over all the real shells and roles; the squarefree library version allows $S\le RD^2$. In particular if the third-largest of the four actual gap roots is at most $H$, the tail score interval length is $O_f(1+H^3)$ and the correct factor is $1+H^3/D^2$, not a full original score-height loss.

This applies to more than a prescribed starting slot order. Remove all original octets with any equal or opposite absolute raw values. There are only $O_f(n)$ choices for that offending pair, and at most $Ln^4$ for its remaining six signed slots by Cauchy and the sixth-moment cap, even at a nonzero defect. This removes $Ln^5$. Symmetrize the depressed input by including both signs, at most doubling $n$. Since the centered cubic is odd, any assignment of four specified raw terms to a two-plus/two-minus part of an eight-slot identity can be made by sign changes with the corresponding exact permutation. This forgetful map back from the ordered original record has bounded multiplicity (at most $2^8 8!$), and it creates no repeated or central raw pair from the cleaned original terms. The recut is only for an absolute upper; it does not relabel a reported native phase. The case its true c becomes zero costs $T_4^2\ll Ln^4$. Therefore **every original octet with two raw magnitudes at most $D^{2/3}$ and global largest magnitude in dyad $D$** is already payable at $Ln^5$, regardless of the original sign pattern. More generally a pair of original non-maximal roots having a signed score cancellation of size at most $D^2$ can be used as the tail. The close-at-comparable-height part overlaps the [stronger existing close-pair receiver](../checkpoints/original-cubic-high-raw-shell-carry-and-compact-occupancy.md); the two-low versus one-high height separation does not require a close pair.

For $T\ge n^{5+\delta}$ the height threshold even extends to $H=D^{2/3}n^{(\delta-\epsilon)/3}$ at absolute cost $Ln^{5+\delta-\epsilon}$. For the narrower $D^{2/3}$ deletion, native markings can be retained on the same original stock: at any fixed-power prime bank the true lost nonzero-difference native weight is $\ll Ln^5/P$ typically by the original divisor average, without changing any surviving true gap or phase.

## 2. A true fixed-gap line with wide score dispersion

Let $m$ grow, choose an odd prime $d\asymp m$ with $d\ge100m$, set $B=6d$, and take a prime $h\in[d^2,2d^2]$. Let $t_0$ be odd and divisible by three in $[1000d^2,1001d^2]$, satisfying $t_0^2+2h^2\not\equiv0\pmod d$. Put $t_j=t_0+Bj$ for $0\le j<m$. Discard the at most one index with $h\mid t_j$. These are real integer parameters at critical square-root density. Take the actual alphabet of four raw values per surviving index, with the four bands
\[
 U(t)=(t+4h,\ 2t-h),\qquad L(t)=(t-4h,\ 2t+h).
\]
They are mutually disjoint bands and every point across this alphabet is distinct and positive, at height $\asymp m^2$. For the pure cubic the identities are exact:
\[
 F(U(t))-F(L(t))=126h^3=:c,\qquad
 \beta(t):=F(L(t))=9(t^3+6h^2 t-7h^3).
\]
Thus there are $m-O(1)$ literal vertices at the same nonzero $c$. Along these actual $j$ coordinates the score spacing is $\asymp m^5$ per index and full span $\asymp m^6$; a real window of width $S$ contains only $O(1+S/m^5)$ of them. In particular absolute early windows of width $D^2$ capture only $O(1)$ here, even though all raw roots of one vertex lie far apart on comparable high shells. A window of width $R D^2$ with $R\asymp m^{1+\beta}$ captures at most $O(1+m^\beta)$.

All except $O(m)$ of the ordered pairs of line parameters give original strongly proper octets (no proper signed zero subsum). For either parameter independently, a subset summand can have vanishing $t^3$ coefficient only if both members of each chosen spectral-weight pair are used: the two distinct magnitudes of this coefficient are $1$ and $8$. Using only one of the resulting low/high raw chords leaves a nonzero quadratic coefficient of size $24h$. Thus only the empty or full four-root parameter group contributes a constant polynomial, respectively $0$ and the appropriate signed $c$. No proper subset is the identically zero polynomial in the two independent actual parameters. The number of exceptional grid points is therefore $O(m)$ by bounded degree. For a fixed $0<\lambda<1$, discard any ordered four parameters with two indices closer than $m^\lambda$. This costs $O(m^{3+\lambda})$, and makes all sixteen corresponding raw magnitudes separated by $\gg m^{1+\lambda}$ (including crossings between distinct raw bands). All six true pair scores are distinct outside another $O(m^3)$ tuples: any nontrivial equality between different pair scores fixes the last true $\beta$ from the other choices, and $\beta$ is injective. The surviving $m^4-o(m^4)$ objects are consequently true 16-root fixed-gap rectangles with strongly proper edges, with the same low real-window frequency and no local-root-closeness inference. This count is in one actual fixed-gap bin; total paired word mass from this roster is $\asymp m^2$, not a power excess in the full moment. No dominant high quartet-score layer is asserted.

## 3. Arbitrary integer-progression windows, including prime powers

Let an AP in the actual lower score $\beta$ have $W$ terms and integer step $R>0$. If it meets more than one of the constructed scores then $R\ll m^6$. Its real range restricts the possible $j$ to an interval of length $\ll\min(m,1+WR/m^5)$. The additional modular constraint puts those actual indices in $L$ classes of pitch $\gg\sqrt{R/d}$, and in pitch $\gg\sqrt R$ when $d\nmid R$, unless the trivial one-candidate case described below already holds.

Indeed for $p\nmid6dh$, after dividing out the unit constant 9 the depressed cubic has linear coefficient $6h^2$. Over an algebraic closure of the $p$-adics, the sum of the three squared pairwise root differences of this cubic at any target equals $-36h^2$, a unit. At least one pair differs at valuation zero, so no integral test argument is at positive valuation from all three roots. Factoring the cubic shows that any argument solving the congruence mod $p^a$ is in one of three root balls of precision $\lceil a/2\rceil$. The input stride $B$ is a unit at these primes. At $p=h$ the surviving arguments are units and the derivative $27(t^2+2h^2)$ is a unit, so ordinary Hensel classes give full precision. At $2,3,d$ use the actual identity
\[
 \beta(t)-\beta(t')=9(t-t')(t^2+tt'+t'^2+6h^2).
\]
The bracket is odd; at three it has valuation one since $t,t'$ are both divisible by three and $h$ is a unit. At $d$ it is a unit by the selected $t_0$. Thus the lost local index exponents are at most $1,4,1$ respectively. If $d^2\mid R$, then two solutions would have $j\equiv j'\pmod d$, impossible in the true index interval. Multiplying the local pitches and their divisor-small menu via CRT gives the asserted bound, with the fixed 2 and 3 losses absorbed in the constant. Consequently
\[
 \#(\{\beta(t_j)\}\cap (b+R[0,W)))\ll
 L\left(1+{\sqrt W\over m^{3/2}}\right),
\]
and with $m^2$ in the denominator if $d\nmid R$. To optimize use $\min(m,WR/m^5)/\sqrt R\le\sqrt W/m^2$. For squarefree step the same proof using the full simple modulo-$p$ root bound improves the denominator to $m^4$ with $W$ (or $m^5$ if $d\nmid R$), without any condition on the offset. In particular any individual arbitrary AP of length $W\le m^{5-\epsilon}$, even if chosen after seeing the score roster, captures only a power-small fraction, as does a subpower union. If its period contains a bank prime $p\gg m$ unrelated to the input step, the elementary mod-$p$ polynomial root count by itself leaves at most three true indices.

## 4. The whole fixed-gap fibre can be made near-linear

We can select these genuine $h,t_0$ so that the **whole** fixed-gap fibre at the constructed $c$ in the same four-band alphabet has $q_c\ll Lm$. This proves the dispersed line is a subpower fraction of the actual complete fibre, not a vanishing-power artificially marked set.

The four raw bands have centers $t_0\pm4h$ and $2t_0\pm h$, and width at most $2Bm\le0.12d^2$. In any true vertex, comparison of the leading $t_0^3$ terms forces the same number of high bands on upper and lower side: an imbalance changes the leading score by at least $7t_0^3$, larger than all remainders and $126h^3$. Next comparison of the band offset terms $3k^2t_0^2(\pm h)$ or $3k^2t_0^2(\pm4h)$ forces the same total signs of band offsets; a nonzero change costs at least $24 t_0^2 h$. These comparisons follow directly by binomial expansion: $h/t_0\le1/500$ and the raw variation divided by $h$ is at most $0.12$, so their quadratic and cubic remainders and the specified nonzero gap are less than half either decisive threshold. Since raw parameters $t_j$ are all $t_0\bmod d$, any equal band multiset across the two pairs gives gap $0\bmod d$, impossible for $c=126h^3$ at large $d$. The only remaining pattern has one low and one high band on each side and swaps their two opposite offset signs. Its two orientations give $\pm126h^3\bmod d$; hence only the actual chart
\[
 U=(t_i+4h,\ 2t_j-h),\qquad
 L=(t_k-4h,\ 2t_l+h)
\]
is admissible (up to the reversible order within the pairs).

Put $u=i-k$, $v=j-l$, $w=i+k-j-l$, and $z=t_0+B(j+l)/2$, all exact. Expanding four times the actual gap minus $4c$, then dividing by $3B$, gives the conic equation
\[
\begin{split}
0={}&4(u+8v)z^2+32wzh+8(8u+v)h^2\\
 &+4Buw z+8B(w^2+u^2-v^2)h
   +B^2(u w^2+(u^3+8v^3)/3).
\end{split}
\]
With $u=v=w=0$ the four indices all coincide, exactly the displayed line. Otherwise its quadratic form is nonzero. The indices for which its leading binary form is degenerate, or the affine conic has zero completed-square constant, are contained in two nonzero bounded-degree polynomial loci in $(u,v,w)$. The coefficients are independent of the last index sum after replacing $z,h$ by $z/B,h/B$. To verify nonvanishing one can take $u=1,v=w=0$: the leading form is $4z^2+64h^2$, and after completing the square the remaining constant is $B^2/12$. There are $O(m^2)$ bad triples by the bounded-degree grid bound, hence $O(m^3)$ bad ordered indices (the last actual index sum has $O(m)$ choices).

For every bad index pattern not on the true line, the nonzero bivariate polynomial has $O(m^2)$ solutions in the two-dimensional integer box of side $O(m^2)$ for $(t_0,h)$, again by the bounded-degree grid bound. For every remaining pattern it has only $L$ solutions in that box. Indeed clearing the polynomial-height translation to the centre of the nondegenerate conic reduces it to a binary norm equation of nonzero integer right-hand side and polynomial coordinate heights. If split, count divisor pairs. Otherwise count the ideal divisors of the right-hand side in the maximal quadratic order and the units in the permitted size range. The number of ideals is divisor-small, and a real fundamental unit is bounded away from 1 uniformly; imaginary units are bounded. This gives $L$ without any uniform bound on discriminants or regulators. If a diagonal coefficient is zero one may swap coordinates, or directly use the split bilinear case.

The allowed set of pairs $(t_0,h)$ has size $\gg m^4/\log m$ by the prime number theorem on the fixed-ratio $h$ interval and by the constant parity/3 constraint and the exclusion of at most two classes mod $d$ for $t_0$. Among all these genuine choices the expected off-line pattern count is at most
\[
 {O(m^3)\,O(m^2)+O(m^4)\,L\over \gg m^4/\log m}
 \ll Lm .
\]
Choose an outcome with this bound; removing the single index at $h\mid t_j$ can only help. This proves $m-O(1)\le q_c\le Lm$, with the actual dispersion, arbitrary-AP obstruction and far-private rectangles of §§2–3. It demonstrably blocks only an inference from fixed-c geometry at near-linear depth. A proof using the full fixed-power excess is still free to rule out this model or to show it does not make a substantial proportion of all original octets.

[Reproduction experiment](../experiments/support-height-separated-fixed-gap-and-far-line.mjs).

[GitHub CI passed](https://github.com/Su-long-ai/math/actions/runs/48849902342/job/150212224246) on 104 true roots: the entire fixed-gap fibre has exactly the 26 constructed unordered-pair vertices, 456,976 exact conic expansions were checked, the six displayed true score weights are each 48, and modular root pitches were checked separately. The displayed roster belongs to the affine-line stratum already paid by the pure-cube Fano argument; it illustrates only the limits of a window inference without using that stratum removal. A genuinely line- and parabola-free obstruction at noncritical height is given [separately](support-cayley-wide-line-free-fixed-gap.md).
