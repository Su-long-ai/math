# One generic fibre suffices for the unrestricted sparse cubic moment

Companion to [the cubic proof](original-cubic-lang-global-argument.md),
[the weak Lang specialization and the direct octet proof](original-lang-lean-specialization.md)
and [the generic-point argument](original-lang-family-generic.md).

The height-uniform estimate is now **a conclusion of the formal reduction,
not its geometric hypothesis**. We record the precise obstruction in
affine coordinates and explain why the paper proof excludes it. This is
not an end-to-end Lean verification of the intervening algebraic geometry.

## 1. A single selected piece, not uniformity across all fibres

Let $f\in\mathbb Z[X]$ have degree three. For $d\ge2$, set $D=3d-2$,
$F(z)=\sum_{i=1}^3 f(z_i)$ and

$$
  L(U)=\sum_{h=1}^D (1,h,h^2)U_h^d,\qquad
  P(V,U)=F(V+L(U)),\qquad R=\mathbb Q[V,U].
$$

Use these exact columns: [transversality](../GoldbachResearch/Lang/Transversality.lean)
gives the two-column test over every characteristic-zero field, with
no auxiliary prime. This replaces the equally usable prime-scaled choice
of the original paper proof.

Consider a field $K\supset\mathbb Q$ in which **finite rational diagrams
reflect**: for any finite list of polynomials over $\mathbb Q$ and any
coordinate tuple in $K$, there is a rational tuple with exactly the same
zero/nonzero pattern on the list. In particular, $\mathbb Q$ is
algebraically closed in $K$: if a root of a nonzero rational polynomial
were a new constant, reflect its equation and the inequations excluding
all the finitely many rational roots.

The obstruction consists of **one** $v\in K^3$, **one** $N\in K$,
and an infinite $B\subseteq K^D$ such that

1. $P(v,u)=N$ for all $u\in B$.
2. For every $0\ne p\in R$ there is **some** $u\in B$ with
   $p(v,u)\ne0$. Only the whole set must be dense in the total graph
   over $\mathbb Q$.
3. For every field extension $E/K$, the extended ideal $I(B)E[U]$
   is prime and lies strictly below a point ideal in $E[U]$.

This is the negation of
[**NoGeometricPiece**](../GoldbachResearch/Lang/GeometricPiece.lean).
Here $I(B)\subset K[U]$ is the ideal of all polynomials vanishing on $B$.
The corresponding variety is geometrically integral, positive-dimensional,
and has dense $K$-points. It matters that the **same component** is
positive-dimensional and dominant in the sense of 2. For a reducible
closure, an isolated $K$-point might be the only component witnessing 2.

## 2. Why failure of a uniform open would supply such a piece

Suppose no nonzero $g\in R$ cuts out a principal open $g\ne0$ with a
single finite bound for the number of rational points per $(v,N)$.
For a nonnegative integer $m$ and a finite list $T$ of nonzero members of
$R$, take $g=\prod_{p\in T}p$. There are $m+1$ distinct rational columns
on a common rational fibre with $g\ne0$. Fill all later columns
arbitrarily. A directed stage is $(m,T)$, with the product order.

Take an ultrafilter refining the tail filter on the directed set. The
ultrapower $K$ of the rationals reflects all finite diagrams: represent
each coordinate by its rational-valued function on stages, intersect the
finitely many large sets on which the desired tests hold, and choose a
stage in that intersection. In $K$ every pair of columns is distinct;
all columns share $v,N$; **each** column is individually generic over
$\mathbb Q$ in the graph. Indeed the fixed index is eventually at most
$m$, and every fixed nonzero test is eventually in $T$. This construction
is formalized in [Reflects](../GoldbachResearch/Lang/Reflects.lean),
[Constants](../GoldbachResearch/Lang/Constants.lean) and
[Generic](../GoldbachResearch/Lang/Generic.lean). Our [generic-point companion note](original-lang-family-generic.md)
uses a diagonal sequence instead of an ultrafilter.

