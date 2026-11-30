# Target-scale affine cube-class comparisons for a fixed cubic

This is a direct $M^\eta n^5$ bound on marked exact scalar collisions, valid for any fixed integral cubic. It does **not** require ordinary or quadratic defect equality, equality of the true original cube classes, or a near-maximal moment hypothesis. The class that matters is that of an affine comparison of two actual triple labels. The unrestricted moment is not proved.

## Depressed product label and its elementary norm fibre

Let $P(x)=a x^3+b_2x^2+c_1x+d_0$, $a\ne0$, and $A\subset[1,M]\cap\mathbb Z$, $n=|A|$. As usual, removal of the finite head and of repeated actual endpoints costs $O_{P,\eta}(M^\eta n^5)$ in the scalar eighth moment; see [the fixed-cubic audit](exact-cubic-cut-and-complement.md). On the remaining one-sign tail put $U=\operatorname{sgn}(a)(3ax+b_2)>0$. Under this integer affine change full equalities of sums of four $P$-values become equalities of sums of four values of
\[
 f(U)=U^3+kU, \qquad k=9ac_1-3b_2^2,
\]
because the additive depression constant cancels. Use the same formula with signed values of $U$ whenever a signed triple is marked. For any genuine triple $Y=(Y_1,Y_2,Y_3)$ write
\[
 S_Y=Y_1+Y_2+Y_3,\quad D_Y=(Y_1+Y_2)(Y_2+Y_3)(Y_3+Y_1),\quad
 E_Y=3D_Y-kS_Y,\quad t_Y=\sum_{i=1}^3f(Y_i).
\]
Our adjusted product label $E_Y$ is an actual integer of height $O_P(M^3)$, and the exact Newton identity is
\[
 t_Y=S_Y^3-E_Y.\tag{1}
\]
The unadjusted product is recovered from $(S_Y,t_Y)$ by $3D_Y=S_Y^3+kS_Y-t_Y$; its nonzero factorization into the three pair sums determines the actual signed roots up to divisor-many choices. On all-distinct original roots, no opposite signed roots of the marked triple can cancel, so $D_Y\ne0$ even if $E_Y=0$.

