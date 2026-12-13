# Projected high sets are equivalent to small fixed-order vertical fibres

**Proved, for general polynomial-height integer readings.** This is a
two-way reduction, not an unconditional bound on their size. In
particular it works for arbitrary sparse cubic inputs. It lets a
fixed-order **support** theorem on every full-exponent subset control a
maximum over two unrestricted lower phases, even if the maximizing
phases have no regularity in the leading coefficient.

## 1. Definitions and extraction

Let \(|X|=N^{1-o(1)}\), and give its elements possibly repeated labels
\(G(x)=(R(x),v(x))\in\mathbb Z^d\times\mathbb Z\) of height
\(\le N^C\), with \(C,d\) fixed. For \(Y\subset X\) let
\[
  D_k(Y)=\{w:(0,w)\in kG(Y)-kG(Y)\},\qquad
  H_Y(\gamma)=\sup_{\alpha\in\mathbb T^d}
    \left|\frac1{|Y|}\sum_{x\in Y} e(\alpha\cdot R(x)+\gamma v(x))\right|.
\]
Use normalized Haar measure. At any fixed \(b\ge0\) the following
implications hold, passing to subsequences if necessary.

* If on a set of \(\gamma\)'s of measure at least \(N^{-b-o(1)}\)
  we have \(H_X(\gamma)\ge N^{-o(1)}\), then there exists a **single**
  subset \(Y\) of size \(N^{1-o(1)}\) with
  \[
                   |D_k(Y)|\le N^{b+o(1)}\quad
                     \text{for each fixed }k.                         \tag{1}
  \]
  This direction allows even arbitrary fixed complex weights of
  modulus at most one in the high-set hypothesis, with the same
  normalization \(1/|X|\); the conclusion concerns actual labels.
* Conversely (1) gives \(H_Y(\gamma)\ge N^{-o(1)}\) on a set of
  measure at least \(N^{-b-o(1)}\), without any weights. It suffices
  in this direction that the **largest positive fibre**
  \(\max_r|\{w:(r,w)\in kG(Y)\}|\) be at most \(N^{b+o(1)}\)
  for each fixed \(k\). The conclusion here concerns \(Y\), not
  the possibly larger \(X\).

Thus for classes stable under full-exponent thinning, the two
obstructions agree at exponent level. In the cubic application use
\(R(x)=(x,x^2)\), \(v(x)=x^3\), and test for any \(b<3\).
Compare the [fixed near-unit bound](original-vertical-convex-occupancy-projected-cubic-spectrum.md),
which holds on arbitrary inputs but does not supply the required
full-exponent estimate.

## 2. Two flattenings, without a loss for the lower coordinates

We record the input to each flattening. For uniform independent
indices from a set \(U\), write \(\mu\) for the pushforward by any
of the indicated integer label maps \(L\), and
\[
                 a_j=\|\mu^{*j}\|_2^2.
\]
Along a subsequence, \(-\log_N a_j\to s_j\) for each fixed \(j\).
The limits are nondecreasing by convolution contraction and bounded
by polynomial height and fixed dimension. Put \(s=\sup_j s_j\).
Then a full-exponent fraction of the indices have readings in one
translate of a set \(B\) of size \(\le N^{s+o(1)}\) and doubling
\(N^{o(1)}\).

Indeed take \(j\to\infty\) sufficiently slowly that
\(a_{2j},a_{8j}=N^{-s+o(1)}\), keeping polynomial support. This is a
diagonal choice from the **fixed-order** limits. Apply
[the genuine host argument, §4](original-curved-chart-power-defect-supplier.md)
to \(\mu^{*4j}\): its maximum is \(\le a_{2j}\), and its fourth
Fourier moment is \(a_{8j}\). Truncate weights below a sufficiently
small inverse power of \(N\), then dyadically pigeonhole by the
Fourier \(L^4\) triangle inequality to find a level \(D\) at mass
per point comparable to \(t\) with
\(t^4 E_+(D)\ge N^{-s-o(1)}\). Here even if the weights vary within
the level, bounding its fourth moment by \(O(t^4 E_+(D))\) follows
from the true equality count. Since \(t|D|\ll1,\ t\le N^{-s+o(1)}\)
and \(E_+(D)\le |D|^3\), this forces \(t|D|\ge N^{-o(1)}\),
\(|D|\le N^{s+o(1)}\), \(E_+(D)\ge N^{-o(1)}|D|^3\). Polynomial
Balog–Szemerédi–Gowers gives \(B\subset D\) of relative size
\(N^{-o(1)}\) and doubling \(N^{o(1)}\). Its probability under
\(\mu^{*4j}\) is \(N^{-o(1)}\) or larger. Fixing all but one index
by averaging gives the claimed translate. The same proof works
unchanged in fixed-dimensional integer space, or one can encode the
labels by a sufficiently large integer base preserving the tested
bounded-order equalities. Only fixed folds of \(B\) below are
estimated by Plünnecke–Ruzsa.

