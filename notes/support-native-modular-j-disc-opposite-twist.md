# Common-prime numerical $j$, discriminant and opposite-twist fourth trace

**Proved.** In a fixed true scalar book at a common good test prime $q$, the two actual numerical two-edge **products** of $j$ and of $\Lambda-4\kappa^2$ determine a bounded set of true middle rows between two known real target rows with distinct same-side raw moment pairs, up to the usual subpower exact pair-score lift. This includes product values $1$. Consequently a simultaneous multiplicative-character average of a *positive mixed opposite-twist fourth trace* costs only the original diagonal coefficient budget. This is an upper on an actual average and not an automatic lower for these twists.

Use $f=X^3+\kappa X$, $\kappa\ne0$, and $B=4\kappa^2$ in $\mathbf F_q$, with $q>3$ and $q\nmid\kappa$. The original rational labels on a fixed physical binary side are
\[
 j(\Lambda)=\frac{64(3\Lambda-16\kappa^2)^3}{\Lambda^2(\Lambda-B)},\qquad D(\Lambda)=\Lambda-B .
\]
Use only actual good edges $\Lambda\notin\{0,B,16\kappa^2/3\}\bmod q$. This is the genuine lifted $j$ from literal raw $L,U$, not any shifted-plane use of the unlifted old quartic. $D$ is a chosen numerical representative of the discriminant squareclass up to the fixed sign. An arbitrary multiplicative character of $D$ is a new test, not an already supplied geometric sign.

## 1. Two same-side numerical labels with both endpoints exposed

Fix values $U=j(\Lambda_1)j(\Lambda_2)\ne0$ and $V=D(\Lambda_1)D(\Lambda_2)\ne0$. The second equation rewrites
\[
 \Lambda_1=B+V/(\Lambda_2-B).
\]
After substitution, $j(\Lambda_1)j(\Lambda_2)$ as a rational function of $\Lambda_2$ has numerator and denominator of degree at most six. It is nonconstant: at $\Lambda_2=\infty$, $j(\Lambda_2)$ tends to the nonzero $1728$, while $\Lambda_1\to B$ and $j(\Lambda_1)$ has a genuine simple pole. Thus at most six ordered pairs of $\Lambda$ values occur. The proof is valid over the algebraic closure, including $U=V=1$. The same argument works with $j(\Lambda_1)/j(\Lambda_2)$ when the discriminant datum is a product.

For completeness, the ratio datum $D(\Lambda_1)/D(\Lambda_2)=V$ instead yields $\Lambda_1=V\Lambda_2+B(1-V)$. If the $j$ ratio becomes constant, the limit at infinity forces the constant to be $1$. The affine map must preserve the unique double pole at $0$ and the unique simple pole at $B$, hence $V=1$. This is the only exceptional ratio/ratio identity branch. If the $j$ datum is a product instead, constancy is impossible for **any** $V$, since the triple zero of one factor would have to equal the two distinct poles (multiplicities two and one) of the other.

For the two known actual target same-side moment pairs $(S_i,A_i)$ and unknown source same-side moments $(S,A)$, each recovered $\lambda_i$ gives the real lifted equation, reduced modulo $q$,
\[
 3(A-A_i)^2+\big((S-S_i)^2+2\kappa\big)^2-\lambda_i=0.
\]
It is geometrically irreducible: as a quadratic in $A-A_i$ its quartic discriminant (up to a nonzero constant) is not a square over the algebraic closure because $\lambda_i\ne0$ and the two quadratic factors have distinct constants, at least one with simple roots. Distinct target moment pairs make the two curves distinct irrespective of $\lambda_i$, by comparing the $A$ and $S^3$ coefficients. Bézout gives at most $16$ source moment pairs per recovered $(\lambda_1,\lambda_2)$. Each moment pair gives at most two ordered source raw residue pairs. On an injective raw root set at $q$ these give at most $192$ actual same-side pairs. More generally, if each residue has at most $m_q$ actual roots in the relevant shore, this bound is $192m_q^2$. At **fixed exact true scalar $t$** and with the opposite pair score nonzero, a divisor count recovers the other true source pair, just as in the exact [$j$ readout](support-native-absolute-j-cross-readout.md). No attachment of $q$ to an exact unshifted score difference was used.

## 2. An opposite-twist average with the original coefficients

