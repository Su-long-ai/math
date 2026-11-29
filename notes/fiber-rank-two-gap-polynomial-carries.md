# A nonzero fixed-level bound with polynomially many carry labels

Use the root boxes and coefficient labels of [the zero coefficient note](fiber-rank-two-gap-zero-coefficient.md) and [the nonzero coefficient note](fiber-rank-two-gap-nonzero-coefficient.md). In this note assume positive integer digits, balanced side lengths $U\asymp V\asymp L$, and coprime positive pitches $1\le g\le h$. Let $A\subset[1,M]$ have a proper presentation inside $\{gx+hy:1\le x\le U,\ 1\le y\le V\}$. All parameters have polynomial height in $M$. Fix $\ell\ne0$ and exclude cross-side equal roots. Set
\[
 K=1+L^3/h .
\]
Then the fixed-level count is
\[
 \ll_\eta M^\eta \left(UV+K^3 L^{83/42}\right).
 \tag{1}
\]
Consequently the target volume bound $O_\eta(M^\eta UV)$ holds for $h\gg L^{3-1/126}$, which allows a fixed power of carries. As with the no-carry box theorem, the target in $|A|$ follows if $UV\ll M^{o(1)}|A|$. For the proof of (1) it suffices to assume $h>2U^2$; outside the range of the target conclusion (1) may be weaker than simpler bounds.

## 1. Actual level and label multiplicity

Every solution has coefficient labels $(C,B,A_1,E)$ in a box of side $O(L^3)$ and satisfies
\[
 \ell=g^3 C+3g^2hB+3gh^2 A_1+h^3E.
\]
The possible $E$ are in one residue class modulo $g$ (reduce modulo $g$), and the difference between any two occurring $E$ is $O(g L^3/h)$ by the displayed equation and $g\le h$. Thus there are $O(K)$ top labels. For fixed $E$, reduction modulo $h$ pins $C$ modulo $h$. After one of its $O(K)$ values is chosen, division by $h$ and reduction modulo $h$ pins $3B$ modulo $h$ (at most a factor three in the count of $B$), and then $A_1$ is determined. This supplies $O(K^2)$ lower labels per $E$.

## 2. The smooth generic part has room for a power of carries

