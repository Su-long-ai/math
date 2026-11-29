# Third secant intersections: fixed cubic slope and denominator-dependent lift

This note treats actual same-level collisions in positive integer cubes. It gives target-scale fixed-label and adaptive nontangent cuts; it does not recover the general large-denominator remainder.

Let $\epsilon=(1,1,-1,-1)$, $x,y\in A^4$, $A\subseteq[1,M]$, and let $d_i=y_i-x_i$. The eight-endpoint repeats can be removed at $M^\eta n^5$ as in [the tangent note](tangent-eight-collision-resultant.md); here take them all distinct. Put
$$
A_0=\sum_i\epsilon_i x_i^2d_i,\quad
B_0=\sum_i\epsilon_i x_i d_i^2,\quad
C=\sum_i\epsilon_i d_i^3,\qquad n=|A|.
$$
Original equality is $3A_0+3B_0+C=0$. The cubic difference along the secant is exactly $s(s-1)(Cs-3A_0)$. If $C\ne0$, its third affine parameter is $t=3A_0/C=a/b$ in lowest terms, $b>0$. The point is $R=x+td$. If $C=0$, a noncontained, nontangent secant meets the cubic at infinity in its third intersection.

## 1. Fixed \(C\), including the third point at infinity

For **any prescribed** integer $C$, the original equality gives
$$
\sum_i\epsilon_i (d_i^3,x_i y_i d_i)=(C,-C/3).
$$
The fixed-$C$ count is $O_\eta(M^\eta n^5)$, **without** a lower length bound. In fact the same holds when $C$ is selected from a list of $M^{o(1)}$ labels prescribed after seeing any five exposed slots in the layout below.

Select one missing pair with nonzero signed length $\pm d$. Expose two other pairs in full and only the base endpoint $X$ of the third pair; its remaining endpoint is $Y$. The partial vector difference of the three exposed pairs from the prescribed total has polynomial coordinates $Q(Y),P(Y)$. The actual missing pair forces $Q(Y)\equiv0\bmod d^3$ and $P(Y)\equiv0\bmod d$, hence $d$ divides their integer resultant. When this resultant is nonzero it gives a divisor-size list of $d$. **Now use the exact first-coordinate equation**: after choosing the sign of $d$ it prescribes $(Y-X)^3$, hence fixes $Y$. The remaining exact coordinate prescribes $x_i y_i d_i$, quadratic in one of the missing endpoints; at most two choices complete the tuple. This removes the length loss incurred if one uses only the $d^3$ congruence.

The zero resultant is also harmless with no fixed-label assumption. Write $U_2$ for the signed total cube difference of the first two full pairs and $\eta_3=\epsilon_3$. A common complex root $Y_0$ obeys $Y_0^3=X^3-\eta_3 U_2$, since $(Y-X)^3+3XY(Y-X)=Y^3-X^3$. Its value of $(Y_0-X)^3$ is a prescribed rational number. Reducing this equation using the prescribed $Y_0^3$ yields a nonzero quadratic with leading coefficient $-3X$, so $Y_0^3$ must be a rational cube: otherwise its monic cubic is irreducible over $\mathbb Q$ and has no root of degree at most two. As $Y_0^3$ is an integer, it is an integer cube. If $U_2\ne0$, the binary difference-of-cubes factorization now gives divisor-many $X$, independent of the choice of $C$. Then choose actual $Y\in A$ and recover the missing pair from its prescribed scalar cube difference using the divisor bound. If $U_2=0$, the first two and last two scalar pairs cancel separately; each pair block has $O_\eta(M^\eta n^2)$ choices. This proves the claim also on the zero resultant and even labels chosen after the fifth endpoint. In particular the infinity stratum is completely covered, as is any $M^{o(1)}$-size set of $C$ labels. For example $|t|\ge M^{3-o(1)}$ implies $|C|\le M^{o(1)}$ since $|A_0|\ll M^3$.

## 2. Two cubic congruences at a specified finite parameter

Fix $t=a/b\ne0,1$, of polynomial height. For a pair $(X,Y)$ put $u=Y-X$, $c=a+b$, and define
$$
H=u(3bX^2-au^2),\qquad J=u^2(3bX+cu).
$$
The two exact balances are $\sum_i\epsilon_i H_i=\sum_i\epsilon_i J_i=0$, because $3bA_0=aC$ and $3bB_0=-(a+b)C$. For $u\ne0$, a prescribed pair vector has at most six complex lifts: eliminate $X$ to get
$$
\Delta (u^3)^2-(3bH+2cJ)u^3+J^2=0,\qquad
\Delta=a^2-ab+b^2>0 ,
\tag{2}
$$
and $J$ determines $X$ once $u$ is fixed. This vector cannot be zero off $u=0$.

