# A non-line fixed-defect fibre with square-root multiplicity

For the pure cubic on positive integers, the local divisor-size hypothesis (F) in
[fibre support](fiber-support-reduction.md) is false **even after discarding all three resonant pairings** of [the line-removal lemma](ordinary-defect-lines.md).
In particular, removing all affine lines from the fixed level does not repair (F).

**Theorem.** For infinitely many ambient scales $M$ there exist $A\subseteq[1,M]$ with $|A|\asymp M^{1/2}$ and $|2A-2A|\gg M$, and a single pair of nonzero levels $(h,\ell)$, for which there are $\gg M^{1/2}$ different ordered blocks. Every block has four distinct endpoints, all four cross-distances $\gg M$, nonzero square defect, and no resonant pairing. Their resultants are pairwise different. Here $h=a+b-c-d$ is a **local** defect.

## Construction and verification

Take an odd prime $s$, $M=1000s^2$, and every integer $24s\le j\le25s$. Put
\[
 a=j^2-s^2+sj,\quad b=j^2-s^2-sj,\quad
 c=j^2-4s^2-2sj,\quad d=j^2-4s^2+2sj.
\]
Each endpoint is positive and at most $671s^2$. Within-side differences are $2sj$ and $-4sj$.
The cross-differences $a-c,b-d,a-d,b-c$ are
\[
 3s^2+3sj,\quad 3s^2-3sj,\quad 3s^2-sj,\quad 3s^2+sj .
\]
Their absolute values are at least $21s^2$. Their product is
$R=9s^4(j^2-s^2)(j^2-9s^2)$, strictly increasing with $j$ in this interval.
In particular even very long chords, of length $>M^{1-\sigma}$ for any fixed $\sigma>0$ and sufficiently large $s$, do not prevent this phenomenon.

The four-point defects are
\[
 h=6s^2,\qquad q=6s^2(j^2-5s^2),\qquad \ell=126s^6 .
\]
One derivation uses $X=a+b+c+d$, $Y=a-b+c-d$, $Z=a-b-c+d$ and the identity
\[
 16\ell=h^3+3h(X^2+Y^2+Z^2)+6XYZ.
\]
At $h=6$, the right side is symmetric in $X,Y,Z$. The line $(X,Y,Z)=(10,-2t,6t)$ has $\ell=126$. Replacing its $X$ by the other root $-2YZ/h-X=4t^2-10$ gives a conic with the same two defects. Substituting $t=j/s$ and multiplying **each endpoint** by $s^2$ gives the integer formulas above. These are unconditional polynomial identities, not a heuristic about the conic. For example, $s=1,j=24$ gives $(599,551,524,620)$ and $(h,q,\ell)=(6,3426,126)$.

To test resonance, partition $(a,b,-c,-d)$ into two pairs with sums $u,v$.
Then $u+v=6s^2$. Resonance requires $u^3+v^3=4\ell=504s^6$;
hence $uv=-16s^4$, so $\{u,v\}=\{8s^2,-2s^2\}$.
No cross-difference has either magnitude, and the same-side sums $a+b$ and $-c-d$ are also too large in absolute value. This excludes all three resonances and hence every affine line in the simultaneous level through these admissible points, by the line-removal lemma.

## Density and ordinary additive expansion

Let $A$ be the union of the displayed endpoints and
\[
 B=\{1+2si+(i^2\bmod s):0\le i<s\},
\]
using residues in $[0,s-1]$. This fits in $[1,M]$ and $s\le |A|\le5s+4$.
The set $B$ is Sidon: equality of two pair sums first determines the sum of the indices exactly, since the sum of the two residues is less than $2s$. Reducing the residue sums modulo $s$ then gives equality of the sums of the squares of the indices. Since $s$ is an odd prime, their products modulo $s$ agree; the two unordered pairs of indices coincide as roots of the same monic quadratic over $\mathbf F_s$. Thus $|2A-2A|\ge|B+B|=s(s+1)/2$ (translate $B+B$ by a fixed element of $2A$). The $s+1$ distinct choices of $j$ give the asserted fibre lower bound.

For every fixed $0<\varepsilon\le1/2$, eventually $M^{\varepsilon/2}<|A|<M^{1-\varepsilon/2}$, $|2A-2A|>M^{\varepsilon/2}|A|$ and $|h|>M^{\varepsilon/4}$. The example therefore prevents an $O_\eta(M^\eta)$ local bound for any $\eta<1/2$ under all these public conditions. It does **not** settle whether a stronger private admissibility predicate excludes these blocks. It does not contradict $c_\ell\ll_\eta M^\eta |A|$ or the target eighth moment. In particular two blocks in this family have $h-h'=0$, not large whole-collision ordinary defect.

