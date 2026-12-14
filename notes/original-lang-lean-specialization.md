# Direct octet proof and the boundary of the Lean checks

Companion to [the paper argument](original-cubic-lang-global-argument.md)
and its [external dependency audit](original-lang-interface-audit.md).
The same uniform open gives the requested eighth moment **without**
the binary divisor estimate or a sixth-moment detour. This deliberately
leaves fewer elementary steps between the geometric input and the target.

## 1. The exact remaining input on the counting side

Fix $f\in\mathbb Z[t]$ of degree three. Set $F(x)=\sum_{i=1}^3 f(x_i)$.
For every $d\ge 2$ put $D=3d-2$. The geometric input
[**RationalGraphOpen**](../GoldbachResearch/Lang/Rational.lean)
asks for integer columns $C_h$, a nonzero ideal
$I\subseteq\mathbb Q[v_1,v_2,v_3,u_1,\ldots,u_D]$, and a constant $K_1$,
all fixed before $N\in\mathbb Q$ and $v\in\mathbb Q^3$. Each fibre
$F(v+L(u))=N$ must contain at most $K_1$ rational points $u$ with
$(v,u)\notin V(I)$. We use the equivalent finite-subset formulation.
This is exactly the affine graph chart of the family uniformity claim;
the omitted levels are allowed to have empty intersection with this open.

In [Denominators.lean](../GoldbachResearch/Lang/Denominators.lean)
choose a nonzero element of $I$ and clear a single common denominator
of its finitely many coefficients. We thereby obtain the following
integer input **UniformGraph** in
[Moment.lean](../GoldbachResearch/Lang/Moment.lean).

For every integer $d\ge2$, writing $D=3d-2$, there exist integer columns
$C_h\in\mathbb Z^3$, a nonzero $g\in\mathbb Z[v,u]$ in $3+D$ variables,
and $K_1\in\mathbb N$ with the following property. Put
$L(u)=\sum_{h=1}^D C_h u_h^d$. For **every** $N\in\mathbb Z$ and
$v\in\mathbb Z^3$, every finite set of distinct $u\in\mathbb Z^D$
satisfying
$$
 F(v+L(u))=N,\qquad g(v,u)\ne0
$$
has at most $K_1$ elements. In particular there is no height restriction
in this input. Its parameters precede all $N,v,A,M$. This is *not* an
assumption that a ternary level outside an exceptional set is small.

**Why this follows on paper.** [§§2.1–2.3](original-cubic-lang-global-argument.md)
give the columns and the total-space open with bounded rational fibres.
In its affine graph chart, the complement is proper Zariski closed.
Take any nonzero rational polynomial vanishing there and clear denominators.
The displayed points give distinct $[u:1]$ in the required fibre, so the
very same bound applies. This only asks for integer points of that chart.
The [generic-point proof](original-lang-family-generic.md) derives the
single open independently from weak Lang and Abramovich's theorems.
The [exceptional-locus proof](original-lang-family-alternative.md)
uses stronger geometric and arithmetic inputs instead. The full
algebraic-geometric argument remains on paper.

## 2. Deriving the exceptional and good counts

In the integral polynomial ring substitute $v=x-L(u)$. The inverse
substitution is $x=v+L(u)$. Thus $g(x-L(u),u)$ is nonzero. Choose one
nonzero coefficient $H(x)$ in its expansion as a polynomial in $u$.
After specialization to **any** $x$, the degree in $u$ is at most a
fixed $K_2$, and $H(x)\ne0$ guarantees nonvanishing as a polynomial.
There is also $K_3$ such that $\|x-L(u)\|_\infty\le K_3 Q^d$ when
$1\le x_i\le Q^d$, $1\le u_h\le Q$; use one plus the sum of the absolute
entries of the column matrix. Put $K=K_1+K_2+K_3$.

Choose $d\ge\max(2,2/\epsilon)$ **before** these constants are given.
Once they are fixed, for integer $M\ge1$ put
$Q=\lceil M^{1/d}\rceil+2K$. Then $M\le Q^d$ and
$Q^2\le (2K+2)^2 M^\epsilon$. This choice sacrifices a constant but
needs no special treatment of small heights. On any
$A\subseteq [1,M]\cap\mathbb Z$ of cardinality $n$, let
$B=\{x\in A^3:H(x)=0\}$. The polynomial grid inequality gives
$|B|\le (\deg H)n^2$, **once** for all levels.

At a fixed level $N$, write $X=\{x\in A^3\setminus B:F(x)=N\}$. For
each $x\in X$ at least half the $Q^D$ lifts have $g(x-L(u),u)\ne0$,
by the grid inequality and $Q\ge2 K_2$. For a given translate $v$ the
accepted pairs $(x,u)$ inject into $u$: recover $x=v+L(u)$. Hence
$$
 |X| Q^D \le 2K (2K Q^d+1)^3,\qquad
 |X|\le G:=2K(2K+1)^3 Q^2.
