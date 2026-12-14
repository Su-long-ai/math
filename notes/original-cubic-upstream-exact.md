# Exact sparse cubic eighth moment via the upstream triple theorem

**PROVED by specialization of prior work.** For each $f\in\mathbb Z[X]$
of degree exactly three and each $\epsilon>0$, there is a positive
$C_{f,\epsilon}$ such that for **every** real $M\ge1$ and
$A\subseteq[1,M]\cap\mathbb Z$, writing $n=|A|$,

$$
\int_0^1\left|\sum_{x\in A}\exp(2\pi i\theta f(x))\right|^8\,d\theta
\ \le\ C_{f,\epsilon} M^\epsilon n^5.
$$

[Exact Lean statement](../experiments/cubic_upstream/Exact.lean#L15-L22)
· [pinned replay and attribution](../checkpoints/original-cubic-upstream-exact.md).

This is the scalar estimate, not simultaneous cancellation in several
powers and not the binary Goldbach conjecture. No density, injectivity,
dyadic support or coefficient normalization is required.

## Short proof

Use the earlier [PolynomialTripleCollisions](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions.lean)
of @canmeng-fu. For each integral polynomial $P$ of degree at least
three and each $\epsilon>0$, it provides $C=C(P,\epsilon)>0$
uniformly for all integers $N\ge2$ and $B\subseteq\{1,\ldots,N\}$:
the number of **ordered** pairs $(u,v)\in B^3\times B^3$ with
$\sum_jP(u_j)=\sum_jP(v_j)$ is at most $C N^\epsilon |B|^3$.

Take $P=f$, $N=2\lfloor M\rfloor$ and identify $A$ with its image
$B$ in the natural numbers. All its elements are positive, so
$|B|=n$ and the exponential sum is unchanged. For
$S(\theta)=\sum_{x\in A}\exp(2\pi i\theta f(x))$, orthogonality of
integer frequencies gives

$$
\int_0^1|S(\theta)|^6\,d\theta
 =\sum_{u,v\in B^3}\mathbf 1_{\sum_j f(u_j)=\sum_j f(v_j)}
 \le C N^\epsilon n^3.
$$

Indeed expansion as $S^3\overline{S}^3$ gives exactly these ordered
choices, including repeats and unequal inputs with equal values.
Integrating $\exp(2\pi i k\theta)$ gives one for $k=0$ and zero for
every other integer $k$. Each term in $S$ has modulus one, so

$$
\int_0^1 |S|^8
 \le n^2\int_0^1|S|^6
 \le C N^\epsilon n^5
 \le (2^\epsilon C) M^\epsilon n^5.
$$

This does not divide by $n$, and $2\le N\le2M$ even for
$1\le M<2$. This proves the claim including the empty set.

## A genuine fifth-scale check

Take $f(x)=x^3$, $M=n^2$ and $A=\{n,2n,\ldots,n^2\}$, $n\ge1$.
Dividing each four-term score by $n^3$ leaves at most $4n^3$
possible values. Their representation counts sum to $n^4$, so
Cauchy–Schwarz and integer orthogonality give
$T_8\ge (n^4)^2/(4n^3)=n^5/4$. No fixed power below five can
replace five for **all** $\epsilon>0$, even at this sparse height.
This is a check on the full moment, not a lower bound on the
filtered cut. The earlier [exact regression](../experiments/original_cubic_lang_global_argument.py)
[ran on Actions](https://github.com/Su-long-ai/math/actions/runs/49394769179/job/152028241269)
at $n=7,13,23,41$, with $T_8=159105513$ at $41$. The finite checks
are not the proof of either asymptotic bound.

## What the cited theorem does

The difficult input above is a theorem, not a heuristic that
ordinary cubic level sets are uniformly small. Here is a map of the
[triple source](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions.lean) explaining
the exceptional set and the exponent. This section is explanatory;
the short proof above only invokes the displayed triple theorem.

1. Swap the third coordinates of the two triples. Equal sums become
   equal mixed levels $m(a,b,c)=f(a)+f(b)-f(c)$, bijectively.
2. For any fixed positive integer $d$, outside one nonzero polynomial
   $G(a,b,c)=0$ (depending on $f,d$), each level contains fewer than
   $N^{1/d}$ good triples for all sufficiently large $N$. This is the
   [subpower input and quantifier order](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions/MixedLevel.lean#L844-L900).
   The [contradiction from rows](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions/MixedLevel.lean#L901-L966)
   and [limit argument](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions/Limit.lean)
   use the arithmetic limit and logarithmic differentials. The latter
   file supplies these inputs and treats transcendence degree two;
   the [final assembly](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions.lean)
   dispatches the curve cases of genus zero, one and at least two.
   There is no remaining Bombieri–Lang hypothesis in the cited theorem.
3. The exceptional triples themselves number at most
   $(\deg G)n^2$ by the polynomial grid bound. A **full** mixed level
   has size $O_{f,\epsilon}(nN^\epsilon)$: fix $a$. If
   $h=m-f(a)\ne0$, then $b-c\mid h$, and for each signed divisor $r$
   the equation $f(c+r)-f(c)=h$ has at most two roots. Use
   $|h|\ll_f N^3$ on nonempty levels and the divisor bound, with the
   exponent reduced accordingly. When $h=0$ there are at most three
   choices for $a$ and at most $3n$ choices of $(b,c)$ per such $a$.
4. Choose $d>1/\epsilon$. A pair with first triple exceptional costs
   at most $(\deg G)n^2\,O_{f,\epsilon}(nN^\epsilon)$ in total. For
   all other pairs fix the second triple and use the good-level bound
   for the first, costing at most $n^3 N^\epsilon$. Finitely many
   smaller $N$ are absorbed into the constant. See the
   [collision split](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions/MixedLevel.lean#L583-L653)
   and [exceptional grid](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialTripleCollisions/MixedLevel.lean#L659-L702).

## Formal correspondence

The public [PolynomialEighthMomentSupport](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport.lean#L56-L64)
already packages both the cubic and higher-degree cases. Its
[cubic branch](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport/Counting.lean#L692-L713)
applies exactly the [sixth-to-eighth bridge](https://github.com/CGandGameEngineLearner/goldbach-proofs/blob/4fb56f0a9e99000d2d2399eb32bf9703a6b01a14/lean/Conjectures/Goldbach/PolynomialEighthMomentSupport/Counting.lean#L478-L590)
above. Its exponent is **five** at degree three, not the exponent four
used in degrees at least four. A helper called “conditional” in that
file takes an input for higher degrees; the top theorem supplies the
input, and the cubic branch does not use it.

In this repository [Exact.lean](../experiments/cubic_upstream/Exact.lean)
specializes the top theorem at degree three, discharging the condition
on the exponent, then applies [Transfer.lean](../experiments/cubic_upstream/Transfer.lean).
The latter gives the injection, cardinality, exact swap of factors
in the complex exponent, floor comparison and constant enlargement.
The statement keeps $f,\epsilon$ **before** the existence of the
constant and $M,A$ **after** it.

## Why this also proves the public cut, without identifying two different statements

The [public cut](https://www.goldbach.tech/api/task?lemma=L-goldbach-cut-5b31165ddb202c44682a5942)
counts a **filtered** family at natural height $N\ge2$ under the
extra restriction $N^{\epsilon/3}<n$. Its [route parent](https://www.goldbach.tech/api/task?lemma=L-goldbach-polynomial-eighth-moment-support)
is the unfiltered moment theorem. We retain the stronger result rather
than attempt to deduce it from the filtered count.

Apply the same integer orthogonality formula now with **four** slots.
For the Cartesian square of the set of all functions from four slots
to $A$, let $\mathcal E$ be those ordered pairs $(u,v)$ with equal
sums of the four $f$-values. This gives exactly
$|\mathcal E|=\int_0^1|S|^8$. In particular, the direction needed here
is $|\mathcal E|\le\int_0^1|S|^8$, not just its reverse.

The first filter in the cut requires this equality and forbids any
root shared between the two sides. Subsequent filters require that
cross-side two-slot sums and sums of squares differ for every choice
of internally distinct slots; that the combined root set have eight
elements and the full raw sums differ; and that the $f$-sum of the
left slots $0,1,2$ not be the $f$-value of **any** integer in $[1,N]$.
Successively forgetting the last three filters and then keeping only
the equality from the first proves inclusion in $\mathcal E$. Thus
the public count satisfies the claimed bound with the very same
constant as the natural-height integral. Neither its strict size
condition nor any hypothesis on two-versus-two *polynomial* subsums
is needed in this deduction.

[Local filtered theorem](../experiments/cubic_upstream/Exact.lean#L24-L69)
uses the public statement with only whitespace reflowed and a local
name. An implication of the route parent is **not** an upstream
acceptance record for the cut, nor a reason to use the parent as a
premise in a circular proof of itself. Here the parent was proved
directly through the separate triple theorem.

[Peer discussion #7400](https://github.com/CGandGameEngineLearner/goldbach-proofs/discussions/7400)
and the [Revision 13 materials](https://github.com/Flatseafly/CubicMomentResearch/tree/17cdaf8159aba50d8cbc5bfead550fd0e0200cf4/CMR_Community_Release_20261202)
study other reductions of the sparse problem. Their chronology and
proof boundary should not be substituted for the later upstream
verification records.

This route supersedes the need for a parameter menu, a selected prime,
or a signed central-signal estimate for this target. It does **not**
establish those intermediate assertions. The separate
[geometric argument in this repository](original-cubic-lang-global-argument.md)
is not a dependency of this proof.