Among the infinite subsequences choose one with **maximal vanishing ideal**
by Noetherianity. Every polynomial either vanishes throughout this subsequence
or vanishes at only finitely many indices: otherwise restricting to its
infinite zero set strictly enlarges the ideal. Hence its vanishing ideal is
prime, and two distinct columns exhibit a strict inclusion in a point ideal
by taking a coordinate on which they differ. Condition 2 survives any
nonempty subsequence.

The same finite-or-all alternative holds after **any** scalar extension
$E/K$: if a polynomial with coefficients in $E$ does not vanish at one
selected point, project its coefficients to $K$ by a linear functional not
killing that value. The projected polynomial has only finitely many zeros,
which include the original zeros on the selected set. Moreover the
vanishing ideal of those points over $E$ really is the extended ideal.
Expand the finitely many coefficients in a basis of $E/K$: a polynomial
vanishing on $B$ has every coordinate polynomial in $I(B)$. This proves 3;
a prime ideal merely *containing* the extended ideal would not suffice.
See [Projection](../GoldbachResearch/Lang/Projection.lean),
[DenseColumns](../GoldbachResearch/Lang/DenseColumns.lean) and
[BaseChange](../GoldbachResearch/Lang/BaseChange.lean).
The [finite Cartesian-power lemma](../GoldbachResearch/Lang/Powers.lean)
specializes one block at a time: a polynomial vanishing on all tuples
from $B$ vanishes at every tuple in the affine closure over the extension.
Taking $E=\overline K$ gives geometric Zariski density on each such power
by the Nullstellensatz.

## 3. Why the paper argument excludes even the aggregate obstruction

The map
$$
   \mathbb Q[V,T]\longrightarrow R,\qquad T\longmapsto P(V,U)
$$
is injective. For each fixed rational $v$ set $U=(t,0,\dots,0)$.
Then $P(v,U)=\sum_i f(v_i+t^d)$ has leading coefficient three times
that of $f$ and positive degree $3d$. Its values on rational $t$ are
infinite. A polynomial in $V,T$ killed by the substitution is zero
after every rational $V=v$, hence zero. Condition 2 now implies
algebraic independence of $(v,N)$: a pulled-back base polynomial takes
the **same** value $p(v,N)$ at every member of $B$.
Thus $k_0=\mathbb Q(V,T)$ embeds in $K$.
[BaseMap](../GoldbachResearch/Lang/BaseMap.lean) and
[FermatMatrix](../GoldbachResearch/Lang/FermatMatrix.lean) check these
steps for the actual integral columns, not a free polynomial model.

There is a useful direct affine smoothness test. Over any field
extension $E/K$, extend $(v,N)$ to a transcendence basis over
$\mathbb Q$. Send $N$ to $1$ and every other basis element to $0$
by a derivation. Localization and separable algebraic extension
extend it to $\partial:E\to E$. Differentiating $P(v,z)=N$ gives
$
  1=\sum_{j=1}^D (\partial_{U_j}P)(v,z)\,\partial z_j,
$
so even an affine point $z$ **not in** $B$ has a nonzero relative
partial. Likewise $F(x)=N$ forces $1=\sum_i f'(x_i)\partial x_i$,
the nonsingularity test required in the final blow-up chart.
[AffinePartials](../GoldbachResearch/Lang/AffinePartials.lean) and
[LevelDerivative](../GoldbachResearch/Lang/LevelDerivative.lean)
prove the two assertions without requiring a rational specialization
of any critical value. We may take $E=\overline K$, which contains an
algebraic closure of $k_0$, to check the geometric tests on the original
generic fibre. At infinity a nonzero homogeneous gradient at a point of
the hypersurface gives a nonzero derivative in a dehomogenized chart
by Euler's identity.

