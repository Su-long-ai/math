# A bounded-width pair-sum band in a nonzero cubic level

Let $A\subset[1,M]\cap\mathbb Z$, $n=|A|\ge1$. An ordered block $z=(a,b;c,d)$ has cubic defect $\ell=a^3+b^3-c^3-d^3$. In this note $\ell\ne0$. The estimates are upper bounds, so one may impose any additional admissibility conditions. No conclusion about the unrestricted sum over all bands is asserted.

## The bounded multiplicity theorem

Use the signed entries $a,b,-c,-d$. Fix one of their three pairings and the order within each pair; write $s,t$ for the two signed sums and $u,v$ for the corresponding differences. Assume no cross-side endpoint coincides, so $st\ne0$. Put
$$
 D(z)=s^3+t^3,\qquad 4\ell-D=3su^2+3tv^2.
$$
Then, for every $\eta>0$, uniformly in $\ell,D$,
$$
 \#\{z:\ell(z)=\ell,\ D(z)=D\}\ll_\eta M^\eta\qquad(D\ne4\ell).
 \tag{1}
$$
In particular, $D=0$ is **included** in (1).

If $D\ne0$, then $s+t\mid D$; for each nonzero signed divisor $s+t$, the identity
$3st=((s+t)^3-D)/(s+t)$ determines $st$. Thus there are at most $4\tau(|D|)$ ordered sum pairs. Fix one such pair. We can assume $k=(4\ell-D)/3$ is a nonzero integer. Recover $u,v$ from
$$
 s u^2+t v^2=k,\qquad |u|,|v|\le 2M.
$$
The uniform quadratic norm estimate below bounds the number of possibilities by $O_\eta(M^\eta)$; parity and membership in $A$ only reduce it. The pair sums and differences determine the signed endpoints uniquely. Absorb the several arbitrarily small powers of $M$ into the one in (1).

If $D=0$, then $t=-s$ and $3s(u-v)(u+v)=4\ell\ne0$. The three ordered signed factors of this fixed integer give a divisor-type bound directly. The excluded value $D=4\ell$ is genuinely different: that homogeneous conic may contain lines. [Ordinary-defect lines](ordinary-defect-lines.md) gives a full bound for that value and for collisions with just one resonant partner.

## Why the norm estimate is uniform

More generally suppose $|s|,|t|,|k|,|u|,|v|\le B^C$ for fixed $C$, with $stk\ne0$ and $B\ge2$. Put $X=su, d=-st, m=sk\ne0$. Then
$$
 X^2-dv^2=m.
$$
If $d>0$ is a square, factor the left side over the integers; the two nonzero signed factors determine $X,v$ in $O(\tau(|m|))$ ways. Otherwise write $d=e f^2$, $e$ squarefree, $e\ne1$, $f\ge1$. In the maximal order of the quadratic field $K=\mathbb Q(\sqrt e)$, the element $\alpha=X+fv\sqrt e$ has norm $m$. There are at most $\tau(|m|)$ possible integral ideals $(\alpha)$ of norm $|m|$: over a split prime $p$ there are $j+1$ choices for the ideal contribution at $p^j$, and over an inert or ramified prime at most one. This uses unique factorization of ideals, not of elements.

Generators of the same ideal with the same norm differ by a unit of norm $+1$. In an imaginary quadratic field there are at most six units. In the real case, both real embeddings of $\alpha$ are $B^{O_C(1)}$ and their product is the nonzero integer $m$, so $\log|\alpha|$, for a chosen embedding, ranges over an interval of length $O_C(\log B)$. The positive logs of absolute values of norm-one units are separated by at least $\log((3+\sqrt5)/2)$: after an optional sign change, a unit with expanding embedding $x>1$ has integral trace $x+x^{-1}\ge3$. Apply this to the ratio of two generators; a fixed absolute value has at most two signs. Thus the number of generators in the box is $O_C(1+\log B)$ per ideal, uniformly in the field. The map $(u,v)\mapsto\alpha$ is injective for the fixed coefficients. The divisor bound finishes the proof.

## Consequence for collision pairs

