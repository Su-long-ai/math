# Terminal modular readings and balanced deep rows

**Proved under the minimal-joint and raw hypotheses alone.**
Let the \(n\) distinct integers \(X\) have height
\(n^{2+o(1)}\) or less, assume \(|s_0 X|\ge n^{2-o(1)}\)
for one fixed order and
\(|tV(X)-tV(X)|\le n^{6+o(1)}\) for every fixed \(t\),
where \(V(x)=(x,x^2,x^3)\).
No growth bound on \(f(X)\) alone is required.

* [Any fixed list of prime scales](../notes/original-unequal-jet-kernels.md):
  product \(Q=n^{\beta+o(1)},\ 0<\beta<1\).
  The stock of genuine triple differences in a typical row,
  divisible by \(Q^2\), has exponent \((6-7\beta)_+\)
  at every fixed order at least six. Up to \(6/7\) the full
  row stock has exponent \(6(1-\beta)\). The
  [mixed genuine-row theorem](../notes/original-mixed-row-transversality.md)
  and the **three-coordinate** base charts at \(4/5\)
  now work with no score assumption for tests fixed before
  the primes. One prime on its own is included.
* [Moving-plane and line estimates](../notes/original-deep-row-balance.md):
  for any prescribed loss choose a sufficiently fine fixed
  list of scales. Below \(6/7\) the deep stock is balanced
  in all rational directions up to that loss.
* The \(6/7\) reading from
  [the older true-jet model](original-jet-critical-rows.md)
  now works without the extra low-fold score assumption.
  See the exact and weighted forms below.

## 1. One residue determines all three true readings

