# A sixth-moment inverse extraction and sparse algebraic cuts

Throughout $A\subset[1,M]\cap\mathbb Z$, $n=|A|$, and $B=\{x^3:x\in A\}$. Let $r(t)$ be the number of ordered triples in $A^3$ with positive cube sum $t$. The sixth moment is $E_6=\sum_t r(t)^2$. A fixed power saving for it at $n\asymp\sqrt M$ would improve the eighth-moment estimate via $E_8\le n^2 E_6$, but would not by itself reach $n^5$ unless the sixth moment reached $n^3$.

## 1. What a nearly maximal sixth moment actually forces

Put $C=B+B$, and let $D\ge2$ bound both the multiplicity of a positive two-cube sum and that of a nonzero difference of cubes. Factoring $x^3\pm y^3$ and solving for the remaining quadratic shows $D\ll_\eta M^\eta$ for every $\eta>0$. In particular $r(t)\le Dn$, $|C|\ge n^2/D$, and $E_+(B)\ll Dn^2$ (the zero difference contributes $n^2$).

Suppose $E_6\ge n^{4-\delta}$, $0<\delta<1$. Levels with $r(t)\ge n^{1-\delta}/2$ carry at least half of this energy, since the light part is bounded by $(n^{1-\delta}/2)\sum_t r(t)=n^{4-\delta}/2$. Thus there are $\gg n^{2-\delta}/D^2$ such levels and each shares at least $n^{1-\delta}/(2D)$ distinct outer roots $x$ for which $t-x^3\in C$. This is a dense actual level–root graph, not just a bound for a generic sumset.

For its unconditional inverse consequence, bound the convolution with its support:
$$
 E_6\le D^2 E(B,C),\qquad
 E(B,C)=\sum_h r_{B-B}(h)r_{C-C}(h)
 \le \sqrt{E_+(B)E_+(C)}.
