# Tangent same-level pairs: the exact target scale

For two ordered blocks $x,y\in A^4$, $A\subset[1,M]$, put $\epsilon=(1,1,-1,-1)$ and $\Phi(z)=\sum_i\epsilon_i z_i^3$. Suppose the blocks have the same level and their (possibly contained) secant is tangent at $x$:
$$
                  \Phi(x)=\Phi(y),
           \qquad \sum_i\epsilon_i x_i^2(y_i-x_i)=0.
$$
**Stronger bound:** all such collisions cost \(O_\eta(M^\eta n^5)\). After the resultant has supplied the signed length \(d\ne0\), use the full \(J\) identity to solve the missing base linearly, and the full \(H\) identity then has degree six in the lone other unchosen root. See Section 1 below. A [bounded-degree secant coefficient theorem](algebraic-secant-coefficient-cuts.md) proves the same for all fixed cubics and generalizes this tangent case. The older congruence-only bounds below are independently valid but weaker here.

For the fully endpoint-disjoint count the following is unconditional, for every threshold $1\le D\le M$:
$$
 \boxed{\quad
  O_\eta\big(M^\eta( D n^4+n^5(1+M/D^{2/3}))\big),
       \qquad n=|A|. \quad}
\tag{1}
$$
The contribution of repeated roots between the eight positions can be removed separately at the $M^\eta n^5$ scale as described below. In particular, at $n\asymp\sqrt M$, take $D=M^{9/10}$ to bound **all** tangent pairs by $O_\eta(M^\eta n^{29/5})$. This historically supplied a fixed power below the old $n^6$ baseline on this stratum; the exact completion below supersedes it for all true tangents. Neither tangent proof covers the whole residual.

## 1. Exact two-coordinate relation and a resultant

Write $d_i=y_i-x_i$, and to retain the actual sign rather than bound unrelated moments, use
$$
 H(x,y)=x^2(y-x),\qquad
 J(x,y)=x^3-y^3+3H(x,y)=-(y-x)^2(2x+y).
$$
Tangency and equality imply
$$
            \sum_i\epsilon_i H(x_i,y_i)=\sum_i\epsilon_i J(x_i,y_i)=0 .
$$
In particular each chord's $d_i$ divides its $H$, and $d_i^2$ divides its $J$. Also the nonzero vector $(H,J)$ determines its actual positive endpoint pair uniquely: $J/H=-r(3+r)$ with $r=(y-x)/x>-1$, and this function is strictly decreasing for $r>-1$. Then $x^3=H/r$ and $y=x(1+r)$. Nonzero $d$ and positive endpoints ensure $H\ne0$. More generally any prescribed $(H,J)\ne(0,0)$ has $O(1)$ complex lifts: if $H=0$ then either $x=0$ (giving $J=-y^3$) or $y=x$ (giving $J=0$). Otherwise solve the quadratic in $r$ and one cubic for $x$.