Fix an exact $t_Y$, integer tags $c,b$ of polynomial height with $c\ne0$, and one positive cube class $d$, allowing a signed cube parameter $V$. Mark the condition
\[
 cE_Y-b=dV^3.
\tag{2}
\]
At the **nonresonant** level $c t_Y+b\ne0$, (1) and (2) yield
\[
 (cS_Y)^3-c^2dV^3=c^2(c t_Y+b)\ne0.\tag{3}
\]
The coefficient-uniform [cubic ideal-norm argument](triple-pair-product-powerclass-cuts.md#1-cubic-ring-divisor-bound-for-one-cube-class) gives $O_{P,\eta}(M^\eta)$ choices of $(S_Y,V)$. In the split case where $c^2d$ is an integer cube, factor the difference of two cubes and complete the remaining quadratic instead. Every input to (3) has polynomial height, including an attained $d$ and $V$; denominator clearing for a rational affine selector of polynomial height consequently costs no exponent change. Next recover $D_Y$ and the signed actual roots as above. The case $cE_Y-b=0$ can be freely included as one extra label without any resonance condition: (1) then fixes $S_Y^3=t_Y+b/c$, and the same nonzero product factorization recovers the triple.

In the resonant case $c t_Y+b=0$ and a nonzero left term in (2), (3) has a nonzero solution only when $c^2d$ is a cube. Thus under a completely adaptive choice of $c,b$, even after all exposed roots, the resonance can affect **only one** cube class (the class of $c^{-2}$); deleting that class is sufficient for the previous finite bound. One must not count that class by an irreducible or nonzero norm theorem. For example $c=1,b=-t_Y,d=1$ makes (2) a tautology, by (1).

## Exact $n^5$ comparison, including resonance on one-anchor-adaptive selectors

Split an eight-root exact collision into the two specified three-root groups $X,Y$ and two leftover roots $u,v$. They may be the two three-root groups on either side with $u$ positive and $v$ negative, or carry any fixed signed role pattern; for the proof take the former notation. Expose the actual $X$ and one leftover $u$ first. One may now choose arbitrary integers $c\ne0,b$ of fixed polynomial height. Expose the actual last leftover $v$, so the scalar value $t_Y=t_X+f(u)-f(v)$ is fixed. Allow a list of $J$ cube classes for $cE_Y-b$ (the list may depend on **all five** anchors now). Then
\[
 \#\{\text{these actual scalar collisions}\}\ll_{P,\eta}M^\eta(1+J)n^5 .\tag{4}
\]
For each of the $n^5$ exposed choices, the nonresonant bound above proves the $J$ contribution. For the resonance $c t_Y+b=0$, after $X,u$ are known the right side forces one prescribed value of $f(v)$, hence at most three possible actual roots $v$. This leaves $O(n^4)$ exposed choices. For each the true fixed signed triple value has $O_{P,\eta}(M^\eta n)$ integer lifts in $A$: among the three signs choose two equal signs, fix the remaining root, and use the depressed pair-sum divisor bound on the one-sign tail. The resonance therefore costs $M^\eta n^5$ even with no restriction on its class. Both leftover endpoints cannot be used to choose the affine tags without a nonresonance proviso; otherwise the tautological example above applies.

In particular, choose $c=1,b=E_X$. Equation (4) bounds any selected class of the **difference $E_Y-E_X$**, even when $E_X,E_Y$ themselves are in completely different cube classes. For pure cubes this is equally a comparison of the genuine products $D_Y-D_X$, up to multiplication by 3. One may also choose sums, affine twists, a polynomial function of the known triple as shift, or a ratio shifted by a known rational slope with denominators cleared. This upgrades the unadjusted product-class result for a general cubic: the $kS$ term has been absorbed before applying the cubic ring, not treated as a nonhomogeneous Thue equation.

### A support-based (not listed-class) specialization

For the same comparison one need only give one nonzero anchor-dependent integer $R=M^{O(1)}$ that contains all primes whose valuations in $cE_Y-b$ are **not multiples of three**. The valuation residues at those primes may vary freely. Indeed there are at most $3^{\omega(R)}=M^{o(1)}$ possible positive cube-free classes supported by $R$, because prime exponents are reduced to $0,1,2$. The sign is carried by the signed cube parameter. Consequently (4) is $O_{P,\eta}(M^\eta n^5)$ under this support condition (including zero shifted label separately). Unlike an equal-class selector, it allows both the shifted difference class and its local exponents to vary with the actual partner. For example $R$ can be the known original pair-sum product, a product of known endpoint spacings, or any independently supplied polynomial-height modulus. There is no established reason why an unrestricted collision should obey such containment.

## Exact sixth moment on the same comparison

With only two triples and no leftover anchors, expose $X$ (at most $n^3$ choices), set $t_Y=t_X$, and choose $c,b$ (the list may depend on $X$). Off the resonance, the comparable $3+3$ count is $O_{P,\eta}(M^\eta J n^3)$. For the canonical shift $c=1,b=E_X$, the resonance is $S_X^3=0$. For positive triple groups this never occurs on the tail; for mixed signed triple groups it reduces the first group to $O(n^2)$ actual choices, followed by the fixed signed triple bound $O_{P,\eta}(M^\eta n)$. Thus the same $M^\eta(1+J)n^3$ estimate holds for the canonical mixed-sign comparison. For a completely arbitrary $b$ chosen from $X$, a forced tautological resonance can occur for every first triple, and there is no analogous exception bound without removing the single resonant class or stipulating nonresonance.

## Parallel shifted square-class comparison

For completeness, the affine comparison also inherits a direct fixed-power improvement at the critical density from the [one-class elliptic argument](triple-pair-product-powerclass-cuts.md#2-uniform-fixed-power-saving-for-one-square-class). Restrict here to $0<|c|=O_P(1)$ and $|b|=O_P(M^3)$, which includes $c=1,b=E_X$. Mark $cE_Y-b=dV^2$ for a signed square class $d\ne0$. At nonzero $C=c t_Y+b$ the equation is $cS_Y^3-dV^2=C$. For large $|d|$ use the same absolutely irreducible unequal-box curve with $|S_Y|=O_P(M)$, $|V|=O_P(M^{3/2}/\sqrt{|d|})$. For small $|d|$ set $U=cdS_Y$, $W=cd^2V$ to get the monic squarefree equation $W^2=U^3-c^2d^3C$ in a centered box of size $O_P((|d|M)^{3/2})$. This gives $M^{1/2-\sigma+\eta}$ actual triple lifts uniformly per square class, via the same split in $|d|$, with the same absolute $\sigma>0$. The resonance again costs $M^\eta n^5$ if the tags are one-anchor adaptive. Thus if a comparison $E_Y-E_X$ rather than either individual $E$ has a prescribed square class, it costs $M^\eta n^5+O(M^{1/2-\sigma+\eta}n^5)$, strictly below $n^6$ at $n\asymp\sqrt M$ (and lists $J\le n^\sigma$ are allowed after shrinking the exponent margin). These coefficient-height restrictions for the square comparison are not needed in the cube comparison.