Reproduce the integer checks (including exact pair-sum counts for the auxiliary Sidon sets) with `python experiments/fixed_h_vieta.py`.

## Why bounded Vieta complexity is nevertheless harmless globally

Fix a nonzero integer $\ell$ with $|\ell|\le 2M^3$. For each integer $h\ne0$ write $S_{h,\ell}$ for the above Hadamard surface. A flip in coordinate $X$ replaces it by $-2YZ/h-X$; the other two flips are defined cyclically. They are polynomial involutions over $\mathbf Q$ on each such surface.

**Theorem (polynomial-orbit contribution).** Let $Q_L$ consist of admissible blocks that, on their own level $S_{h,\ell}$, belong to the image of a rational affine line under at most $L$ flips. No integrality or positivity is required of the points on the starting line. At each fixed nonzero $\ell$, **summed over all integer $h\ne0$**, their count is
\[
 O_\eta(6^L M^\eta |A|).
\]
Hence all same-level collisions with at least one such block contribute $O_\eta(6^L M^\eta |A|^5)$. In particular this is at the target scale for fixed $L$, or $L=o(\log M)$ after absorbing the extra factor into the allowed exponent. The preceding conic counterexample belongs to this orbit with one flip.

**Arithmetic lemma.** For integer $N\ne0$, the number of ordered rational pairs $(U,V)$ with $U^3+V^3=N$ and integer $h=U+V$ is $O_\delta(|N|^\delta)$ for every $\delta>0$. Indeed, $h$ and $N$ have the same sign, by $N=h(U^2-UV+V^2)$. Write $|h|=rv^2$ with $r$ positive squarefree, $v>0$, and $\Delta=U-V$. Then
\[
 4r|N|=(r^2v^3)^2+3(rv\Delta)^2 .
\]
The rational $Y=rv\Delta$ is an integer, since $3Y^2$ is an integer. For each prime $p\mid r$ other than 3 we have $p\mid Y$ by reducing modulo $p$. Reducing modulo $p^2$ then gives $p\mid4N$ by squarefreeness. Hence $r\mid12|N|$. For each such $r$, the integer $K=4r|N|$ has at most $O(\tau(K)^2)$ representations $x^2+3y^2=K$: $x+y\sqrt{-3}$ is an Eisenstein integer of norm $K$ and hence a divisor of $K$ in the norm-Euclidean Eisenstein integers. More explicitly, at each rational prime of exponent $e$ in $K$, a split prime allows $e+1$ choices of exponents of the two conjugate prime factors in a norm-$K$ element; an inert or ramified prime allows at most one. The six units account for the remaining multiplicity. Thus even $6\tau(K)$ suffices. Given $x=r^2v^3$ and $y=Y$, one recovers $v,h,\Delta$ and the ordered pair. Now $K\le48|N|^2$; the ordinary divisor bound proves the lemma.

**Counting all rational seed lines.** In signed endpoint coordinates, a rational direction on a seed line necessarily has two cancelling pairs, by the direction-factorization proof in [the line-removal lemma](ordinary-defect-lines.md). In this pairing write $u,v$ for the constant pair sums and $P,Q$ for the pair differences, so $4\ell=u^3+v^3+3uP^2+3vQ^2$. If $uv\ne0$, constancy along a nontrivial line forces $uP^2+vQ^2=0$ as explained there. The arithmetic lemma with $N=4\ell$ now counts all the possible rational $(u,v)$, since $h=u+v$ is integral. Each such pair gives at most two lines. If $u=0$ then $v=h\ne0$ and $Q^2$ is constant. Thus the two endpoints comprising the $v$-pair are rational constants; their sum is the integer $h$ and their cubes sum to $\ell$. The same arithmetic lemma with $N=\ell$ counts these ordered pairs, and the cancelling coordinates then lie on the single line $(t,-t)$ in their two slots. The case $v=0$ is symmetric. Summing over pairings and orientations gives $O_\eta(M^\eta)$ lines altogether for this $\ell$.

**Counting their images.** A rational affine line admits a linear parametrization. A flip at most doubles the maximum polynomial degree, so a length-$k$ word maps it to a parametrized curve of degree at most $2^k$. This curve is not constant because the word is invertible; at least one endpoint is a nonconstant polynomial in the parameter. Requiring that endpoint to belong to $A$ allows at most $2^k|A|$ parameters, even over $\mathbf C$. Summing over the $3^k$ words for $0\le k\le L$ proves the pointwise assertion. There are at most $|A|^4$ partner blocks in total, so the mixed collision assertion follows, with a factor of two to allow either order.

