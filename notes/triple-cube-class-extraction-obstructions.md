# Why a short cube-class list cannot simply be forced at a fixed triple level

These complement the [target-scale affine cube-class cut](depressed-triple-affine-cube-class-comparisons.md). The first obstruction is function-field algebra, the second an actual finite-height integer family at one set of five exposed endpoints. Neither is a counterexample to an averaged eighth-moment estimate.

## 1. Only the resonant factor becomes an automatic rational cube

Let $F$ be any characteristic-zero field containing the exposed-anchor parameters, and view a depressed signed triple $Y=(Y_1,Y_2,Y_3)$ as varying at a fixed scalar level $t=\sum_i(Y_i^3+kY_i)$. Put $S=\sum Y_i$, $E=S^3-t$ as in the affine selector note. If a nonzero rational function $R(E)\in F(E)$ satisfies
\[
 R(S^3-t)\in d\,F(S)^{\times3},\qquad d\in F^*,
\tag{1}
\]
then, up to a scalar in the same cube class as $d$,
\[
 R(E)=(E+t)^m T(E)^3,\qquad T(E)\in F(E),\quad m\in\mathbb Z.
\tag{2}
\]
Indeed at any finite $E_0\ne-t$ the cubic cover $S\mapsto S^3-t$ has three distinct preimages over an algebraic closure, all unramified. Therefore the order of zero or pole of $R$ at $E_0$ must be a multiple of three. The only possibly nonmultiple finite valuation occurs at $-t$, giving (2) by rational polynomial factorization over $F$. After composition the extra factor becomes $S^{3m}$; a constant is a cube in $F(S)$ only if it is a cube in $F$, by comparing degrees/valuations or evaluating at a regular $F$-point. If the same $R$ gives a fixed cube class in two distinct scalar levels, even the noncube power of one special factor is impossible, so $R$ is a scalar times a rational cube. In particular the automatic factor in the one-level case is just the **tautological resonant** label $E+t=S^3$.

This is not only a calculation with a univariate surrogate. A rational cube-root certificate is allowed to use all three actual coordinates on the fixed-level surface. For generic $S$, set $U=S-Y_1,V=S-Y_2,W=S-Y_3$. The fibre over $F(S)$ is the plane cubic
\[
 U+V+W=2S,\qquad UVW=(S^3+kS-t)/3.
\]
The projective curve $UV(2ST-U-V)=((S^3+kS-t)/3)T^3$ is smooth over the algebraic closure of $F(S)$. Its three points at infinity $[1:0:0],[0:1:0],[1:-1:0]$ are smooth by direct differentiation. At a finite singular point $U,V,W$ are all nonzero since the specified product is nonzero as a function of $S$. The two affine derivatives then force $U=V=W=2S/3$, requiring $(S^3+kS-t)/3=8S^3/27$, not an identity in $S$. Thus the generic fibre is geometrically integral. The base field $F(S)$ is algebraically closed in its function field: otherwise a nontrivial finite algebraic subextension would split after scalar extension to an algebraic closure in characteristic zero, contradicting geometric integrality. Therefore a cube root of $R(E)/d$ that is rational in all three roots is already in $F(S)$, and (2) still applies.

It even applies to the common one-shared-endpoint branch of a Cauchy construction. If one actual $z$ in the triple is fixed and the other two are $a,b$, put $s=a+b$ and $C=t-(z^3+kz)$. Then $ab=(s^3+ks-C)/(3s)$; the function field of the two remaining coordinates at generic $s$ has degree at most two over $F(s)$. Such an extension cannot turn a noncube element of the base field into a cube (an irreducible binomial $X^3-b$ cannot have a root in degree two). The same holds for any family of independent two-root branches sharing one fixed root, over the joint base field of their independent ordinary sums, since the combined extension has degree a power of two. More generally separate substitutions $E_i=S_i^3-t_i$ in several independent parameters only ramify along their own divisors $E_i+t_i=0$ (and infinity). At any other finite irreducible divisor all these binomials adjoin cube roots of units with invertible derivative in characteristic zero, so the extension is unramified there. Thus no mixed finite nonresonant factor can acquire an automatic cube class merely by introducing independent same-level blocks.

