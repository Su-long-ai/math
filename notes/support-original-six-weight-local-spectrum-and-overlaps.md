# The original six-weight operator: paid subalphabets and private overlaps

Status: verified reduction on the unmarked physical eight-root energy. The unrestricted cubic eighth moment is **open**. No assertion about the parent lane's common-neighbor/theta constructions; no auxiliary prime label or signed native lower is obtained.

Let $A\subset \mathbb Z$, $n=|A|$, of polynomial height $M$, $P$ the actual cubic, $F_B(\alpha)=\sum_{x\in B}e(P(x)\alpha)$, and $T_j(B)=\int |F_B|^j$. Write $F=F_A,T=T_8(A),T_6=T_6(A)$. As in the original induction, losses $L=M^{o(1)}$ can be used at polynomial height; alternatively retain all displayed moment factors without any polynomial-height conversion. We use $T_4(A)\le L n^2$ and the exact Cauchy $T_6(A)\le\sqrt{T_4(A)T}$ for power calibrations only. We do not use a full-interval Hua bound with the cardinality of an arbitrary sparse alphabet. To handle arbitrary sign cuts below, strip the standard exact binary exceptional score (per sign type), not all cuts on a single synthetic coordinate.

## 1. Local spectral contraction on the actual matrix

For any nominated opposite-sign physical slot pair in the original eight-root count, put
$$
 H_{xy}=N_6(P(x)-P(y))/T_6.
$$
Here $N_6(t)$ is the exact signed $3+3$ score count on $A$; it is symmetric. This is **exactly** the two-slot marginal after enumerating the other six slots, not a selected-edge graph. $H$ is the Gram matrix of $e(P(x)\alpha)$ against $|F|^6/T_6\$, with $H_{xx}=1$, nonnegative entries, and mean row sum $\lambda=T/(nT_6)$. In particular $\|H\|\ge\lambda$.

