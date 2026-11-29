# Two-endpoint anchored curves in the defect plane

Let $A\subseteq[1,M]\cap\mathbb Z$, $n=|A|\ge1$. For a block $(a,b;c,d)$ write
$$
 (h,q,\ell)=(a+b-c-d,\ a^2+b^2-c^2-d^2,\ a^3+b^3-c^3-d^3),
 \qquad 12R=h^4+3q^2-4h\ell .
$$
We work at $\ell\ne0$, and count blocks with $R\ne0$. As usual, different slot orientations are handled by a finite union. A *phantom incidence* below means an integer defect point on the anchored equation, without asserting that an integral block with the marked anchors exists. The goal is to let one block choose an anchored equation for the partner even when the two blocks share no endpoints.

## 1. Fixing two endpoints gives explicit sparse curves

**Same-side anchors.** Mark the endpoints $x,y$ on the positive side and set
$$
 S=x+y,\quad Q=x^2+y^2,\quad V=x^3+y^3,\quad T=S-h,\quad L=V-\ell.
$$
The unmarked endpoints have sum $T$, square sum $Q-q$, and cubic sum $L$. Therefore the equation is
$$
 3T(Q-q)-T^3=2L. \tag{S}
$$
Negative-side anchors use the same formula after changing all three defect signs. If $L\ne0$, the polynomial in $T,q$ is linear in $q$, and its two coefficients are coprime over $\mathbb C[T]$, so it is absolutely irreducible. More importantly, at *every integer* $(h,q)$ satisfying (S) one has $T\mid 2L$ and $T\ne0$. Each signed divisor $T$ determines $h$ and $q$. There are $O_\eta(M^\eta)$ such integer points, even if $T$ is negative or the other endpoints cannot be recovered as integers. Constants throughout may also depend on a fixed polynomial bound for the height of the anchors.

When $L=0$, (S) splits as $T=0$ or $3(Q-q)=T^2$. The latter can contain many lattice points; the divisor assertion for this same-side exception is **not** claimed. Actual same-side anchors in the positive-endpoint class always have $L>0$ because it is a positive sum of two cubes. The separate budget for phantom anchors with $L=0$ is given below.

**Cross-side anchors.** Mark $x$ on the positive side and $y$ on the negative side, with $x\ne y$, and put
$$
 d=x-y,\quad p=x^2-y^2,\quad v=x^3-y^3,\quad
 w=h-d,\quad u=q-p,\quad L=\ell-v .
$$
The unmarked chord gives
$$
 3u^2+w^4=4Lw. \tag{C}
$$
For $L\ne0$ this plane quartic is absolutely irreducible: $w(4L-w^3)$ has a simple zero at $w=0$ and is not a square in $\mathbb C(w)$. For $L=0$, its only real point is $(w,u)=(0,0)$. In either case, there are only $O_\eta(M^\eta)$ integer points. Here is the arithmetic proof for $L\ne0$, which does not assume that the other endpoints are integral:

1. The point with $w=0$ must have $u=0$. Otherwise write $w=\sigma r f^2$ with $\sigma=\operatorname{sgn}(w)$, $r>0$ squarefree, $f>0$. The equation implies $f^2\mid3u^2$, so $f\mid u$ prime by prime, including at $3$. Set $y_0=u/f$. Then
   $$
       (r^2f^3)^2+3y_0^2=4r\sigma L .
   $$
   The right side is positive. For every prime $p_0\ne3$ dividing $r$, reduction modulo $p_0$ gives $p_0\mid y_0$, then modulo $p_0^2$ gives $p_0\mid4L$. Hence $r\mid12|L|$.
2. For each of the divisor-many $r$ and each sign, the positive integer on the right has at most $6\tau(4r|L|)$ representations as $X^2+3Y^2$. Indeed $X+Y\sqrt{-3}$ is an Eisenstein integer, and unique factorization there gives at most $j+1$ choices at a split prime of exponent $j$, at most one at an inert or ramified prime, and six units. For fixed $r$ the value $X=r^2f^3>0$ determines $f$. This proves the bound after rescaling epsilon.