Fix two full exposed pairs and let $(H_*,J_*)$ be the vector which the third pair would need in the absence of the missing pair, absorbing its sign. Expose one endpoint of the third pair. Its two polynomial differences satisfy the true congruences
$$
H(X,Y)\equiv H_*\pmod d,\qquad J(X,Y)\equiv J_*\pmod{d^2},
\tag{3}
$$
where $d$ is the missing absolute length. Again $d$ divides the integer resultant. If the resultant is nonzero, enumerate divisor-many $d$ and their signs. Use the exposure for which the polynomial $J$ in the sixth endpoint has **nonzero cubic leading coefficient**. Such a choice exists because the two leading coefficients are $a+b$ and $2b-a$, summing to $3b\ne0$. For fixed signed missing length, the exact second-coordinate equation expresses the base endpoint of the missing pair as a cubic polynomial in the sixth endpoint: its coefficient in the missing $J$ is $3bd^2\ne0$. Substitution into the exact $H$ equation gives a polynomial of degree six with nonzero leading term, from $3b(\pm d)$ times the square of that cubic. Its other visible terms have degree at most three. Thus at most six choices of the free endpoint remain for each $d$. Neither modulus size nor unit derivatives are needed for this exact conclusion.

**Zero resultant with a moving label.** Take $X$ as fifth anchor for now. As above a common complex root $Y_0$ must satisfy $Y_0^3=X^3-\eta_3U_2$ by summing the two vector equations, since $H+J=b(Y^3-X^3)$. The $H$ constraint, reduced by this cubic, reads
$$
3a\eta_3 X Y_0^2+3(b-a)\eta_3 X^2Y_0-3b\eta_3 X^3+3b A_2-aC_2+aU_2=0,
$$
where $A_2,C_2$ are the corresponding signed sums for the first two full pairs. Its leading coefficient is nonzero as $t\ne0$ and $X>0$. Hence $X^3-\eta_3U_2$ is an integer cube by the same degree argument. If instead the exposed anchor is $Y$, swap the original blocks and use $1-t\ne0$ in the same reasoning; the span of the two polynomial equations and hence the common-zero condition is unchanged. For $U_2\ne0$ this gives divisor-many fifth anchors per first four, regardless of how $t$ was chosen, followed by $n$ choices of the actual sixth root and divisor-size scalar completion. For $U_2=0$ use the scalar cancellation estimate above. This bounds the zero-resultant contribution even if $t$ is not supplied at all.

Together the two cases show **a target-scale $O_\eta(M^\eta n^5)$ bound for fixed $t$ of polynomial height, all lengths allowed**. The same holds when there is a subpower-size list of allowed $t$ for each choice of the first five anchors (in the exposure used); its entries must be specified before seeing the free sixth endpoint or completed pair. A list based on the first four full-pair anchors applies to either exposure automatically. These are exact algebraic results; the next section records a separately useful congruence estimate for routes that must aggregate lengths without solving the full polynomial.

**Elementary lifting without regularity.** Whenever the unknown is $Y$, the leading cubic coefficients of $H,J$ are $-a,a+b$; when it is $X$, they are $a-3b,2b-a$. Each pair is coprime. At a prime $p\mid d$, at least one polynomial in (3) has a unit leading coefficient, so there are at most three classes modulo $p$. Thus even with no derivative hypothesis the sixth exposed endpoint lies in $M^\eta$ classes modulo $\operatorname{rad}(d)$; at $\operatorname{rad}(d)\gg M^{1-o(1)}$ the per-$t$ contribution is already $M^{o(1)}n^5$. This includes a macroscopic squarefree $d$.

## 3. A shared derivative invariant and one global exposure

There is a stronger lift that does not choose a different exposed endpoint at each prime. Put $c'=2b-a$ and define two linear forms on a pair vector:
$$
L_Y(H,J)=2bcH+(3c^2-4ab)J,\quad
L_X(H,J)=2bc'H-(3a^2-4ab)J .
$$
Direct factorization gives the identities
$$
\begin{aligned}
L_Y(H,J)&=(\partial_Y J)\big[bcX+(c^2-2ab)u\big],&
\partial_Y J&=3u(2bX+cu),\\
L_X(H,J)&=(\partial_X J)\big[a(a-b)u+b(a-2b)X\big],&
\partial_X J&=-3u(2bX+au).
\end{aligned}
$$
The determinant of the two forms is $-K_t$ where $K_t=6b^2(a^2-ab+2b^2)\ne0$. Set
$$
G_*=\gcd(d,L_X(H_*,J_*),L_Y(H_*,J_*)).
$$
Choose one unknown coordinate (either $X$ or $Y$), for which $g=\gcd(d,L_i(H_*,J_*))\le\sqrt{dG_*}$. It is legitimate to count both possible exposures with this gate: each solution belongs to at least one; the missing $d$ for that projection is still enumerated from its five-root resultant.