Call $B\subset A$ hereditarily paid with constant $K$ and exponent $a>4$ if $T_8(B')\le K|B'|^a$ for all physical subsets $B'\subset B$. For arbitrary complex coefficient vector supported on $B$, even-moment expansion bounds its extension by the one with absolute coefficient values. Sort the magnitudes $v_1\ge\cdots\ge v_b\ge v_{b+1}=0$, $b=|B|$; Minkowski followed by Cauchy gives
$$
 \|F_v\|_8\le K^{1/8}\sum_{r\le b}(v_r-v_{r+1})r^{a/8}
 \le K^{1/8}\|v\|_2\bigg(\sum_{r\le b}(r^{a/8}-(r-1)^{a/8})^2\bigg)^{1/2}.
$$
The last sum is $\ll_a b^{a/4-1}$ (no logarithmic factor). Since
$$
 v^*H v=T_6^{-1}\int |F_v|^2 |F|^6\le T_6^{-1}T^{3/4}\|F_v\|_8^2,
$$
we get
$$
 \boxed{\ \|H_{BB}\|/\lambda \ll_a (K n^4 b^{a-4}/T)^{1/4}.\ }
$$
For already-paid cubic-alphabet $a=5,K=L$ and $T\ge n^{5+\delta}$, the loss is $L n^{-\delta/4}(b/n)^{1/4}$, even for a macroscopic hereditary paid subset. With only inductive exponent $a=5+\delta$ and $T\ge K n^{5+\delta}$, the loss is instead $O_a$(b/n)^{(1+\delta)/4}$$; this is useful for a small fixed fraction but is **not** a uniform power on macroscopic inductive subsets.

For a unit eigenvector $u$ at eigenvalue $\Lambda>0$, $H^2\preceq\|H\|H$, so
$$
 \|\mathbf1_B u\|_2^2\le \frac{\|H\|\|H_{BB}\|}{\Lambda^2}.
$$
In particular any top eigenvector has at most the displayed power of its squared mass on a hereditarily paid block in a hypothetical power-excess input. Cross-block operator norms are bounded by the geometric mean of the two local norms, by the Gram factorization. This does **not** force either local marginal on a block chosen after a hidden endpoint.

## 2. An adaptive original-pair deletion that needs only aggregate payment

For each first physical root $x$, take any actual neighbor subset $B_x\subset A$, possibly chosen as a function of $x$. With $H_{xx}=1$, the Gram Cauchy inequality gives
$$
 \sum_{y\in B_x}H_{xy}\le (\mathbf1^*H_{B_xB_x}\mathbf1)^{1/2}
 \le T^{3/8} T_6^{-1/2}T_8(B_x)^{1/8}.
$$
Thus the original octet mass using these prescribed physical pairs is
$$
 \boxed{\ W \le \sqrt{T_6}\,T^{3/8}\sum_x T_8(B_x)^{1/8}.\ }
$$
No hereditary input is needed. When all $B_x$ are aggregate-paid $T_8(B_x)\le L b^5$, this is $W/T\le L(b/n^{3(1+\delta)/5})^{5/8}\$. Compare the straightforward degree cap $W\le nbT_6$ at $b<n^{(1+\delta)/2}\$. The gain is real for such **paid** adaptive alphabets; arbitrary cardinality alone is not a payment. Similarly, if every forbidden pair has both endpoints in some aggregate-paid $B_i$ of size at most $b$, with each root belonging to at most $D$ such subsets, then
$$
 W\le T^{3/4}\sum_i T_8(B_i)^{1/4}\le LDnb^{1/4}T^{3/4}
$$
by bounding the mass with both slots in a particular $B_i$. No disjointness assumption, no factor for the number of blocks.

## 3. Abundant exact overlap, but averaging cannot preserve all later marks

First discard octets with repeated physical roots; this costs $O(nT_6)$, since after exposing the repeated root the remaining six signed variables have coefficient bound $T_6$ for any prescribed score/constant. If desired, discard all binary exceptional subtotals in selected signed slot pairs at the same cost: their exact two-slot fibre is $O_P(n)$. In the remaining stock $mathcal T_*$, let $K_{xy}$ count the true octets at the nominated opposite-sign slots $(x,y)$, and let $T_*=|\mathcal T_*|$. Then
$$
 \sum_{x,y} K_{xy}^2\ge T_*^2/n^2.
$$
Given the first surviving octet, in any copy with an extra common actual root (not necessarily in corresponding positions) only five raw roots remain free. Every five-slot score coefficient at an arbitrary prescribed value is bounded by $\int|F|^5\le\sqrt{T_4$A$T_6$A$}$. Thus the total of such ordered pairs is $O(T_*\sqrt{T_4(A)T_6(A)})\$. At power excess this is $O(Ln^{7/2}/T^{3/4})=O(Ln^{-1/4-3\delta/4})$ relative to $T_*^2/n^2$. In particular almost all of the supplied lower consists of genuine fourteen-root objects, sharing exactly the nominated two physical roots.

Here is a limitation on where these overlaps live. For any signed $4|4$ subtotal cut, fixing both overlap roots of the second copy and prescribing its **exact** four-slot subtotal admits only $O(Ln^2)$ true second copies. Allocation $2|0$ costs $L\cdot Ln^2$ by the binary gate, and allocation $1|1$ costs $(Ln)^2$. This holds even if the exact value is picked arbitrarily as a function of the entire first octet. For residue prediction `subtotal mod p`, let $R_p=\max_c\#\{z\in A:P(z)\equiv c\pmod p\}$. Given the same two overlap roots and a residue target, there are $O(LR_p n^3)$ second copies: in the predicted side, choose all but one of the yet-unknown roots and read its residue (at most $R_p$ lifts), then use **exact** energy on the opposite shore, whose exact signed subtotal has now been determined. For $2|0$ the factors are $R_p n\cdot Ln^2$; $1|1$ gives $R_p n^2\cdot Ln$. If both overlap roots are on the opposite side, instead predict the complementary residue, since the exact signed total is zero. These bounds apply to arbitrary integer $p$ and the actual score fold, not to a claim that an old native $p$ is injective.

Consequently, on the actual overlap stock one can simultaneously forbid all finitely many corresponding exact cut subtotals of the first octet, and any early first-octet-dependent menu of $J$ cut/residue challenges having $R_p\le R$, whenever $LJR\ll n^{\delta-\eta}$. The loss is $O(LJR n^{-\delta})$ in the $T_*^2/n^2$ budget. This gives a true overabundance of **cross-bin** physical overlaps. It does not force same-$p$ common modulation, pay a late name, or upgrade the lower to same exact subtotal on all primitive charts. Indeed the latter exact restriction has the displayed power-small upper. Arbitrary bounds on such overlapped pairs alone do not refute the original excess; the two-root marginal's diagonal-free spectrum has still not been bounded by $n^{1/2+o(1)}$.

### Scope relative to other arguments

The local claims use the operator against the **full original** $A$, even when the test alphabet is paid by induction, a true small raw footprint, or an arithmetic upper. The overlap count leaves the first octet in the exact original stock, and explicitly pays strict common-bin restrictions rather than inheriting them after taking a second independent copy. It neither repeats the generic bounded-degree package-graph estimate nor treats the two-edge overlap as a theta/fan theorem.

## 4. Genuine critical-height endpoint: localization can be almost complete

There is an actual pure-cubic family, with two true distinct dilation branches, on which an aggregate-paid macroscopic branch by itself retains $1-o(1)$ of the full original operator norm. In particular an unconditional $n^{1/2+o(1)}$ bound on $H-I$, even at primitive critical height and with both whole-alphabet raw footprints large, is false. This does not contradict §1, which needs an **excess** over the paid bound and uses **hereditary** payment.

Take $P(x)=x^3$. Choose a small fixed $\eta>0$ permitted by Trevor Wooley's [*Sums of three cubes, II*, Theorems 1.2 and 1.4](https://www.math.purdue.edu/~twooley/publ/20150506sum3cub2.pdf), and take $J$ to be the $m^\eta$-smooth numbers in $[m,3m/2]$. The standard fixed-parameter smooth-number asymptotic gives $|J|\asymp_\eta m$; see the stated and quantified uniform form in [Hildebrand--Tenenbaum, *Integers without large prime factors*, (1.8)](https://www.numdam.org/item/JTNB_1993__5_2_411_0.pdf). Alternatively, for every exponent statement below one may avoid the smooth-number asymptotic: even only products of $k>1/\eta$ distinct primes from $[m^{1/k},(3/2)^{1/k}m^{1/k}]$, for fixed $k$, give $\gg_{\eta}m/(\log m)^k$ such numbers by the prime number theorem, and one may take that smaller $J$. This also supplies two coprime members of $J$ using disjoint prime sets. Put $B_0=mJ$, $B_1=(m+1)J\setminus B_0$, $A=B_0\sqcup B_1$. The true intersection before the assignment has at most one element, $m(m+1)$. Both branches have $\asymp n$ roots and $M\asymp n^2$ by the density asymptotic (or $M=n^{2+o(1)}$ by the elementary lower), and $\gcd(A)=1$ since $\gcd(J)=1$. They lie together in a single constant-factor root shell. In any nonzero two-slot raw linear footprint, the two cross-dilate reduced ratios have quotient $(m+1)^2/m^2$; at least one ratio has height $\ge m$, and its map on $J^2$ is injective since the shell width is smaller than $m$. Both whole-alphabet nontrivial sum and difference footprints, in particular, are $\gg n^2$.

Write $d=0.24871567$. Wooley's Theorem 1.2 is a **mixed** sixth moment with two complete and four smooth factors; coefficient positivity implies $T_6(J)\ll m^{3+d}$, with no pointwise dominance assertion. Theorem 1.4 gives $T_8(J)\ll m^5$. Later subset, dilation, and Minkowski give $T_6(A)\ll m^{3+d}$, $T_8(A)\ll m^5$. All four sums from the *undilated* $J$ are supported inside an interval of length $O(m^3)$, hence $T_8(A)\ge T_8(B_0)=T_8(J)\gg |J|^8/m^3$ by Cauchy. So $T_8(A)\asymp n^5$ with density (and $n^{5+o(1)}$ even with the elementary lower), and the actual six-weight mean satisfies
$$
 \lambda\gg n^{1-d-o(1)}=n^{0.75128433-o(1)}.
$$
Thus the large operator norm (and its off-diagonal version) is not by itself an eighth-moment power-excess witness.

In fact **every** genuine mixed eight-tuple using both branches is inexpensive. Record the assignment of its actual slots to branches. Its scalar equation becomes $m^3 S=(m+1)^3 U$ in signed, undilated branch scores, both $O(m^3)$. Coprimality leaves $O(1)$ candidate $(S,U)$, regardless of assignment and including $(0,0)$. For each candidate, the maxima of the signed coefficients for $1,\ldots,7$ roots in one branch are, omitting subpower losses,
$$
 1,\quad m,\quad m^{3/2},\quad m^2,\quad m^{(5+d)/2},\quad
 m^{3+d},\quad m^{(8+d)/2}.
$$
The first is cubic injectivity, and after undilation the others use absolute moments: $T_2$, Cauchy of $T_2,T_4$, the binary-divisor $T_4$, Cauchy of $T_4,T_6$, $T_6$, Cauchy of $T_6,T_8$, respectively. This estimates arbitrary prescribed signed scores, not just balanced sign counts within a branch. The products for $1|7,2|6,3|5,4|4$ are $\ll m^{4+d/2},m^{4+d},m^{4+d/2},m^4$, so the true total mixed mass is $\ll n^{4+d+o(1)}$.

Since $H_{xy}\le1$ and $T_6(A)\ge n^3$ from true permutations, this is enough for the actual cross-block operator:
$$
 \|H_{B_0 B_1}\|\le\|H_{B_0 B_1}\|_{\rm HS}
 \le\left(\sum_{x\in B_0,y\in B_1}H_{xy}\right)^{1/2}
 \ll n^{(1+d)/2+o(1)}.
$$
The block-diagonal part consequently agrees with the full operator up to $n^{-(1-3d)/2+o(1)}$ **relative** error. The larger-norm branch is a true macroscopic aggregate-paid $T_8(B_i)\ll |B_i|^5$ block (with subpower loss if using only the elementary smooth lower), and retains $1-o(1)$ of $\|H\|$. Repeated-root mass $O(nT_6(A))$ is negligible against the $T_8$ endpoint; even the Rayleigh lower after removing the actual raw diagonal keeps the same power. This example is stronger for six-weight localization than the scalar-circle lower alone, but makes no claim to disprove a stronger estimate **conditional on $T_8(A)\ge n^{5+\delta}$** for fixed $\delta>0$.

## 5. Genuine least-case conductance: the exact stock cannot nearly split

The critical obstruction in §4 disappears after a genuine ratio-maximizing subset step, in the **degree-normalized** sense. Suppose for some $a\ge5$ that $A$ maximizes $T_8(B)/|B|^a$ among its nonempty physical subalphabets $B$. Write $d_x=\sum_y H_{xy}>0$, $D(B)=\sum_{x\in B}d_x$, and $W(B,C)=\sum_{x\in B,y\in C}H_{xy}$. Then for every $B$ with $0<|B|\le n/2$, $C=A\setminus B$,
$$
 \boxed{\quad W(B,C)\ \ge\ \phi_a D(B),\qquad
 \phi_a =\frac{1}{7+8/(2^{a-1}-1)}\ \ge\ \frac{15}{113}.\quad}
$$
No eigenvector sampling, Fourier restriction, or extra trim is involved.

Indeed put $M_{\rm mix}=T-T_8(B)-T_8(C)$, the exact number of ordered true octets whose physical alphabet meets both sides. Each such octet has $i$ plus roots and $j$ minus roots in $B$, $1\le i+j\le7$. It contains $i(4-j)+(4-i)j\ge4$ cross-block opposite-sign pairs. Averaging over the 16 genuine opposite-sign slot choices, and using the symmetry of the two directions, shows $T_6W(B,C)\ge M_{\rm mix}/8$. The seven-root marginal counts a fraction $(i+j)/8\le7/8$ of that octet (by the exact plus/minus interchange symmetry), so $T_6D(B)\le T_8(B)+7M_{\rm mix}/8$. These claims allow every polynomial-score repeat in the original stock; they do not approximate the exact coincidence count.

With $\theta=|B|/n\le1/2$, extremality gives
$$
 M_{\rm mix}\ge T[1-\theta^a-(1-\theta)^a]
 \ge T(\theta-\theta^a)
 \ge (2^{a-1}-1)T_8(B).
$$
This proves the conductance statement. For a cut with the smaller-cardinality side having *larger* degree volume, its bound is stronger than the one needed with $\min(D(B),D(C))$; hence all cuts have the same normalized conductance.

For completeness this gives two immediate spectral statements without importing a graph theorem. Write $D=\operatorname{diag}(d_x)$ and $K=D^{-1/2}HD^{-1/2}$. If $f\ge0$ is supported in any $B$ of cardinality at most $n/2$, its superlevel sets also have that size and satisfy the displayed conductance. Coarea and Cauchy yield
$$
 2\phi_a \sum_xd_x f_x^2
 \le \sum_{x,y}H_{xy}|f_x^2-f_y^2|
 \le \left(8\mathcal E(f)\sum_x d_x f_x^2\right)^{1/2},
 \qquad
 \mathcal E(f)=\tfrac12\sum_{x,y}H_{xy}(f_x-f_y)^2 .
$$
Thus $\|K_{BB}\|\le 1-\phi_a^2/2$; a nonnegative $f$ suffices because the principal matrix is entrywise nonnegative and PSD. For the full operator take a function of $D$-mean zero, subtract its $D$-weighted median and use its two nonnegative parts. Each part has support of degree volume at most half, so the global conductance version applies. Their squared energies add to at most the original energy (edgewise sign comparison), while their squared norms add to at least the original squared norm (subtracting a constant from a mean-zero function). It follows that all nonstationary eigenvalues of $K$ lie in $[0,1-\phi_a^2/2]$. The sole stationary vector is proportional to $(\sqrt{d_x})_x$.

The ratio-extremal subset replacement with $a=5$ keeps any original power excess $T_8(A_0)/|A_0|^5\ge |A_0|^\delta$. For polynomial original height it also leaves polynomial height in the new size: the binary estimate and the elementary supremum bound give $T_8(B)\le L|B|^6$, so the new size is at least $|A_0|^{\delta-o(1)}$. What is ruled out is near-disconnection of the *old exact normalized matrix on the selected true alphabet*. This is a constant gain, not a power saving, and neither the normalized estimate nor ratio selection itself forces the absolute, unnormalized $H$ to have uniformly bounded row sums, or closes the unrestricted eighth moment.
