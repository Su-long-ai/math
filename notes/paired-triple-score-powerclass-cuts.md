# Target-scale power-class comparisons of two actual triple scores

This is a direct scalar cut for any fixed integral cubic $P$, with *no ordinary or square equality* and no near-maximal moment hypothesis. Two unknown signed triple scores are determined simultaneously by one binary norm once their power-class ratio is given. This saves one full $n$ beyond applying a one-triple completion bound after five anchors.

## 1. Direct bound, with lists of up to n classes

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and consider the actual distinct-root branch of an exact 4+4 $P$-collision. Choose any fixed decomposition into two groups of three signed roots with signed scores $t_X,t_Y$, and two leftover actual roots $u,v$. Move signs so that $t_Y-t_X=\Delta$ is the prescribed signed score of $u,v$. Work on the fixed monotone tail of the cubic where all $P$-values have one nonzero sign and are distinct; the finite-head and repeated-endpoint eighth-moment cuts are [already at target](exact-cubic-cut-and-complement.md). Then $\Delta\ne0$, including when the leftovers have the same rather than opposite sign.

Fix an integer exponent $m\ge2$. For a nonzero integer $t$, write $t=dW^m$ with $W>0$ and $d$ its **signed** $m$-free part: the sign is carried by $d$ for either parity. After seeing the two leftover roots, allow any list of $J$ possible nonzero rational ratios $d_Y/d_X$ of the actual signed $m$-free parts of the two triple scores. Then the marked count is
\[
 \boxed{\ O_{P,m,\eta}(M^\eta(1+J)n^4)\ }.\tag{1}
\]
In particular the list can have as many as $n$ different ratios at the target scale, and the special same-class comparison costs $M^\eta n^4$, rather than $n^5$. This compares the actual scalar *triple scores*, not the pair-sum products studied in [the affine product cut](depressed-triple-affine-cube-class-comparisons.md).

