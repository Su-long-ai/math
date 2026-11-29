# Unequal residue slopes and weighted signed triples

This extends [the unit square-residue predictor](signed-triple-square-residue-cut.md) beyond equal local derivatives. It gives an exact target-scale eight-point cut if two derivative weights match, and a fixed-saving rectangle cut for genuinely different weights. No claim is made that such classes exhaust the near-coprime residual.

## Counting a signed triple at fixed weighted ordinary sum

Use signed variables $u,v,w\in[-M,M]\cap\mathbb Z$, all nonzero with distinct absolute values. Set
\[
 u^3+v^3+w^3=C,\qquad a u+b v+c w=S,
\]
where $a,b,c$ are nonzero integers of size at most $M^B$ for fixed $B$. Constants below may depend on $B$ and the arbitrarily small divisor exponent.

* **Two weights equal:** there are $O_{B,\eta}(M^\eta)$ triples for fixed $(C,S,a,b,c)$.
* **All weights distinct:** the number is $O_{B,\eta}(M^\eta\min(n,M^{1/3}))$ if each absolute value must be selected from a fixed set of size $n$. For an unrestricted set take just the ambient $M^{1/3+\eta}$ term.

For the first assertion, relabel so $a=b$. Write $s=u+v\ne0$. Then $cw=S-a s$ and $s\mid C-w^3$, hence
\[
 s\mid c^3 C-S^3.
\]
In the nonzero case divisor-many signed $s$ determine $w$ and then determine $uv$ by $u^3+v^3=s^3-3suv$, giving at most two possibilities for $u,v$. In the resonant case write $K=c/a\ne0$, $T=S/a$, $d=u-v$, and recall $C=(T/K)^3$. After cancelling $s\ne0$, the equation becomes
\[
 \frac34 d^2+
 \left(\frac14-K^{-3}\right)s^2+3T K^{-3}s-3T^2 K^{-3}=0.\tag{1}
\]
The coefficient of $s^2$ is nonzero because a rational cube cannot equal $4$. If $K=1$ we are back in the equal-weight pair-sum factorization, whose zero product would force an opposite-sign repetition. If $T=0$ then $C=0$, impossible for three nonzero signed cubes by [Fermat's theorem for exponent three](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/FLT/Three.html). Otherwise the discriminant of the quadratic in $s$ is $3T^2(K^3-1)/K^6\ne0$. Completing the square, after clearing polynomially sized denominators, puts (1) into a binary quadratic norm equation with nonzero right hand side, covered by [the uniform norm estimate](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform). The new variables have polynomially bounded sizes and are an injective scaling/translation of $s,d$, so the divisor-type bound still applies.

For the second assertion eliminating $w$ produces a genuine degree-three plane polynomial; its highest-degree cross term is nonzero since $a,b,c\ne0$. Any rational line on the original affine cubic $u^3+v^3+w^3=C$ has rational slopes. The sum of their cubes is zero, so by Fermat for degree three one slope is zero. The other two slopes are nonzero and opposite, and the next coefficient forces their offsets to be opposite as well. Thus along such a line two signed variables cancel identically. This line can lie in the specified linear slice only if their two weights coincide. So with all weights distinct the plane cubic has no rational linear factor and is irreducible over $\mathbb Q$. If it is not absolutely irreducible, its geometric components are three conjugate lines: the unique line in any line-plus-conic factorization would be rational. A rational point on one such line lies on its conjugates and there are only boundedly many such intersections. For the absolutely irreducible case [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) counts integer pairs in the original $O(M)$ square by $O_\eta(M^{1/3+\eta})$, uniformly in the coefficients. The elementary $O(n)$ bound follows independently: choose $u$, substitute the linear relation for $w$, and solve a polynomial in $v$ whose leading term cannot vanish identically when $b\ne c$.

## Predicting the weighted ordinary sum from square ratios

Now the unknown positive roots are $x_i$, with signed cube sum $C=\sum_i\epsilon_i x_i^3$ fixed. Suppose a modulus $q$ and a weight vector $(w_1,w_2,w_3)$ are specified, with
\[
 (q,6C w_1 w_2 w_3)=1,\qquad x_i^2\equiv U w_i\pmod q
]
for some unspecified unit $U\bmod q$. For every $p^e\Vert q$, write $m=p^e$. Relative to $r_1=x_1\bmod m$, choose $\rho_2,\rho_3$ with $\rho_j^2\equiv w_j/w_1\pmod m$; there are at most two choices each. Put $\rho_1=1$. Then
\[
 r_1^3\sum_i\epsilon_i\rho_i^3\equiv C\pmod m.
\]
The right-hand side is a unit, forcing the coefficient of $r_1^3$ to be a unit, so there are at most three $r_1$ for each of the four ratio selections. This determines actual residue representatives $r_i\bmod m$ and $U\bmod m$. Write $x_i=r_i+m y_i$. Cubing modulo $m^2$ gives
\[
 C\equiv \sum_i\epsilon_i r_i^3+3m U\sum_i\epsilon_i w_i y_i\pmod{m^2}.
\]
Thus the weighted signed ordinary sum $S=\sum_i\epsilon_i w_i x_i$ is in one prescribed class mod $m^2$ per allowed selection. All selections can be computed from known $C,w_i,m$ by modular roots; no choice of unknown endpoint is used. CRT therefore gives at most $12^{\omega(q)}$ candidate classes modulo $q^2$. If $q$ and $K=\max_i|w_i|$ have polynomial size, there are at most
\[
 O_{B,\eta}\big(M^\eta(1+K M/q^2)\big)
\]
actual values for $S$ in its integer range.

When two weights agree, choosing $K=O(1)$ and $q\ge\sqrt M$ costs only divisor-many triples in total, even if the third weight differs and the raw signed ordinary sum does not concentrate at all. Allowing divisor-many candidates for $q$ determined by visible roots is harmless. For example $q$ may divide a known squared-root difference, with the unknown roots satisfying the above ratios rather than all sharing that squared residue. This gives the exact $M^\eta n^5$ bound for the corresponding marked eight-point class.

If all weights are different, the ambient $M^{1/3}$ cost gives only a weaker bound, but still a genuine new option for the critical six-chord rectangle. In each of two chosen triangles, select the cubic sum and modulus candidates from the same visible-endpoint order as in [the two-triangle rule](primitive-rectangle-packing-and-planar-cut.md). Replace each of its two divisor-only triple costs by $M^{1/3+\eta}$; the total becomes
\[
 O_\eta(M^\eta n^4 M^{2/3})
   =O_\eta(M^\eta n^{16/3})\quad(n\asymp\sqrt M)
]
when the two weight vectors are bounded and each marked modulus satisfies $q\ge\sqrt M$. One may also use just one such predictor, giving $M^\eta n^5 M^{1/3}=M^\eta n^{17/3}$ at critical density for the corresponding one-triangle cut. These are fixed power savings, but not the full target for arbitrary weights or arbitrary configurations. The unit-$C$ version avoids an ambiguity in the root-choice step; the exact replacement with valuation-dependent loss is below.

## Nonunit cube sums: a reduced modulus without extra residue choices

The unit condition on $C$ can in fact be removed by tracking the modulus at which the root choices become determined. Keep only $(q,6w_1w_2w_3)=1$, retain the unit $U$ in the square-proportional hypothesis, and put
\[
 q_{\mathrm{eff}}=q/\gcd(q,C).
\]
Then the same divisor-sized number of classes suffices modulo $q_{\mathrm{eff}}^2$. This is a modulus loss, not a factor of $\gcd(C,q)$ in the number of classes.

Indeed at $p^e\Vert q$ keep the same at most four $\rho$ choices and $t=\sum\epsilon_i\rho_i^3$. Unit $r_1$ and $t r_1^3\equiv C\pmod{p^e}$ force $v_p(t)=v_p(C)$ if $v_p(C)<e$. Write $b=\min(e,v_p(C))$. If $b=e$, give up this prime entirely. Otherwise divide the congruence by $p^b$; the reduced coefficient $t/p^b$ is a unit, giving at most three $r_1$ choices modulo $p^{e-b}$. This already fixes the $r_i$ and $U$ modulo that smaller modulus $m'=p^{e-b}$, and the earlier Taylor expansion modulo $(m')^2$ is valid exactly as before. CRT over the remaining primes gives the stated effective prediction. It still requires unknown roots to be unit weighted square classes originally; no assertion is made if one of those roots or weights is a nonunit modulo $q$.

