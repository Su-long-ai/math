# A single weighted equality law with private marks of every admissible order

17 December 2026 UTC. **Necessary conditions at a counterexample, not
an exclusion of one.** The argument does not pass through a Fourier
amplitude level. Its outputs include *individual* lower bounds on
genuinely coprime nonzero-gap masses for a large collection of
labels, an almost exact one-prime comparison and simultaneous
factorial-moment bounds. All use the same probability law on actual
integer equalities.

## 1. The finite norm and the real equality law

Fix \(16/9<q<2\), write \(q'=q/(q-1)\), and put
\[
  \delta=2/q-1>0,\qquad \gamma=4/q'-1=3-4/q.
\]
On a finite nonempty stock \(S\) of positive integers, let
\[
  K=\max_{\|a\|_q=1}\mathcal E(a),\qquad
  \mathcal E(a)=\int_0^1\left|\sum_{x\in S}a_x e(x\theta)\right|^4d\theta .
\]
Here \(e(t)=\exp(2\pi i t)\). The maximum exists and is attained
by a nonnegative real \(a\), by expanding the fourth power.
Use such a maximizer, put \(\mu(x)=a_x^q\) and give each word
\[
               x-y=z-w
\]
probability \(a_xa_ya_za_w/K\). Denote this law by \(\mathbb P\).
Then all four marginals are **exactly** \(\mu\).
Indeed, writing \(r(h)=\sum_{x-y=h}a_xa_y\), differentiation
of the polynomial at the constrained maximum gives
\[
          G(x):=\sum_y a_y r(x-y)=K a_x^{q-1}.
                                                               \tag{1}
\]
The multiplier follows by summing against \(a_x\); the derivative
of the constraint exists at zero as well. The equation and
interchanges of slots prove the marginal assertion.
Hölder on the four Fourier sums gives the simultaneous bound
\[
 \left|\mathbb E\prod_{i=1}^4 f_i(X_i)\right|
                    \le\prod_i\|f_i\|_{L^q(\mu)}.             \tag{2}
\]
For complex functions conjugate the corresponding inputs before
forming the Fourier sums.

The following **common parameter** pays for both root atoms and
zero gaps:
\[
   b=K^{-1/\gamma},\quad
   \|\mu\|_\infty\le b,\qquad
   \frac{M_U M_V}{K}\le b\,\mu(U)\mu(V),\qquad
                  M_U=\sum_{x\in U}a_x^2.                     \tag{3}
\]
In fact, with \(u=\max a_x\), one has \(M_S\le u^{2-q}\).
Cauchy in (1) gives \(K^2 u^{2q-2}\le M_S K\), so
\(K u^{3q-4}\le1\) and \(u^q\le b\). Now
\(M_U\le b^\delta\mu(U)\) and \(2\delta+\gamma=1\).
This proof requires no uniformity of the maximizing coefficients.

## 2. A pointwise transfer with all three other roots units

Let \(D>1\), let \(A\) be **any** subset of the roots divisible
by \(D\), and set \(B=\{n\in S:(n,D)=1\}\). Define
\[
\begin{split}
 p&=\mu(A),\qquad C=\mathbb P(x\in A,\ y,z,w\in B),\\
 r_U(h)&=\sum_{x-y=h,\ x,y\in U}a_xa_y,\\
 Z&=K^{-1}\sum_{h\ne0,\ D\mid h}r_A(h)r_B(h),\\
 W&=K^{-1}\sum_{h\ne0,\ D\mid h}r_B(h)^2,\qquad
 J=K^{-1}\sum_{h\ne0}r_A(h)^2 .
\end{split}
\]
In particular \(W\) is the probability that all four roots
are units at \(D\), and the **same nonzero difference**
is a multiple of \(D\). The exact ledger is
\[
  \boxed{\quad C\le p,\qquad
     C^2\le Z+bp,\qquad
     Z^2\le W J,\qquad J\le p^{4/q}.\quad}                    \tag{4}
\]
Indeed group the word \(x-y=z-w\) as \(x-z=y-w\) to pair
the mixed difference \(A-B\) with \(B-B\).
Cauchy bounds the squared unnormalized count by
\[
     \mathcal E(a{\bf1}_B)
        \sum_{x-y=x'-y',\,x,x'\in A,\,y,y'\in B}
                         a_xa_ya_{x'}a_{y'}
       =\mathcal E(a{\bf1}_B)(K Z+M_A M_B).
\]
The difference \(x-x'=y-y'\) is automatically divisible by \(D\);
(3) pays its diagonal. A second Cauchy **on nonzero differences**
and the defining norm give the rest. One also has the exact
nonnegative cubic test
\[
 C=\frac1K\sum_{x\in A}a_x G_B(x),\qquad
 G_B(x)=\sum_{y\in B}a_y r_B(x-y),\qquad
 \frac{C^{q'}}{p^{q'-1}}\le
       \sum_{x\in A}(G_B(x)/K)^{q'}\le p \quad(p>0).            \tag{5}
\]
Use Hölder and \(0\le G_B\le G\) in (1).

For **every prime** \(l\), with \(A=\{x:l\mid x\}\), one has
\[
             C\ge p-3p^{2/q}.                                 \tag{6}
\]
The event lost from the first marginal has one more slot in
\(A\), so (2) and a union bound apply. Thus whenever \(p=o(1)\)
and \(p/b\to\infty\), individually
\[
    Z\ge(1-o(1))p^2,\qquad W\ge(1-o(1))p^{4/q'},\qquad
              \sum_{x\in A}(G_B(x)/K)^{q'}=(1-o(1))p.
\]
Here and below these are genuine, variationally weighted counts.
They are not assertions for an arbitrary choice of smooth weights.

## 3. Why the norm must be large if the target fails

Now set \(L=\log X\), \(y=L^{3/2}\), and take \(S\) to be **all
squarefree** \(y\)-smooth numbers up to \(X\). If the target
fails for every fixed power saving, a sequence has even dyadic
energy at least \(X^{3/4-o(1)}\). On this sequence
\[
                   K\ge X^{3/4-4/(3q)-o(1)}.                   \tag{7}
\]
Indeed, one may enlarge the original nonnegative stock to all
smooth numbers up to \(X\) in the fourth moment. Write every
root uniquely as \(z^2 n\) with \(n\) squarefree. The fourth-norm
triangle and the common \(K\) show this larger fourth norm is
at most
\[
      K^{1/4}X^{1/(3q)+o(1)}
                \sum_{z\ \mathrm{smooth}}z^{-2/(3q)}
       \le K^{1/4}X^{1/(3q)+o(1)}.
\]
The elementary uniform bound \(\Psi(U,y)\le U^{1/3}X^{o(1)}\)
comes from the Euler product at \(1/3\) (the sum of \(p^{-1/3}\)
up to \(y\) is \(O(L/\log L)\)); \(2/(3q)>1/3\).
Choose **any** fixed
\[
             0<\kappa<3/4-4/(3q),\qquad a_*=\kappa/\gamma.
\]
Thus \(b\le X^{-a_*}\). In particular \(a_*\) can be taken
arbitrarily close to \(1/12\) from below by taking \(q\) close
enough to two. The choice of parameters is fixed before the
large-height limit.

## 4. One private selection, all orders up to the atom threshold

Fix \(0<\rho<\sigma<2a_*\), \(k=\lfloor\sigma L/\log L\rfloor\).
There is a fixed \(\xi>0\) and a selection \(I(x)\) of **exactly**
\(k\) distinct prime divisors for each root except a set of
\(\mu\)-mass \(O(X^{-c})\), with \(c>0\) fixed. Put \(I(x)=\varnothing\)
on the exception. Each selected prime is rare, in the precise sense
\[
                   p_l:=\mu\{x:l\mid x\}\le L^{-\xi}.
\]
To see this, every integer up to \(X\) has at most
\((1+o(1))L/\log L\) distinct prime factors by the factorial
bound. Hence \(\sum_l p_l\le(1+o(1))L/\log L\) and the
nonrare palette has size at most \(L^{1+\xi}\) for large \(X\).
Products of at most \((1+o(1))L/\log L\) distinct nonrare
primes admit at most \(X^{\xi+o(1)}\) choices by the binomial
bound. Fewer than \(k\) distinct rare primes give at most
\(X^{\sigma/2+o(1)}\) choices from the palette of size
\(\le L^{3/2}\). Squarefreeness and (3) suffice after fixing
\(0<\xi<a_*-\sigma/2\). Take, for example, the first \(k\)
rare divisors in increasing order when possible.

For each \(1\le r\le\rho L/\log L\), let \(D\) run over products
of \(r\) distinct rare primes; use the notation of Section 2 with
\[
 A_D=\{x:\text{all primes of }D\text{ lie in } I(x)\},
 \quad B_D=\{n:(n,D)=1\}\cap S,\quad p_D=\mu(A_D).
\]
Write \(H=\binom{k}{r}\). There is a good collection
\(\mathcal G_r\) for which
\[
\begin{split}
 &\sum_{D\in\mathcal G_r}p_D\ge H\exp(-o(r)),\\
 &p_D\ge X^{-a_*+c_1},\qquad
 C_D\ge e^{-o(r)}p_D,\quad
 Z_D\ge e^{-o(r)}p_D^2,\quad W_D\ge e^{-o(r)}p_D^{4/q'}
                                     \quad(D\in\mathcal G_r).
                                                               \tag{8}
\end{split}
\]
Here \(c_1>0\) is fixed, and every \(o(r)\) is bounded in
magnitude by a common \(o(1)\,r\), uniformly throughout the
range. In particular any **fixed** order gives \(1-o(1)\) in
place of the exponential factors. There is no change of
maximizer, stock, equality law, or selection \(I\) with \(r\).

For the proof, on a random word count selected primes at \(x\)
that also divide one of the other three roots. By (2) their
expected number is at most
\[
        3\sum_{l\ {\rm rare}}p_l^{2/q}
               \ll k L^{-\xi\delta}.
\]
Taking \(\eta=L^{-\xi\delta/2}\), outside probability \(O(\eta)\)
the selected root is nonexceptional and has at most \(\eta k\)
repeated selections. On each such word at least
\(\binom{k-\lfloor\eta k\rfloor}{r}\ge H\exp(-O(\eta r))\)
choices of \(D\) leave all three other roots units. Consequently
\[
          \sum_D C_D\ge H e^{-C_0\eta r},\qquad
          \sum_D p_D\le H .
\]
Restrict to \(C_D\ge e^{-\sqrt\eta r}p_D\). Since \(C_D\le p_D\),
the retained \(p_D\)-sum divided by \(H\) is at least
\[
  \frac{e^{-C_0\eta r}-e^{-\sqrt\eta r}}{1-e^{-\sqrt\eta r}}
       \ge (1-C_0\sqrt\eta)e^{-C_0\eta r}
\]
by concavity of \(1-e^{-t}\). The total number \(R\) of possible
labels satisfies
\[
    R/H\le (C\sqrt L\log L)^r\le X^{\rho/2+o(1)}
\]
by comparing the binomials using \(k-r\gg L/\log L\). Discard
\(p_D<X^{-a_*+c_1}\) with \(0<c_1<a_*-\rho/2\). This loses
at most \(H X^{-c_2}\) for a fixed \(c_2>0\). The remaining
labels have \(bp_D=o(C_D^2)\) uniformly, so (4) finishes (8).

## 5. Consequences for actual unit-prime tails

On the same word let \(J_0=0\) if \(x=y\); otherwise let \(J_0\)
count the rare prime divisors of \(|x-y|\) dividing **none**
of \(xyzw\). Then, simultaneously in the indicated range,
\[
 \boxed{\displaystyle
  \mathbb E\binom{J_0}{r}
       =\sum_D W_D
       \ \ge\ H (C\sqrt L\log L)^{-\gamma r}e^{-o(r)} .
       }                                                       \tag{9}
\]
The identity is literal counting. For the inequality use (8) and
\(\sum_{\mathcal G_r}p_D^{1+\gamma}
   \ge R^{-\gamma}(\sum_{\mathcal G_r}p_D)^{1+\gamma}\).
For fixed \(r\) the right hand side is at least
\(L^{r(2/q-1/2)-o(1)}\); the first-order exponent tends to
\(5/8\) as \(q\) decreases to \(16/9\). For
\(r=\lfloor\rho L/\log L\rfloor\) it implies
\[
             \mathbb P(J_0\ge r)\ge X^{-\gamma\rho/2-o(1)}
\]
because the largest possible binomial on the left is \(X^{o(1)}\).

These conclusions complement the
[one-level macro argument](polylog-friable-energy-macro-fibre-gram.md)
and [top-prime contraction](polylog-friable-energy-top-prime-log-contraction.md).
The order here counts **distinct real primes**, not the logarithmic
height of their product. An independent upper beating (9) at any one
admissible order for the maximizing law would suffice. The divisor
bound alone still permits \(J_0\) of order \(L/\log L\), and an
unweighted root-pair bound is not the required upper.

[Exact finite checks](../experiments/polylog_friable_variational_marks.mjs)
test the mixed difference decoding, the diagonal, the true mark
intersections and the factorial-moment identity; they do not
verify the asymptotic target.
