# Dominant-prime cuts: short partner displacements and structured compressed scores

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|\asymp\sqrt M$, and $P\asymp n^a$ for a fixed $0<a<1$. Primes $p\asymp P$ are allowed to range independently of any smaller CRT moduli. The bounds use actual root memberships. They do not cover all partners at a fixed cubic level or all high-energy compressed score supports.

## 1. A genuinely averaged upper for short corresponding displacements

Fix $\ell\ne0$ and any family $\mathcal B$ of actual ordered $B=(x_1,x_2,x_3,x_4)\in A^4$ with distinct positive roots and $\sum_i\epsilon_i x_i^3=\ell$, where $\epsilon=(+,+,-,-)$. In particular $\mathcal B$ may be the selected $q,r$-square half-block family in the [resultant off-diagonal inverse](crt-resultant-offdiagonal-and-hidden-row.md). Consider a distinct partner $B'\in A^4$ at the **same exact** level, with $x_i'\equiv x_i\pmod p$ in every coordinate. For $K\ge1$, the total number of prime-labelled pairs with all four $|x_i'-x_i|\le Kp$ is
\[
 O_a\bigl(|\mathcal B|(K^4+n)\bigr).\tag{1}
\]
More generally $K^4$ can be replaced by $\prod_i(1+K_i)$ for anisotropic displacement cutoffs, or by the size of any prescribed finite list of integer normalized displacement vectors for each $B$, provided that list is chosen independently of $p$. No condition is imposed on $q,r$ or on the partner's other residue matches.