At \(\beta=6/7\) write
\[
      Y=\{(x-r)/Q:x\in X_r\},\quad m=|Y|=n^{1/7+o(1)}.
\]
Then \(|y|\le m^{8+o(1)}\), \(Q=m^{6+o(1)}\).
For every fixed \(t\), the stock of true triple differences
of \(t\)-words on \(Y\) whose raw difference vanishes modulo
\(Q\) has size \(m^{o(1)}\). Indeed the condition in original
coordinates is divisibility of the entire triple by \(Q^2\).
Changing coordinates between \(Y\) and the original row on
equal-length differences is an invertible triangular map over
the rationals. Thus for every prescribed raw sum modulo \(Q\)
there are at most \(m^{o(1)}\) different triples, by subtraction.
In particular
\[
                      |6Y\bmod Q|\ge m^{6-o(1)}
\]
by [weighted Vinogradov](https://arxiv.org/pdf/1708.01220)
and Cauchy.

For arbitrary complex weights \(w_y\), even before any thinning,
\[
       \frac1Q\sum_{b\bmod Q}
           \left|\sum_{y\in Y} w_y e(by/Q)\right|^{2k}
              \le m^{o(1)}\left(\sum_{y\in Y}|w_y|^2\right)^k
                    \quad(1\le k\le6).                               \tag{1}
\]
By orthogonality take the absolute weights on each allowed
triple difference; Cauchy bounds its contribution by the zero
triple count. Apply Theorem 1.1 of the cited paper to the first
three monomials on a polynomial-height interval, translating
if necessary, and interpolate between order one and six.
This allows any additional common real phase inside the weights.
No extra real-angle saving follows from (1) alone.

A fixed number of **fresh** primes \(q\asymp m^6\) can also
be required at the same time as \(Q\). Indeed at any fixed
order there are only \(m^{6+o(1)}\) possible triple differences.
Each nonzero raw coordinate admits only boundedly many such
prime divisors by height, so a typical fresh prime has only
\(m^{o(1)}\) defects. The raw-zero triples already satisfy
the original \(Q\) test. This also gives (1) for each fresh
prime individually.

On one subset of \(Y\) of size \(m^{1-o(1)}\), equality of
any two equal-length short sums modulo **any one** of these
moduli, including \(Q\), is equivalent to equality of all
three true integer moment sums. Choose a subpower prime
avoiding the gcd of each nonzero triple defect in this finite
union, then take one largest residue colour of \(Y\) there.
Each nonzero gcd forbids \(O(\log m)\) primes; a sufficiently
slow diagonal allows the word length to grow. In particular,
reduction modulo each one is injective on the retained roots.
The six-sum lower persists by weighted Vinogradov. This is
not a claim of independent frequencies at distinct primes.

## 2. Balance of the deep inventory at a fresh power

Fix \(0<\beta<6/7\) and a precision \(\epsilon>0\).
Take a sufficiently fine fixed list as in the moving-plane
proof, and set \(a=6-7\beta\). Write \(A=A_{Q,r}(6)\)
for the true deep differences divided by \(Q^2\).
The set has cardinality \(n^{a+o(1)}\) and subpower doubling
since \(A+A\subset A_{Q,r}(12)\).
For a typical fresh prime \(p\) at any fixed positive power
scale with \(p^h=n^{\lambda+o(1)}\), \(h\) a fixed positive
integer, one has
\[
                 |A\bmod p^h|\ge n^{\min(a,3\lambda)-\epsilon}.
\]
In fact a rational quotient by a \(j\)-space sees at least
\(n^{a-ja/3-10\eta-o(1)}\) points for \(j=1,2\) by the
moving line and plane bounds at mesh \(\eta\).
Apply [the three-dimensional profile](../notes/original-three-prime-powers.md);
each term has exponent at least
\(\min(a,3\lambda)-10\eta-o(1)\).
In particular at \(4/5\), the fresh power of size
\(m^{2/3+o(1)}\), now \(m=n^{1/5+o(1)}\), gives
\(m^{2-\epsilon}\) distinct deep triples with appropriate slack.
This answers the deep-plane question for suitably chosen
product moduli, not for every coarse list.

## 3. Full raw residues force a large convex hull and the exact defect lattice

Use either the \(6/7\) endpoint above with height exponent
\(H=8\), or the \(4/5\) row with \(H=6\) and \(m=n^{1/5+o(1)}\).
In the latter case the mixed theorem with the fixed raw test
gives \(|6Y|\ge m^{6-o(1)}\) and subpower triple ambiguity
at each fixed raw sum, just as above. In both cases
\(|D_t(Y)|\le m^{6+o(1)}\) at every fixed order, and
\(|y|\le m^{H+o(1)}\). One may also use the thinned sets of
full exponent from §1.

Let \(P\) be a fresh product of independent primes with fixed
positive exponents summing to \(6-\tau,\ 0<\tau<6\).
Require each exponent to exceed \(H-6\); in particular at
\(H=8\) one can use a single prime when \(0<\tau<4\), and
at \(H=6\) any such fixed list works. Put
\[
           J_t=\{z\in D_t(Y):P\mid z_1\},\qquad
           \Lambda=\langle D_1(Y)\rangle_{\mathbb Z}.
\]
Then for typical choices, simultaneously,
\[
 \begin{split}
        (6Y-6Y)\bmod P&=\mathbb Z/P\mathbb Z,\\
        |J_t|&=m^{\tau+o(1)}\quad(t\ge6\text{ fixed}),\\
        D_6(Y)&\subset\operatorname{conv}(J_{18}),\\
        \langle J_{18}\rangle_{\mathbb Z}
                      &=\{z\in\Lambda:P\mid z_1\}.                    \tag{2}
 \end{split}
\]
Thus even these few defects cannot lie in a proper rational
subspace. The lattice on the right has index exactly \(P\)
in \(\Lambda\).

For the first assertion set \(S=6Y\).
For any nonempty divisor pattern of the product with denominator
scale \(D\), reduce the fractions in the nonzero Fourier sum to
lowest terms. For that pattern the expected contribution to
\[
       \frac1{|S|^2}\sum_{b=1}^{P-1}
             \left|\sum_{x\in S} e(bx/P)\right|^2
\]
is at most
\[
         m^{o(1)}\frac{m^H+D^2}{D\,|S|}.
\]
Indeed a fixed eligible denominator from those prime factors has
probability at most \(m^{o(1)}/D\); distinct reduced fractions
on that scale have separation \(\gg D^{-2}\) on the circle.
Apply [Montgomery–Vaughan, Theorem 1](https://personal.science.psu.edu/rcv4/personal/Publications/large_sieve.pdf)
to the indicator of the true sums on an interval of length
\(m^{H+o(1)}\). Each of the fixed number of bounds saves a
power by the exponent restrictions. With high probability
the displayed nonzero sum is less than one, so Fourier inversion
for the difference counts gives every residue.
For the second assertion use the prime-divisor count for
nonzero raw values of \(D_t(Y)\) and the raw-zero cap for
the upper. For the lower, partition the \(m^{6-o(1)}\)
distinct six-sum triples by raw residue and subtract within
one largest part.

Finally select representatives \(\sigma(u)\in D_6(Y)\) of
every raw residue, taking \(\sigma(0)=0\). For \(z\in D_6(Y)\)
every one of
\[
                 z+\sigma(u)-\sigma(u+z_1)\in J_{18}
\]
is a true defect. Their average over \(u\) is \(z\), giving
the convex-hull assertion. Modulo the lattice generated by
\(J_{18}\), the representative map is additive, by applying
the same relation to \(z=\sigma(v)\). Moreover each
\(z\in D_1(Y)\) equals the class of \(\sigma(z_1)\) in
that quotient. These vectors generate \(\Lambda\), and the
raw residue of each representative is its own class in
\(\mathbb Z/P\mathbb Z\). This proves the lattice identity
and index. The span is three-dimensional by the Vandermonde
determinant on any four distinct roots.

## 4. Boundary

Neither the endpoint nor (2) excludes sparse sets with all
these properties. The prime names and all modes of typicality
refer to actual sampling, not to exceptional labels demanded
by an adversary. Even equality of short sums at several fresh
primes on the same subset does not turn individual bounds
into multiplicative savings.

**Next falsifiable test.** At \(H=6\) take several distinct
prime tests on the same true alphabet. The generating sets
in (2) have very few elements, large convex hulls, and an
exactly prescribed lattice. Can all the normalized defects
remain simultaneously balanced on every intermediate scale,
with their true lifts coming from the same roots? Mere
full span is necessary, not a contradiction. The unrestricted
scalar eighth moment is still **open**.

[Finite checks](../experiments/original_deep_row_balance.py)