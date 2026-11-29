# Fixed resultant shapes, in every density range

Let $A\subseteq\{1,\ldots,M\}$, $n=|A|$, and $Q\subseteq A^4$ be any ordered block class with
$R=(a-c)(a-d)(b-c)(b-d)\ne0$. Put $\ell=a^3+b^3-c^3-d^3$ and let $m(\ell,R)$ count these blocks. All assertions below are uniform in $Q$.

## Theorem 1 (fixed level and resultant)

For every integer $\ell$ (including zero) and $R\ne0$,
\[
 m(\ell,R)\le 16\,d_4(|R|)\ll_\eta M^\eta .
\]
Here $d_4$ counts **ordered positive** factorizations into four factors. The elementary divisor estimate $d_4(k)\ll_\delta k^\delta$ is applied with $\delta=\eta/4$ because $|R|\le M^4$.

**Proof.** Fix the four ordered signed differences $(u,v,w,x)=(a-c,a-d,b-c,b-d)$. There are at most $8d_4(|R|)$ choices since their product is $R$. These differences determine the quadruple up to common translation: relative to $c$ the endpoints are $(u,w,0,u-v)$. Discard inconsistent shapes. For each remaining shape take a representative with defects $h,q,\ell_0$ of orders one, two and three. At translation $t$ the cubic defect is
\[
              \ell_0+3qt+3ht^2.
\]
This is nonconstant. Indeed $h=q=0$ would give $12R=0$ by the four-point identity. Therefore at most two integer translations realize the specified $\ell$ (at most one when $h=0$). This argument counts actual endpoint shapes, not extra integer points on the projected quartic. ∎

The same proof holds for the level of any **fixed** cubic $P(X)=\alpha X^3+\beta X^2+\gamma X+\delta$, $\alpha\ne0$: the quadratic coefficient is $3\alpha h$ and, if $h=0$, the linear coefficient is $3\alpha q$. No change of interval or monotonicity is needed for this extension.

## Corollary 2 (full equal-resultant diagonal)

Two blocks with the same cubic defect and same nonzero resultant contribute at most
\[
 \sum_{\ell,R\ne0}m(\ell,R)^2
 \le \sup_{\ell,R}m(\ell,R)\,|Q|
 \ll_\eta M^\eta n^4 .
\]
In particular **there is no remaining lower-density equal-resultant branch**. This sharpens the legitimate but weaker count via Bombieri–Pila in the earlier notes. It does not identify this diagonal with the private square-sieve diagonal.

## Corollary 3 (two genuine off-diagonal parts)

For $K\ge1$ the contribution of pairs at the same $\ell$ satisfying either of these conditions is $O_\eta(KM^\eta n^4)$:

1. $R-R'$ belongs to any prescribed set of at most $K$ integers (the set may depend on $\ell$);
2. $\min(|R|,|R'|)/\gcd(|R|,|R'|)\le K$.

For (1) each block has at most $K$ candidate resultants for its partner. For (2) interchange the ordered pair at a cost at most two so that $|R'|/\gcd(|R|,|R'|)\le K$. For fixed $R$, write $|R'|=gd$, where $g\mid |R|$ and $1\le d\le K$. There are at most $2K\tau(|R|)$ signed possibilities for $R'$. Apply Theorem 1 and sum the first block over $Q$; absorb the divisor factor by decreasing intermediate epsilons. In particular taking $K=n$ removes these pairs at exactly the requested scale $M^\eta n^5$. No approximation to the ratio and no bound on the other reduced cofactor is assumed.

**Still open.** There is no bound here on pairs of substantially separated resultants with both reduced cofactors large. Uniform small multiplicity of a single $(\ell,R)$ does not control the number of different resultants realized at a single level.

## A factor-level off-diagonal

If at least one nonzero cross-difference of the partner divides the first block's $R$ (in particular, if the two blocks share an absolute cross-gap), these eight-tuples also cost $O_\eta(M^\eta n^5)$. Fix the first block. Its $R$ has divisor-many signed divisors, and there are just four slots to place the chosen gap. Fixing one endpoint in that slot costs $n$ and determines the other endpoint. The remaining two endpoints of the partner have a prescribed difference of cubes, which is nonzero since its own resultant is nonzero. Its factorization admits $O_\eta(M^\eta)$ representations. This bound also works with $O_\eta(M^\eta)$ candidate gap values depending on the first block; no resultant equality is required.

As a check against set-theoretic elimination of all separated pairs, $(3,7,21,23)$ and $(1,5,16,26)$ have equal cube sums but unequal ordinary sums and no equal cross-side pair sums of powers 1, 2 or 3. In all 36 oriented ways to split these sides into two 2+2 blocks with matching cubic defect, the nonzero resultants differ, both reduced cofactors exceed 8, the pair-sum labels from the same-side pairing differ by more than 8, and no pairing is resonant. See `experiments/resultant_projection_checks.py`. This finite witness does **not** challenge the target energy bound.