$$
This count was deduced from the uniform open, not read into it.

## 3. Direct eighth moment, with all coincidences allowed

An ordered equality of two four-term sums is in at least one of three
classes:

* The first three entries on the left are not in $B$. Fix the other
  five entries; this fixes the required ternary sum. Cost at most $Gn^5$.
* The analogous condition on the right. Same cost.
* Both prefixes belong to $B$. Fix both prefixes and the last left
  entry. Only one value of $f$ is possible on the last right entry,
  with at most three preimages. Cost at most $3|B|^2n$.

The two good classes need not be disjoint; an upper bound suffices.
Integer orthogonality, expanding the fourth power and its conjugate,
therefore gives
$$
 T_8\le 2Gn^5+3|B|^2 n
 \le \bigl(4K(2K+1)^3(2K+2)^2+3(\deg H)^2\bigr) M^\epsilon n^5.
$$
This works for a nonmonotone cubic, for repeated entries or scores, and
for the empty set. Restricting to any of the subinventories of the cut
can only lower the cardinality. For real $M\ge1$ use $\lfloor M\rfloor$.

## 4. Two independent algebra checks on the geometric input

The columns in §2.1 of the paper can more generally be
$B_h=(1,h,h^2)$ for **any distinct positive integer indices**. The old
choice corresponds to taking the indices $p,2p,\ldots,Dp$. No prime is
needed for transversality. A single column misses the Fermat cubic by
positivity of $1+h^3+h^6$, and three span by Vandermonde. For two columns
with indices $h,k$ the plane is $z=ux+vy$, with $u=-hk$, $v=h+k$.
If both derivatives of $x^3+y^3+(ux+vy)^3$ vanish, then
$x^2=-uz^2$, $y^2=-vz^2$. Consequently
$
 (1+u^3+v^3)z^2=2uvxy,\qquad
 ((1+u^3+v^3)^2-4u^3v^3)z^4=0.
$
The integer in parentheses is positive because $u<0<v$. It stays
nonzero in any characteristic-zero field. Thus $z=x=y=0$, as needed.
This does not use an ordering on an algebraic closure.
[Transversality.lean](../GoldbachResearch/Lang/Transversality.lean)
checks the column identities including the directional derivative test.
[Rank.lean](../GoldbachResearch/Lang/Rank.lean) applies them to arbitrary
support: vanishing of all normalized partials forces the three readings
to vanish. At a nonzero projective pivot of that locus, three other
columns are active, and the remaining differential has zero left kernel.
Indeed if two column numbers accounted for all the other active slots,
a quadratic vanishing there but not at the pivot would contradict the
three vanishing readings.
[Partials.lean](../GoldbachResearch/Lang/Partials.lean) uses the actual
formal partial derivatives of the sum of cubes of the three polynomials,
checks both directions of the gradient test and removes the pivot
coordinate for the differential rank assertion.

[Charts.lean](../GoldbachResearch/Lang/Charts.lean) checks the ordinary
blow-up substitutions of §2.2 for all weights, the last chart and
exceptional restrictions, nonvanishing of a derivative in a Fermat
chart, and finiteness of the excluded critical levels. These statements
are about polynomials and points; they are **not** a formal resolution
theorem or formal use of adjunction.

## 5. What is checked, and what is not

* [WeakLang.lean](../experiments/lang_bridge/WeakLang.lean) (Lean 4.34.1)
  specializes the pinned geometric setup and strong Bombieri–Lang to
  weak rational non-density. It includes the identity resolution, empty
  boundary, and the addition of finitely many closed points without
  losing properness. [FamilyInputs.lean](../experiments/lang_bridge/FamilyInputs.lean)
  unpacks the alternative inputs over the relevant fields.
* [FromRelease.lean](../experiments/lang_bridge/FromRelease.lean)
  supplies those two initial theorem arguments for the weak rational
  non-density result from the published solution code, rather than
  from the challenge statements.
* [The counting side](../GoldbachResearch/Lang) (Lean 4.36.0) starts
  at **RationalGraphOpen**. It checks denominator clearing, the passage
  to **UniformGraph**, the polynomial substitution and
  coefficient, both uses of the grid inequality, the ordered counting,
  and scalar Fourier orthogonality. The final statement
  [sparse_cubic_eighth_of_rational_open](../GoldbachResearch/Lang/Rational.lean)
  quantifies over integer finite sets and real heights.
* These are **two separate endpoints**. No import in the counting proof
  claims a Lean derivation of **RationalGraphOpen** from weak Lang. The paper
  proof supplies that link via algebraic geometry. The axiom list for
  an implication does not certify its antecedent. See the
  [checkpoint](../checkpoints/original-lang-specialization.md) for
  specific runs and the distinction between rebuilt and assumed inputs.
