# What padding does and does not remove from the fixed-level obstruction

The [pair-sum note](pair-sum-norm-bands.md) relates the interval estimate at a nonzero level to Wooley's Hypothesis $\mathcal R(1)$. Here even the *set-level* residual conditions do not in themselves eliminate that benchmark.

**Conditional implication (pure cubes only).** Suppose that for every sufficiently small fixed $\varepsilon>0$ and every $\eta>0$ one could bound by $C_{\varepsilon,\eta}M^\eta|A|$ the number of blocks at each nonzero cubic level for all middle-density $A\subset[1,M]$ with $|2A-2A|>M^{\varepsilon/2}|A|$, even when counting only blocks with four distinct entries, nonzero square defect and $|h|>M^{\varepsilon/4}$. Then the unrestricted interval bound $\mathcal R(1)$ follows.

**Proof.** Given a positive integer $P\ge2$, put $s=P+1$, $M=sP$, and
\[
 A=[1,P]\ \cup\ s[1,P].
\]
(The intervals here and below denote integer points.) Then $|A|=2P$, while $|2A-2A|\ge|[1,P]+s[1,P]|=P^2$: the mixed sums are all distinct and translating them by a fixed element of $2A$ embeds them in $2A-2A$. For any fixed $0<\varepsilon\le1/2$ these are residual-size and residual-expansion sets when $P$ is large. Dilating a block from $[1,P]$ by $s$ sends its defects to $(sh,s^2q,s^3\ell)$, so every $h\ne0$ survives the ordinary-defect cutoff. The other displayed predicates are preserved. The putative bound would give $O_{\varepsilon,\eta}(P^{1+2\eta})$ for all such blocks.

The omitted blocks cost $O_\delta(P^{1+\delta})$. Repeats are handled by the elementary two-cube divisor estimate described in the pair-sum note. For $h=0$ use $a+b=c+d=S$: then $\ell=-3S(ab-cd)$; $S\mid\ell$ and $(a-c)(a-d)=cd-ab$, so only divisor-many possibilities remain at fixed $\ell\ne0$ (alternatively fix $a$ and count factors). For $q=0$ the zero projection of [the quadratic-line theorem](quadratic-projection-lines.md) applies at each $\ell\ne0$. Rescale $\eta,\delta$ to obtain the interval conjecture. ∎

**Optional full-length variant, with a quantifier restriction.** Fix $\sigma>0$ separately, and take $s=P^K$ with integer $K\ge2$ and $K+1>1/\sigma$, still $M=sP$. Then every nonzero cross-gap in the scaled copy is at least $s>M^{1-\sigma}$; the cardinality $2P$ still pays only $P^{1+(K+1)\eta}$. The middle-density and large-expansion requirements hold provided the fixed $\varepsilon$ is small enough, for instance $\varepsilon<\min(1/2,2/(K+1))$. This does **not** establish the implication for a prescribed private relation $\sigma=\sigma(\varepsilon)$: existence of compatible constants would still have to be proved. Nor does it apply if the nondegeneracy is an eight-endpoint predicate not inherited by single blocks, or if only an averaged energy inequality is proposed.
