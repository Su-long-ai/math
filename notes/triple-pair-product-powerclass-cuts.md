# Scalar collision cuts from the power class of a triple's pair-sum product

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$. The cuts below keep the actual scalar cubic equation, and impose **no** equality of ordinary or square sums. The selector is the multiplicative power class of a product attached to three still-unseen actual roots, not a stipulated first or second moment. They do not imply that an arbitrary large collision count must concentrate on a short list of classes.

## 1. Cubic ring divisor bound for one cube class

Write the three signed integer roots as $X,Y,Z$ (their absolute values are in $A$), and put
\[
 S=X+Y+Z,\qquad D=(X+Y)(Y+Z)(Z+X),\qquad
 t=X^3+Y^3+Z^3 = S^3-3D.
\tag{1}
\]
Assume $D\ne0$ and $t\ne0$. This holds for positive roots; in a distinct-roots scalar collision it also holds for any mixed signs, since opposite-sign distinct roots cannot cancel in a pair, and three nonzero signed cubes cannot sum to zero by the exponent-three case of Fermat's theorem. Fix any cube class $d$: $D=dV^3$ where, for example, $d$ is the positive cube-free part of $|D|$ and $V$ is signed. At a prescribed exact $t$, this class contains at most $O_\eta(M^\eta)$ actual ordered triples, uniformly in $d,t$.

Indeed $S^3-BV^3=t$ with $B=3d\ne0$ of polynomial height. If $B$ is a rational cube, its rational cube root is integral, say $b_0$, and
\[
 (S-b_0 V)(S^2+Sb_0V+b_0^2V^2)=t\ne0.
\]
The first signed factor has only divisor-many possibilities and fixing it leaves a quadratic for $b_0V$ with genuinely nonzero leading coefficient. This handles the reducible binary cubic without applying an irreducible Thue theorem.

Otherwise let $K=\mathbb Q(\vartheta)$ with $\vartheta=\sqrt[3]B$. This is a degree-three field of signature $(1,1)$. The element $\alpha=S-V\vartheta$ is integral and $N_{K/\mathbb Q}(\alpha)=t$. The number of integral ideals of norm $|t|$ is at most $\tau(|t|)^3$: for each rational prime and each exponent $e$ of $|t|$, choose at most three nonnegative prime-ideal exponents each at most $e$. This uses unique factorization of ideals, not elements.

All embeddings of $\alpha$ have magnitude $M^{O(1)}$ from $|S|,|V|=O(M)$ and polynomial height of $B$. The real embedding has magnitude at least $M^{-O(1)}$ since the other two embeddings are conjugate and $|t|\ge1$. Two generators of the same ideal differ by a unit. Uniformly over all such cubic fields, any unit whose real embedding has magnitude strictly between 1 and 2 has both complex embedding magnitudes at most 1 by the norm condition. Its monic minimal polynomial (of degree at most three) has bounded integer coefficients, so the finite possible polynomials give an absolute lower bound on a positive logarithmic distance from magnitude 1. A unit of real absolute value 1 is $\pm1$ because the real embedding is injective. Thus the allowed real logarithms of distinct generators, up to signs, are separated by an absolute positive constant. In the logarithmic interval of length $O(\log M)$ there are only $O(\log M)$ choices per ideal. Linear independence of $1,\vartheta$ recovers $(S,V)$ uniquely. Consequently there are divisor-many $(S,V)$, uniformly even in the varying cubic field; no regulator or class number bound is required.

Finally $D=(S^3-t)/3$ is now known and nonzero. There are at most $O_\eta(M^\eta)$ ordered signed factorizations of $D$ into the three pair sums, which recover $X,Y,Z$ linearly. Absorb the divisor exponents to get the claimed bound.

### Actual six- and eight-slot counts

In an exact $3+3$ collision choose the first triple, then choose a list of at most $J$ cube classes for the second triple (the list may depend on the first triple). In an exact $4+4$ collision choose any five actual anchors, leaving three specified signed slots unchosen, and then choose a list of at most $J$ cube classes for their nonzero pair product. The exact residual scalar $t$ of the unchosen triple is prescribed by the actual anchors. The respective upper bounds are
\[
 O_\eta(M^\eta J n^3),\qquad O_\eta(M^\eta J n^5).
\tag{2}
\]
These are actual weighted-marking bounds in the sense that known endpoints are counted with their true membership; no branch is completed by artificial congruence solutions. They also apply to the condition that **both actual three-root groups have the same cube class**. In the 8-slot case choose the first actual triple and both leftover endpoints; this fixes the class of the unchosen triple, as well as its shifted exact score. More generally let $d_1,d_2$ be the two positive cube-free parts, and require
\[
 \min(d_1,d_2)/\gcd(d_1,d_2)\le J.
\]
Orient the comparison so the unknown class is the smaller reduced cofactor, and enumerate its gcd with the known class (divisor-many) and its reduced cofactor (at most $J$). This still gives (2). Thus equal resultant and equal ordinary-defect cuts are not needed here. Cases with repeated opposite signed roots, which would make $D=0$, can be discarded separately at the usual $M^\eta n^5$ scale in the pure-cube eighth moment; (2) concerns the genuine $D\ne0$ family.

## 2. Uniform fixed-power saving for one square class

Fix a signed square class $d\ne0$ for the same actual nonzero $D$, now $D=dV^2$ (for instance $d$ signed square-free). There is an absolute $\sigma>0$ such that at any fixed exact $t\ne0$ the number of actual triples in this class is
\[
 O_\eta(M^{1/2-\sigma+\eta}).\tag{3}
\]
Equation (1) gives $S^3-t=3dV^2$, with $|S|\le3M$, $|V|\ll M^{3/2}/\sqrt{|d|}$. We join two primary results to make (3) uniform even when the marked class varies with the level and the anchors.

