# From weak Bombieri–Lang to the sparse eighth moment of any integral cubic

2026-12-14 · L-goldbach-cut-5b31165ddb202c44682a5942

**Status: proof of the implication from weak Bombieri–Lang over the rationals.**
There is also a [specific external input for the antecedent](original-lang-interface-audit.md):
the December 11 OpenAI preprint, Theorem C(i) together with its geometric
exceptional-locus theorem, or just its Theorem A. Thus the argument gives the
claimed estimate using the cited results. The external dependency is separated
so that the implication remains usable even if the new preprints are treated
as provisional. This is not a claim of an end-to-end Lean proof, an upstream
acceptance, or a proof of the usual Goldbach conjecture.

## 1. Statement and route

Let $f(X)=aX^3+bX^2+cX+e\in\mathbb Z[X]$, $a\ne0$. For any real $M\ge1$,
$A\subset[1,M]\cap\mathbb Z$, $n=|A|$, write
$S(\theta)=\sum_{x\in A}\exp(2\pi i\theta f(x))$ and
$T_j=\int_0^1 |S(\theta)|^j\,d\theta$.

**Theorem.** Suppose that for every smooth projective geometrically integral
variety over $\mathbb Q$ of positive dimension with big canonical bundle,
its rational points are not Zariski dense (WBL). Then for every $\epsilon>0$,

$$
 T_6\ll_{f,\epsilon} M^\epsilon n^3,\qquad
 T_8\ll_{f,\epsilon} M^\epsilon n^5.
$$

The proof needs no structural assumption on $A$ and no relation between
$n$ and $M$. For $n=0$ both estimates are immediate. For $n>0$ the key is
to pay for *all* ordered triples, not just a thin stock selected by a prime.
We use a geometric bound at each integer level off **one fixed** exceptional
hypersurface, followed by an elementary payment for the whole exception.

