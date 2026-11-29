# Adaptive resultant and pair-product cuts

This note gives mixed eight-point bounds even when the partners have unequal resultants, large ordinary defects, and widely separated cubic pair-sum labels. It makes no claim that the conditions below cover every collision.

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|\ge1$, and write the signed entries of a block $z=(a,b;c,d)$ as $(z_1,z_2,z_3,z_4)=(a,b,-c,-d)$. Work at a common nonzero cubic level $\ell(z)=\sum z_i^3$ with no cross-side coincidence in either block. In an eight-point collision the second block is oriented by reversing its two sides, so both blocks have level $\ell$. The following cuts allow the choice of pairing on the two blocks to differ. There are only three pairings of each block and finitely many ways to group the eight slots into two blocks; any union over these choices changes only an absolute constant.

## 1. The pair-product label

For one pairing let $s,t$ be its signed pair sums and $u,v$ its pair differences in a fixed order. Put
$$
 h=s+t,\qquad J=st,\qquad D=s^3+t^3=h^3-3hJ.
$$
There is no zero pair sum: a same-sign pair cannot cancel and an opposite-sign pair cancels only at a cross-side coincidence. Call the pairing resonant if $D=4\ell$. We may remove mixed collisions with a resonant block at cost $O_\eta(M^\eta n^5)$ by [the line-removal bound](ordinary-defect-lines.md).

In the remaining class, each prescribed $(\ell,J)$ has $O_\eta(M^\eta)$ lifts, uniformly in the pairing and in both labels. Indeed, factor the nonzero integer $J$ into signed factors to find $(s,t)$. For each pair, use the nonzero-norm equation
$$
 s u^2+t v^2=(4\ell-s^3-t^3)/3
$$
and the [uniform binary norm bound](pair-sum-norm-bands.md#why-the-norm-estimate-is-uniform). If the right-hand side is not integral, there are no lifts. Pair sums and differences recover all four entries uniquely. Absorb the divisor and norm losses by adjusting intermediate exponents.

Consequently **any at most $L$ prescribed $J'$ values for the partner, chosen after the entire first block is known**, cost $O_\eta(LM^\eta n^4)$ globally. Two examples:

* The cut $|J'-J|\le n$ costs $O_\eta(M^\eta n^5)$ without assuming small $|D'-D|$ or $|R'-R|$.
* Let $B=B(z)$ be any specified nonzero integer of polynomial size in $M$, with a uniform exponent bound. The cut $|J'|/\gcd(|J'|,|B|)\le n$ also costs $O_\eta(M^\eta n^5)$: write $|J'|=g d$ with $g\mid |B|$ and $1\le d\le n$. The signs and the divisor factor in the $O(n\tau(|B|))$ candidates are harmless. Taking $B=R(z)$ constrains just one paired product of the partner, not the other factor in its resultant.

There is also a one-block cut valid without a comparison to the partner. Write $s=g s_0$, $t=g t_0$ with $g=\gcd(|s|,|t|)>0$. Then $g\mid4\ell$ by the cubic identity. If $|s_0t_0|\le n$, divisors of $4\ell$ and the at most $2n$ signed products $s_0t_0$ give $O_\eta(M^\eta n)$ possible labels in that level. This costs $O_\eta(M^\eta n)$ blocks per level after rescaling, and hence $O_\eta(M^\eta n^5)$ on pairing them with all blocks. In particular $\gcd(|s|,|t|)\ge 2M/\sqrt n$ suffices.

## 2. A joint resultant/product label

For the two cross pairings put
$$
 J_1=(a-c)(b-d),\qquad J_2=(a-d)(b-c).
$$
Then $R=J_1J_2$. For each fixed first block choose any integers $\mu,\nu,k$ of polynomial size in $M$. The partner constraint
$$
 R'-\mu J_1'-\nu J_2'=k
 \quad\Longleftrightarrow\quad
 (J_1'-\nu)(J_2'-\mu)=k+\mu\nu
$$
has $O_\eta(M^\eta)$ nonresonant lifts at its prescribed $\ell$. If the right-hand side is nonzero, signed factorization gives divisor-many candidate pairs $(J_1',J_2')$ and Section 1 bounds the lifts of each. If it vanishes, one of the two individual labels is fixed, and Section 1 applies to that label; a fixed zero label gives no nondegenerate blocks. The same argument allows $O(n)$ choices of triples $(\mu,\nu,k)$ per first block, yielding $O_\eta(M^\eta n^5)$ total, with separately removed resonant partners. Thus cancellation against either or both product differences in a resultant difference is allowed; the resultant itself need not be close numerically.

## 3. Divisor families in the ordinary defect

The correct elementary pointwise estimate for the **four-point** ordinary defect is
$$
 \#\{z:\ell(z)=\ell,\ h(z)=h,\ R(z)\ne0\}
 \ll_\eta M^\eta n .
$$
Fix $a\in A$. The signed triple $(b,-c,-d)$ has fixed sum $S=h-a$ and cubic sum $V=\ell-a^3$. Then
$$
 S^3-V=3(b-c)(b-d)(-c-d)\ne0.
$$
Ordered signed factorization pins down the three pair sums; each such triple of pair sums determines the endpoints. This proof does not require discarding resonances or imposing $h\ne0$; the factor $n$ cannot simply be discarded (see [the nonlinear example](nonlinear-fixed-h-counterexample.md)).

For each first block choose any nonzero polynomial-size integer $B=B(z)$. The partner condition $h'\mid B$ permits only divisor-many nonzero $h'$ and costs $O_\eta(M^\eta n^5)$ in total. Examples are $h'\mid R(z)$ and $h'\mid D(z)$ when $D(z)\ne0$. The latter is equivalently $D'\equiv D(z)\pmod {h'}$ since $h'\mid D'$ for every pairing; it does **not** require a narrow real band. A block with $h\mid\ell\ne0$ is likewise individually removable at this cost: choose a divisor of the common level instead of an integer depending on the first block.