At a common level $\ell\ne0$, count ordered pairs $(z,z')$ where both partners are nonresonant for the chosen pairings. The pairing used on $z'$ may differ from that on $z$. For each $z$ let $\mathcal D(z)$ be **any** set of at most $L$ allowed labels for $D(z')$. By (1) there are $O_\eta(LM^\eta)$ choices of $z'$. Summing over at most $n^4$ initial blocks gives
$$
 \#\{(z,z'):\ell(z)=\ell(z')\ne0,\ D(z')\in\mathcal D(z)\}
 \ll_\eta L M^\eta n^4
$$
on this nonresonant class. In particular the band $|D(z')-D(z)|\le n$ costs $O_\eta(M^\eta n^5)$, even for unequal resultants. The same holds if one allows the resonant partners separately, at the target scale by [the line-removal bound](ordinary-defect-lines.md). A finite union over pairing choices changes only a constant. This proves a restriction on **where any excess must lie**, not that such excess is absent. There is no bound here on how many different labels occur at a fixed cubic level.

## Extension to a fixed integral cubic

For $P(x)=Ax^3+Bx^2+Cx+E$ with $A\ne0$ (here $A$ is a coefficient, not the input set), use the same-side pairs $S=a+b,T=c+d,U=a-b,V=c-d$. Put $\phi(x)=Ax^3+2Bx^2+4Cx, w(x)=3Ax+2B$. Then
$$
 4\ell_P=D+w(S)U^2-w(T)V^2,\qquad D=\phi(S)-\phi(T).
$$
For $D\ne0$ at most $O_\eta(M^\eta)$ pairs $S,T$ occur: $S-T\mid D$, and with that nonzero difference fixed the remaining equation is genuinely quadratic in $T$. If $D\ne4\ell_P$ the nonzero norm proof applies when both weights are nonzero. A vanishing weight fixes its positive pair sum at a constant depending only on $P$, leaving $O_P(1)$ choices of that pair; the other weight is nonzero unless the equation has no solutions. For $D=0$, the case $S=T$ gives $w(S)(U-V)(U+V)=4\ell_P\ne0$, while the remaining $S\ne T$ with $\phi(S)=\phi(T)$ lie in a fixed finite set: $\phi$ is strictly monotone on a positive tail, and each small argument has at most three preimages. Finally for $D=4\ell_P\ne0$ the divisor bound on $S,T$ still holds, and each pair yields $O_P(n)$ blocks: fix a first endpoint on a side leaving a nonzero weight for the opposite side, then solve for its squared difference. Both weights zero would imply $S=T$, hence $D=0$. This proves the same band conclusion with constants depending on $P$, for this same-side pairing and $\ell_P\ne0$.

## What an unrestricted fixed-level bound would imply

There is a classical benchmark for the stronger proposed pointwise estimate $c_\ell(A)\ll_\eta M^\eta n$. In [T. D. Wooley, *Slim Exceptional Sets for Sums of Cubes*](https://doi.org/10.4153/CJM-2002-014-4), §1, pp. 420–421, $R(k;P)$ counts exactly $x_1^3+x_2^3-x_3^3-x_4^3=k\ne0$ over $[1,P]^4$. Wooley formulates $R(k;P)\ll_\eta |k|^\eta P^{1+\eta}$ as **Hypothesis** $\mathcal R(1)$, and reports the unconditional exponent $11/6$ from Hooley's method. [Parsell's thesis, Lemma 5.2.1](https://www.wcupa.edu/sciences-mathematics/mathematics/sParsell/documents/publications/thesis.pdf) gives the signed-variable $11/6$ argument. These are historical source statements, not a claim to have certified the current best exponent.

For $A=[1,M]$, a pointwise bound $M^{1+\eta}$ even just for blocks with four distinct entries implies the full $\mathcal R(1)$. Indeed a cross coincidence leaves one free common value and an equation $b^3-d^3=\ell\ne0$, with $O(\tau(|\ell|))$ pairs. A same-side repeat $a=b$ leaves, for each $a$, a positive sum $c^3+d^3=2a^3-\ell$ whenever there is a solution; its divisor $c+d$ pins down $cd$ and gives $O_\eta(M^\eta)$ choices. The other side is symmetric. Conversely on the full interval the proposed bound and the published hypothesis are equivalent after rescaling epsilon since $|k|\le2M^3$ whenever any representation exists. A restricted estimate only on an additional residual predicate, or an averaged eighth-moment bound, does **not** imply this pointwise hypothesis by the preceding argument.
