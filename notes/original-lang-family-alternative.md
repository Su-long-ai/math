# A second family argument using the geometric exceptional locus

This is an alternative justification of the family input in
[§2.3 of the cubic argument](original-cubic-lang-global-argument.md),
not a replacement for the weaker-hypothesis result of
[Davidson and Wooley, Proposition 2.1](https://hexagonmath.org/pdf/2612.01182v1).
The latter uses WBL over $\mathbb Q$ alone. This version uses more of the
same recent [OpenAI preprint](original-lang-interface-audit.md): its
geometric exceptional-locus theorem, **including base change**, and
Theorem C(i) over finitely generated fields of characteristic zero. It
also uses [Abramovich's fibre-power theorem, Theorem 0.1](https://arxiv.org/pdf/alg-geom/9604024),
resolution in characteristic zero and standard facts about varieties.
The purpose is to avoid needing the new uniformity proposition as a
second preprint-level black box when using the new strong Lang input.
In particular we need no bound uniform in a moduli space from Theorem C.

## The precise geometric inputs

1. For a geometrically integral projective variety $B$ of general type
   over a characteristic-zero field $k$, there is a proper closed
   exceptional subset $E\subset B$ over $k$. Over **every** algebraically
   closed extension containing $\bar k$, all positive-dimensional
   integral closed subvarieties not of general type lie in the base
   change of $E$. These are the empty-boundary case of the
   [geometric theorem](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L6772-L6780)
   and its descent. General type is birational, on a projective
   resolution.
2. Over a finitely generated extension $K$ of $\mathbb Q$, rational
   points on a positive-dimensional smooth projective geometrically
   integral variety of general type are not dense. This follows from
   [Theorem C(i)](https://github.com/openai/math/blob/0a7d702ba75db81ba09de7600adeefcd637588c1/preprints/Vojtas-conjecture-and-strong-Bombieri-Lang-December-11-2026/build/main.tex#L435-L452)
   with $K'=K$, by adding the finite points off the proper exceptional set.

## Claim

Let $Y\to T$ be dominant over $\mathbb Q$, with $Y,T$ geometrically
integral quasi-projective, $Y$ closed in $\mathbb P^D\times T$, and
geometrically integral generic fibre of general type. Then some dense
open $U\subset Y$ and constant $C$ satisfy
$\#(Y_t(\mathbb Q)\cap U)\le C$ for all $t\in T(\mathbb Q)$.
One may further restrict $U$ to any prescribed dense open of the base
by taking its intersection with the inverse image.

We prove more. Fix $Y,T$. For any quasi-projective $S\to T$ and locally
closed $W\subset Y\times_T S$, find such a $U$ in **$Y$** and a constant
$C$ such that each $W_s(\mathbb Q)$ has at most $C$ points mapping into
$U$, for $s\in S(\mathbb Q)$. Apply this with $S=T$, $W=Y$.
Use reduced structures throughout; write $j:W\to Y$ for evaluation.

## Proof

Induct lexicographically on $(r,\dim W)$ where $r$ bounds the dimensions
of all geometric fibres over $S$. Empty families are immediate. Finite
decompositions are harmless: intersect the resulting finitely many dense
opens and add constants. For $r=0$ use the uniform bound on fibre sizes of
a quasi-finite morphism of finite type (shrink on each irreducible base
to a finite morphism or the empty family, then use Noetherian induction).

**Preparation.** Work componentwise with $W$ integral. A non-dominant
$j$ is removed by shrinking $U$. If $W(\mathbb Q)$ is not dense, pass to
its proper closed closure and use induction. Otherwise $W$ is geometrically
integral: in characteristic zero geometric generic reducedness is automatic,
and distinct geometric components of an integral variety are conjugate;
rational points would lie in their intersections. Replace $S$ by the
closure of the projection of $W$; it too is geometrically integral and
dominates $T$.

At any stage one may remove a proper closed subset of $W$, applying
induction to that subset. In particular shrinking $S$ to a dense open is
legitimate, since $W\to S$ is dominant. To make its generic fibre
geometrically integral, take the relative algebraic closure of
$\mathbb Q(S)$ in $\mathbb Q(W)$. It is finite separable, and after
shrinking it defines a finite étale cover $S'\to S$. The rational
factorization $W\dashrightarrow S'$ is a morphism on a dense open $W^0$.
Its graph is locally closed in $Y\times_T S'$ (use the separatedness of
$S'\to S$). Each rational point of $W^0$ above $s$ lifts to a rational
$s'$ above $s$ and there are uniformly boundedly many such lifts of $s$.
Multiply the new constant by the degree of the cover. The new base is
geometrically integral since $\mathbb Q$ is algebraically closed in
$\mathbb Q(W)$ and hence in the intermediate field. The resulting generic
fibre is geometrically integral by regularity of the new extension. This is a preparatory change, not an
induction at the same dimension. Relabel this graph and its base $W,S$.

Let $V$ be its relative projective closure in $Y\times_T S$. After shrinking,
the fibres of $V\to S$ are geometrically integral of the generic dimension,
and $W_s$ is open dense in each. This uses generic flatness and spreading
geometric integrality from the generic fibre, followed by removing the
locus of fibres missing $W$. If the generic dimension is smaller than $r$,
apply induction after shrinking. We can therefore suppose it is $r>0$.

**Why the new generic fibre is still of general type.** Set
$k=\mathbb Q(T)$ and take an algebraic closure $L$ of $\mathbb Q(S)$
containing an algebraic closure of $k$. The geometric generic fibre
$V_L$ embeds in $Y_k\times_k L$, where $Y_k$ is the generic fibre
over $T$. If $V_L$ is not of general type it lies in the base change
of the proper exceptional subset $E\subset Y_k$ from input 1. Containment
descends by field extension. Thus the generic point of $W$ maps into
the closure of $E$ in $Y$, a proper closed subset, contrary to dominance.
This step uses the exceptional locus of the **original** generic fibre,
not a different one for each subfamily.

**A fibre power is not dense in rational points.** Resolve the projective
generic fibre of $V/S$ and spread out, shrinking to a smooth base if needed,
to obtain a smooth projective family $P\to S$ with geometrically integral
fibres, birational to $V/S$. After shrinking, all its fibres are of general
type: for a relative very ample $H$ choose a nonzero section of
$mK-H$ on the generic fibre for some $m>0$ by bigness. Section spaces
commute with field extension, so this is possible over $\mathbb Q(S)$.
Spread the section out for $mK_{P/S}-H$ and shrink so its restriction
is nonzero on every fibre. A positive multiple of the canonical class
is then ample plus effective on each fibre.

Abramovich gives, over $\mathbb C$, a dominant rational map from
$P^{\,l}_S$ for some $l\ge1$ to a positive-dimensional variety of general
type. Replace the target by a smooth projective model. The map and model
are defined over some finitely generated $K\subset\mathbb C$, by taking
the finitely many coefficients defining them. Dominance, geometric
integrality, smoothness and bigness hold over $K$ by base change and
descent (for bigness use dimensions of sections). By input 2, the image
of rational points where the map is defined is not dense, even allowing
$K$-points. The indeterminacy locus and the inverse image of the proper
closed set containing all $K$-points (the exceptional set plus the finite
remainder) leave a nonempty open. In particular rational
points of the fibre power are not dense over $\mathbb Q$: density of
$\mathbb Q$-points persists under field extension, by expanding any
vanishing polynomial in a basis over $\mathbb Q$ of the span of its
finitely many coefficients.

The same holds for $W^{\,l}_S$ by the birational isomorphism on dense
opens. The relevant fibre powers are geometrically integral after our
shrinks: one may take $V/S$ flat with geometrically integral fibres,
and $W/S$ is an open subfamily. Products over the base have the same
flatness and geometric integrality of fibres. Alternatively work only
on their unique components dominating $S$, shrinking away other components.

**Cut, then decrease the fibre dimension.** As in Davidson–Wooley
Lemma 2.2, the proper closure of rational tuples in $V^{\,l}_S$ gives
over the generic point of $S$ a multihomogeneous form in $l$ blocks
of $D+1$ coordinates, vanishing on this closure but not identically
on the fibre power. For instance, use the Segre embedding and pull back a
homogeneous equation. Clear denominators, remove the images of vertical
components after taking closures and shrink $S$ for specialization:
vanishing holds on the closure and nonvanishing somewhere on each
fibre power holds by constructibility. For every remaining rational $s$,
the specialized form kills $W_s(\mathbb Q)^l$. If no nonzero class of
any block degree modulo the ideal of $V_s$ vanished on $W_s(\mathbb Q)$,
the evaluations at rational homogeneous representatives of those points
would span each block dual and their
products would span the tensor dual. That would kill the specialized
form modulo the product ideal, a contradiction. Thus there is a form
$G_s$ over $\mathbb Q$ of bounded degree vanishing on $W_s(\mathbb Q)$
but not identically on $V_s$.

For each of the finitely many degrees, parametrize all pairs $(s,[G])$
where $G$ is not identically zero on $V_s$; this is constructible by
projecting the nonvanishing locus, so use finitely many locally closed
strata. On each stratum take the subfamily of $W$ cut out by $G=0$.
Its geometric fibres have dimension at most $r-1$ by integrality and
the nonvanishing restriction. Induction applies even though the new
parameter space can be much larger. Every rational $s$ in question has
a rational choice $[G_s]$ covering all its rational points. Intersect
the dense opens and combine the constants, also for the lower-dimensional
closed pieces removed earlier. This proves the claim. $\square$

In the cubic application one applies this **once** to the total family
(2), before any integral height, alphabet or target is chosen.