## A singular all-distinct-weight stratum with a divisor-size count

There is a stronger exact cut for certain weighted sums even with all three weights different. Suppose the weights are distinct positive squares $w_i=k_i^2$, with nonzero $k_i$ of polynomial size. For a sign vector $\sigma_i\in\{1,-1\}$ put $T_0=\sum_i\sigma_i k_i^3$; it is nonzero by Fermat for degree three. If
\[
 S^3=T_0^2C,
 \tag{3}
\]
the number of triple lifts is $O_\eta(M^\eta)$ instead of $M^{1/3+\eta}$. An overall common nonzero factor on the three weights can be divided out. In particular if only (3) is imposed and the cube sum $C$ is visible, there are at most eight candidate weighted sums $S$ before applying the lift estimate; no residue structure is necessary for this particular cut.

To prove this, note that $S=0$ would force $C=0$ and hence no solutions with all three signed roots nonzero. Otherwise the rational center $u_{0i}=\sigma_i k_i S/T_0$ lies on both equations and is singular in the plane slice: the gradients of the cubic and the weighted linear sum are proportional there. Translate to this center. Use the first two translated coordinates, multiply them by a common denominator, and recover the third by the linear slice. The translated cubic equation, after clearing denominators, has the form
\[
 F_3(U,V)+F_2(U,V)=0
\]
with homogeneous integral forms of degrees three and two and coefficients of polynomial size. The quadratic is nonzero (after eliminating the third coordinate, its mixed coefficient contains the nonzero center's third root times the first two nonzero weights). The cubic homogeneous form has no rational projective root: such a root would give a nonzero direction of signed cube sum zero and weighted sum zero, requiring by Fermat for degree three one zero coordinate and two opposite coordinates. Two matching weights would then be necessary. Thus the binary cubic $F_3$ is irreducible and coprime to $F_2$.

Apart from the center write $(U,V)=g(a,b)$ with $g>0$ and $(a,b)$ primitive. Then $gF_3(a,b)=-F_2(a,b)$, so the nonzero $F_3(a,b)$ divides $F_2(a,b)$. Homogeneous Bézout from their two dehomogenizations bounds their common divisor by a nonzero integer of polynomial height: the identities give constant multiples of powers of $a$ and of $b$, and their values are coprime. Thus $F_3(a,b)$ runs over divisor-many values. For each one, the uniform primitive Thue bound of [Evertse, *On equations in S-units and the Thue–Mahler equation*](https://eudml.org/doc/143111) bounds the number of primitive pairs by $O(\exp(O(1+\omega(|F_3(a,b)|))))=M^{o(1)}$ in degree three. This theorem is uniform in the coefficients of the irreducible binary form. Each primitive pair fixes $g$, and the center contributes at most one. The analytic and arithmetic estimates here are not claimed as Lean-formalized.