This does not rule out an integer-only relation, or a more connected overlap which imposes additional genuine conditions beyond shared scalar levels and one fixed endpoint. It shows why a formal identity using only the elementary fixed-level surface geometry does not itself extract the useful selector.

## 2. Fixed FIVE actual anchors with polynomially many true shifted cube classes

Take $q=10r\to\infty$ through positive integers $r$ and integers $i$ in $[r,2r]$. The identity
\[
 (9u^4)^3+(3u-9u^4)^3+(1-9u^3)^3=1
\tag{3}
\]
can be verified by setting $w=9u^3$, so the first two cubes sum to $3w-3w^2+w^3$. Set $u=i/q$ and clear a common root denominator $q^4$. The resulting positive integer roots
\[
 x_i=9i^4,\qquad y_i=3iq^3-9i^4,\qquad z_i=q^4-9i^3q
\]
satisfy $x_i^3+y_i^3+z_i^3=q^{12}$ for all the chosen $i$. The three quantities are in disjoint fixed subintervals of $(0,q^4)$ at this parameter range, so they are distinct. Their ordinary sum $S_i=q^4+3iq^3-9i^3q$ is strictly increasing there (the derivative in $i$ is at least $(3-27/25)q^3>0$).

Fix $i_0=r$, so $(x_{i_0},y_{i_0},z_{i_0})=(9,2991,9910)r^4$, and set $z_0=z_{i_0}$. Freeze all four positive actual roots at
\[
 (x_{i_0},\ y_{i_0},\ 9z_0,\ 10z_0),
\]
and freeze one negative leftover root at $v=12z_0$. For the other three negative roots allow $(x_i,y_i,z_i)$ as $i$ varies. These are genuine **exact** eight-root cubic equalities because $9^3+10^3=1+12^3$. The four positive roots plus $v$ are five fixed actual anchors, not different anchors at different levels. They are pairwise distinct: $x_{i_0},y_{i_0}<q^4$, while $9z_0,10z_0,12z_0>8q^4$. Each collision has eight distinct roots after omitting $O(1)$ parameters, since an equality of an unknown root with a fixed anchor is a nonconstant polynomial equation of degree at most four in $i$. The full ordinary and square defects can also be required nonzero: the unknown ordinary sum is strictly increasing, and the unknown sum of squares is a nonconstant polynomial of degree eight in $i$, so either exact equality removes only $O(1)$ more parameters. In fact this witness meets the [exact public cubic cut](exact-cubic-cut-and-complement.md). Every negative-side pair sum is a nonconstant polynomial in $i$: $x_i+y_i=3iq^3$ is linear, the other pairs of variable roots have a nonzero cubic or quartic term, and pairing a variable root with $v$ is also nonconstant. Every negative-side pair sum of squares is nonconstant since leading coefficients of the squares cannot cancel. All six positive-side pair sums and square sums are fixed, so every excluded cross-pair equality removes only $O(1)$ choices of $i$, a bounded number collectively. Finally the prescribed first positive triple, taken in the displayed order, has cube sum
\[
 (9^3+2991^3+(9\cdot9910)^3)r^{12}=709520373288000\,r^{12}.
\]
The integer coefficient is $13\bmod19$, not a cube mod 19 (the cube classes are $0,1,7,8,11,12,18$). If multiplying it by $r^{12}$ made an integer cube, then dividing by the rational cube $(r^4)^3$ would make the integer coefficient a rational cube, hence an integer cube. This is impossible even when $19\mid r$. Thus the first positive triple is not represented by any single integer cube, including roots outside $A$.