Let $W$ be the actual signed or complex matrix on the old full-state physical rows at one exact $t$. Or use two possibly different genuine weighted books $A_0,B_0$ on the same actual row/column dictionaries. Both matrices must read the same physical binary side in this calculation. For two multiplicative characters of $\mathbf F_q^\times$, define
\[
 A^+_{rc}=(A_0)_{rc}\,\chi(j_{rc})\psi(D_{rc}),\qquad
 B^-_{rc}=(B_0)_{rc}\,\overline{\chi(j_{rc})\psi(D_{rc})}.
\]
The mixed fourth trace is genuinely nonnegative:
\[
 T_{\chi,\psi}=\operatorname{Tr}(A^+ A^{+*} B^- B^{-*})
 =\|A^{+*}B^-\|_{\mathrm F}^2.
\]
Its expanded phase is the character of the two **products along the same row**, namely
\[
 \chi\!\left(\frac{j_{rc}j_{rd}}{j_{sc}j_{sd}}\right)
 \psi\!\left(\frac{D_{rc}D_{rd}}{D_{sc}D_{sd}}\right).
\]
It is not the ratio/ratio matching that arises from one conventionally twisted fourth norm. Averaging all pairs of characters is exact indicator matching of the two product labels. This preserves all original base coefficients and does not presume independently uniform phases on an edge.

For fixed $(c,d)$ having distinct same-side moment pairs, each admissible product bucket has size $\mathcal D\ll m_q^2 M^\varepsilon$ by §1. Cauchy on the two original row sums gives, for the sum of the absolute surviving coefficients, at most
\[
 \mathcal D \sum_r |(A_0)_{rc}|^2 |(B_0)_{rd}|^2
\]
after summing the buckets. Summing $(c,d)$ is bounded by $\mathcal D\sum_r A_2(r)B_2(r)$, with $A_2(r)$ and $B_2(r)$ the original squared row norms.

The exceptional pairs of columns with identical same-side residue moment pairs have degree $O(m_q^2 M^\varepsilon)$: knowing one true column determines its same-side pair residues up to order; lift these at the stated multiplicity and then use the true $t$ score divisor on the other side. For those pairs, bound the square of the inner product directly by $A_2(c)B_2(d)$ and sum over this bounded-degree relation, giving at most
\[
 O(m_q^2 M^\varepsilon)
 \left(\sum_c A_2(c)^2\right)^{1/2}\left(\sum_d B_2(d)^2\right)^{1/2}.
\]
Here $A_2(c), B_2(d)$ are squared column norms. Thus at $A_0=B_0=W$ and $m_q=1$ the character average costs $M^\varepsilon$ times
$\sum_r\|W_{r,*}\|_2^4+\sum_c\|W_{*,c}\|_2^4$. This argument also applies level by level to a direct sum of true full-state blocks, since each such original vertex determines its own exact scalar $t$. It does not apply unchanged to a coarsened state not determining that $t$.

[Exact regression](../experiments/verify_support_native_modular_j_disc_opposite_twist.js) enumerates all live $\Lambda$ pairs over several small good prime fields and verifies the product/ratio distinctions, actual true-state moments, and the full opposite-twist survivor count and coefficient budgets on the frozen sixteen-root fixed-$t$ square. The character projection is checked as the exact product matching; a sample of nontrivial character choices also verifies the mixed Gram phase orientation. It exhausts all live label pairs over 13 prime fields and checks the moment-curve intersections directly on the actual two-center fixtures; at the common $q=197$ the true row product buckets of two distinct target columns have size at most one, on both binary sides. The mixed actual survivor sums are $322738$ and $316018$ on the upper and lower sides respectively, with no coefficients reweighted.

**Not proved.** At a fixed couple of characters (including the old untwisted pair), the fourth trace may exceed this average. Dividing out the factor of $(q-1)^2$ requires a genuine supply of positive lower on sufficiently many tests, or a stronger connection to the existing signed operator. Unlike a diagonal gauge, $\chi(j)\psi(D)$ can change the old operator. This calculation takes all four readings at **one common good test prime**, not independently on the four different original geometric divisor primes of a rainbow. It makes no scalar eighth-moment closure claim.

## 3. A growing true fixed-$t$ obstruction to exporting the old lower

The lack of an arbitrary lower transfer is genuine even for a large physical cubic book with a root-scale first divisor prime, all old/recut port flags, and true global signed raw/score privacy at both primes. What is *not* imposed in this obstruction is that the common test prime divide the old transverse difference on every edge; that is not a hypothesis in §§1–2 either.

