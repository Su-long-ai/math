# Mixed-energy cuts from chord gcds, ratios and norm fields

Let $A\subset[1,M]\cap\mathbf Z$, $n=|A|$. This note concerns the pure cube. A chord with distinct endpoints is represented using its positive length $p$ and its positive vertical value $V=a^3-b^3$ with $a>b$, while a sign records its occurrence in a relation. A scalar four-chord collision is $\sum_{i=1}^4\epsilon_iV_i=0$, $\epsilon_i\in\{\pm1\}$. Each counted chord includes its ordered endpoints. All statements are also upper bounds for any subcount obtained by imposing further admissibility conditions, including four long lengths and unequal ordinary defects.

## An adaptive cut on any selected pair of chords

Fix any two of the four signed slots. Fix the endpoints of the remaining two chords in at most $n^4$ ways, so the selected pair must satisfy $\epsilon_1 V_1+\epsilon_2 V_2=\delta$. If $\delta=0$, both pairs must have equal positive vertical values and opposite signs. Each pair has $O_\eta(M^\eta n^2)$ choices, because the first chord has at most $n^2$ choices and every nonzero vertical value has divisor-sized endpoint multiplicity. This part costs $O_\eta(M^\eta n^4)$.

For $\delta\ne0$ let $p,q$ be the selected lengths, $S,W$ the sums of their respective positive endpoints, and $g=\gcd(p,q)$. Then
\[
 g\mid\delta,\qquad
 4\delta=\epsilon_1 p^3+\epsilon_2 q^3+3\epsilon_1 p S^2+3\epsilon_2 q W^2 .
\]
If $4\delta-\epsilon_1p^3-\epsilon_2q^3\ne0$, each specified $(p,q)$ has $O_\eta(M^\eta)$ lifts by the uniform nonzero quadratic-norm estimate in [pair-sum-norm-bands.md](pair-sum-norm-bands.md). This applies with either sign pattern and also when the associated quadratic algebra splits. There are only $O_\eta(M^\eta)$ possible $g$, by $g\mid\delta$.

The excluded resonance is safe even when the selected chords are from different original blocks. For $u=\epsilon_1p,v=\epsilon_2q$, the condition is $u^3+v^3=4\delta$. Thus $u+v\ne0$ divides $4\delta$ and fixes $uv$, giving divisor-many ordered signed length pairs. For fixed lengths, choose a first chord endpoint in at most $n$ ways, which fixes $S$. The homogeneous equation $uS^2+vW^2=0$ fixes the positive $W$ if one exists. The resonant lifts total $O_\eta(M^\eta n)$ per fixed complement, hence $O_\eta(M^\eta n^5)$ in the collision count. This also shows why the estimates below distinguish the zero norm from a nonzero norm, even when one wants sub-$n^5$ bounds.

* **Ratio lists.** For each fixed complementary pair and each $g\mid\delta$, allow at most $J$ prescribed rational numbers as candidates for $p/q$. This determines the reduced pair $(p/g,q/g)$ uniquely for each candidate. Nonresonant collisions cost $O_\eta(M^\eta Jn^4)$, so $J=O(n)$ is harmless. Lists may depend on the complementary endpoints, $\delta$ and $g$, not on the two still-unknown chords.
* **Gcd cuts.** If $g\ge G$, there are at most $(M/g)^2$ reduced pairs per $g$. The nonresonant cost is $O_\eta(M^\eta(M/G)^2n^4)$ and $G\ge M/\sqrt n$ suffices. This may be applied to any one of the six pairs of signed slots.
* **Farey bands.** If each allowed ratio also lies in an interval of width $\Delta$ (with left endpoint allowed to depend on the same fixed data), different reduced fractions have spacing at least $(g/M)^2$, since their denominators are at most $M/g$. Thus the nonresonant cost is $O_\eta(M^\eta (1+\Delta M^2/G^2)n^4)$ when $g\ge G$. If there is a smaller width for some complements, this estimate can first be used separately for each complement. In particular $1+\Delta M^2/G^2\ll n$ suffices.

## Determinant bands between the original two length ratios