All fixed anchors and all the variable partners lie in $[1,M]$ for $M=12q^4$. Their union has size $O(q)$; adding arbitrary roots lets us take a single fixed $A\subset[1,M]$ of size $n\asymp\sqrt M\asymp q^2$, without changing any of these witnessed equalities. Fix the positive marked triple $X=(x_{i_0},y_{i_0},9z_0)$, with leftover $u=10z_0$. Then $E_X=3(x_{i_0}+y_{i_0})(y_{i_0}+9z_0)(9z_0+x_{i_0})>0$ is fixed. For each remaining $i$, the actual comparison label for the variable triple is
\[
 E_i-E_X = S_i^3-q^{12}-E_X.
\]
Its zero value occurs at most once. For each prescribed signed cube class (carry the sign in the cube parameter), the equality $E_i-E_X=dV^3$ is the fixed-norm binary equation $S_i^3-dV^3=q^{12}+E_X>0$. The [uniform cubic ideal-norm count](triple-pair-product-powerclass-cuts.md#1-cubic-ring-divisor-bound-for-one-cube-class) gives only $O_\eta(M^\eta)$ choices of $i$ per class, since $S_i$ is injective. Therefore this **one** anchor fibre at critical density has at least
\[
 \gg_\eta q M^{-\eta}=M^{1/4-o(1)}=n^{1/2-o(1)}
\]
distinct shifted cube classes witnessed by actual integer partners. In the displayed $o(1)$ formulation the arbitrary fixed divisor exponent can be made as small as desired; equivalently use the preceding $\gg_\eta$ bound for each $\eta>0$.

This explicitly prevents deriving a subpower-size list that covers every true partner of every fixed five-anchor configuration, even on the genuine eight-distinct and nonzero-full-defect branch. The construction only forces $\asymp q$ tuples on these particular anchors and does not challenge the global $M^\eta n^5$ conjecture. A target-scale use of class structure must therefore be a genuine average over anchors or remove this large-fibre mechanism by a different argument.

## 3. Stronger witness: a NONCUBE remaining signed level, even after banning every signed triple cube

The preceding variable triple had a cube level, which is harmless for the exact public cut since the prohibited triple is on the fixed positive side. One can avoid even this limitation by using the elementary identity
\[
 (1+6u^3)^3+(1-6u^3)^3-(6u^2)^3=2.
\]
For integers $i\in[q/10,q/5]$, let
\[
 A_i=q^3+6i^3,\qquad B_i=q^3-6i^3,\qquad C_i=6i^2q.
\]
These are positive, and their three sizes lie in disjoint ranges below $2q^3$. Their marked *signed* triple $(A_i,B_i,-C_i)$ has an exact noncube score $2q^9$ and ordinary sum $S_i=2q^3-6i^2q$, which is strictly decreasing throughout the displayed range. Freeze the same five actual anchors for every i: positive $2q^3,4q^3,21q^3$ and negative $11q^3,20q^3$. The genuine equality is
\[
 (2q^3)^3+(4q^3)^3+(21q^3)^3+C_i^3
   =(11q^3)^3+(20q^3)^3+A_i^3+B_i^3,
\]
because $2^3+4^3+21^3=9333=11^3+20^3+2$. All eight roots are distinct, and the whole ordinary defect $C_i-6q^3$ is nonzero. For the cross pair-sum exclusions, the positive fixed pair sums $6,23,25$ in units of $q^3$ do not match the negative fixed pair sum $31$ or the constant $A_i+B_i=2q^3$. Variable positive pair sums have degree two in $i$, and nonconstant negative pair sums degree three, so none agree identically. For square-pair sums the fixed comparison is $20,445,457$ versus $521$ in units of $q^6$, while variable comparisons have degrees four versus six, respectively (including $A_i^2+B_i^2$). Thus all cross-pair exclusions hold after $O(1)$ values of $i$ are discarded.

In fact, after discarding $O_\eta(q^{1/3+\eta})$ further parameters, **no signed sum of the cubes of any three distinct roots among these eight is a single integer cube**, for any choices of the three signs. This is stronger than nonrepresentability of just the distinguished first positive triple. Here is a finite algebraic check and the exact uniform count. Write $u=i/q$; the five fixed cube constants before scaling by $q^9$ are $8,64,1331,8000,9261$. None of their three-distinct signed sums is a cube. For a reproducible small check, sort them as above and test $|a\pm b\pm c|$ for $a<b<c$ against $m^3$ for $0\le m\le26$ (there are 40 absolute sums, the largest is 18592); the intersection is empty.

For variable cube terms, write $v=u^3$, $A=(1+6v)^3$, $B=(1-6v)^3$, $C=216v^2$. Consider any signed sum of three of the eight cube polynomials. The following verifies its nonconstant cases are not even a scalar multiple of a cube polynomial over $\mathbb C$.

* With one variable term, the sum of the two signed fixed cubes is a nonzero constant. Adding it to $\pm C$ gives a polynomial with simple nonzero roots, and adding it to $\pm A$ or $\pm B$ gives simple roots by choosing a nonzero cube root of the negated constant different from $1$, then solving $1\pm6u^3$ equal to that root.
* With $A,B$ and one fixed constant, equal signs give $\pm(2+216u^6)$ plus a constant not equal to $\mp2$, again with simple nonzero roots. Opposite signs give $\pm(36v+432v^3)$ plus a nonzero constant: the resulting cubic in $v$ cannot be a cube of a linear polynomial, since its quadratic term is zero and its linear term is nonzero. None of its roots is zero, so replacing $v$ by $u^3$ preserves each root multiplicity.
* With $C$ and one of $A,B$ and one fixed constant, opposite signs reduce by $A+B-C=2$ to a single variable cube plus a nonzero constant (the fixed constant cannot equal $\pm2$). Equal signs, up to global sign and $u\mapsto -u$, give $216v^3+324v^2+18v+1+c$ with $c\ne-1$. Again no root is zero, and the coefficients cannot define a scalar times a linear cube: the square of 324 is not $3\cdot216\cdot18$.
* With all three variable cubes, equal signs on $A,B$ give either the noncube constant $\pm2$ or $\pm(2+432u^6)$. Opposite signs give $\pm(36v+432v^3)\pm216v^2$; after removing the factor $v$, its quadratic has nonzero constant, so it has a nonzero root of multiplicity at most two, preserved under substitution.

For each nonconstant polynomial just described, the equation for an integer cube after rescaling is $W^3=q^9 F(i/q)$ with $|i|\le q$, $|W|=O(q^3)$. It defines an absolutely irreducible curve, because $F(u)$ is not a cube in $\mathbb C(u)$. The [Heath-Brown unequal-box plane-curve estimate, formula (3) in Browning–Heath-Brown](https://arxiv.org/pdf/math/0506497), with affine side bounds $q,O(q^3)$ and monomial parameter at least $B_W^3$, gives $O_\eta(q^{1/3+\eta})$ integer points, uniformly in q. There are only finitely many sign/slot patterns. Noncube constants stay noncubes after multiplication by $q^9$, a cube, so they exclude no parameter. The overall loss is $o(q)$ for small fixed $\eta$. This proves the claimed stronger exclusion without any distribution hypothesis on cube classes.

Finally pad the single actual root set to $n\asymp\sqrt M\asymp q^{3/2}$ with $M=21q^3$. For these fixed five anchors choose the known positive triple $(2q^3,4q^3,21q^3)$ as $X$; its $E_X>0$ is fixed. The noncube-level marked triple $Y_i=(A_i,B_i,-C_i)$ has $E_{Y_i}=S_i^3-2q^9$. Hence each fixed class of $E_{Y_i}-E_X$ has only $O_\eta(M^\eta)$ i by the cubic ideal-norm bound at the nonzero norm $2q^9+E_X$. The same five anchors therefore have $\gg_\eta n^{2/3-O(\eta)}$ distinct actual shifted classes, even with **all** signed three-cube representability cuts enforced. This is still a pointwise obstruction, not an obstruction to averaging the exceptional anchors away at the global $n^5$ scale.