Take a growing prime $p\equiv1\bmod4$ and choose $1<B_0<p$ with $B_0^2\equiv-1\bmod p$. At $f=X^3-X$ define the genuine old full row
\[
 R(s)=(s+B_0^2,\ B_0s-1;\ B_0s+1,\ s-B_0^2),
 \qquad 2B_0^2<s\le 2B_0^2+p.
\]
Then its scalar is identically $t=2B_0^2(B_0^4-1)\ne0$ and $p\mid t$. The $p$-scale parameter interval and all positive roots have polynomial height $O(p^3)$. Choose a separate common good test prime $q\asymp p$, larger than $p$, avoiding the prime divisors of
\[
 B_0(B_0^2-1)(B_0^6-1)(B_0^2+B_0+1)
 \big((B_0+1)^4+3(B_0^2+1)^2\big)t.
\]
There are only boundedly many such bad primes of size at least $p$; even finitely many disjoint Bertrand intervals suffice for a choice.

At either prime the two slot slopes $1,B_0$ are nonzero and distinct up to sign or cube-sign, and slots of the same slope have distinct offsets. Thus within a row the signed raw and signed score equalities are nonidentity polynomials in $s$ of degree at most three. Between a fixed selected row and a candidate row, each of these equalities excludes only $O(1)$ candidates. The lifted $\Lambda$ on either physical binary side comparing $R(s)$ to $R(s')$ is quartic in $s'$ with nonzero leading coefficient $(B_0+1)^4+3(B_0^2+1)^2$ modulo $q$; hence its three bad labels exclude only $O(1)$ candidates per selected row. If one additionally wants all old and recut ports live at both primes, this also has bounded greedy cost. Indeed let $X(s)=\alpha s+b,\ Y(s)=\beta s+d$ be either old chord, with slopes $\{\alpha,\beta\}=\{1,B_0\}$. Predelete its finite source zero shifts $X(s)-Y(s)$ and $f(X(s))-f(Y(s))$. In a parallel same-slot port all remaining simple flags are visibly nonzero polynomials in $s'$. Its two extra flags $j_{\rm gap}^2 E(a,v)-G q_{\rm gap}$ and $r E(v,y)-s_{\rm gap} E(a,x)$ have leading coefficients $j_{\rm gap}^2(\alpha^2+\alpha\beta+\beta^2)$ and $\alpha\beta(\beta-\alpha)$. In the crossed port, their leading coefficients are respectively $\alpha^2\beta(\beta-\alpha)$ and $r(\alpha^2+\alpha\beta+\beta^2)$. All are nonzero in both fields; for the other simpler flags use the distinct slope cubes and the predeleted same-row zero shifts. For the reverse orientation the same bivariate expressions have nonzero leading coefficients in at least one variable, so discard at most boundedly many exceptional fixed slots for which every coefficient in the other variable specializes to zero. These are the flags of the actual recut, not new surrogate tests.

Greedy selection consequently gives $N\asymp p$ states with all literal roots distinct and with those simultaneous good charts and privacy flags. Take the **original** positive matrix $W_{rc}=1_{\{r\ne c\}}$ on these genuine states. Its untwisted fourth trace is $(N-1)^4+(N-1)\asymp N^4$. By §2 the opposite-twist average on the very same genuine states and coefficients is $O_\varepsilon(N^{3+\varepsilon})$. It is also at least $N(N-1)^2$ in this positive example, from the exact product aliases with repeated source row. Hence the fraction of character pairs attaining any fixed positive proportion of the untwisted lower is $O_\varepsilon(N^{-1+\varepsilon})$. This gives an arithmetic obstruction to a general lower transfer based only on these common-prime geometric and coefficient properties. It does not exclude an additional, genuinely signed native mechanism incorporating the different old transverse divisor marks and weights.


[Growing literal regression](../experiments/verify_support_growing_j_disc_twist_transfer_obstruction.js) checks four choices up to $p=4001$. The largest fixture has $165$ states, all $660$ actual roots distinct, first $p=4001$, common test $q=8009$, true exact scalar $1055815773862672800$, and all old/recut flags and signed raw/score privacy live on both shores. Its untwisted trace is $723394980$; the two exact projected mixed averages are $4438434$ and $4438430$, with nontrivial two-column product codegree at most two.