Now let \(E\) be the given high set and write \(A=N^{-o(1)}\) for a
positive lower amplitude. At each \(\gamma\in E\) take measurable
phases \(\alpha(\gamma)\) and a rotation making the real part of the
weighted average at least \(A/2\); a countable dense list suffices.
On a set \(X_0\) of at least \((A/4)|X|\) indices the **individual**
rotated real parts averaged over \(E\) are \(\ge A/4\). Thus for
**any** nonempty subset of \(X_0\), the same chosen phases give real
part at least \(A/8\) on some subset of measure \(\ge A|E|/8\).
The subset of angles may depend on the selected indices. This is the
reason the first extraction need not respect a prescribed row or
phase.

Use the flattening on \(X_0\) with the lower label \(L=R\), with
exponents \(s_l,s\) as above. We obtain \(X_1\subset X_0\) of full
exponent with
\[
         |lR(X_1)|\le N^{s+o(1)}\quad(l\text{ fixed}).
\]
On the other hand every full-exponent \(Y\subset X_1\) has
\[
         |lR(Y)|\ge N^{s_l-o(1)}\quad(l\text{ fixed}),                  \tag{2}
\]
by Cauchy: its ordered lower collision count is at most the one on
\(X_0\), and \((|Y|/|X_0|)^{2l}=N^{-o(1)}\) for fixed \(l\).
We never raise the subset density to the slowly growing order used
to obtain the host.

Write \(F_1(\alpha,\gamma)\) for the normalized weighted sum on
\(X_1\). On a set of measure \(\ge A|E|/8\), for any fixed \(l\),
\[
 \int_{\mathbb T^d}|F_1(\alpha,\gamma)|^{2l}\,d\alpha
       \ \ge\ \frac{(A/8)^{2l}}{|lR(X_1)|}\ \ge\ N^{-s-o(1)} .
\]
This is Cauchy on the Fourier coefficients of \(F_1^l\) indexed by
actual lower rows. Integration in \(\gamma\) gives a lower bound of
\(N^{-s-b-o(1)}\) on the normalized **unweighted** full collision
count, by domination of the weighted equality expansion. Apply the
flattening a second time, to \(X_1\) with \(L=G\). Every one of the
new fixed-order exponents is at most \(s+b\), so this gives a single
full-exponent \(Y\subset X_1\) with
\[
                |lG(Y)-kG(Y)|\le N^{s+b+o(1)}
                    \qquad(l,k\text{ fixed}).
\]
Translate \(\{0\}\times D_k(Y)\) by one representative of each
element of \(lR(Y)\) in \(lG(Y)\). The translated copies are disjoint
inside \((l+k)G(Y)-kG(Y)\). By (2),
\(\limsup\log_N |D_k(Y)|\le s+b-s_l\) for each fixed \(l\).
Taking the supremum of \(s_l\) proves (1). For a version without
passing to a subsequence, fix \(K,\epsilon\) first. If infinitely
many inputs admitted no \(Y\) of size at least \(N^{1-\epsilon}\)
with \(|D_K(Y)|\le N^{b+\epsilon}\), apply the preceding argument
on that subsequence, a contradiction. A slow diagonal choice of
\(K\to\infty,\ \epsilon\downarrow0\) and nesting of the \(D_k\)
gives the same single-set statement. In particular the cost
of the lower coordinates is paid back, rather than ignored.

