# Arithmetic cuts for genuine CRT figure-eights

This works with the exact figure-eight configurations of [the magnetic eight-cycle inverse](crt-magnetic-eight-cycle-inverse.md), not with arbitrary modular score coincidences. Let $A\subset[1,M]\cap\mathbb Z$, $n\asymp\sqrt M$, and consider a simple actual CRT bipartite graph at distinct primes $p,q\asymp P\asymp n^{1-\kappa}$ having at most $O(P)$ vertices on each side and degree at most $\Delta\ll n^{\kappa+4\delta}$. Each edge is one actual root and the retained roots are injective modulo $pq$. A figure-eight here consists of two squares sharing exactly one graph vertex with eight distinct root edges and opposite nonzero signed cube scores. Orient the squares to have the same score $t\ne0$. By symmetry it suffices to consider the common vertex on the $p$ side (the shared row). All multiplicities or orientation choices cost at most a fixed factor. The target extraction has $\gg n^{6\kappa-14\delta}$ total figure-eights **and/or** simple eight-cycles per good prime pair.

## 1. Arbitrary adaptive algebraic curves in the partner's two lengths

After the first square, including its exact score $t\ne0$ and common row $r$, has been specified, prescribe any nonzero real polynomial $F(h_1,h_2)$ of total degree at most $d_0$ in the second square's two signed p-row chord lengths. Here the second square has edges $(a,b,c,d)$ with $(a,b)$ in row $r$, $(c,d)$ in its other p-row, and $a\equiv c$, $b\equiv d\pmod q$; write $h_1=a-b$, $h_2=c-d$ and $t=(a^3-b^3)-(c^3-d^3)$. Then
\[
 \#\{\text{actual partner squares}: F(h_1,h_2)=0\}
 \ll_{d_0,\eta}M^\eta\Delta.\tag{1}
\]
Thus a family of $J$ curves per first square has total cost $O_{d_0,\eta}(M^\eta JP\Delta^4)$ per prime pair. In particular this beats the extracted scale for $J\le n^{3\kappa-1-\varepsilon}$, with $\delta,\eta$ sufficiently small in terms of $\varepsilon,\kappa$. The polynomial can vary arbitrarily with the first square and prime pair. This includes curves with linear components, either coordinate fixed, weighted ordinary sums, a small list of length-ratio bands specified by exact equations, and the binary-norm resonance $h_1^3-h_2^3=4t$.

**Proof.** This localizes the integer resultant proof of [the actual length cuts](algebraic-length-hypersurface-cuts.md) to the graph. A nonzero integer polynomial of degree $\le d_0$ and height $M^{O_{d_0}(1)}$ can replace $F$: evaluate all monomials of degree $\le d_0$ on its attained integer length pairs and take a nonzero kernel vector by minors of maximal independent rows/columns. The real relation ensures nontrivial nullity. Strip factors $h_2$ since $h_2\ne0$, leaving $H(w)=F(w,0)\not\equiv0$. The anchor $a$ has at most $\Delta$ possibilities. Set $w=a-b$ and
\[
 G(a,w)=a^3-(a-w)^3-t.
\]
At every solution $h_2$ divides both $G(a,w)=c^3-d^3$ and $H(w)$, the latter by $F(w,h_2)=0$. Consequently $h_2$ divides the integer resultant $R(a)=\operatorname{Res}_w(G(a,w),H(w))$ by the resultant Bézout identity. This is not identically zero in $a$: at every root $w_0$ of $H$ with $w_0\ne0$, $G(a,w_0)$ is a genuine quadratic in $a$, whereas $G(a,0)=-t\ne0$. If $H$ is constant nonzero the resultant is a nonzero constant. There are only $O_{d_0}(1)$ exceptional anchors $a$ with $R(a)=0$; for each choose $b$ in row $r$ in at most $\Delta$ ways and use the divisor-size bound for the remaining nonzero cube difference. A zero remaining score has no actual distinct $(c,d)$.

For ordinary anchors enumerate the signed divisors $h_2$ of the polynomial-height nonzero integer $R(a)$. Unless $F(w,h_2)\equiv0$, at most $d_0$ choices of $w$ remain and then $b$ is fixed and the known $h_2$ leaves only a quadratic in $c$. The exceptional fixed $h_2$ values where the specialization vanishes identically number $O_{d_0}(1)$ (they are common roots of the coefficient polynomials in $h_2$). In this branch the same $\Delta$ bound on partners, rather than an $n$ bound, follows by **true CRT injection**: for each $a$ one has $b\equiv a-h_2\pmod q$ and $b\equiv r\pmod p$, so there is at most one actual $b$. Complete $(c,d)$ as above. This proves (1) also for curves fixing the opposite length. Finally count $O(P\Delta^3)$ first squares by a three-edge spanning tree, giving the stated mixed bound.