For $E\ne0$, the generic smooth degree-six curve of the no-carry proof admits the [successive-minima projection refinement](fiber-rank-two-gap-lattice-projection.md). In particular, if $R=\max_i y_i/\gcd_i y_i$, its integer lift count is
\[
 O\left(\log(2M)\left(1+U^{3/7}R^{-2/7}\right)\right).
\]
This bound uses the actual lattice of the linear slice and the projection-degree lower bound three, not just a rescaling of the affine height. At each scale $q=\gcd_i y_i$ (only divisor-many, since $q^3\mid E$) the primitive digit vector has score $E/q^3\ne0$. Apply [Chen–Kerr–Maynard–Shparlinski, Lemma 3.12](https://arxiv.org/pdf/2011.09306) to bound its candidates in a dyadic primitive size $R$ by $O_\eta(M^\eta R^{11/6})$. Summing the preceding point bound over $R\le V$ and the scales gives, per coefficient quadruple,
\[
 O_\eta\bigl(M^\eta(V^{11/6}+U^{3/7} V^{65/42})\bigr)
   = O_\eta(M^\eta L^{83/42}).
\]
There are $O(K^3)$ labels. The nonlinear components of exceptional $y$ in the proof of the no-carry case cost at most $O_\eta(M^\eta VU^{1/2})$ per label. The double-repeated same-side digit tuple costs $O_\eta(M^\eta U)$ per label by the two-equation calculation there. These are no larger than the generic bound.

## 3. Rational line components do not incur a short-direction carry loss

Let $w$ be a primitive integer direction of a rational affine line component on one of the $x$-curves, with $r=\|w\|_\infty$. For fixed $y$ the map $x\mapsto z=gx+hy$ sends it to an actual affine line in the level $\mathcal C(z)=\ell$ with the same direction. Any such actual line satisfies $\mathcal C(w)=Q_w(z)=L_w(z)=0$ for every point $z$ on it, by expanding the cubic along the direction.

For full-support $w$, the quadratic form $Q_w$ is nondegenerate and has isotropic vector $w$. On $w^\perp/\mathbb Qw$ its induced binary form is nondegenerate, so zero is either the sole rational zero or lies on a union of two rational lines. The zero class forces $\mathcal C(z)=0$ and is excluded. On each nonzero quotient direction $z_0$, the identity $\mathcal C(kz_0+tw)=k^3\mathcal C(z_0)$ leaves at most one rational $k$ at the fixed nonzero $\ell$. Thus there are at most two rational **actual lines** per $w$, regardless of labels and digits. If $w$ has zero coordinates, then by Fermat for exponent three its support has two slots of the same magnitude. The equation $L_w(z)=0$ on positive roots requires opposite-sign slots with equal positive coordinates. Such actual tuples were excluded.

On one of the actual lines, every wedge $w_i z_j-w_j z_i$ is fixed. If some integer tuple occurs, reduce these fixed integers modulo $h$ and use $\gcd(g,h)=1$: all the wedges $w_i x_j-w_j x_i$ agree modulo $h$ across its admitted integer lifts. Their spread is at most $2Ur$. If $r\le U$ and $h>2U^2$, the wedges agree exactly; hence all the $x$ belong to one affine translate of $w$. Subtracting $gx$ from $z$ now says all the $y$ belong to one affine translate of $w$ as well. Primitivity gives $O((1+U/r)(1+V/r))$ choices per actual line, **summed over all carry labels**. There are $O_\eta(M^\eta R^2)$ directions in each dyadic shell $r\asymp R$, by the two-cube divisor bound for $\mathcal C(w)=0$, including its zero binary-sum case. Summing $r\le U\asymp V$ costs $O_\eta(M^\eta UV)$.

A rational line with $r>U$ has at most one integer $x$ per fixed digit tuple and coefficient label. For $E\ne0$ this costs at most $O_\eta(M^\eta K^3V^{11/6})$ in all, by the shifted four-cube bound and boundedly many line components per such digit tuple and label. Nonrational line components likewise have at most one rational point each. Same-side double repeats were already counted directly, so no assumption on their geometric components is needed. Pure cube target labels have only line components and are handled by this same budget.

## 4. The zero top coefficient, including digit diagonals with all carries

If $E=0$ and the digit tuple $y$ is off-diagonal, retain the [zero coefficient proof](fiber-rank-two-gap-zero-coefficient.md). If $A_1\ne0$, it gives $O_\eta(M^\eta V^{4/3}U^{1/2})$ per label; if $A_1=0,B\ne0$, it gives $O_\eta(M^\eta V^{4/3})$. If both vanish then $C\ne0$ and the possible affine components are lines, either absorbed in Section 3 (short directions) or charged at most boundedly many points per y (long directions). There are $O(K^2)$ labels with $E=0$.

If $y$ is diagonal, match oppositely signed slots with the same $y$, so the two actual signed lengths are $d_1=g(x_1-x_3)$ and $d_2=g(x_2-x_4)$ after a permutation. They are nonzero and range over only $O(U^2)$ ordered possibilities. The actual positive root sums $S,T$ on the two pairs satisfy
\[
 3(d_1 S^2+d_2 T^2)=4\ell-d_1^3-d_2^3.
\]
For nonzero right side use the [uniform binary norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) for $O_\eta(M^\eta)$ choices per length pair. In the zero case $d_1^3+d_2^3=4\ell\ne0$ gives divisor-many possible signed length pairs. Fixing one actual endpoint in $A$ determines its sum and the other positive sum if it exists, costing $O(|A|)$ per pair. Together this is $O_\eta(M^\eta(U^2+|A|))=O_\eta(M^\eta UV)$, with no label factor. Sections 2–4 prove (1).

## Rational shift of the short digit in the pinned problem

Independently of a carry estimate, the pinned-coefficient theorem still holds with common $x_i\in\theta+[1,U]$, $\theta\in\mathbb Q$ of polynomial height, and unchanged positive integer $y_i\in[1,V]$. Differences of short digits remain integral and sums have $O(U)$ possibilities. All denominator costs in the binary norm bounds remain polynomial, and any two points of a line in the shifted lattice differ by an integral multiple of its primitive direction. The affine change $x\mapsto x-\theta(1,1,1,1)$ preserves the degree and geometric irreducibility of each curve and puts the counted coordinates in an ordinary integral box, to which the uniform affine theorem applies without depending on the shift. It does not change the direction at infinity or the line budgets for pinned labels. This is **not** an assertion that the integer-digit carry budgets above hold unchanged for every such shift.