Let $X$ be the projective generic fibre over $k_0$ of
[the lifted family](original-cubic-lang-global-argument.md#21-the-geometric-family-and-its-general-fibre).
Its affine chart has coordinate ring
$R\otimes_{\mathbb Q[V,T]}k_0$. Every nonzero element there is $g/h$
with $0\ne g\in R$ and $0\ne h\in\mathbb Q[V,T]$. By 2, it cannot
vanish on all of $B$. The projective closure $W_K$ of $B$ therefore
dominates $X$ **over $k_0$**; the argument needs no individually generic
point of $B$. By 3, $W_K$ is geometrically integral of positive dimension.
Descend its definition to some finitely generated intermediate field
$k_0\subseteq k\subseteq K$. Dominance over $k_0$ persists, without
any assertion of dominance over $k$.

The rest is [the generic-point proof, §§2–3](original-lang-family-generic.md#2-a-positive-dimensional-general-type-variety-with-dense-k-points).
On a resolution $P'$ of the descended piece, dominance over $k_0$ and
generic immersion over $k$ give the two ranks in the exterior differential
argument. The [row extension lemma](../GoldbachResearch/Lang/Vertical.lean)
checks the linear algebra of the nonzero minor, not those geometric
ranks themselves. It follows that $P'$ is of general type. Spread out
$P'$ over a smooth model of $k$ over $\mathbb Q$. A nonzero section of
$aK_{P'}-H$ for very ample $H$ stays nonzero somewhere on each fibre after
shrinking: the nonvanishing locus is open and the smooth family is open.
Each finite fibre power has dense rational points on its **total space**,
not necessarily on any prescribed rational fibre, by geometric density
of the original columns, passage through the birational open and reflection
of one finite diagram at a time. The fibre-power and Lang-map theorems
then contradict weak Bombieri–Lang over $\mathbb Q$. The citations and
hypotheses are detailed in that proof and the
[external input audit](original-lang-interface-audit.md).

### Cross-check in the other direction

Alternatively apply [Davidson–Wooley, Proposition 2.1](https://hexagonmath.org/pdf/2612.01182v1)
directly to the same projective family. If one uniform principal open
$g\ne0$ with bound $C_0$ is already available, then condition 2 with
$p=g$ shows that $g(v,-)$ is not identically zero on the selected piece.
It is nonzero at infinitely many points of $B$: the nonempty open on
the positive-dimensional irreducible closure meets $B$ densely and a
finite set of $K$-points is closed. Choose more than $C_0$ of these
points. Reflect the single finite system containing $v,N$, all the
chosen columns, all their level equations, the nonvanishing tests for
$g$ and one distinguishing coordinate for every pair. It would give
more than $C_0$ distinct **rational** points in one fibre of that open.
This is a contradiction. Accordingly, the geometric obstruction is an
equivalent way of expressing the uniform-open problem for the indicated
graph. The argument via the generic point in §3, unlike this cross-check,
does not start by invoking that uniform-open theorem.

## 4. Where the formal proof ends

The explicit [DominantPiece](../GoldbachResearch/Lang/DominantPiece.lean)
includes the three requirements in §1, reflection and the constants
test, algebraic independence of the four base coordinates, density of
all affine powers after extension, and both affine gradient tests in §3.
The last tests are consequences, **not extra conjectural inputs**:
the formal argument constructs them for the very same piece. The
remaining geometric premise is the nonexistence of such a piece for
the matrices $C_h=(1,h,h^2)$, for every $d\ge2$.

From the absence of such a piece, the formal proof above produces one
principal open with a uniform constant. [GenericMoment](../GoldbachResearch/Lang/GenericMoment.lean)
turns it into the ideal used in the previous formalization. That proof
clears denominators, shifts variables, makes just **one** exceptional
polynomial for all levels, counts the good and bad stocks, and derives
the integral bound for all real heights and positive exponents.
The uniform open, the choice of exceptional polynomial, and the
arithmetic estimate are no longer separate inputs. Excluding the piece by
the geometric argument is still a **paper** step, as is applying the
birational general-type machinery to the explicit local charts.