## 2. One actual transverse chord in a short or displaced band

For a row pair $(r,s)$ and common column $j$, let $x_{rj},x_{sj}$ be its two actual roots, and set $v_{rs,j}=x_{rj}^3-x_{sj}^3$ and $h_{rs,j}=x_{rj}-x_{sj}$. These are the transverse (q-column) chords. Their ordinary lengths are all in **one** residue modulo $pq$: they are $0\bmod q$ and $r-s\bmod p$. At each ordered row pair choose any list of at most $J$ exact transverse lengths, independently of the actual square. The number of figure-eights in which one specified transverse chord comes from such a list is
\[
 \ll_\eta M^\eta P\sqrt{J}\,\Delta^{9/2}.\tag{2}
\]
In particular a signed length band of width $B$ allows $J\le1+B/(pq)$, even if its position varies with the row pair. This beats extraction for $J\le n^{5\kappa-2-\varepsilon}$, $\kappa>2/5$, with sufficiently small $\delta,\eta$. A single bound $B\le n^{3\kappa-\varepsilon}$ suffices. Thus near $\kappa=1/2$, transverse length bands of width just below $n^{3/2}$ are removable; there is no shortness assumption on the other seven root edges.

**Proof.** Let $m_{rs}$ be the number of common columns of rows $r,s$, so $m_{rs}\le\Delta$ and $\sum_s m_{rs}\le\Delta^2$. For one row pair use the multiset $W=\{v_{rs,j}\}$ with cardinality $m=m_{rs}$; any scalar value has multiplicity at most $D\ll_\eta M^\eta$ by nonzero cube-difference factorization. For each signed length $h$ let $W_h$ be its submultiset. Write $F_W(\alpha)=\sum_{v\in W}e(\alpha v)$. At fixed $h$, distinct actual lower root values $u,u'$ give
\[
 ((u+h)^3-u^3)-((u'+h)^3-u'^3)=3h(u-u')(u+u'+h).
\]
Thus $r_{W_h-W_h}(|v|)$ for $v\ne0$ is zero unless $h\mid v$, and otherwise $O_\eta(M^\eta)$ by splitting the two linear factors. At zero it is just $|W_h|$, since the cube difference is strictly monotone in the lower root on its positive domain with fixed nonzero length. For each nonzero $v$ there are only divisor-many signed $h\mid v$. Expanding the mixed square gives
\[
 \sum_h\|F_{W_h}F_W\|_2^2
 =\sum_v r_{W-W}(v)\sum_h r_{W_h-W_h}(v)
 \ll_\eta M^\eta m^2,
\]
using $r_{W-W}(0)\le Dm$. Cauchy in the length list then shows $\|F_{W^J}\overline{F_W}\|_2\ll_\eta M^\eta\sqrt J\,m$, where $W^J$ retains its marked lengths. For the unrestricted set $\||F_W|^2\|_2\ll_\eta M^\eta m^{3/2}$ by $r_{W-W}(v)\le Dm$. These bounds retain actual root weights; the divisor saving on the length sum is not a completion over all centers.

For each shared row $r$, the exact nonzero score multiplicity of candidate first squares is the coefficient of $\sum_{s\ne r}|F_{W_{rs}}|^2$ (with the marked factor replaced by $F_{W_{rs}^J}\overline{F_{W_{rs}}}$ when needed). Nonzero scores exclude repeated columns, and allowing extra intersections with the other square for an upper bound is legitimate. By Minkowski the restricted norm is $O(M^\eta\sqrt J\,\Delta^2)$ and the unrestricted norm $O(M^\eta\Delta^{5/2})$. Pair exact same coefficients by Cauchy, then sum over $r$ to obtain (2). For variable list sizes $J_{rs}$, the more precise bound is $O(M^\eta\sum_r(\sum_s \sqrt{J_{rs}}m_{rs})(\sum_s m_{rs}^{3/2}))$.

The same mixing gives $O(M^\eta P\sqrt L\,\Delta^{9/2})$ if one of the two row pairs has codegree $m_{rs}\le L$, by replacing its unrestricted norm with $O(M^\eta\sqrt L\,\Delta^2)$. If both row pairs have this property, the bound improves to $O(M^\eta P L\Delta^4)$. A finite list of possible opposite rows selected after the common vertex and primes, independently of the first square, can also be handled by a spanning tree: a fixed shared/other row pair has only $O(\Delta^2)$ first squares, and a fixed score at its shared row has $O(M^\eta\Delta^2)$ partners. For example $s=-r\bmod p$ is harmless.

## 3. Average over primes: a close-to-full row matching can occur only rarely

This uses one fixed actual input $A$ across the prime pairs. Fix a prime $p$ and distinct original root classes $A_r,A_s$ modulo $p$, with sizes $N_r,N_s$. If a CRT matching at another prime $q\asymp P$ pairs at least $\max(N_r,N_s)-J$ roots of these two classes, using distinct q-residues, where
\[
 \ell=2J+1,\qquad \ell<N_r,N_s<p-\ell,
\]
then there are only $O(J+1)$ such primes $q$ for this ordered pair of original classes. The cut uses genuine matched roots and applies even when other roots have been removed from the graph separately for each $(p,q)$.

**Proof.** Put $P_r(z)=\prod_{x\in A_r}(1-xz)$, $P_s(z)=\prod_{y\in A_s}(1-yz)$, and let $C(z)=P_r(z)/P_s(z)\in\mathbb Z[[z]]$ be the Taylor series at zero. Matched distinct roots modulo $q$ give common factors, so $C\bmod q$ is a rational function with numerator and denominator of degrees at most $J$ and constant terms one. This remains true if one common residue is zero, since the factor for a zero root is $1$, and removing all matched pairs still leaves at most $J$ roots on each side.

Consider the integer matrix whose columns correspond to coefficients of $V$ of degree at most $\ell$, and whose $\ell+2$ equations are the coefficients of $z^{\ell+1},\ldots,z^{2\ell+2}$ in $VC(z)$. Modulo such a $q$, its kernel has dimension at least $\ell-J+1$: multiply a valid denominator of $C$ by every polynomial of degree at most $\ell-J$. But the matrix has full column rank modulo $p$. Indeed $C\bmod p=(1-rz)^{N_r}/(1-sz)^{N_s}$. If a nonzero $V$ were in the kernel, let $U$ be the degree-$\ell$ Taylor truncation of $VC$. Then $VC-U=O(z^{2\ell+3})$ in $\mathbb F_p[[z]]$. Strip the common initial factor $z^d$ from $U,V$, leaving polynomials of degree at most $\ell'=\ell-d$ with nonzero constants and approximation through order at least $2\ell'+2$. The logarithmic derivatives of $U/V$ and $C$ agree modulo $z^{2\ell'+2}$ (the derivative loses one in the order of vanishing). On clearing denominators, their numerator difference is
\[
 (1-rz)(1-sz)(U'V-UV')-UV\bigl(-N_r r(1-sz)+N_s s(1-rz)\bigr),
\]
using the stripped $U,V$. It has degree at most $2\ell'+1$ and must vanish identically. At least one of $r,s$ is nonzero. At its pole the residue of $C'/C$ is $N_r$ or $-N_s$ modulo $p$, while the possible residue of $(U/V)'/(U/V)$ is an integer of absolute value at most $\ell'$. The given bounds on the row sizes make this impossible. Thus choose an $(\ell+1)$-row minor $D_{rs}$ nonzero modulo $p$.

The coefficients of $C$ used are of height at most $(CMn)^{O(\ell+1)}$: expand the denominator factors as geometric series and the numerator factors as linear polynomials. Consequently $\log|D_{rs}|\ll(\ell+1)^2\log M$, including the determinant summation. Rank deficiency at each matching prime implies $q^{\ell-J+1}\mid D_{rs}$; perform invertible elimination modulo $q$ on the fixed minor and use its forced zero rows (or its Smith form). Since $q\asymp n^{1-\kappa}$ and $M\asymp n^2$, each such prime contributes $\gg(\ell-J+1)\log M$ to $\log|D_{rs}|$. Their number is $O((\ell+1)^2/(\ell-J+1))=O(J+1)$ as asserted.

Per fixed $p$, the near-full branch has only $O((J+1)n^2)$ possible first squares over all $q$: each row pair has $O(J+1)$ prime labels, and its square count is at most $\min(N_r,N_s)^2\le N_rN_s$. For each square fix its actual shared row and score and choose the partner's two shared-row roots in $\Delta^2$ ways, then complete the opposite chord by the divisor bound. Thus total genuine figure-eights in this branch over $(p,q)$ are
\[
 \ll_\eta M^\eta P(J+1)n^2\Delta^2.
\]
This beats the total extracted scale $n^{2+4\kappa-14\delta}/(\log n)^2$ for $J+1\le n^{3\kappa-1-\varepsilon}$ and small enough $\delta,\eta$. Very small rows can instead be treated as low codegrees by §2 when its parameter is sufficient; the assertion does not claim control in the entire interval of intermediate overlaps. If a bounded fraction rather than all but a small power of each row is matched, the rank deficit here no longer improves the generic power.

**Unresolved.** These estimates remove arbitrary low-degree partner length selectors, short/displaced transverse bands, low row overlap in the stated range, and near-perfect high overlaps on average. They do not force an algebraic selector or bound figure-eights with genuinely varying long transverse lengths and intermediate row overlap. Neither does this note treat the independent simple eight-cycle branch.