Indeed put $u_i=(x_i'-x_i)/p$. At fixed $B,u$, the level equality, divided by $p$, is
\[
 3\sum_i\epsilon_i x_i^2u_i+3p\sum_i\epsilon_i x_i u_i^2+p^2\sum_i\epsilon_i u_i^3=0.
\]
There are at most two choices of $p$ unless all three coefficients vanish, that is, unless the affine line through $B$ in direction $u$ is contained in the level. There are at most six geometric such lines through any one of the displayed actual anchors, by the following elementary argument. The tangent $L(u)=\sum_i\epsilon_i x_i^2 u_i=0$ is the orthogonal complement of $B$ for the bilinear form of $Q(u)=\sum_i\epsilon_i x_i u_i^2$. The form is nondegenerate and $Q(B)=\ell\ne0$, so the restriction of $Q$ to $L=0$ defines a smooth projective conic. The plane section of $C(u)=\sum_i\epsilon_i u_i^3$ by $L=0$ has no line component over $\mathbb C$. To see this, a projective line on $C=0$ has coordinates given by four binary linear forms. Cubes of at most four nonproportional nonzero binary linear forms are linearly independent (send the finite set of slopes away from infinity and use the Vandermonde matrix). Thus the coordinates split into groups of proportional forms, each group with a cancelling cube sum. Nonconstancy requires at least two groups, so there are precisely two pairs and no zero coordinates. In each pair their ratio $\zeta$ satisfies $\epsilon_i+\epsilon_j\zeta^3=0$, hence $|\zeta|=1$. Membership in $L=0$ would also require $\epsilon_i x_i^2+\epsilon_j x_j^2\zeta=0$ in each pair, forcing equality of distinct positive roots. This is impossible. The plane cubic and smooth conic therefore have no common component and meet in at most six projective directions by Bézout. Along each actual line project to one nonconstant coordinate, giving at most $n$ partners, each with $O_a(1)$ prime labels because any one nonzero difference is at most $M$. The non-line directions cost at most twice the number of vectors enumerated. This proves (1), including the exceptional geometry without an assumption that the fibre contains no lines.

For comparison, if actual $p$-row sizes are capped at $\Delta\ll n^{1-a+\eta}$, the generic fixed-anchor bound over the prime range chooses two opposite partner roots then completes by a binary cube difference, giving $O_\eta(M^\eta P\Delta^2)=O_\eta(M^{O(\eta)}n^{2-a})$ per anchor. Formula (1) improves this by a fixed power whenever $K\le n^{(2-a)/4-\varepsilon}$, for fixed $a<1$ and $\varepsilon>0$ (with the loss depending on both). It does not bound partners with four unconstrained macroscopic displacements.

## 2. A rank-one bound gaining the actual prime stride

For an integer AP $I=b+g\{0,\ldots,H-1\}$ of $H\ge1$ terms, $g\ge1$, for any fixed $y\in[1,M]$ with $p\nmid y$, one has
\[
 \#\{1\le x\le M:x\equiv y\pmod p,\ (x^3-y^3)/p\in I\}
 \ll_{a,\eta} M^\eta\bigl(1+(H/p^2)^{1/3}\bigr).\tag{2}
\]
The shift and step are arbitrary and may themselves depend on $p,y$. Sign reversals of the scores leave the same statement. For a singleton it follows by monotonicity; if $g>2M^3/p$ it again follows immediately since the attainable normalized score span is at most $2M^3/p$. Otherwise $pg$ has polynomial height. The congruence implied by being in $I$ is
\[
 x^3\equiv y^3+pb\pmod{pg}.
\]
For any prime power $s^e\Vert pg$ one gets at most three root classes with a common effective period $D_s\ge s^{e/3}$: if the right side vanishes modulo $s^e$, take $D_s=s^{\lceil e/3\rceil}$; otherwise any solution has its $s$-valuation $j<e/3$ forced, and the unit cube congruence has at most three possible classes, lifting to root period $s^{e-2j}$. For $s=p$, all roots are units (the right side is congruent to $y^3\ne0\pmod p$), so the effective period is the **full** $p^{v_p(pg)}$, not a cube root. Multiplying the periods by CRT gives at most $3^{\omega(pg)}\ll_\eta M^\eta$ classes of effective spacing
\[
 D\ge p^{2/3}(pg)^{1/3}.
\]
The fixed interval of cube values has length at most $pgH$, so its positive real cube roots span at most $(pgH)^{1/3}$. In that span at most $1+H^{1/3}/p^{2/3}$ roots can lie in each residue class. This proves (2). This is a gain over the [generic translated progression cube count](cubic-scalar-progression-cuts.md) because it preserves the actual dominant unit stride, even when $p\mid g$. It does not assume other primes dividing the step are regular.

### Consequences for compressed-score inverse chunks

For the true p-unit p-strides write $C_p=\{(x^3-y^3)/p:x,y\in A,\ x\ne y,\ x\equiv y\bmod p,\ p\nmid y\}$. On any cover by APs of lengths $H_1,\ldots,H_K$, the number of genuine marked chords, hence also the number of distinct values of $C_p$ there, is at most
\[
 O_\eta\left(M^\eta n\sum_{j=1}^K\bigl(1+(H_j/p^2)^{1/3}\bigr)\right).\tag{3}
\]
When $a>2/3$, the BSG output scale in the [same-prime inverse](independent-prime-stride-inverse.md#separate-same-prime-inverse-on-a-compressed-score-support) is $n^2/P=n^{2-a}$ and is smaller than $P^2$. Thus any rank-one AP of that near-maximal size, or a row-sparse GAP with at most $n^{1-a-\varepsilon}$ such AP slices of lengths at most $p^2$, has a fixed power fewer than $n^2/P$ actual marked values, choosing the inverse and divisor losses sufficiently small. This is prime by prime, so also rules out a many-prime inverse supported on these shapes.

There is a separate **normalized-span exclusion**, without any rank hypothesis. If the entire candidate chunk lies in an AP of step $g$ and integer normalized diameter $H-1$, with $H\le n^{3-a-\varepsilon}$, (2)–(3) bound its true chord count by
\[
 O_\eta\bigl(M^\eta(n+n^{2-a-\varepsilon/3})\bigr).
\]
In particular this applies to any rank GAP with all integer steps divisible by $g$, and $1+\sum_j |d_j|(L_j-1)/g\le n^{3-a-\varepsilon}$ (take the gcd pitch for the strongest bound). No modular properness or small physical diameter before dividing by $g$ is required.

### Also a fixed-level partner cut independent of the smaller primes

For each $B\in\mathcal B$ and $p$, choose a family of $K$ APs in the **compressed score of one specified corresponding p-chord** $(x_i',x_i)$, with lengths at most $H$. This family can depend arbitrarily on $B,p,q,r$ but not on the partner. Assume the selected anchor is a p-unit. For such partners, choose $x_i'$ via (2), a coordinate of the opposite sign among the remaining partner roots in its p-row (at most $\Delta$ choices), and finish the last nonzero binary difference using divisors. Thus the total summed over $p$ is
\[
 O_\eta\bigl(M^\eta |\mathcal B|P\Delta K(1+(H/P^2)^{1/3})\bigr).
\]
When the AP budget is $o(\Delta)$ by a fixed power, this removes the marked branch regardless of which q,r-square pattern the first block was selected from. The shape cannot be picked after knowing the true partner.

## 3. What two genuine shifts in a thick rank-two GAP do and do not give

Let $b+d_1[0,L-1]+d_2[0,K-1]$ be an **integer proper** rank-two GAP of true compressed scores at one p, and decompose into its $K$ AP rows in direction $d_1$. Assume $L<p^2$, p-unit roots, and true root p-row cap $\Delta$. Join actual anchors $y\in A$ to the AP row indices $j$ reached by some marked $x\equiv y\pmod p$. Each edge has $O_\eta(M^\eta)$ actual witnesses by (2) (for a lower count pick one deterministically). With $E$ graph edges, if $E/n$ and $E^2/(nK^2)$ grow by fixed powers, Cauchy yields $\gg E^4/(n^2K^2)$ ordered $K_{2,2}$'s: sum $d_y(d_y-1)$ over y for the total AP-row-pair codegree, then apply Cauchy to those codegrees. In a balanced near-maximal rank-two box $L,K\asymp(n^2/P)^{1/2}$, $E\ge n^{2-a-o(1)}$, this gives $n^{4-o(1)}/P^3$ such true double shifts.

For rows $(j,k)$ with difference $h=j-k$, each participating y has two actual partners $x_1,x_2$ in the same p-row. Their compressed score is in the **derived AP**
\[
 (x_1^3-x_2^3)/p\in d_2 h+d_1[-L+1,L-1].
\]
Let $V_h$ count genuine ordered p-chords which satisfy this condition. Formula (3) gives $V_h\ll_\eta M^\eta n$. Also $\sum_h V_h\le4W_p$, where $W_p$ is the total count of ordered p-unit p-strides: the difference coordinate box splits into four translated copies of subboxes of the original proper box, so any fixed scalar has at most four coordinate representations in the difference box. For each fixed actual $(x_1,x_2)$ at difference h, first choosing y in their p-row gives at most $\Delta$ possible starts $(j,k)$ by properness. At any fixed $(j,k)$ the same chord yields at most $O_\eta(M^\eta)$ anchors y, by applying (2) with $x_1$ fixed and reversing signs. If $r_{j,k}$ is the AP-row codegree, then $\sum_j r_{j,j-h}\le\Delta V_h$ and $\max_j r_{j,j-h}\ll_\eta M^\eta V_h$. Consequently the preceding arithmetic input alone supplies only
\[
 \sum_{j\ne k}r_{j,k}^2\ll_\eta M^\eta\Delta\sum_hV_h^2\ll_\eta M^\eta n\Delta W_p.
\]
With $\Delta$ near $n/P$ and $W_p$ near $n^2/P$, this is $n^{4+o(1)}/P^2$, still one factor $P$ above the lower bound (and the same gap after summing over primes). In particular a double shift certifies an exact short AP for a **difference of two chord scores**, not a short physical row holding the original BSG chunk. No such common-row conclusion is claimed. A further restriction on actual witness overlaps across AP-row starts, or an independent signed arithmetic average, is needed.