* For large $|d|\ge M^\tau$, use the unequal-box integral plane-curve estimate of Heath-Brown, [Browning–Heath-Brown, *Plane curves in boxes*, formula (3)](https://arxiv.org/pdf/math/0506497). Homogenize $S^3-t-3dV^2=0$ with first coordinate 1 (hence primitive); the projective curve is nonsingular at nonzero $t$, in particular absolutely irreducible. For side bounds $B_S\asymp M$ and $B_V\ll M^{3/2}/\sqrt{|d|}$ (round both up to at least 2), its monomial parameter is $T\ge B_S^3$. Their theorem gives $M^\eta\exp(\log B_S\log B_V/\log T)\ll M^{1/2-\tau/6+\eta}$. If $B_V=O(1)$ directly there are only constantly many square inputs and $S$ is determined by its cube.
* For small $|d|\le M^\tau$, put $U=3dS$, $W=(3d)^2V$. The equation becomes the **monic** short Weierstrass equation
  \[
  W^2=U^3-(3d)^3 t.
  \]
  The cubic on the right is squarefree when $t\ne0$. The transformed integer points lie in the centered box $[-N,N]^2$ for $N\ll (|d|M)^{3/2}$, since $|W|\ll |d|^{3/2}M^{3/2}$. The [Main Theorem of Mendes da Costa, *Integral Points on Elliptic Curves and the Bombieri–Pila Bounds*](https://arxiv.org/pdf/1301.4116) applies exactly to **monic** integral squarefree cubics and the centered box, with a coefficient-independent bound $O(N^{1/3-\delta_0})$ for some absolute $\delta_0>0$. The subsidiary Theorem 1 for arbitrary boxes has extra hypotheses and is **not** used. Taking $\tau\le\delta_0$ gives $O(M^{1/2-\delta_0})$ up to a fixed constant.

Choose $\tau=\delta_0$ after shrinking $\delta_0<1/6$ if necessary. For each $(S,V)$ recover the actual triple by divisor factorization as before. This proves (3), with for example $\sigma=\delta_0/6$ after allocating an arbitrary $\eta$ to the divisor and unequal-box losses. The same exact-anchoring argument costs $O_\eta(JM^{1/2-\sigma+\eta}n^3)$ for selected $3+3$ collisions, or $O_\eta(JM^{1/2-\sigma+\eta}n^5)$ for selected $4+4$. At $n\asymp\sqrt M$ these are a fixed power below $n^4$ or $n^6$ respectively for lists of size $J\le n^\sigma$ (and small enough $\eta$). The reduced-cofactor comparison works with signed square classes by allowing both signs of each possible positive magnitude.

## 3. Fixed general cubic by depression

For $P(x)=a x^3+b x^2+c x+d_0$, $a\ne0$, use
\[
 X_0=3a x+b,\quad k=9ac-3b^2,\quad j_0=2b^3-9abc+27a^2d_0,
 \quad27a^2 P(x)=X_0^3+kX_0+j_0 .
\]
On a positive tail depending only on $P$, the $X_0$ have one nonzero sign. For a marked signed triple use the signed values of $X_0$ in (1). Given its actual signed $P$-sum and its signs, there is a fixed integer $L$ with
\[
  S^3+kS-L=3D.
\]
Mixed-sign pair sums are nonzero on the distinct-root branch. If omitted roots from the finite head are present, use the [usual fixed-endpoint cubic cuts](exact-cubic-cut-and-complement.md) at $M^\eta n^5$. The square-class estimate (3), now with constants depending on $P$, follows verbatim: the large-class branch uses $S^3+kS-L-3dV^2=0$ and the small-class branch uses $W^2=U^3+(3d)^2kU-(3d)^3L$. Singular cubics have $4k^3+27L^2=0$, hence only $O_P(1)$ possible $L$ and only $O_P(1)$ residual actual signed $P$-levels.

For the cube class, when $k=0$ and $L\ne0$ the preceding cubic-ring proof gives the same target $M^\eta n^5$. For general $k\ne0$, apply uniform Bombieri–Pila in an $O_P(M)$ square to $S^3+kS-L=3dV^3$. It is absolutely irreducible because the cubic polynomial in $S$ is not a cube in $\mathbb C(S)$ unless $k=L=0$, an exceptional residual level. This gives $O_{P,\eta}(M^{1/3+\eta})$ triples per class, and so an eighth-moment subcount $O_{P,\eta}(JM^{1/3+\eta}n^5)$ below critical $n^6$ for sufficiently short class lists. No uniform Thue claim is made for this nonhomogeneous binary cubic with linear term.

For any of the finitely many exceptional residual levels, the five exposed roots themselves have a prescribed signed $P$-sum, so choose four freely then solve one fixed-degree polynomial value (at most three choices). At the prescribed signed level, the triple has $O_{P,\eta}(M^\eta n)$ lifts on the one-sign tail: fix one slot so that the other two have the same sign, and count their prescribed pair sum of $P$-values by its depressed factorization as in the fixed-cubic cuts. Thus the exceptional 8-slot total is $O_{P,\eta}(M^\eta n^5)$ even without a marked class; it does not mask the indicated savings. For a six-slot count choose only two of the three exposed roots and likewise bound the exceptional part at $O_{P,\eta}(M^\eta n^3)$.

The arithmetic restrictions here are global statements on actual pair-sum products. They are not consequences merely of high modular density or of the planar $p$-adic graph estimate. In particular nothing here forces two arbitrary equal-score triple blocks to share a class, or the spectrum of classes within a heavily occupied scalar fibre to be small.
