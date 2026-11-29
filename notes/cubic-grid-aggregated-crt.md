# A joint CRT cut on cubic-labelled $K_{3,3}$

Let $A\subset[1,M]\cap\mathbf Z$, $n=|A|$. Use the graph endpoints $x_1,x_2,x_3,y_1,y_2,y_3\in A$ and the nine actual nonzero companion chords
\[
 C_{ij}=c_{ij}^3-d_{ij}^3=f+t_{ij},\qquad
 t_{ij}=-x_i^3+y_j^3.
\]
The endpoint-disjoint formulation may be retained; our bounds only use distinct graph roots and nonzero chord values. We count ordered endpoint configurations. This note removes a genuinely simultaneous arithmetic subfamily, not all $K_{3,3}$ configurations.

## 1. Several shared divisors, not necessarily from one pair

Fix the six graph roots. If two distinct $t_{ij}$ coincide, they must use different rows and columns, and equality is an equality of nonzero differences of cubes on the two sides. Globally these graphs cost $O_\eta(M^\eta n^4)$ choices: choose both roots of one difference ($n^2$), represent it as a second difference with divisor multiplicity, then choose the two remaining graph roots ($n^2$). Each graph can have at most $n^2$ levels $f$ by choosing one chord, and at each level all remaining chord lifts have divisor multiplicity. Thus repeated shift values cost $O_\eta(M^\eta n^6)$, and can be set aside.

For distinct shifts and two cells $e,e'$, let
\[
 g_{ee'}=\gcd(|C_e|,|C_{e'}|).