**Attribution.** This adapts the lifting argument of Davidson and Wooley
([DW, §§2–4](https://hexagonmath.org/pdf/2612.01182v1)), notably their
Proposition 2.1, Proposition 3.1, Remark 3.2 and Lemma 4.1. For pure cubes
their [companion paper, Theorems 1.4–1.5 and §5](https://hexagonmath.org/pdf/2612.01303v1)
already addresses sparse sets and weights under WBL. We spell out the
inhomogeneous, one-phase case. In particular, control of a *joint*
linear/cubic moment on a two-dimensional torus would not control its
restriction to the required line. The [Chow–Dietmann full-box bound for polynomials with
lower terms, Theorem 1.1](https://hexagonmath.org/pdf/2612.01280v1#page=2) is also not a sparse
estimate.

## 2. The fixed exceptional polynomial

Put $F(z)=f(z_1)+f(z_2)+f(z_3)=\sum_{j=0}^3 F_j(z)$, with $F_j$
homogeneous of degree $j$, and
$F^h(z,v)=\sum_{j=0}^3 v^{3-j} F_j(z)$.

**Block lemma.** Under WBL, for every integer $d\ge2$ there is a nonzero
$H\in\mathbb Q[z_1,z_2,z_3]$, depending only on $f,d$, such that
simultaneously for all $N\in\mathbb Q$ and all $M\ge1$,

$$
 \#\{x\in[1,M]^3\cap\mathbb Z^3:F(x)=N,\ H(x)\ne0\}
 \ll_{f,d} M^{2/d}. \tag{1}
$$

In particular $H$ does **not** change with $N$, the set $A$ or its height.

### 2.1. The geometric family and its general fibre

Take $D=3d-2$. Choose integer column vectors $B_h\in\mathbb Z^3$,
$1\le h\le D$, with every three independent, no column on $F_3=0$, and
the span of any two cutting the projective plane cubic $F_3=0$
transversely. Explicitly take $B_h=(1,ph,p^2 h^2)$ with a prime $p>D$
not dividing $3a$. The first property is Vandermonde, the second follows
by reduction mod $p$, and the span of $B_h,B_k$ has equation
$z_3=p(h+k)z_2-p^2 hkz_1$. On that plane the binary cubic reduces to
$a(z_1^3+z_2^3)$, with nonzero discriminant mod $p$, proving the third.
This fixed auxiliary prime has no relation to a prime chosen from $A$.

Write $L(u)=\sum_h B_h u_h^d$. For parameters $(v,N)\in\mathbb A^3\times
\mathbb A^1$, form the projective hypersurface in $[u:w]\in\mathbb P^D$

$$
 Y_{v,N}:\quad F^h(L(u)+v w^d,w^d)-Nw^{3d}=0. \tag{2}
$$

Its degree is $3d$ since $F_3(L)$ does not vanish identically. In the
chart $w=1$ the **total family** is the graph of $N=F(L(u)+v)$, hence
an affine space of dimension $D+3$. The part at $w=0$ has dimension
$D+2$. A hypersurface has pure codimension one here; thus the affine chart
is dense and the total family is geometrically integral (generically
reduced and no embedded components). The morphism from the graph to the
base is dominant: $L$ is surjective over an algebraic closure, by the first
three columns and extraction of $d$-th roots. Generic smoothness in
characteristic zero gives a dense open base on which the affine fibres are
smooth. Shrink it to omit the finitely many critical values of $F$:
each coordinate of a critical point is a zero of the nonzero quadratic
$f'$. These conditions give a dense open defined over $\mathbb Q$.

Work geometrically over this base. For $w=0$, put $z=L(u)$ and
$J=\{h:u_h\ne0\}$. The $u_h$ derivative of the equation at infinity is
$d u_h^{d-1}\nabla F_3(z)\cdot B_h$. If $z\ne0$, these derivatives cannot
all vanish: for $|J|\ge3$ use spanning and smoothness of the plane cubic;
for $|J|=2$ use transversality; $|J|=1$ is impossible. The remaining locus

$$
 Z=\{w=0,\ L(u)=0\}
$$

has at least four active coordinates at each point by the independence
condition. In a chart setting one active $u_i=1$, three other active
columns give a nonsingular minor of $dL$. Thus $Z$ is smooth of
codimension four in the ambient space, hence codimension three in the
hypersurface. Serre's criterion applies (hypersurface, regular in
codimension one). A positive-dimensional projective hypersurface here
is connected, so normality gives geometric integrality.

### 2.2. The lower terms and the singularity at infinity

In the same chart the morphism
$(u,w)\mapsto(z,w)=(L(u)+v w^d,w)$ is smooth near $Z$ by that minor.
Equation (2) is its pullback of the threefold germ at the origin of

$$
 S_j:\quad F_3(z)+w^j F_2(z)+w^{2j}F_1(z)+w^{3j}(F_0-N)=0
 \quad(j=d). \tag{3}
$$

We verify the canonical singularity directly. For any $j\ge1$, the
$w\ne0$ part is smooth by $x=z/w^j$ and the exclusion of the critical
values of $F$. At $w=0,z\ne0$ use the smooth leading cubic. At the
origin the multiplicity is three, including when $j=1$. Blow up the
origin of the smooth ambient four-space. The $w$-chart with $z=w z'$
gives, after division by $w^3$, exactly $S_{j-1}$ for $j>1$; for
$j=1$ it gives $F(z')=N$ with $w$ free, smooth.

In a $z_i$-chart set $z=t Z'$, $Z'_i=1$, $w=t v'$. On the exceptional
divisor $t=0$ the strict transform is $F_3(Z')=0$ if $j>1$: the
other terms carry powers $t^{(3-k)(j-1)}$ for $k<3$. Some derivative
in a $Z'_k$ with $k\ne i$ is nonzero by Euler's identity and smoothness.
For $j=1$ the same argument works at $v'=0$, and $v'\ne0$ is already in
the $w$-chart. Outside the centre each blow-up is an isomorphism.
Thus $d$ successive ordinary blow-ups resolve (3). At each stage
adjunction gives discrepancy $(4-1)-3=0$; the intermediate hypersurfaces
are normal locally since any remaining singularity is isolated. This is
a crepant resolution. Its smooth pullback gives canonical singularities
along $Z$ (equivalently use étale local coordinates and a smooth factor).

By adjunction $\omega_{Y_{v,N}}=\mathcal O_{Y_{v,N}}(3d-D-1)
=\mathcal O_{Y_{v,N}}(1)$. On a resolution the canonical divisor is the
pullback of this ample class plus an effective exceptional divisor. It is
big. Our good fibres therefore have positive dimension, are geometrically
integral, and are of general type in the birational sense.

### 2.3. *Family* uniformity and counting translates

Apply [DW, Proposition 2.1](https://hexagonmath.org/pdf/2612.01182v1)
to (2): the base is geometrically integral, the family is closed in
$\mathbb P^D$ times the base, and §2.1–2.2 provide the required dense
open of good fibres. Under WBL it gives a dense open $U$ in the dominant
component of the total family, lying over that base open, and a **single**
constant $C_0$ such that every rational $(v,N)$ has at most $C_0$ rational
points of its fibre in $U$. This is not inferred from pointwise
non-density alone by interchanging quantifiers. See the
[uniformity audit](original-lang-interface-audit.md#family-uniformity).

In the graph chart choose a nonzero rational polynomial $g(v,u)$
vanishing on the complement of $U$ there. The triangular automorphism
$(x,u)\mapsto (x-L(u),u)$ gives

$$
 0\ne g(x-L(u),u)=\sum_\alpha H_\alpha(x)u^\alpha .
$$

Choose any one nonzero coefficient for $H$. If an entire level is omitted
from the good base, every lift of every $x$ on that level lies outside
$U$; the corresponding polynomial in $u$ vanishes identically, so $H(x)=0$.
In particular the omitted critical levels are covered, not discarded.

Fix $N,M$ and count $x$ on the left of (1). For each such $x$, the
displayed polynomial in $u$ is nonzero and of degree bounded by a constant
$\beta$ independent of $x,N,M$. In the grid $[1,Q]^D\cap\mathbb Z^D$,
$Q=\lfloor M^{1/d}\rfloor$, at most $\beta Q^{D-1}$ choices are zeros
(by the elementary polynomial grid bound). For $Q\ge 2\beta$ at least
$Q^D/2$ choices give points in $U$. Each has $v=x-L(u)\in\mathbb Z^3$,
$\|v\|_\infty\ll_{f,d} M$. Conversely for each such $v$, at this fixed
$N$, at most $C_0$ different $[u:1]$ occur, and $(v,u)$ recovers $x$.
Consequently the count in (1) is

$$
 \ll_{f,d} M^3/Q^D \ll_{f,d} M^{3-D/d}=M^{2/d}.
$$

The bounded remaining range of $M$ is absorbed by increasing the
constant. This proves (1).

## 3. Paying the exceptional locus on the actual sparse alphabet

First, uniformly over the integer target $R$, the number of
$(x,y)\in A^2$ with $f(x)+f(y)=R$ is $O_{f,\epsilon}(M^\epsilon)$.
Indeed, put

$$
 X=3ax+b,\quad Y=3ay+b,\quad
 \kappa=9ac-3b^2,\qquad E=27a^2e-9abc+2b^3.
$$

Then $27a^2 f(x)=X^3+\kappa X+E$, and the equation becomes

$$
 (X+Y)(X^2-XY+Y^2+\kappa)=27a^2 R-2E.
$$

For a represented target the right side is $O_f(M^3)$ in absolute
value. If nonzero it gives $O_{f,\epsilon}(M^\epsilon)$ possible
signed divisors $s=X+Y$ by the divisor bound (use exponent $\epsilon/3$).
The product $XY=(s^2+\kappa-(27a^2R-2E)/s)/3$ is then fixed, so there
are at most two ordered pairs for each $s$. If zero, either $x+y$ is a
fixed constant, giving only $O_f(1)$ positive pairs, or
$X^2+Y^2\le -2\kappa$, also bounded. We needed neither monotonicity nor
injectivity of $f$ on $A$.

Now let $r(N)$ count all ordered triples of $A$ with $F(x)=N$. Let
$r_g,r_b$ be their counts off and on $H=0$, respectively. Choose
$d\ge\max(2,2/\epsilon)$ integral. The preceding bounds give

$$
 \max_N r_g(N)\ll_{f,\epsilon}M^\epsilon,\quad
 \sum_N r_b(N)\le(\deg H)n^2,\quad
 \max_N r(N)\ll_{f,\epsilon} nM^\epsilon .
$$

Here the middle inequality applies the grid bound just **once**, to
$A^3$, since $H$ does not depend on $N$. The last one fixes the third
root and uses the binary bound. Together with $\sum_N r(N)=n^3$ this
gives by integer orthogonality

$$
 T_6=\sum_N r(N)^2
     =\sum_N r_g(N)r(N)+\sum_N r_b(N)r(N)
     \ll_{f,\epsilon} M^\epsilon n^3.
$$

All multiplicities, including mixed good/bad pairs of triples, are counted.
Finally $|S|\le n$ gives $T_8\le n^2 T_6$, as required. $\square$

## 4. Scope

The proof pays every amplitude and every integer level, and does not
require a secant menu, a nonzero shift, or an assumption about concentration
of old signed records. It does **not** prove a uniform pointwise bound for
the exceptional ternary fibres. The constants need not be effective.
For the provenance and status of the external input, see the
[dependency audit](original-lang-interface-audit.md). For the exact
finite checks and their limits see the [checkpoint](../checkpoints/original-cubic-lang-global-argument.md).