**Corollary (no missing polynomial families of bounded degree).** Every nonconstant rational-coefficient *polynomial parametrization* of degree at most $D$ of a fixed $S_{h,\ell}$, $h\ne0$, has image contained in the preceding union for $L=3D$. Indeed the equation is
\[
 X^2+Y^2+Z^2+(2/h)XYZ=\kappa,\qquad
 \kappa=(16\ell-h^3)/(3h).
\]
If all three polynomials are nonconstant, sort their degrees as $1\le d_1\le d_2\le d_3$. If $d_1+d_2>d_3$, the product term uniquely has highest degree; if $d_1+d_2<d_3$, the largest square does. Thus $d_3=d_1+d_2>d_2$. Flipping the largest coordinate $Z$ gives $ZZ'=X^2+Y^2-\kappa$, whence $Z'=0$ or $\deg Z'\le2d_2-d_3<d_2$. The sum of degrees (count constants, including zero, as zero here) decreases by at least one. After at most $3D$ flips, one coordinate is constant. The quadratic homogeneous part in the other two now factors over $\mathbf C$ into two linear forms whose product is constant on the curve. A zero product forces one factor identically zero; a nonzero product forces both factors constant. In the independent-factor case of nonzero product this would be a point, excluded by invertibility. In all remaining cases the image lies on a line, which is rational because the parametrization supplies two distinct rational points. Reversing the flips proves the corollary. This does not cover arbitrary rational functions with denominators, or assert a degree bound for all integer points.

**Sharper degree dependence.** In the bounded-degree corollary the union in fact costs
$O_\eta((1+D^3)M^\eta |A|)$ blocks at each fixed $\ell$, or
$O_\eta((1+D^3)M^\eta |A|^5)$ for all its mixed collisions. This also handles $D=M^{o(1)}$. To see this, start with a nonconstant parametrization over $\mathbf Q$ in which all coordinates are nonconstant. Retain the coordinate labels. At each descent the largest coordinate is unique; the new degree of this coordinate is **exactly** $d_2-d_1$, since $X^2+Y^2-\kappa$ has degree exactly $2d_2$. Indeed the leading squares cannot cancel over $\mathbf Q$, even when $d_1=d_2$. Thus the starting labelled degree triple determines the full descent word, stopping as soon as a coordinate is constant. There are at most $3D^2$ such labelled triples: choose the largest label and the ordered two smaller degrees, which determine the largest degree by addition. A parametrization with a constant coordinate was already counted on a seed line.

For each possible degree triple, reverse its forced descent word on each rational seed line at this $\ell$. Keep a seed/word pair only if it realizes some original parametrization of the stated triple. On the terminal line of the descent, the polynomial parametrization is an affine linear parametrization of that line composed with some nonconstant $P(t)\in\mathbf Q[t]$: one nonconstant coordinate along the line supplies this parameter. Thus when the word is reversed using a *linear* line parameter instead, each nonconstant coordinate degree in the recovered curve is divided by $\deg P$. In particular its maximum degree is at most $D$. The four endpoint coordinates are affine linear expressions in the Hadamard coordinates for fixed $h$, and not all are constant, so each such curve contributes at most $D|A|$ admissible points. Multiplying by the number of seeds and triples proves the sharper bound.

**An integral point outside the entire polynomial orbit.** The nondegenerate block $(1,2;4,8)$ has $(h,\ell)=(-9,-567)$. A nonzero-pair-sum rational seed would require the rational square
\[
 (u-v)^2=(16\ell-h^3)/(3h)=309 .
\]
A cancelling-pair seed would require the rational square
\[
 (U-V)^2=(4\ell-h^3)/(3h)=57
\]
for the remaining constant coordinates. Neither integer is a square. Hence this level has no rational seed line, and the descent above shows it has no nonconstant $\mathbf Q[t]$ parametrization at any degree. Nonetheless the displayed integral block exists. Multiplying its endpoints by $k$ multiplies both tests by $k^2$, preserving the obstruction with four cross-distances all comparable to $M=8k$. This example is about coverage, not a lower bound for the unresolved eighth moment.

A whole eight-point example, not merely an isolated four-point block, is
\[
 3^3+7^3+21^3+23^3=1^3+5^3+16^3+26^3 .
\]
Its whole ordinary defect is nonzero. Under every one of its 36 oriented 2+2 splits, both blocks have nonzero cubic level and neither block's simultaneous level has a rational seed line (direct rational-square checks on the two expressions above; see `experiments/resultant_projection_checks.py`). Thus the gap is present even after allowing a choice of splitting for a genuine collision. This is not a large-energy counterexample.
