# Joint actual quotient cutoff and even moments of the reduced angle

2026-12-16 UTC. **A necessary condition for medium pair-trace excess,
not a bound on the excess.** This uses the actual score menu, not a new
assumption about distribution in arithmetic progressions.

Keep the conventions of [the marked-cycle
note](polylog-friable-energy-trace-marked-cycles.md#on-the-low-rows-a-uniform-genuinely-rough-ordinary-carrier):
\(X^c\le T\le X^C\), \(y\le(\log X)^{3/2}\) fixed, genuine primitive
signed smooth pairs \(x,x'\) with \(h=x-x'\ne0\), one selected
\(y\)-smooth divisor \(d\asymp D=T^\nu\) of \(|h|\), and
\[
 .62\le\nu\le .754,\qquad
 \beta=.7498,\quad\beta'=.7496,\quad\gamma=.334,\quad
 \lambda=2\beta'-\beta-(\gamma+1/3)\nu.
\]
Here \(K_\gamma\ge1\) controls the strict, signed, proper
single-score mass at every height \(H\le T\) by
\(K_\gamma H^\beta\), up to \(X^{o(1)}\). We call a discarded stock
paid if its \(d^\gamma\)-weighted linear count is
\(O(X^{o(1)}K_\gamma T^{\beta'-c_1})\) for some fixed \(c_1>0\).
All fixed numerical slack below is at polynomial scales.

## 1. A joint cutoff at each true quotient size

The rows of degree \(>T^{.0003}\) are paid: each actual book has only
\(O(1)\) partners sharing one absolute root, and proper comparisons of
primitive books in the row retain \(d\) as a strict label.
Thus the weighted linear count on these rows is
\(\ll X^{o(1)} K_\gamma T^{\beta-.0003}\). Below we use only the
low rows. The row can be indexed by \((d,h)\).

For clarity, if there are at most \(M\) true signed quotient values
\(k=h/d\) per label, and \(B\) selected books, then
\[
 D^\gamma B\ll X^{o(1)}
 \left(K_\gamma^{1/2}T^{\beta/2}D^{(\gamma+1/3)/2}M^{1/2}
               +D^{\gamma+1/3}M\right).
\]
Indeed the number of rows is at most \(X^{o(1)}D^{1/3}M\), and the
sum of their squared occupancies is at most
\(X^{o(1)}K_\gamma T^\beta D^{-\gamma}+O(B)\).
Cauchy and absorption give the displayed inequality. Thus
\(M\le T^{\lambda-\epsilon+o(1)}\) is paid for any fixed
\(\epsilon>0\). This argument does not require the menu to be
chosen independently of the endpoints.

Use precisely the factorization
\[
 |k|=qj,\qquad q=\prod_{\substack{p>(\log X)^2\\v_p(k)=1}}p,
 \qquad (q,j)=1.
\]
Each allowed \(j\) has arbitrary powers on small primes and exponents
zero or at least two on larger primes. On any polynomial range
\(\sum_{j}j^{-1/2}\le X^{o(1)}\): the small-prime Euler logarithm
is \(O(\log X/\log\log X)\), and the large-prime part is
\(O(\sum_{p\le X^{O(1)}}1/p)\). In particular
\(\#\{j\asymp J\}\le X^{o(1)}J^{1/2}\).

Dyadize \(|k|\asymp T^\chi,\ q\asymp Q=T^u,\ j\asymp J=T^v\);
thus \(\chi=u+v+o(1)\le1-\nu+o(1)\). **Use both real sizes in
the same menu**: its size is at most
\[
 X^{o(1)}Q J^{1/2}=X^{o(1)}T^{(\chi+u)/2}.
\]
Equivalently, with only \(q\le T^r\) fixed one can take the minimum of
\(T^\chi J^{-1/2}\) and \(T^r J^{1/2}\) and then their geometric mean.
Taking \(\epsilon=.0002\), the unpaid dyads must satisfy
\[
 u\ge 2\lambda-\chi-2\epsilon-o(1),\qquad
 v\le 2(\chi-\lambda)+2\epsilon+o(1).
\]
In contrast, bounding \(j\) using just \(1-\nu\) and then dividing
its worst upper into a separate lower for \(|k|\) charges incompatible
quotient sizes. At \(\nu=.62\) the new bound for \(u\) before slack is
\(.2913066\ldots\), and after slack it is \(>.2909\).

Throughout the full indicated medium band the following strict
inequalities hold for all sufficiently large \(X\):
\[
 q>T^{.245},\qquad j<T^{.090},\qquad
 q^2/|k|>T^{.201},\qquad d q^2>T^{1.201}.
\]
For the last two claims use respectively
\(4\lambda-3(1-\nu)-4\epsilon\) and
\(\nu+4\lambda-2(1-\nu)-4\epsilon\); these affine functions agree
and attain their minima at \(\nu=.62\).
The reduced angle \(\theta_k=\operatorname{sgn}(k)j/q=k/q^2\)
therefore has very small absolute value. Its reduced signed numerator
and positive denominator recover the actual \(k\) uniquely. In
particular there are no singleton denominator primes hidden in the
numerator.

## 2. All fixed even moments on a sufficiently long window

On a fixed surviving dyad let
\[
 C_k=\sum_{d\asymp D} d^\gamma r_d(dk),\qquad
 P(t)=\sum_k C_k e(t\theta_k),\qquad e(z)=\exp(2\pi i z),
\]
where \(r_d(h)\) counts the actual selected books in the low row.
One may also insert arbitrary complex weights of modulus at most
one on these books. For each fixed positive integer \(s\), and every
integer interval \(I\) of length \(W\ge (2Q)^{2s}\), one has
\[
 \left(W^{-1}\sum_{t\in I}|P(t)|^{2s}\right)^{1/(2s)}
 \ll_s X^{o(1)}T^{.0003}D^{\gamma+1/3}(QJ)^{1/2}
 \le X^{o(1)}T^{.62647}.
\]
No factor \(K_\gamma\) occurs. The corresponding continuous-interval
bound holds as well.

To prove this, first bound
\(\max_k|C_k|\le X^{o(1)}T^{.0003}D^{\gamma+1/3}\).
In any integral relation
\(\sum_{i\le s}\theta_{k_i}-\sum_{i>s}\theta_{k_i}\in\mathbb Z\)
a prime dividing exactly one \(q_i\) is impossible: multiply through
by the lcm and reduce modulo that prime, using squarefreeness and the
reduced numerator. Hence \(\prod_{i=1}^{2s}q_i\) is powerful.
There are \(O_s(Q^s)\) such products, by writing each powerful
number as \(a^2 b^3\) and summing \(b^{-3/2}\).
Their ordered factorizations cost \(X^{o(1)}\), and all choices of
the signed \(j_i\)'s cost \(X^{o(1)}J^s\) even if the remaining
equality is ignored. This bounds the squared coefficient norm of
\(P^s\) after grouping like frequencies modulo one.

Different grouped frequencies have circular separation at least
\((2Q)^{-2s}\), since each is a rational with denominator
at most \((2Q)^s\). The elementary geometric sum for cross terms
costs \(O(\min(W,\|z\|^{-1}))\); the sum of these bounds from any
one frequency is \(O_s(W+(2Q)^{2s}\log(2Q))\) by separation.
Use \(2|ab|\le |a|^2+|b|^2\) and divide by \(W\). For a continuous
interval group by exact real frequencies and use the real separation
bound instead. Finally
\[
 .0003+(\gamma+1/3)\nu+\chi/2
 \le .5003+(\gamma-1/6)\nu+o(1)
 \le .6264694+o(1).
\]

This is an averaged statement only. For nonnegative coefficients
\(P(0)\) is exactly the original weighted linear count in this dyad.
The long-window bound does **not** give a comparable pointwise
estimate there. No step identifies a sum of the reduced angles around
a physical cycle with zero: only the real differences telescope.
Consequently this argument neither closes the higher pair trace
nor proves the requested energy upper.

[Exact arithmetic and finite support checks](../experiments/polylog_friable_joint_quotient.py)
test the displayed margins and the actual numerator/denominator
relations. They do not verify the asymptotic estimate or the open
global bound.