For later use, a single actual vertical set of subpower doubling
can contain all the fixed \(D_k(Y)\) eventually, with the same size
exponent upper bound \(b\): choose \(k_N\to\infty\) so slowly that
(1) holds with \(o(1)\) error for \(2k_N\), then
\(D_{k_N}+D_{k_N}\subseteq D_{2k_N}\). To ensure the ratio is
subpower, also diagonalize the fixed \(D_k\) exponents and take the
two slowly growing orders to tend to their common supremum.
No logarithmic lower bound on that slowly growing order is implied.

## 3. Converse on the actual positive rows

For the normalized unweighted sum \(F_Y\) define
\(Q_l(\gamma)=\int_{\mathbb T^d}|F_Y(\alpha,\gamma)|^{2l}\,d\alpha\).
Grouping by actual lower rows gives \(Q_l(\gamma)\le Q_l(0)\)
by the triangle inequality. If every row in \(lG(Y)\) has at most
\(D\) possible last readings, then Cauchy on each row implies
\[
        \int_{\mathbb T} Q_l(\gamma)\,d\gamma\ge Q_l(0)/D .
\]
One may take \(D=|D_l(Y)|\) by subtracting one genuine reading in
each row. Also \(Q_l(0)\ge(1+2lN^C)^{-d}\) by the lower support size.
Choose \(l\to\infty\) sufficiently slowly, \(l=N^{o(1)}\), so that
\(D\le N^{b+o(1)}\). Wherever
\(H_Y<N^{-(b+Cd+2)/(2l)}\), we have
\(Q_l(\gamma)/Q_l(0)\le N^{-b-2+o(1)}\). Elsewhere the ratio is
at most one, proving the asserted measure lower bound.

## 4. A fixed-order relative collision consequence

Suppose the projected bound at full exponents is available for a
class in the cubic case: on all allowed inputs and all bounded
weights, \(H_X\ge N^{-o(1)}\) occurs on measure \(\le N^{-3+o(1)}\).
For each \(\epsilon>0\), by the subsequence criterion there is a fixed
\(\nu>0\) such that the high set at threshold \(N^{-\nu}\) has measure
at most \(N^{-3+\epsilon/2}\) eventually, for uniform fixed class
parameters. The same conclusion holds for probability weights with
maximum atom \(N^{-1+o(1)}\) on support of size \(N^{1+o(1)}\), by
rescaling by a subpower factor and reducing \(\nu\) if needed.

Take independent \(x_i\) from possibly different allowed sets with
such laws; let \(P_i\) be integral vector polynomials of degree
\(\le2\) of fixed output dimension \(d'\), coefficient height
\(\le N^B\), and \(f_i\) integral cubics of **any nonzero integer**
leading coefficient. Set \(U=\sum_i P_i(x_i)\), \(V=\sum_i f_i(x_i)\)
and use primes for an independent copy. For all sufficiently large
**fixed** numbers of factors \(l\), uniformly in the choices,
\[
       \Pr[U=U',V=V']\ \le\ N^{-3+\epsilon}\Pr[U=U'].                    \tag{3}
\]
Indeed multiplication by the cubic leading coefficient preserves
Haar measure, and the other two coefficients are absorbed by the
free phases, up to a constant rotation. On the union of the \(l\)
exceptional leading-angle sets use the row triangle inequality as
above. Outside it the squared product of all Fourier factors is at most
\(N^{-2\nu l}\), while the lower collision probability is
\(\gg_{l,d'} N^{-d'(B+2C)}\) by its actual range. Taking \(l\)
large enough proves (3) by orthogonality. Here the individual factors
obey the same fixed chart/height parameters, and the implicit
large-\(N\) threshold may depend on \(l\). This improves
[the logarithmic-order argument](../notes/original-logarithmic-fold-vertical-cubic-expansion.md)
to fixed order only in classes for which the required projected bound
has been proved, for instance [bracket stencils](original-bracket-vertical-stencils.md).

**Boundary:** (1) is not yet ruled out for \(b<3\) on arbitrary sparse
sets. Neither direction converts a middle scalar amplitude \(N^{1-c}\)
for fixed \(c>0\) to a lossless extraction. The exact finite check of
the distinction between the true positive rows and their vertical
union is [here](../experiments/original_bracket_vertical_stencils.py).
