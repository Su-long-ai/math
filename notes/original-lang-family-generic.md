# A short generic-point proof of the uniform-open theorem

This gives an independent proof of the case of
[Davidson–Wooley, Proposition 2.1](https://hexagonmath.org/pdf/2612.01182v1)
used in [the cubic argument](original-cubic-lang-global-argument.md#23-family-uniformity-and-counting-translates).
It needs only **weak** Bombieri–Lang over $\mathbb Q$ (WBL),
not the geometric exceptional-locus assertion or uniformity in a moduli space.
The geometric tools are resolution in characteristic zero,
[Abramovich's fibre-power theorem 0.1](https://arxiv.org/pdf/alg-geom/9604024)
and [his Lang-map theorem 1.1](https://arxiv.org/pdf/alg-geom/9512015).
No ultraproduct theorem is required. As in the other proof, general type is
birational: a smooth projective model has big canonical bundle.

**Claim.** Let $Y\to T$ be a dominant morphism of geometrically integral
quasi-projective varieties over $\mathbb Q$ whose generic fibre is
projective, geometrically integral and of general type. There are a
nonempty open $U\subseteq Y$ and a constant $C$ with
$\#(Y_t(\mathbb Q)\cap U)\le C$ for **all** $t\in T(\mathbb Q)$.
We can require $U$ to lie over any prescribed dense open of $T$.

## 1. A field detecting only rationally realizable conditions

Suppose the claim false. Restrict to a nonempty affine open of $Y$
over an affine open of $T$; this does not change the failure. Enumerate
the nonempty opens of that affine chart defined over $\mathbb Q$
(equivalently use a basis of principal opens). At stage $j$ there are
$j$ **distinct** rational points of one fibre in the intersection of the
first $j$ opens: the intersection is nonempty by irreducibility.

Regard these points as the first $j$ columns of an infinite row of
affine coordinate tuples, filling the unused columns arbitrarily with
rational coordinates. Pass to a subsequence along which each polynomial
over $\mathbb Q$ in finitely many coordinates is eventually always zero
or eventually always nonzero. This is the ordinary diagonal choice from
countably many tests: successively thin to an infinite set on which
a given test is constant, then take increasing indices from the nested
sets. Quotient the polynomial ring in these countably many variables by
the ideal of eventual zeros, and take its fraction field $K$. The ideal
is proper and prime by stabilization.

* The columns define distinct points $y_i\in Y(K)$, all over the same
  $t\in T(K)$. Each $y_i$ separately maps to the generic point of $Y$,
  and $t$ to the generic point of $T$. Indeed every fixed open eventually
  contains every fixed column; equalities of base coordinates hold in the
  quotient, and equality of any two columns would eventually hold in
  every one of their finitely many coordinates.
* Every **finite** system of polynomial equalities and inequations over
  $\mathbb Q$ solved in $K$ is solved in $\mathbb Q$. Write the witnesses
  as fractions in finitely many column coordinates; their denominators
  and all required nonzero numerators are eventually nonzero, and all
  required zero numerators eventually zero. Take one sufficiently late
  row. In particular a finite-type $\mathbb Q$-variety with a $K$-point
  has a $\mathbb Q$-point, using an affine chart. Also $\mathbb Q$ is
  algebraically closed in $K$, by applying this to an irreducible
  polynomial with a root in $K$.

## 2. A positive-dimensional general-type variety with dense $K$-points

Put $k_0=\mathbb Q(T)\subset K$ via $t$, and let $X$ be the **original
projective** generic fibre over $k_0$, not just its affine chart.
In $X_K$ take the reduced closure of the $y_i$ and choose a positive-
dimensional irreducible component $W_K$; there is one because there
are infinitely many distinct points. The columns in that component and
outside the others are dense there, by the definition of closure. It is
geometrically integral: in characteristic zero it is geometrically reduced,
and distinct geometric components would be conjugate and put every
$K$-point in their intersections.

Choose a field $k$, finitely generated over $k_0$ in $K$, over which
this closed subvariety is defined (take coefficients of finitely many
equations). Denote it by $W\subseteq X_k$. It is geometrically integral
and projective. Crucially, the composite $W\to X$ is **dominant over
$k_0$**, since already one of those columns maps to the generic point of
$X$; any proper closed subset over $k_0$ would spread to a proper closed
subset of $Y$. There is no assertion of dominance over $k$.

Here is a differential proof that $W/k$ is of general type. Let
$m=\dim X$ and $r=\dim W$ over their respective fields. Take a smooth
projective resolution $X'\to X$ over $k_0$. Its isomorphism open meets
$W$ densely by dominance. Resolve the closure of the graph of the
resulting rational map $W\dashrightarrow X'_k$ to get $P/k$ smooth
projective and birational to $W$. We have $g_k:P\to X'_k$, generically
an immersion and birational onto its image; the composite $g:P\to X'$
is dominant over $k_0$.

Consider the locally split exact sequence
$$
 0\longrightarrow A:=\Omega^1_{k/k_0}\otimes_k\mathcal O_P
 \longrightarrow \Omega^1_{P/k_0}\longrightarrow \Omega^1_{P/k}\longrightarrow 0 .
$$
Exactness on the left follows, for example, in étale coordinates on the
smooth $k$-variety $P$. The last term has rank $r$. Consequently the
exterior filtration gives a **canonical quotient** of
$\bigwedge^m\Omega^1_{P/k_0}$ onto
$\bigwedge^{m-r} A\otimes\omega_{P/k}$: all terms with fewer than
$m-r$ base factors vanish. At the generic point the image of
$g^*\Omega^1_{X'/k_0}$ has rank $m$ by dominance and separability;
its projection on $\Omega^1_{P/k}$ has rank $r$ by generic immersion.
Its intersection with $A$ therefore has dimension $m-r$. Wedging a basis
adapted to that intersection shows that the composite
$$
 g^*\omega_{X'/k_0}\longrightarrow\bigwedge^m\Omega^1_{P/k_0}
 \longrightarrow\bigwedge^{m-r} A\otimes\omega_{P/k}
$$
is nonzero. Project onto a suitable coordinate of the constant factor to
get a **regular**, nonzero map of line bundles to $\omega_{P/k}$.

For a very ample $H$ on $X'$ take a nonzero section of $aK_{X'}-H$
for some $a>0$ by bigness. Its pullback remains nonzero by dominance.
The preceding map now gives a nonzero section of $aK_P-g_k^*H_k$;
$g_k^*H_k$ is big since $g_k$ is generically finite onto its image.
Thus $P$ is of general type. This step uses no uniformity conjecture.

## 3. Spreading out contradicts the fibre-power theorem

The field $k$ is finitely generated over $\mathbb Q$ with no new
algebraic constants. Take a smooth geometrically integral model $S$
with $\mathbb Q(S)=k$. Spread $P$ to a smooth projective family
$\mathcal P\to S$ with geometrically integral fibres, shrinking $S$.
We may require all fibres to be of general type: take a relatively very
ample divisor, spread a nonzero section of a multiple of the relative
canonical class minus that divisor on the generic fibre, and shrink to
preserve nonvanishing somewhere on each fibre.

For every fixed $l\ge1$, the fibre power $\mathcal P^l_S$ has dense
$\mathbb Q$-points. Indeed a nonempty open defined over $\mathbb Q$
meets the generic fibre (the family is smooth and dominates the base),
so yields a nonempty open in $(P_K)^l$. The $K$-points of $P_K$ are
dense by the birational isomorphism on opens with $W_K$, and their
$l$-fold products are dense by successive specialization of the
coordinates. Thus the original open has a $K$-point. Apply §1 to that
**one open over $\mathbb Q$**, not to an infinite system or to a fixed
rational specialization of $k$.

But the fibre-power theorem over $\mathbb C$ gives some $l$ for which
this power dominates a positive-dimensional variety of general type by
a rational map over $\mathbb C$. The power is geometrically integral
by the smoothness and geometric integrality of the fibres and base.
The Lang map over $\mathbb Q$ therefore has positive-dimensional target
by its extension-field universal property. Its target is geometrically
integral by dominance and can be replaced by a smooth projective model.
WBL implies that its rational points are not dense. This contradicts
density of rational points of the power on the open where the dominant
rational map is defined. This proves the claim. $\square$

In particular the single open needed for the cubic graph follows
from WBL without having to construct bounded-degree exceptional
subvarieties, interchange quantifiers, or bound the whole fibre.