In both families the polynomial coefficients may depend on the full first block and on $\ell$. The assertion is about these anchored families, not arbitrary plane curves.

## 2. The mixed collision cut

For each first block, choose at most $B$ equations of the preceding types, excluding the same-side case $L=0$. The partner may be any nondegenerate block at its level $\ell$ with defect point on at least one chosen curve. The total contribution is
$$
 O_\eta(B M^\eta n^4).
$$
For each curve, Section 1 supplies divisor-many integer $(h,q)$. At fixed $(\ell,h,q)$ with $R\ne0$, the resultant is fixed and the [shape bound](fixed-resultant-shapes.md) gives divisor-many lifts. Sum over at most $n^4$ first blocks, absorbing the successive arbitrarily small exponents.

In particular one may allow **$O(n)$ anchored curves per first block** at the target scale. For example, one anchor may be determined by the first block and the other range over all of $A$. The partner need not actually share a single endpoint with the first block. The same statement is not proved here for $O(n)$ arbitrary algebraic curves.

**Separate budget for same-side $L=0$.** At a fixed nonzero $\ell$ there are only divisor-many positive-integer anchor pairs $x^3+y^3=\ell$ (or $x^3+y^3=-\ell$ for the reversed orientation): their positive sum divides the prescribed cube sum and determines their product. Each associated line or parabola contains at most $O_\eta(M^\eta n)$ actual partner blocks at this level, by the [bounded-degree curve theorem](weighted-horizontal-cuts.md#4-adaptive-algebraic-curves-of-any-fixed-degree). The union over all these exceptional curves is independent of the first block and has at most $O_\eta(M^\eta n)$ partners at each level, after rescaling. Thus even allowing all exceptional curves globally contributes at most $O_\eta(M^\eta n^5)$, without counting them as divisor-size individual fibres.

## 3. Reciprocal phantom-incidence bounds

Fix an integer $(h,q,\ell)$ in the ambient defect ranges, with $R\ne0$ as determined by the four-point identity. There are $O_\eta(M^\eta)$ positive integer anchor pairs in either family through this point when $h\ne0$, even without assuming the unmarked endpoints exist. To avoid divisibility notation when $(h,q,\ell)$ is not realized, one may clear denominators from $R$ throughout.

* **Same side.** Combine (S) with $2V=3SQ-S^3$. Direct expansion gives
  $$
     (2hx-h^2-q)(2hy-h^2-q)=4R.
  $$
  Because $h\ne0$ and the product is nonzero, the two signed factors determine the two ordered anchors. On unrealized integer defect triples use the factorization only if $4R$ is an integer; otherwise there is no incidence. This calculation works even for $L=0$, though the forward count of integer points on such a curve need not be sparse.
* **Cross side.** Put $m=x+y$, so $p=dm$ and $4v=d^3+3dm^2$. Combining (C) and the resultant identity yields
  $$
      4Rw=d\big(h^2w^2-(hm-q)^2\big).
  $$
  This is a polynomial consequence of the two equations, including at $w=0$. In particular $d\mid12Rh$ (multiply by $3$ to use the integral quantity $12R$ and note $w=h-d$). For each nonzero signed divisor $d$, the displayed equation determines at most two $m$ as $h\ne0$, and these determine the anchors. At $w=0$ this simply forces $hm=q$ with $d=h$.

At $h=0$ one cannot use the same-side product argument to recover $x,y$: it degenerates, and (S) then fixes $S$ via $2\ell=3Sq$ but does not fix the individual anchors. This exception is harmless for **actual blocks** at nonzero level. Their common sum $S=a+b=c+d$ divides $2\ell$ and determines $q$, so there are divisor-many projections and divisor-many lifts. For the cross-anchor incidence itself at $h=0$, one still has a divisor bound: $q\ne0$ since $R\ne0$, and $d\ne0$ gives $w=-d$. Substitution in (C) gives $4\ell=6qm-3q^2/d$. Thus $d\mid3q^2$ and each $d$ determines $m$.

Away from the stated same-side exceptions, the relation between these integer curves and integer points is sparse in **both** directions. This does not bound the total number of separate curves needed to cover a large fibre.

## 4. Incidence and rank obstacles to a general proof

Two distinct cross-anchor curves at the same nonzero level and with nonzero residual $L$ intersect in at most six points: unequal $p$ lets one solve the difference of their defining equations linearly for $q$ as a cubic in $h$, then substitute; equal $p$ leaves a nonzero polynomial in $h$ of degree at most three, with at most two $q$ for each $h$. Distinct curves cannot share a component by absolute irreducibility. The coefficients of $h^3$ and $q$ recover $d$ and $p$, so the same curve can only come from the same ordered anchors in this family.

Nevertheless a large fibre does not imply high incidence on one such curve; the forward and reciprocal estimates both prohibit it. A large count can instead use many unrelated anchors. The underlying affine-map obstruction is explicit: on the cubic-level hypersurface at any point with at least three distinct endpoint values, the differential of $(h,q,\ell)$ has rank three. Its minor on any three such slots is a signed Vandermonde times the nonzero row constants from the derivatives. Consequently $(h,q)$ restricted to that level has a locally open real image. In particular an exact low-degree equation for the projected fibre is not forced by the cubic level alone. A determinant argument would have to use integer height, congruences or a separate density mechanism; generic Bézout rank is insufficient.

There is also an exact counting limit to mere sharing of anchor slots. Let $c_\ell$ count all blocks, and $r_\ell(x,y)$ count the blocks with both positive slots fixed. Then $r_\ell(x,y)\ll_\eta M^\eta$ from factorization of the other two positive cubes, and $\sum_{\ell,x,y}r_\ell(x,y)^2\ll_\eta M^\eta n^4$. The Cauchy factor for combining all $n^2$ anchors is $n^2$, yielding $M^\eta n^6$, not the target. For a single marked positive slot $x$, with neither distinctness nor other restrictions imposed, cancellation gives the exact identity $\sum_{\ell,x}r_\ell(x)^2=n E_6(A)$, where $E_6(A)$ is the equality count of two sums of three cubes. Cauchy over $x$ leads to $T_8(A)\le n^2 E_6(A)$ and would therefore again require the sharp sixth-moment bound at this step. These estimates describe what the generic sharing argument delivers, not lower bounds for the true energy.

### A finite coverage check

The equal four-cube sums for $(3,7,21,23)$ and $(1,5,16,26)$ are not covered by the illustrative one-first-endpoint/one-arbitrary-input-endpoint cut in Section 2. For all 36 oriented pair-of-pairs splits, neither partner lies on a same-side curve (in either sign convention) or a cross-side curve whose one anchor lies in the first block and whose other anchor lies among the eight input endpoints. This can be checked directly by summing powers and applying (S) and (C):

~~~python
from itertools import combinations, product

A, B = (3, 7, 21, 23), (1, 5, 16, 26)
assert sum(t**3 for t in A) == sum(t**3 for t in B)
for left, right in product(combinations(A, 2), combinations(B, 2)):
    other_A = tuple(t for t in A if t not in left)
    other_B = tuple(t for t in B if t not in right)
    a, b = left + right, other_B + other_A
    for first, partner in ((a, b), (b, a)):
        h, q, ell = (sum(t**k for t in partner[:2])
                    - sum(t**k for t in partner[2:]) for k in (1, 2, 3))
        for x, y in product(first, A + B):
            S, Q, V = x+y, x*x+y*y, x**3+y**3
            for sign in (-1, 1):
                T = S - sign*h
                assert 3*T*(Q-sign*q) - T**3 != 2*(V-sign*ell)
            for x0, y0 in ((x, y), (y, x)):
                if x0 == y0:
                    continue
                w, u, L = h-x0+y0, q-x0*x0+y0*y0, ell-x0**3+y0**3
                assert 3*u*u + w**4 != 4*L*w
~~~

Thus the cut is a genuine partial bound, not a deterministic covering by changing pairings. The example says nothing about the fraction of energy covered in an arbitrary large set; a new averaged structural statement would be needed for that.