Now use the two fixed common-$t$ blocks with the chosen orientation $t=V_1-V_2=V_3-V_4\ne0$. Take the first block as known and write its lengths $p,q$, $g=\gcd(p,q)$ and $U=\max(p,q)/g$. For the partner lengths $p',q'$ write $g'=\gcd(p',q')$, which divides $t$. For any threshold $B\ge0$, in
\[
        |p q'-q p'|\le B
\]
the determinant lies in $gg'\mathbf Z$, hence has $O(1+B/(gg'))$ possible values. After division by $gg'$, fixing a value produces one primitive inhomogeneous linear equation in $(p'/g',q'/g')$. Solutions lie in one integer progression with step $(p/g,q/g)$ up to sign, of maximum coordinate step $U$. At most $O(1+M/(g'U))$ such pairs fit the box. Using the nonzero norm estimate on each partner gives the nonresonant bound
\[
 O_\eta\left(M^\eta\sum_{\text{first block}}
    \max_{g'\mid |t|}\left(1+\frac{B}{gg'}\right)
                        \left(1+\frac{M}{g'U}\right)\right)
\]
where the maximum may be restricted to admissible $g'$; an empty admissible list gives zero. Resonant partners cost at most the general $O_\eta(M^\eta n^5)$ above. If $\max(p,q)\ge D$, a sufficient per-first-block condition is $(1+B/g)(1+gM/D)\ll n$. For the exact zero determinant, equality of reduced ratios determines the reduced partner pair without counting the progression; this reduces the nonresonant contribution to $O_\eta(M^\eta n^4)$. None of these cuts requires equality of the ordinary defects $p-q$ and $p'-q'$.

**A norm-field cut.** For completeness, let $d$ be the positive squarefree kernel of $p'q'$. This fixes the partner's quadratic field in the difference-of-positive-chords norm equation, or its split status when $d=1$. Write $p'=g'd_1i^2,q'=g'd_2j^2$ with $d_1d_2=d$. The reduced lengths are coprime, so such a decomposition exists, and there are at most $\tau(d)$ ordered squarefree splits. For each split there are at most $M/(g'\sqrt d)$ choices of positive $i,j$. Thus for fixed first block and a specified $d$ (which may equal its squarefree kernel), if $g'\sqrt d\ge M/n$ the nonresonant partner count is $O_\eta(M^\eta n)$. This is useful for large kernels; it does not bound all collisions within a small norm field.

## A primitive long witness outside the large-gcd and near-ratio cuts

The identities $12^3+1^3=9^3+10^3$ and $12\cdot 1^2+8^2=9\cdot 2^2+10\cdot 2^2$, together with $(mx+r)^3+(mx-r)^3=2m^3x^3+6mr^2x$, give a four-versus-four identity for every integer $x$. Split it into the two ordered blocks
\[
 z=(12x+1,x-8;9x+2,9x-2),\qquad
 z'=(10x+2,10x-2;x+8,12x-1).
\]
For $x\ge100$ all eight endpoints are distinct and in $[1,M]$ for $M=12x+1$. Both cubic defects equal
$t=271x^3+408x^2+12x-511\asymp M^3$.
The ordinary defects are $-5x-7$ and $7x-7$, with difference $-12x$, and the square defects are $-17x^2+8x+57$ and $55x^2+8x-57$. The resultants have distinct leading terms $576x^4$ and $324x^4$. Across either matching of each block in which the orientations give a positive chord minus a positive chord, the positive length pairs have slopes $(3,8)$ and $(9,2)$. Consequently their ratio determinant is $-66x^2+O(x)$, and even taking the reciprocal of just one ratio would leave a determinant of order $x^2$. The two length-cubic labels $p^3-q^3$ and $p'^3-q'^3$ have leading coefficients $-485$ and $721$, so the original pairings are neither resonant nor near each other in this label.

Every cross-length within either of the **displayed** blocks arises from the following table. The positive vertical value equals the product of the corresponding two factors:
\[
\begin{array}{c|l}
\text{positive length}&\text{quadratic factor}\\\hline
3x-1&333x^2+93x+7\\
8x+6&91x^2-126x+84\\
3x+3&333x^2-27x+3\\
8x+10&91x^2-50x+52\\
9x-6&111x^2+138x+84\\
2x+1&364x^2-98x+7\\
2x-3&364x^2+30x+3\\
9x-10&111x^2+54x+52
\end{array}
\]
The eight linear lengths have distinct roots. Their quadratic cofactors have negative discriminants and no two are proportional. All eight vertical-value polynomials are therefore pairwise coprime over $\mathbf Q[x]$; the same is true of their lengths. For two such polynomials $f,g\in\mathbf Z[x]$, clearing denominators in polynomial Bézout gives $Ff+Gg=C$ with $F,G\in\mathbf Z[x]$ and constant $C\in\mathbf Z\setminus\{0\}$. Thus $\gcd(f(x),g(x))\mid |C|$ for every integer $x$. This verifies bounded gcd for both all horizontal pairs and all vertical pairs in this table. All tabulated lengths are comparable to $M$.

For an example also having the public cardinality and expansion conditions, set $x=s^2$ with $s$ an odd prime, and augment the endpoints by the Sidon set $\{1+2si+(i^2\bmod s):0\le i<s\}$ from [the nonlinear example](nonlinear-fixed-h-counterexample.md). Then $|A|\asymp\sqrt M$ and $|2A-2A|\gg M$. The witness demonstrates that neither full-length assumptions, nor pairwise primitive data, nor distant ratios and labels force the common-$t$ configurations to disappear. It is **not** a lower bound at the scale of the target moment, and it does **not** assert that every possible regrouping of the eight endpoints evades every available cut. Run `python experiments/primitive_horizontal_witness.py` for integer identity checks and a certificate of the polynomial coprimality.