## 4. A difference of two paired products

Write $X_i=z_1+z_{i+1}-z_j-z_k$ for $1\le i\le3$, where $\{j,k\}$ are the remaining two indices. Thus $X_1=a+b+c+d$, $X_2=a-b-c+d$, $X_3=a-b+c-d$ up to the indicated order, and $J_i=(h^2-X_i^2)/4$ in the corresponding pairing. (Here $J_i$ in this section indexes all three pairings in Hadamard order, not just the two cross products numbered in Section 2.) For distinct $i,j$ the difference
$$
 \Delta_{ij}=J_i-J_j=(X_j^2-X_i^2)/4
$$
has the following nonzero-level bound:
$$
 \#\{z:\ell(z)=\ell,\ \Delta_{ij}(z)=k\}
 \ll_\eta M^\eta\min(n,M^{1/3}) \qquad(k\ne0).
$$
Factor $(X_j-X_i)(X_j+X_i)=4k$. For each of the divisor-many pairs, let $X=X_i$, $Y=X_j$ and let $Z$ be the remaining Hadamard coordinate. Direct expansion gives
$$
 F(h,Z)=h^3+3h Z^2+3(X^2+Y^2)h+6XYZ-16\ell=0.
$$
First, for a chosen $a\in A$ we have $Z=4a-h-X-Y$. Upon substitution the leading coefficient in $h$ is $1+3(-1)^2=4$, so there are at most three $h$ and hence at most three endpoint lifts. This proves the $n$ bound without any analytic estimate.

For the ambient bound the plane cubic $F$ is absolutely irreducible. If it factored over $\mathbb C$, there would be a line component. A vertical line $h=c$ would require $c=0$ from the $Z^2$ coefficient, and at $h=0$ the constant term $-16\ell$ is nonzero. For a line $Z=\alpha h+\beta$ the leading coefficient requires $\alpha^2=-1/3$; the $h^2$ coefficient then forces $\beta=0$. The constant term is again nonzero. Apply the degree-three [Bombieri–Pila, Theorem 5](https://people.maths.ox.ac.uk/pila/Ovals.pdf) in a square of side $O(M)$, using uniformity in coefficients. Adjust epsilon for the factor count.

At $k=0$, $X_i=\pm X_j$ forces equality of two **signed** entries: $X_i-X_j$ is twice a difference of the two non-anchor entries used in the pairings, and $X_i+X_j$ is twice the difference of the anchor and the remaining entry. All-positive/negative signs make equality of opposite-sign signed entries impossible. Thus a same-side repetition is necessary. In a four-distinct residual there are no such blocks. If repetitions are allowed, they still have $O_\eta(M^\eta n)$ blocks at each nonzero level: fix the repeated entry and prescribe the positive sum of the other two cubes, with divisor-many lifts because their sum divides that positive level and determines their product. This bound for $k=0$ does not use Bombieri–Pila.

For example, an exact equality $\Delta_{ij}(z)=\Delta_{i'j'}(z')$ costs $O_\eta(M^\eta n^5)$ at every density. The partner label could instead be any single sum/difference computed from the first block, and for nonzero labels one may use $O(\max(1,n/M^{1/3}))$ adaptive possibilities at the target scale. There is no requirement that corresponding individual products be close.

## 5. Scope for general cubics

For $P(x)=A_3x^3+B_2x^2+C_1x+E_0$, $A_3\ne0$, the direct same-side extension of the $D$ band in [the norm note](pair-sum-norm-bands.md) uses the original endpoints. Other pairings cannot in general be justified by simply applying an odd identity to the original signed endpoints when $B_2\ne0$.

All the preceding cuts nevertheless extend with labels formed from **transformed endpoints**. Replace $P$ by $-P$ if needed to take $A_3>0$ and write $y=3A_3x+B_2$, $K=9A_3C_1-3B_2^2$. Then $27A_3^2P(x)=y^3+K y+\text{constant}$. Restrict first to endpoints with $y>0$; they are bounded by $O_P(M)$ and form an injective affine image of the original set. Only $O_P(1)$ original endpoints have $y\le0$. Collisions touching that finite set cost $O_{P,\eta}(M^\eta n^5)$: fix a slot containing such an endpoint, fix five further endpoints, and leave two slots on a common side to a fixed sum of two $P$-values. The [uniform positive two-sum bound](quadratic-projection-lines.md#strengthening-every-real-affine-line-and-every-fixed-integral-cubic) bounds the remaining choices.

In the transformed coordinates write $\lambda=\sum(z_i^3+Kz_i)$ and replace $D$ by $D_K=s^3+t^3+4K(s+t)$. The conic now reads $3su^2+3tv^2=4\lambda-D_K$. Its resonance at $\lambda\ne0$ is still cheap: $4\lambda=(s+t)((s+t)^2-3st+4K)$ fixes divisor-many possible $h=s+t\ne0$, and each fixes $st$, so divisor-many $(s,t)$ and $O(n)$ lifts per pair. The primitive product proof still has $g\mid4\lambda$. For the fixed-$h$ proof, the signed triple's pure cube sum is its prescribed odd-polynomial sum minus $KS$, and the same factorization applies. For the plane cubic in Section 4, replace $-16\ell$ by $16Kh-16\lambda$; the line tests and the leading coefficient after fixing an endpoint are unchanged. Finally the zero-$\Delta$ estimate again uses the uniform two-sum lemma. Constants in these translated assertions can depend on the fixed polynomial.