\]
Then $g_{ee'}\mid t_e-t_{e'}\ne0$. For any selection of cell pairs (including all of them), there are $O_\eta(M^\eta)$ possible vectors of the resulting $g_{ee'}$: use divisor counting on the finitely many fixed nonzero differences, with a smaller intermediate exponent. Each vector determines $f$ modulo
\[
 G=\operatorname{lcm}_{ee'}g_{ee'},
\]
if it is compatible at all. This is the ordinary generalized Chinese remainder theorem, applied to $f\equiv-t_e\pmod{g_{ee'}}$ for each pair. Importantly, several different modest divisors can jointly produce a large $G$, even when no pair gcd is individually large.

Choose any one cell as a mark and fix its first endpoint $a=c_e$. Its second endpoint $b=d_e$ then satisfies
\[
          b^3\equiv T:=a^3-t_e-f\pmod G.
\]
The residue $T$ is fixed by the graph, divisor vector and marked endpoint $a$, before $b$ is known.

### Effective modulus, including nonunits

For each $p^e\Vert G$, if $T\equiv0\pmod{p^e}$, the possible $b$ are exactly the zero class modulo $p^{\lceil e/3\rceil}$. Otherwise set $v=v_p(T)<e$. If $v$ is not divisible by three, there are no admissible roots. For $v=3w$, necessarily $b=p^w u$ with $u$ a unit and
\[
       u^3\equiv T/p^{3w}\pmod{p^{e-3w}} .
\]
There are at most three unit root classes. For $p\ne3$, use simple-root lifting from the at most three roots modulo $p$. At $p=3$, ratios of any two roots are cube roots of unity; for a unit $r\equiv1\bmod3$, the factorization of $r^3-1$ gives $v_3(r^3-1)=1+v_3(r-1)$ when $r\ne1$, so there are at most three classes here as well. Thus the possibilities for $b$ lie in at most $3^{\omega(G)}$ classes modulo an effective modulus $G_{\rm eff}$, whose local exponent is $\lceil e/3\rceil$ in the zero case and $e-2w$ otherwise. In particular
\[
              G_{\rm eff}\ge \operatorname{rad}(G),
         \qquad G_{\rm eff}\ge G^{1/3}.
\]
Here $\operatorname{rad}(G)$ is the product of distinct primes dividing $G$. When $G$ is squarefree, $G_{\rm eff}=G$ even if the unknown $b$ is not a unit. All moduli are of polynomial size in $M$, since they divide a product of boundedly many polynomial-size integers.

For a given cut $G_{\rm eff}\ge H$, the number of marked $b\in A$ is therefore at most $O_\eta(M^\eta\min\{n,1+M/H\})$. This $b$ fixes $f$ exactly and each of the other chords then has divisor-type multiplicity. Summing over the at most $n^6$ graph roots and $n$ choices of $a$ gives the subfamily bound
\[
 \boxed{\quad O_\eta\big(M^\eta n^7\min\{n,1+M/H\}\big).\quad}
\]
At $n\asymp\sqrt M$ a cumulative squarefree support $\operatorname{rad}(G)\ge M^{1/2+\delta}$ gives a power saving over $n^8$. Without any restriction on prime powers, $G\ge M^{3/2+\delta}$ likewise suffices. Neither condition is required to come from a single large-gcd pair.

## 2. Shared divisors of affine masks can work without shared divisors of individual labels

Instead of pairs of values, fix a finite family of pairs of **integer masks** $u=(u_e)$ and $v=(v_e)$ on the nine cells, with bounded coefficients independent of $M$. Define
\[
 U=\sum_e u_e\ne0,\quad T_u=\sum_e u_e t_e,
 \qquad
 V=\sum_e v_e\ne0,\quad T_v=\sum_e v_e t_e,
\]
so the two masked values are $L_u=Uf+T_u,L_v=Vf+T_v$. A common divisor $g$ of $L_u,L_v$ also divides the known integer
\[
                 R=V T_u-U T_v.
\]
On $R\ne0$, enumerate $g\mid |R|$. The first congruence alone pins $f$ to one class modulo $g/\gcd(g,|U|)$ if it has solutions. Across the prescribed mask pairs, take $G$ to be the lcm of these reduced moduli. Compatibility and the mark congruence now give exactly the same bound as in Section 1. A vanishing individual masked value causes no problem if $R\ne0$, because the two cannot both vanish and every common divisor is still a divisor of $R$.

To manage $R=0$ uniformly, omit mask pairs whose **normalized margins** agree identically: that is, $u/U$ and $v/V$ have the same row sums and the same column sums, making $R$ the zero linear form in the six anchored cube values. For any other prescribed mask pair, vanishing of $R$ fixes one of the six graph cubes once the other five are known. Since $f$ always has at most $n^2$ possibilities from one arbitrary mark chord and each level has divisor-size lifts, the union of these exceptional graphs costs $O_\eta(M^\eta n^7)$ for the fixed family. This includes accidental equalities of distinct shifts when the masks are individual cells, though Section 1 gives a sharper bound in that case.

For example, masks consisting of two different triples of cells have $U=V=3$. Suppose the two triples separately have their clockwise positive chord endpoints matched to the next negative endpoints modulo a modulus $g$. Then their masked values vanish modulo $g$ by cube telescoping, though each of the six individual vertical values can be nonzero modulo $g$. Such a $g$ can contribute to the lcm with the loss of at most a factor of three. This describes a modular implication, not an assertion that extensively matching endpoints modulo large products is forced by the exact integer grid.

The remaining arithmetic problem is precisely the absence of a guaranteed large effective modulus: the nine labels can have little common factor support, and the mask divisibilities need not supply additional support. Nothing here bounds that complementary subfamily.

## 3. An optional zero-offset cell and outer--inner length gcds

One can adjoin a tenth vertical label $C_0=f$ with known offset $t_0=0$. It may be used in value pairs or masks above, or as the marked chord if the configuration requires a further actual chord representing $f$. The same proofs apply: coefficient sums count the extra cell, while row and column margins in the $R=0$ check concern the nine ordinary cells only. If $f=0$, simply retain it as a fixed level, costing $O_\eta(M^\eta n^6)$ for the grid. If $f\ne0$ and its own chord lift is required, that lift adds only divisor-size multiplicity once $f$ is known. Distinct graph roots give $t_{ij}\ne0$, so the new cell causes no repeated-offset complication.

In addition there is a source of modulus information independent of pairwise gcds of the inner vertical values. For each cell put
\[
 L_{ij}=|x_i-y_j|,\quad P_{ij}=|c_{ij}-d_{ij}|,\quad
 g_{ij}^{\mathrm{length}}=\gcd(L_{ij},P_{ij}).
\]
The integer $L_{ij}$ is already known from the graph roots. Its divisors all divide $x_i^3-y_j^3$; the divisors of $P_{ij}$ divide $C_{ij}$. Hence $g_{ij}^{\mathrm{length}}\mid f$ for each cell. There are only divisor-many choices of each such gcd from the fixed $L_{ij}$, and their congruences $f\equiv0\pmod{g_{ij}^{\mathrm{length}}}$ can be put into the same CRT system as the others, including overlaps of prime factors. This works even if no two inner vertical values share any prime: contributions can be drawn from different outer--inner pairs. It does not require the optional $f$-chord to exist; the offset-zero label is a convenient way to record all these congruences.

All overlap issues are handled by generalized CRT: conflicting residues give no lifts, while overlapping compatible powers contribute their maximum exponent, not their product. As before, each modulus vector is selected before the marked $b$ is counted, and the same effective-modulus bound applies to any mixture of these three sources of congruence.