**Proof.** Fix $u,v$ (at most $n^2$ choices), a ratio $b/a$ in primitive integers with $a>0$, and let $g=\gcd(|d_X|,|d_Y|)$. Then $d_X=\epsilon ga,d_Y=\epsilon gb$ with $\epsilon=\pm1$. In particular $g\mid\Delta$, so $g$ has divisor-many possibilities. For each such choice the two unknown power parts satisfy
\[
 bW_Y^m-aW_X^m=\epsilon\Delta/g\ne0.\tag{2}
\]
There are $O_{m,\eta}(M^\eta)$ solutions uniformly. For $m\ge3$ use [Evertse–Győry, Theorem 6](https://ir.cwi.nl/pub/1828/1828D.pdf), over $R=\mathbb Z$: the binary form has $m$ distinct projective linear factors over its splitting field of degree at most $m!$, and the bound depends only exponentially on $\omega(|\Delta/g|)$ with constants fixed by $m$, not on coefficients. This includes reducible binary forms. The prescribed right side is nonzero and of polynomial height, so this factor is subpower. For $m=2$, use the [uniform nonzero binary norm](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) after multiplying (2) by $b$: it is a split, definite, or indefinite norm with polynomially bounded variables and coefficients, and the nonzero norm has only divisor-many possible ideals and a uniform logarithmic bound for bounded generators. If $m=3$, the more elementary [varying pure cubic field proof](triple-pair-product-powerclass-cuts.md#1-cubic-ring-divisor-bound-for-one-cube-class) also suffices after multiplying by $b^2$.

This fixes both actual triple scores. Each prescribed signed triple score has $O_{P,\eta}(M^\eta n)$ actual lifts: choose the root whose removal leaves two equal signs, then their prescribed sum of $P$-values is a divisor problem on the fixed one-sign depressed tail (the affine constant cancels in the binary factorization after accounting for the known sign). Multiplying the two caps gives (1). If either initial score is zero, both scores are fixed by $\Delta$ without any class ratio. The same two triple caps give $O_{P,\eta}(M^\eta n^4)$ for these terms, and a zero-score ratio is never assigned by convention.

Two immediate forms: if both reduced cofactors $|d_i|/\gcd(|d_X|,|d_Y|)$ are at most $K$, then at most $O(K^2)$ ratios occur and the count is $O(M^\eta (1+K^2)n^4)$, allowing $K\le\sqrt n$. Alternatively suppose the primes at which $d_Y/d_X$ has nonzero exponent all divide one known nonzero polynomial-height integer chosen after $u,v$. The exponents are in $[-(m-1),m-1]$ by relative power-freeness, so there are at most $2(2m-1)^{\omega(R)}=M^{o(1)}$ ratios, and this branch costs $M^\eta n^4$.

## 2. Additional actual anchors and shifted residual pair scores

The ratio list can depend also on **one actual root of each triple**, without changing (1). Indeed one then exposes four actual roots in total, and each fixed triple score from (2) determines the other two roots of its triple up to a divisor factor, replacing one $n$ from the former triple cap. Exposing only one extra actual root works for the same reason. A fifth anchor in one of the triples instead gives $O(M^\eta(1+J)n^5)$ (the last root on that side is determined by a cubic value).

After exposing one actual root in each triple, one can instead test the ratio for the actual **residual two-root scores**, obtained by subtracting the signed values of the two newly exposed roots. Their difference $\Delta'$ is the appropriate actual signed four-root score of the exposed roots. If $\Delta'\ne0$, repeat (2) and complete each remaining pair by its fixed nonzero score, so (1) still holds. If $\Delta'=0$, the four actual exposed anchors already satisfy one exact four-root cubic equality, with only $O(M^\eta n^2)$ possibilities (choose two, then solve a nonzero signed binary score). The two remaining actual signed pairs have equal nonzero score, likewise $O(M^\eta n^2)$ choices. Thus the whole natural shifted-pair case retains (1) without excluding this resonance. Arbitrary shifts selected after all four roots are allowed if the resulting difference is stipulated nonzero; if it is allowed to vanish identically by choosing the shifts tautologically, the same resonance reasoning does not apply. A zero residual pair score is impossible for genuine distinct pairs on the one-sign monotone tail, regardless of the signs of its slots.

## 3. Arbitrary rational selectors on the SCORE with two effective affine factors

For fixed known outer anchors put $t=t_X$, so $t_Y=t+\Delta$. One may instead choose a bounded-degree rational function $\mathcal R(t)$ of fixed polynomial coefficient height, requiring that there are **two distinct rational affine factors** $(a_i t-b_i)$ in its reduced numerator/denominator with their orders coprime to $m$. The test can equivalently be specified as a rational function of both scores before substituting $t_Y=t+\Delta$; the two-factor requirement is on this actual specialization. If $\mathcal R(t)$ is marked to lie in $J$ given $m$-power classes, the count is again $O_{P,m,\eta}(M^\eta(1+J)n^4)$, allowing the extra anchors in §2.

For one supplied class, each effective affine factor $a_i t-b_i$ has its $m$-free part supported only at the primes dividing that class, the numerator/denominator content, or the nonzero resultants of that affine factor with the other distinct polynomial factors of the selector. At every other prime the multiplicity of the selector is its stated order times $v_p(a_it-b_i)$, so coprimality with $m$ forces an exponent divisible by $m$. These fixed exceptional integers have polynomial height; each affine factor thus has only subpower many possible signed $m$-free parts $e_i$ (the sign contributes at most two). Set $a_i t-b_i=e_i V_i^m$ and eliminate $t$:
\[
 a_2 e_1 V_1^m-a_1 e_2 V_2^m=a_1b_2-a_2b_1\ne0 .
\]
The right side is nonzero since the affine roots are distinct, so the same norm estimate pins $t$ up to subpower possibilities. Both triple scores follow, and all completions are as above. There is **no norm resonance** with two distinct affine roots. Zeros and poles of the actual selector can be included as finitely many $t$-labels. This is the scalar-score version of the [rational adapted affine product cut](rational-triple-powerclass-cuts.md), but simultaneously pins **two** remaining triple scores.

## 4. What is still missing for a generic ratio average

For fixed $\Delta\ne0$, the result bounds the multiplicity of each pair $(\Delta,d_Y/d_X)$ of score labels by $M^\eta$. This by itself places no restriction on the total number of realized ratios, which may be large. Example on the abstract scalar side: if $t$ and $t+\Delta$ are both squarefree positive integers, their cube-free classes are the integers themselves, and $(t+\Delta)/t$ takes a different value for every t. The binary norm then only certifies what is already injective. The actual triple representations could still be sparser, but that conclusion does not follow from (2) or from knowing a third root alone. The extra two roots in §2 give genuine flexibility in how an adaptive ratio list is chosen, not a proof that those lists must be short for the unrestricted collision family.

The bare average after exposing four actual anchors is an exact rearrangement of the original eighth moment. Indeed, let `B(s)` be the number of ordered pairs of actual roots with `P(a)+P(b)=s` and let
$$
 D(\delta)=\sum_s B(s)B(s+\delta).
$$
Group the eight roots into four ordered pairs (two positive, two negative). Expose one positive pair and one negative pair. The number of choices giving defect `δ` is `D(δ)`, and the number of completions by the two remaining actual pairs is exactly `D(-δ)=D(δ)`. Thus their bare anchored completion sum is `Σδ D(δ)^2 = T_P(A)`. The equality includes repetitions, whose complement is already target-scale. Merely averaging the unrestricted number of actual pair-score candidates against these anchors does not introduce independent weights.

## 5. Actual near-sharp pointwise ratio diversity after four fixed anchors

The `J≈n` threshold in (1) cannot be replaced by a uniformly sublinear *complete* ratio list simply from fixing the four real roots and imposing the public predicate. Here is an exact pure-cube example, at the critical density. Its role is to delimit the pointwise selector, not to obstruct the global upper bound.

For an integer `t` use the eight roots in the positive/negative split
$$
 (t+4,\;2t-1,\;13,\;26)\quad\hbox{and}\quad(t-4,\;2t+1,\;6,\;27).
$$
The two moving-pair scores have the nonzero difference
$$
 f(t)-g(t)=(t+4)^3+(2t-1)^3-(t-4)^3-(2t+1)^3=126
         =6^3+27^3-13^3-26^3.
$$
The whole ordinary defect is `12` and the square defect is `8t+80`. No cross-pair ordinary-sum or square-sum equality is a polynomial identity in `t`: classify a pair by which of the two nonconstant slopes it uses. For equal ordinary coefficients, the possible constant sets on the two sides, indexed by slopes `0,1,2,3`, are respectively
$$
 \{39\}/\{33\},\quad \{17,30\}/\{2,23\},\quad
 \{12,25\}/\{7,28\},\quad \{3\}/\{-3\}.
$$
For square sums, the quadratic coefficients `0,1,4,5` again distinguish the same four types. At the nonzero quadratic coefficients the linear coefficients differ on the two sides; at quadratic coefficient zero the constants are `845` and `765`. Thus only boundedly many `t` are removed by the pair conditions or coincident roots.

There is even a fixed CRT class with no integer cube among **any** of the signed sums of three distinct roots. Use
$$
 t\equiv33\pmod {37},\qquad t\equiv60\pmod{67},\qquad t\equiv58\pmod{61}.
$$
For reproducibility, the following finite residue certificate excludes all 224 choices up to simultaneous sign reversal (cubic residues are closed under negation):
```python
from itertools import combinations, product

roots = ((1, 4), (2, -1), (0, 13), (0, 26),
         (1, -4), (2, 1), (0, 6), (0, 27))
remaining = [(i, j, k, s, u) for i, j, k in combinations(range(8), 3)
             for s, u in product((1, -1), repeat=2)]
sizes = [len(remaining)]
for p, t in ((37, 33), (67, 60), (61, 58)):
    cube = {z**3 % p for z in range(p)}
    val = [(a*t+b)**3 % p for a, b in roots]
    remaining = [(i, j, k, s, u) for i, j, k, s, u in remaining
                 if (val[i]+s*val[j]+u*val[k]) % p in cube]
    sizes.append(len(remaining))
assert sizes == [224, 62, 12, 0]
```

Set `L=37·67·61`, and take all admissible parameters in the half-open interval `[r²,r²+Lr)`. It has exactly `r` integers in the CRT class, of which all but `O(1)` pass the pair and distinctness conditions. Let `A` be the union of their actual roots. For large `r`, `n≍r` because `t+4` is injective, and `A⊂[1,M]` for `M=5r²`. Expose the four constant actual roots; their two residual signed pairs have positive scores `f(t),g(t)`. The score `f(t)` is strictly increasing for these parameters. For fixed `m≥3`, the uniform norm in (2), with `|Δ|=126` fixed, admits only `O_m(1)` score pairs per ratio (also only divisor-many common factors `g`). Therefore there are `Ω_m(n)` different true reduced ratios of the signed `m`-free parts of `f(t),g(t)` at these same four anchors. The same `Ω(n)` holds for `m=2` in this narrow parameter window. In (2) the reduced positive coefficients `a,b` are coprime squarefree. If `ab=1`, the equation splits and has only divisor-many solutions with right side dividing 126. Otherwise use the positive real algebraic integer
$$
 \alpha=bW_Y+\sqrt{ab}\,W_X=\sqrt{b/g}\,(\sqrt{f(t)}+\sqrt{g(t)}),
 \qquad N(\alpha)=b\Delta/g,
$$
with signs chosen so that `t_Y=f(t)`. A prime dividing `b` is ramified in the quadratic field, with a unique prime ideal over it, so the corresponding ideal exponent is forced. At every other prime dividing the norm the possibilities are bounded by the divisor data of 126. There are consequently only `O(1)` possible principal ideals. Inside one ideal any two generators differ by a unit. The displayed real values for any fixed `a,b,g` have ratio `1+O(L/r)`, while a positive real quadratic unit greater than one is at least `(1+√5)/2` by its integral trace and norm `±1`. Hence at most one generator in each ideal is possible for all sufficiently large `r`. This **pointwise** lower does not force many anchor quartets of this kind and does not disprove an average bound.