At $p^e\parallel d$ with $s=v_p(g)<e$, the actual derivative has valuation at most $s$ by (3) and the above identities. Strong Hensel lifting for a root satisfying $v_p(Q)\ge2e>2v_p(Q')$ puts the unknown in one of at most three classes modulo $p^{2e-s}$ (each comes from a $p$-adic root of the cubic or lower-degree polynomial). If $s=e$ use the elementary Lagrange lemma with the unit leading coefficient of one of $P,Q$ to get at least modulus $p^{\lceil e/3\rceil}$. The CRT modulus is therefore at least
$$
d^2/g^{5/3}\ \ge\ d^{7/6}/G_*^{5/6}.
$$
Consequently the number of choices of the sixth exposed root is
$$
O_\eta\big(M^\eta(1+M G_*^{5/6}/d^{7/6})\big).
\tag{4}
$$
This includes all prime powers; it does not assume $a+b$ or either adaptive exposure is globally a unit. At squarefree $d$ the calculation even gives $d^2/g$, since the elementary class at a bad prime is already modulo $p$.

**Relating $G_*$ to actual near-coprimality.** By the adjugate identity,
$$
G_*\mid \gcd(d,K_t)\,\gcd(d,H_*,J_*).
$$
The last gcd is the same as $\gcd(d,H,J)$ for the actual third exposed pair, by (3). For its actual length $u\ne0$, (2) implies
$$
\gcd(d,H,J)\mid \gcd(d,\Delta)\gcd(d,u)^3 .
\tag{5}
$$
Indeed if $e=v_p(u)$ and $s=\min(v_p(H),v_p(J))$, the identity
$\Delta u^6=(3bH+2cJ)u^3-J^2$ implies $s\le3e+v_p(\Delta)$: if $s>3e$, both terms on the right have valuation at least $s+3e$. Taking the minimum with $v_p(d)$ gives (5). In particular (4) provides a target-scale bound at any fixed or adaptively chosen $t$ if $d^{7/6}\gg MG_*^{5/6}$, and $G_*$ is bounded by the product of the two explicitly known polynomial invariants with the cube of the common length gcd.

## 4. Reduced denominators and adaptive third-point cuts

Let $g_0=\gcd_i(d_i)$. The exact common affine denominator of $R=x+(a/b)d$ is $b/\gcd(b,g_0)$. Hence if the affine denominator of $R$ is at most $R_0$ and $g_0\le G_0$, then $b\le R_0G_0=B$. Also if $\|R\|_\infty\le C_0 M$ and one length exceeds $D$, then $|t|\ll_{C_0} M/D$ by computing it in that coordinate. There are at most $O(B^2 M/D)$ possible reduced $t$.

Using the exact fixed-$t$ count, a family with $B\le M^\beta$, $d\ge M^{1-\sigma}$ and $\|R\|_\infty=O(M)$ costs $O_\eta(M^{2\beta+\sigma+\eta}n^5)$, with **no** near-coprimality assumption on the length pairs. This pays at target scale when the auxiliary exponents are sufficiently small in terms of the desired loss. If no lower length bound is imposed, the short-length bound and the finite parameter enumeration give $O_\eta(M^\eta(Dn^4+B^2(M/D)n^5))$; at critical density and $B=M^{o(1)}$, taking $D$ of order $M^{3/4}$ yields $O_\eta(M^\eta n^{11/2})$. The derivative invariant additionally allows the congruence proof to reach target scale per $t$ when, for example, $30\beta+37\sigma+15\theta\le1$ and $\gcd(d,u)\le M^\theta$: here $G_*\ll M^{6\beta+6\sigma+3\theta}$. This congruence variant is not needed for the exact fixed-label result. Neither argument sums a generic large list of parameters.

For a separate adaptive example, suppose $R_i=\lambda R_j+\mu$ for a fixed rational hyperplane with polynomial-height coefficients, involving at most two slots. These two full exposed pairs predict
$$
t=(\lambda x_j+\mu-x_i)/(d_i-\lambda d_j).
$$
If the denominator and numerator both vanish, the first block already satisfies that relation, costing at most $n^3$ first blocks and $O_\eta(M^\eta n^2)$ partners by the binary cube-difference bound. Otherwise this is a singleton predictor, so the total is $O_\eta(M^\eta n^5)$ **at all lengths and denominators**.

More generally take any fixed nonzero polynomial in at most two of the affine coordinates of $R$, of fixed degree and rational polynomial-height coefficients. Substituting the two full exposed pairs makes its vanishing a polynomial condition in $t$. If nonzero it gives a bounded list. If identically zero, the projected secant is a line component of that plane curve (the projected direction is nonzero in the fully distinct case). The finitely many line components similarly cost $O(n^3)$ first blocks before counting partners. A one-coordinate relation is the special case of a finite list of coordinate values. The exact adaptive argument also allows coefficients depending on up to five exposed endpoints, provided the list is taken in the exposure with nonzero $J$ leading coefficient and vanishing identically is either excluded or treated separately.

## 5. A numerator-free divisibility interface

There is one more exact relation for future aggregation. Let $A_3,B_3,C_3$ denote the partial sums of the three **visible** pairs, $d$ the signed missing length, $\epsilon_4$ its slot sign, and $S$ the sum of its endpoints. If $C\ne0$ and $t=a/b$, then
$$
                  C\mid 108 b^2(B_3^2-A_3 C_3).
\tag{6}
$$
Indeed $C\mid3b A_0$. Using the original equality and $4U=3dS^2+d^3$ for the missing vertical value $U$, one gets
$6A_0\equiv-3(2B_3+C_3+\epsilon_4 d^2 S)\bmod C$. Multiply the corresponding relation with its conjugate in $S$, then use $d^3\equiv-\epsilon_4 C_3\bmod C$ in $3d^4S^2=d^3(4U-d^3)$. The resulting expression is $108b^2(B_3^2-A_3C_3)$. No division modulo $C$ is required.

With five endpoints exposed, the expression $B_3^2-A_3C_3$ is cubic in the free sixth root: if the sums of the first two full pairs are $A_2,B_2,C_2$ and the partially exposed pair has base $X$ and length $u$, it is exactly $(B_2^2-A_2 C_2)+\epsilon_3 u(2B_2 Xu-A_2 u^2-C_2 X^2)$. The relation still enumerates $C$ only **after** that endpoint is known. Neither this nor the bounded-height cuts establish signed cancellation over the generic remaining parameters.

## 6. Direction lattice for a common third point of large denominator

Fix a rational affine third point $R=Z/B$ in reduced common-denominator form $\gcd(B,Z_1,\ldots,Z_4)=1$. If a noncontained secant with an integral endpoint $x$ has primitive integer direction $v$, then $Z-Bx=cv$ with $c\in\mathbb Z$ by primitivity of $v$; moreover $\gcd(c,B)=1$ by primitivity of $Z/B$. Thus all such directions are proportional by unit scalars modulo $B$. In fact **every $k$-minor of $k$ such direction columns is divisible by $B^{k-1}$**. For each $p^e\parallel B$, subtract suitable integer multiples of the first column from all the others so that the last $k-1$ columns are $0\bmod p^e$, using the unit scalars $c_i/c_1$. Take the determinant and combine over prime powers.

The directions can be chosen of height at most $M$ from their two actual endpoints in $[1,M]^4$. Hence $k$ independent directions would force $B^{k-1}\ll_k M^k$. In particular when $B\gg M^2$ (with sufficiently large absolute constant) there can be at most one geometric line through $R$ with such a secant, so there are at most two ordered noncontained secant pairs above $R$. For $B\gg M^{3/2}$ the directions span at most two dimensions, and for $B\gg M^{4/3}$ at most three.

At nonzero level, in a fixed affine span of dimension $k\ge2$ through $R$, the cubic restriction is nonzero: otherwise its projective closure contains a plane in the smooth cubic threefold, which is impossible (on a hypothetical contained plane the two transverse partial quadrics have a common complex zero). Choose $k$ independent original coordinate projections on the affine span; substitution gives a nonzero polynomial of degree at most three in those coordinates. The elementary Cartesian grid zero bound gives $O(n^{k-1})$ actual endpoints, and each $x$ determines at most one partner on its line with $R$ outside the contained-line case. Thus the respective fiber bounds are $O(n)$ and $O(n^2)$ at the two intermediate thresholds. These facts do **not** bound the number of high-denominator third points. In particular the essentially injective range is not a setting in which a Cauchy--Schwarz argument can assume many pairs sharing their third point.