If every $|d_i|\le D$, all four actual pairings $(x_i,y_i)$ are short, so the [uniform length-band fourth moment](cubic-length-band-energy.md#one-length-band-or-a-sparse-graph-of-root-intervals) bounds their collisions by $O_\eta(M^\eta D n^4)$. Drop the tangency condition here; because **all four** are short, no mixed one-sided absorption is needed.

Otherwise choose one slot of $|d_i|>D$ and call it the missing chord. Choose two of the remaining pairs in full and one endpoint of the third pair, leaving the other endpoint $Y$ in the third pair unchosen. For the main bound take its base coordinate $X$ known, so that $Y$ is its second coordinate. Let $S_H,S_J$ be the two signed sums for the first two pairs, and $\epsilon_3$ the sign in the third. The known polynomials
$$
             P(Y)=S_H+\epsilon_3 H(X,Y),
       \qquad Q(Y)=S_J+\epsilon_3 J(X,Y)
$$
have degrees one and three. For any genuine completion the missing length $d=|d_i|$ satisfies
$$
                       P(Y)\equiv0\pmod d,\qquad Q(Y)\equiv0\pmod {d^2}.
$$
So $d$ divides the integer resultant of $P,Q$, by the standard polynomial Bézout identity for the resultant, with no assumption on the leading coefficient of $P$ modulo $d$. It has polynomial height in $M$.

If the resultant vanishes, the zero pair of the two polynomials over $\mathbb C$ requires the third full pair to have prescribed vector $(-\epsilon_3 S_H,-\epsilon_3 S_J)$. This vector is nonzero: cancellation of the first two signed vectors would make their second-to-first ratios equal and hence $r$ equal, so the $H$ signs agree; cancellation must then use opposite slot signs and equal $H$ magnitudes, making the two pairs identical. The globally disjoint case rules this out. The bounded-fibre property thus gives only $O(1)$ possibilities for the **known** coordinate $X$ after the first four roots have been fixed; we need not have a rational common root. Now choose actual $Y$ from $A$, and the missing positive pair is uniquely determined by its two known scalar values. Thus the zero-resultant subcount costs $O(n^5)$, without a modular estimate.

### Exact completion once a length has been listed

For each signed candidate \(d=y_4-x_4\ne0\), write \(Z=x_4\). The full second signed equation is \(Q(Y)-\epsilon_4d^2(3Z+d)=0\). Thus
\[
       Z=\frac{\epsilon_4Q(Y)-d^3}{3d^2}.
\]
Its cubic leading coefficient is nonzero. Substitute into the full first equation \(P(Y)+\epsilon_4 d Z^2=0\). Since \(P\) has degree one, the leading degree-six term is nonzero. There are at most six choices of \(Y\), each fixing \(Z,Z+d\). The zero-resultant argument already works with no length threshold. No short-length estimate or modular lifting is needed for the exact tangent bound: choose a nonzero missing chord and sum over the \(n^5\) five-root anchors. Repeated endpoints cost \(O_\eta(M^\eta n^5)\) as below.

## 2. The full long case, including nonunits

For a nonzero resultant enumerate its divisor-many $d>D$. The congruence for the monic-up-to-sign cubic $Q$ alone already puts $Y$ in $M^\eta$ classes modulo an effective modulus at least $d^{2/3}$. Here is an elementary uniform local lemma. If a polynomial of degree $k$ with $p$-unit leading coefficient has roots modulo $p^E$, they occupy at most $k$ classes modulo $p^{\lceil E/k\rceil}$. Indeed $k+1$ integer representatives in distinct such classes have each difference of valuation at most $\lceil E/k\rceil-1$. In the Lagrange interpolation expression of the leading coefficient, every term is the polynomial value at one representative divided by its $k$ differences from the others. Each such term would have positive valuation, contradicting a unit leading coefficient. Apply this with $E=2v_p(d)$ and use CRT, giving at most $3^{\omega(d)}$ classes modulo
$$
                           \prod_{p^e\parallel d} p^{\lceil 2e/3\rceil}.
$$
They contain at most $O_\eta(M^\eta(1+M/d^{2/3}))$ integers in the original height interval. Each fixes the missing vector and hence at most one positive pair in $A$. Summing the five exposed choices and the divisor choices proves (1).

If two of the eight endpoints coincide across the signs of the original eight-cube equality, cancel that pair. The remainder is a sixth moment of size $M^\eta n^4$ by the fourth moment and the trivial sup norm, times $n$ choices of the cancelled root. If the only repeated endpoints are on the same sign, group a specified repeated slot in the eight-cube equation, then leave two nonrepeated slots to be recovered as a signed binary cube value. Fixing the other slots (including the repetition) leaves at most five free endpoint choices. The binary nonzero value has the divisor bound. A zero right-hand side for two equal signs is impossible on positive roots; for opposite signs, zero forces a cross-cancellation already counted. A bounded sum over all repeat patterns suffices.

## 3. A target-scale regular long subcount

In the same five-root presentation suppose $(X,d)=1$, $d\ge\sqrt M$, and $Q'(Y)$ is a unit modulo $d$. Then (1) improves to the exact $O_\eta(M^\eta n^5)$ **on this regular branch**, independently of the short case. More generally the same holds when
$$
              d^2/\gcd(d,Q'(Y))\ge M
$$
and $(X,d)=1$. Indeed $P(Y)=0$ fixes a single class $Y=Y_0\bmod d$. A necessary condition for a lift is $Q(Y_0)=0\bmod d$. Write $Y=Y_0+dk$ and Taylor-expand modulo $d^2$; the congruence becomes a linear congruence on $k$ modulo $d$, with coefficient $Q'(Y_0)$. The resulting $Y$ is in one class modulo $d^2/\gcd(d,Q'(Y_0))$, or no class. This uses the actual derivative, including its common factors. The divisor enumeration and zero-resultant handling are unchanged.

A precise next direction is to average or redistribute this root-lifting improvement across the three actual available chord pairs. With $J(x,y)=-(y-x)^2(2x+y)$, its two derivatives are $\partial_x J=6x(y-x)$ and $\partial_y J=3(x^2-y^2)$. For any $p\ne2,3$ dividing the missing length, if another paired length is nonzero modulo $p$, at least one of its two derivatives is a unit there: use the first when $x$ is a unit, the second otherwise. If every one fails at that prime all four lengths share it. This is an actual elementary dichotomy, not a justification to use a different exposed variable at each prime without accounting for the changed five-root projection. The latter aggregation, or an independent way of summing the genuinely nonunit residue strata, remains open.