$$
Hence $E_+(C)\gg n^{6-2\delta}D^{-5}$. Let $K=|C|^3/E_+(C)\ll n^{2\delta}D^5$. The [Reiher–Schoen BSG theorem](https://arxiv.org/abs/2308.10245) with a fixed choice of its parameter yields $C'\subseteq C$ with
$$
 |C'|\gg |C|K^{-1/2}\gg n^{2-\delta}D^{-7/2},
 \qquad |C'-C'|/|C'|\ll K^4\ll n^{8\delta}D^{20}.
$$
For each element of $C'$ choose one representative $(a,b)\in A^2$. Pigeonhole the first root. For some $a\in A$, the translate $C'-a^3$ contains $\gg n^{1-\delta}D^{-7/2}$ distinct actual cubes from $A$. Thus it is enough to rule out this near-linear cube intersection in the extracted nearly maximal small-doubling set, but abstract BSG does not supply a rank-one or a thin-row description of it.

A direct cut illustrates why the description would matter. Allow the first two roots $x,y$ of a marked triple to choose any family of scalar progressions $P_j$ of lengths $H_j$ with $\sum_j H_j^{1/3}\le S$. If $t\in\bigcup_j P_j$, then $z^3$ lies in the corresponding translated family. The [uniform translated-AP cube bound](cubic-scalar-progression-cuts.md#a-uniform-bound-with-height-for-cubes-in-a-translated-progression) gives $O_\eta(M^\eta S)$ choices of $z$ per $x,y$. Pairing with any other triple of the same level uses $r(t)\le Dn$, so this costs $O_\eta(M^\eta n^3S)$ in the sixth moment. In particular $S\le n^{1-\gamma}$ saves $n^\gamma$. The families cannot be chosen after seeing the third root. The [thin-row rank-two cube bounds](rank-two-cubic-progression-intersections.md) likewise give a saving via this same marking, but do not apply to an arbitrary BSG output.

There is also a warning against a universal pointwise route. A bound $r_A(t)\ll_\eta M^\eta n^{1-\delta}$ for **every** $A$ of size $n\asymp\sqrt M$ and every $t$ would imply $r_{[1,M]}(t)\ll_\eta M^{1/2-\delta/2+O(\eta)}$ uniformly. Indeed each root is incident to at most $3D$ of the full ordered triples. Greedily choose disjoint supports of such triples, with at least $r_{[1,M]}(t)/(9D)$ pieces (repetitions within a tuple cause no difficulty). Take up to $\lfloor\sqrt M/4\rfloor$ of these pieces and pad their union to size $\asymp\sqrt M$. The putative bound forces the matching size, and hence the full fibre size, below the displayed limit after adjusting the divisor exponent. This implication is not needed for an averaged argument.

## 2. An affine cut in the symmetric coordinates

Write $s=x+y+z$, $q=x^2+y^2+z^2$, and $e_2=xy+xz+yz=(s^2-q)/2$. For a fixed $t>0$, each specified affine line in the $(s,e_2)$ **or** $(s,q)$ plane contains only $O_\eta(M^{1/3+\eta})$ ordered triples with cube sum $t$. The vertical line $s=s_0$ has the stronger divisor count, by $s^3-t=3(x+y)(x+z)(y+z)$.

For a nonvertical rational line in the $(s,e_2)$ plane, put $e_2=\beta s+\gamma$, $u=y+z$. Then $yz=\beta(x+u)+\gamma-xu$ and
$$
 x^3+u^3+3xu^2-3u\bigl(\beta(x+u)+\gamma\bigr)-t=0.
$$
This plane cubic has no rational line component: a vertical line leaves a nonzero $u^3$ term, and a nonvertical line $u=ax+b$ would require $a^3+3a^2+1=0$ from the degree-three part, impossible for rational $a$. For a line $q=\beta s+\gamma$ in the other coordinate plane substitute $e_2=((x+u)^2-\beta(x+u)-\gamma)/2$ instead. The analogous slope equation is $a^3+3a-2=0$, again with no rational root, and the vertical coefficient is $-1/2$. Thus both cubics are irreducible over $\mathbb Q$. If one fails to be absolutely irreducible, the components are three conjugate lines (a line-plus-conic factorization would make the unique line rational); a rational point must lie on their intersections, so there are $O(1)$ such points. Otherwise [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) gives $O_\eta(M^{1/3+\eta})$ integral $(x,u)$ in a square of side $O(M)$. The recovered sum and product give at most two ordered $(y,z)$. Irrational lines contain at most one distinct integer plane point unless they are rational lines; a specified point has only divisor-many triples because it specifies $s$ and $t$.

Consequently at $n\asymp\sqrt M$, if each first triple names at most $n^{1/3-\gamma}$ such lines for the second triple, the marked contribution is $O_\eta(M^\eta n^{4-\gamma})$. In particular this includes narrow adaptive bands in $e_2'$, not only fixed linear defects in the underlying roots.

### Extension to any bounded-degree algebraic curve

In fact the same $M^{1/3+\eta}$ bound is uniform for a single nonzero polynomial cut of any fixed degree $d$ in $(s,q)$ or $(s,e_2)$. This strengthens the affine assertion but uses elementary projective curve arguments in addition to Bombieri–Pila.

Replace the real polynomial by one over $\mathbb Q$, if necessary, by evaluating all degree-$\le d$ monomials on the attained integer points and choosing a rational vector in the nonzero kernel. The map $(s,q)$ from $X^3+Y^3+Z^3=t$ onto $\mathbb C^2$ is surjective: Newton's identities prescribe $e_2,e_3$, then take the three roots of the corresponding monic cubic. The same holds for $(s,e_2)$. Thus the pullback of the nonzero polynomial cuts the surface in algebraic curves of total degree at most $6d$ by Bézout (discard components wholly at infinity). Components not defined over $\mathbb Q$ contribute only $O_d(1)$ rational points: each such point is also on a distinct conjugate component, and the intersection degree is bounded. This leaves absolutely irreducible curves defined over $\mathbb Q$.

For one such curve of degree $d_0\ge3$, choose a nonconstant coordinate, say $x$. The extension of its function field over $\mathbb Q(x)$ has degree at most $d_0$, by intersecting with a generic coordinate plane. Distinct embeddings separate the pair $(y,z)$; for each pair of embeddings at most one integer $\lambda$ can cause $y+\lambda z$ to agree. Hence some bounded integer $\lambda\ge2$, with bound depending only on $d$, makes $(x,y+\lambda z)$ a birational plane projection. Its projective center is $[0:-\lambda:1:0]$, off the surface $X^3+Y^3+Z^3=tW^3$, so the plane curve has degree $d_0$. This also follows by intersecting with a generic pullback of a plane line, of degree $d_0$ since the center is off the curve and the map is birational. Each affine fibre of the projection meets the cubic surface in at most three points, because the direction's cubic term is $1-\lambda^3\ne0$. Bombieri–Pila in the projected integer box of side $O_d(M)$ gives the desired $M^{1/3+\eta}$ bound. A different nonconstant coordinate is handled by permutation.

It remains to check rational lines and conics on the projective cubic surface. A rational affine line has rational slopes with signed cube sum zero, so by [Fermat for exponent three](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/FLT/Three.html) one slope is zero and the other two are opposite. The degree-two coefficient then forces the two corresponding coordinates to cancel identically. Thus the line has no positive points, and after permutation its form is $x+y=0,z=k$ with $k^3=t$. There is no separate line at infinity: the nonsingular plane cubic there has no linear component.

A rational conic spans a rational plane. Its residual component in the plane section of this smooth cubic surface is a rational line of the preceding form; in particular $t=k^3$, $k$ an integer. The plane can be written $z=k+c(x+y)$ for rational $c$, apart from the plane $x+y=0$, which has no positive points. Put $u=x+y>0$, $v=x-y$ and cancel the line factor. The residual equation is
$$
 3v^2+(1+4c^3)u^2+12kc^2u+12k^2c=0.
$$
Here $1+4c^3\ne0$ over $\mathbb Q$. The discriminant of the quadratic in $u$ is $-48k^2c(1+c^3)$, nonzero unless $c=0$ or $-1$. Those two cases have no positive points: respectively $z=k$, or $x+y+z=k$ with three positive cubes summing to $k^3$. If there is any positive integral point, $c=(z-k)/(x+y)$ has polynomial height. Completing the square and clearing denominators therefore gives a [nonzero binary quadratic norm equation](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform) in polynomially bounded integer ranges, costing at most $O_\eta(M^\eta)$ points. This handles every lower-degree component and proves the extension.

It follows, in particular, that a heavy level with $r(t)\ge n^{1-\delta}/2$ at critical density requires $\gg_{\eta,d} M^{-\eta} n^{1/3-\delta}$ curves of degree at most $d$ to cover it. This is a restriction on any proposed concentration theorem, not a proof that heavy levels do not exist.

## 3. Comparing two levels with an actual shared outer root

Fix distinct levels $t,t'$ and require a shared outer root $x$, with inner pairs $(y,z)$, $(y',z')$ respectively. Define $u=y+z>0$, $u'=y'+z'>0$, $v=y-z$, $v'=y'-z'$. Eliminating the shared cube gives
$$
 4(t-t')=u^3-u'^3+3uv^2-3u'v'^2 .
$$
In the nonresonant case $u^3-u'^3\ne4(t-t')$, any prescribed ratio $u/u'$ allows only $O_\eta(M^\eta)$ choices of $(x,y,z,y',z')$. Indeed the ratio fixes the reduced pair and $\gcd(u,u')$ divides $t-t'$; then the quadratic equation in $v,v'$ has nonzero norm. Each lift fixes $x^3$ from either level. In particular equal pair sums alone have divisor-size count. A list of $J$ ratios can be chosen from the two known levels, at cost $O_\eta(M^\eta J)$.

On the resonance $u^3-u'^3=4(t-t')$, there are divisor-many ordered $(u,u')$ since the nonzero $u-u'$ divides $4(t-t')$ and leaves a quadratic for $u'$. For each $u$, $4x^3+3uv^2=4t-u^3$ is an absolutely irreducible plane cubic: as a quadratic in $v$ its degree-three polynomial in $x$ is not a square in $\mathbb C(x)$. Bombieri–Pila gives $O_\eta(M^{1/3+\eta})$ possible $(x,v)$, and the resonance determines $v'^2$. Thus the resonant cost is $O_\eta(M^{1/3+\eta})$ across all ratios.

For comparison with Section 1, on the heavy-level graph the average shared-outer-root count over ordered distinct pairs of heavy levels is $\gg n^{1-2\delta}/D^2$ when $\delta<1/6$ and the divisor exponent is sufficiently small. If $H$ is the heavy level set and $d_H(x)$ is a root's degree, sum the codegrees as $\sum_x d_H(x)^2\ge(\sum_x d_H(x))^2/n$, use the per-level degree lower bound, then subtract at most $n|H|$ diagonal codegrees, negligible using $|H|\gg n^{2-\delta}/D^2$. This exceeds the resonant budget at $n\asymp\sqrt M$. Many pairs must therefore realize many genuinely distinct nonresonant inner-sum ratios; relating those ratios to further integer structure is still missing. This prevents using a single common inner-sum geometry as if it were forced by high energy.
