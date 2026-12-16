# Balanced bracket tensors force exact high-order identities on true rows

2026-12-16 UTC. **A necessary arithmetic condition, not the energy bound.**
The argument below is elementary. It does not invoke an effective
Subspace Theorem, a Vojta bound uniform in dimension, or a claim that
the constructed polynomial is nonzero *at* a chosen point.

## 1. The input is available on a hypothetical high-energy branch

Use the [primitive envelope](polylog-friable-energy-primitive-envelope.md#2-main-new-reduction-proved)
with the original prime cutoff frozen. Along a putative failure
at a fixed exponent above \(\beta>2/3\), there are polynomially
large \(T\), \(L=\log T\), \(y=O(L^{3/2})\), and
\(T^{\beta+\Omega(1)}\) surviving positive four-root words.
The absolute roots are \(T^{1-o(1)}\) and each has squarefree
private part \(T^{1-o(1)}\). In the positive-sum chart the
total number of first books is at most \(T^{2/3+o(1)}\).
Thus one literal sum \(h\asymp T^{1+o(1)}\) has at least
\(T^{\beta-2/3+\Omega(1)}\) distinct second books. Fix their
pair gcd (a subpower-sized divisor of \(h\)), divide by it,
and rename the sum \(h\). This gives genuinely distinct
\[
       x_i+y_i=h,\qquad 1\le x_i,y_i\le T,\qquad (x_i,y_i)=1,
       \qquad \operatorname{rad}(x_i y_i)\ge T^{2-o(1)}.
\]
All primes of the two roots are at most \(y\), and none divides
\(h\). A paletted version is allowed but is not needed below.

## 2. A high-rank supply with small integer coefficients

Choose an even \(k=2m\) of polynomial size in \(L\), with
\(k/(\sqrt L\log^2 L)\longrightarrow\infty\), for instance
\(k=2\lceil L^{3/4}\rceil\). Choose any \(k\) books as above.
Write \(\Omega=\{S\subset[k]:|S|=m\}\), \(N=|\Omega|\), and
work with the polynomials
\[
   P_c(X,Y)=\sum_{S\in\Omega}c_S\prod_{i\in S}X_i
                                      \prod_{i\notin S}Y_i .
\]
Let \(\mathcal H\) be the span of the products of \(m\) brackets
\([ij]=X_iY_j-X_jY_i\) over perfect matchings of the \(k\) slots.
It contains \(n=N/(m+1)\) independent such products: choose
\(S\) whose every initial interval contains at least as many
members as nonmembers, and match the \(j\)-th member to the
\(j\)-th nonmember. The leading \(X\)-subset in lexicographic
monomial order is \(S\), so the products are independent.
The count follows from reflection at the first failed prefix.
Only this explicit \(n\)-dimensional span is needed.

Allow any predetermined family \(\mathcal R\) of vectors
\(r=(r_1,\ldots,r_k)\in\{0,\ldots,R\}^k\), \(R\) fixed,
with
\[
                    \log(2|\mathcal R|)=o(k/\sqrt L).
\]
In particular all constant powers through any fixed \(R\)
may be included at once. For each \(p\le y\) put
\(J_p=\{i:p\mid x_iy_i\}\), \(n_p=|J_p|\).
At \(i\in J_p\) the preferred bit is 1 if \(p\mid x_i\)
and 0 if \(p\mid y_i\); write it \(b_{ip}\).
Let \(D=10(\log^2 L+\log(2|\mathcal R|))\).
Delete all \(S\) for which some \(r,p\) with \(n_p>0\) satisfy
\[
  \left|\sum_{i\in J_p}r_i
      \left({\bf1}_{\,{\bf1}_{i\in S}=b_{ip}}-\tfrac12\right)\right|
                     > R\sqrt{D n_p}.                         \tag{1}
\]
The number \(B\) deleted is negligible even relative to \(n\):
independent fair bits have bad probability at most
\(2e^{-2D}\) per test by Hoeffding, and restricting to
the middle layer costs at most \(k+1\) by its binomial mass.
Hence \(B/n\ll (m+1)(k+1)y|\mathcal R|e^{-2D}\), smaller than
every fixed inverse power of \(L\).

There are at least \(n-O(kB)\) linearly independent integer
vectors \(c\) supported on the undeleted coordinates, in the
displayed bracket span, with \(\max |c_S|\le n\).
Indeed take every \(0/1\) combination of the \(n\) products.
There are at most \((2n+1)^B\) possible restrictions to deleted
coordinates. Subtract a fixed member of the largest fibre from
all its members. In the product basis these differences lie
in a translate of the Boolean cube. A subspace of dimension
\(d\) contains at most \(2^d\) such points, by projecting to
\(d\) independent coordinate positions. This proves the rank
claim, with no inversion of an exponentially large integer matrix.

## 3. Exact vanishing of many jets, also for nonconstant powers

For \(r\in\mathcal R\) set
\[
     Z_i(r)=(x_i^{r_i},-(-y_i)^{r_i}).
\]
Both entries are integers, including the pair \((1,-1)\) at
power zero. Their sum is divisible by \(h\). For \(I\subset[k]\)
define
\[
     M_I(c,r)=
      \sum_{\substack{S\in\Omega\\I\subset S}}
             c_S\prod_{i\in S}x_i^{r_i}
                \prod_{i\notin S}[-(-y_i)^{r_i}].
\]
Then for every fixed \(\epsilon>0\) and all sufficiently large
\(T\), **each** of the above small vectors satisfies, simultaneously,
\[
          M_I(c,r)=0 \qquad (r\in\mathcal R,\ |I|\le m-\epsilon k).
                                                               \tag{2}
\]
These are the mixed partials in the \(X_i\), multiplied by the
nonzero input \(X_i\) at the indicated slots. One can also fix
arbitrary membership and nonmembership at the \(I\)-slots by
inclusion-exclusion.

To prove (2), in a bracket-product expansion replace \(Y_i\)
by zero at the \(I\)-slots. This gives exactly \(M_I\).
At least \(m-|I|\) brackets are untouched, each divisible by
\(h\), so \(h^{m-|I|}\mid M_I\). On the other hand each nonzero
monomial in the sum contains at least
\[
  a_p=\max\left(0,\left\lceil
         \tfrac12\sum_{i\in J_p}r_i-R\sqrt{D n_p}\right\rceil\right)
\]
powers of every \(p\), by (1). These powers are coprime to \(h\).
The common divisor \(A=\prod p^{a_p}\) therefore satisfies
\[
 \begin{split}
 \log A
 &\ge \tfrac12\sum_i r_i\log\operatorname{rad}(x_i y_i)
             -R\sqrt D\sum_{p\le y}\sqrt{n_p}\log p\\
 &\ge L\sum_i r_i-o(kL).
 \end{split}
\]
Indeed \(\sum n_p\log p\le2kL\), \(\sum_{p\le y}\log p=O(y)\)
by the elementary Chebyshev estimate, and
\(R\sqrt{D kL y}=o(kL)\) by the chosen scales. The elementary
upper bound is \(|M_I|\le Nn\,T^{\sum r_i}\). The simultaneous
divisibilities exceed this bound by a fixed exponential factor
when \(|I|\le m-\epsilon k\), unless \(M_I=0\).
This proves (2). No assumption on the relative positions of
the \(x_i/h\) was made.

## 4. Why the polynomial has not proved the target

The products of brackets are nonzero *formal* polynomials.
No nonvanishing at the particular input is implied. For example,
with two coinciding points a bracket on those two is already
zero, even when very large divisibility is automatic. At distinct
points a **single** bracket product is nonzero, but it need not
satisfy (1); the short integer combination that enforces (1)
can cancel.

There is also a quantitative limitation to a dimension-only
argument. For each \(r\), the number of linear equations in (2)
is at most \(\sum_{j\le m-\epsilon k}\binom{k}{j}
\le2^k e^{-2\epsilon^2 k}\). Multiplying by
\(|\mathcal R|=\exp(o(k/\sqrt L))\) still gives \(o(n)\).
Counting equations over \(\mathbb Q\) therefore cannot rule out
a high-dimensional common kernel. What is unusual in (2) is the
**simultaneous small integral height** of the vectors, at the
same genuine arithmetic input. A lower bound on the heights of
a sufficiently large independent collection in that kernel, or
a true interpolation estimate at a hot row, is still missing.

[Exact finite replay](../experiments/polylog_friable_bracket_jets.py)
checks the bracket basis, partial evaluations, the coprime
divisibility ledgers and small-coefficient deletion on finite
stocks. It is not a check of the asymptotic energy inequality.
