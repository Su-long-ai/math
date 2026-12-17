# Sharp high moments and a real minor-arc estimate at fixed logarithmic smoothness

17 December 2026 UTC. **Partial theorem at the original smoothness;
the fourth-moment target is still open.** We use the arbitrary-modulus
product theorem of Bourgain. The order above which the estimates are
sharp in the exponent is a fixed but possibly very large number.
The finite replay is not a verification of the analytic input.

Fix \(B>1\), \(\alpha=1-1/B\), and \(2\le y\le C(\log X)^B\).
Let \(S(X,y)=\{1\le n\le X:P^+(n)\le y\}\),
\(F(\theta)=\sum_{n\in S(X,y)}e(n\theta)\), with \(e(t)=e^{2\pi it}\).
Define the real rational-approximation parameter
\[
              Q_X(\theta)=\min_{q\ge1,\ q\in\mathbb Z}
                                (q+X\|q\theta\|).
\]
Here \(\|\,\cdot\,\|\) is distance to the nearest integer.
There is \(c=c(B)>0\) such that, uniformly in real \(\theta\),
\[
                   |F(\theta)|\le X^{\alpha+o(1)}Q_X(\theta)^{-c}.
                                                               \tag{1}
\]
The same pointwise bound holds with coefficients \(f(n)\)
for any multiplicative \(f\) with \(|f(n)|\le1\), uniformly
in \(f\). In particular this includes Dirichlet characters
of arbitrary modulus, prime phases and squarefree masks.
Consequently for every fixed \(p\ge 2/c\),
\[
                   \int_0^1|F|^p\le X^{p\alpha-1+o(1)}.      \tag{2}
\]
For every fixed \(p\ge 4/c\) and arbitrary complex coefficients
on this true stock,
\[
 \left\|\sum_{n\in S(X,y)} f_ne(n\theta)\right\|_{L^p(0,1)}
        \le X^{\alpha/2-1/p+o(1)}\|f\|_2 .                   \tag{3}
\]
All \(X^{o(1)}\) permit \(X^\epsilon\) with constants depending
on \(B,C,p,\epsilon\); \(c\) does not depend on \(\epsilon,C\).
For \(y=(\log X)^B\) both moment exponents are attained up to
\(X^{o(1)}\) by the constant coefficients and the interval
\(|\theta|\le 1/(10X)\).
Taking \(B=3/2\) gives \(\alpha=1/3\), in particular
\(X^{p/3-1+o(1)}\) in (2).
For comparison, [Harper's minor-arc and restriction paper](https://arxiv.org/abs/1408.1662)
states a minor-arc range starting at \((\log X)^3\), and sharp
moments for \(p>2\) at a sufficiently large logarithmic exponent
depending on \(p\). Here the logarithmic exponent is fixed first;
there is no assertion of literature priority or of a sharp
constant.

## 1. Near-sharp even moments of some fixed order

We first prove that for every fixed \(0<\eta<1\) and every
sufficiently large fixed **even** \(r=r(B,\eta)\) (or larger)
one has
\[
                  \int |F|^r\le X^{r\alpha-1+\eta}           \tag{4}
\]
for sufficiently large \(X\). The subsequent proof will need
only one such \(r\) and one \(\eta\). The saving in (1) is not
invoked in the proof of (4).

By positivity of even moments on nonnegative coefficients, for
(4) enlarge the cutoff to \(y=C(\log X)^B\). Keep it frozen.
For the elementary counts and the weighted product lemma use
[the fixed-logarithmic argument, §§1–2](polylog-friable-energy-general-cutoff.md)
and [Bourgain, Theorem 2, p. 351](https://www.numdam.org/item/10.1016/j.crma.2007.01.019.pdf#page=3).
We spell out the uniformity needed. We have
\[
 \Psi(U,y)\le X^{o(1)} U^\alpha,\qquad
 \#\{\text{smooth integers on an AP of }J\text{ indices}\}
               \le X^{o(1)}J^\alpha                         \tag{5}
\]
for the polynomial heights in use (the step need not be a unit).
For the second statement divide out the common gcd; a remaining
root larger than \(J\) has a smooth divisor between \(J\) and
\(yJ\) coprime to the remaining step, which can occur at most
once. Count smaller roots directly. At every fixed polynomial
height, taking distinct top primes gives the matching cardinality
exponent \(\alpha\) for the full enlarged cutoff.

Let \(k\) be the fixed number of factors in Bourgain's theorem
for fibre exponent \(\alpha/2\); take \(\tau=1/(4k)\).
For a macroscopic \(T\), the multiplicity \(\omega\) of
\(k\)-fold products of members of \(S(yT^{1/k},y)\) satisfies
\[
 \omega\ge1\text{ on } S(T,y),\quad \sum\omega=T^{\alpha+o(1)},\qquad
 \left|\sum_n\omega(n)e(an/m)\right|
       \le T^{\alpha+o(1)}m^{-\sigma}                        \tag{6}
\]
for some \(\sigma>0\) depending on \(B\), uniformly for reduced
\(a/m\) with \(T^\rho\le m\le yT^\tau\), any fixed \(\rho>0\).
The product cover uses successive prime factors assigned to
the currently smallest factor. For each \(l\mid m\) the projected
factor probability in any class is \(\le T^{o(1)}l^{-\alpha}\)
by (5), since \(m\) is below the factor height. This is a strict
fibre margin over \(l^{-\alpha/2}\) for all \(l>m^{\epsilon_B}\)
in Bourgain's hypothesis. The independent sampling argument of
the cited §§1–2 therefore applies, with no unit requirement on
the factor stock. The constants \(k,\sigma\) are independent of
the fixed lower power \(\rho\) and of the macroscopic height
exponent; thresholds can depend on them.

### A uniform bound on the number of very high lifts

Put \(\rho=\tau\eta/8\), and fix
\(0<\delta<\min(\rho,\rho\sigma)/4\). Write \(F_T\) for the
unweighted smooth sum at \(T\). For every integer
\(T^\tau\le D\le yT^\tau\), on **every translate** of the
\(D\)-grid the set
\[
                  A_T=\{|F_T|\ge T^{\alpha-\delta}\}
\]
contains at most \(T^{2\rho}\) grid points, for large \(T\).

Indeed, if there were more, greedily keep points with pairwise
reduced difference denominators at least \(T^\rho\).
At most \(\sum_{m\mid D,\ m<T^\rho}m\le T^{\rho+o(1)}\) are
removed per step; hence at least \(J\ge T^{\rho-o(1)}\)
remain. For these \(\theta_j\) use the vectors
\(\sqrt{\omega(n)}e(-n\theta_j)\) and the test vector
\({\bf1}_{S(T,y)}(n)/\sqrt{\omega(n)}\) on the support of
\(\omega\). The maximum absolute row sum of the Gram bounds its
operator norm. By (6) and the squared norm of the test vector,
\[
 J T^{2\alpha-2\delta}\le
         T^{2\alpha+o(1)}(1+J T^{-\rho\sigma}),
\]
which is impossible. This uses only rational *differences*
between lifts. No pointwise domination of the original Fourier
sum by the weighted sum is used.

### Mark at the extremal height

Set \(\beta_r=r\alpha-1+\eta/2\).
Assume (4) fails on a sequence. Maximize
\(E_r(U)/U^{\beta_r}\), \(E_r(U)=\int|F_U|^r\), on integer
heights \(1\le U\le X\); use \(T\) for the maximizer.
Rounding real \(X\) costs at most a bounded factor in this
argument. The ratio is at least \(X^{\eta/2}\) up to such a
factor, so \(T\) is macroscopic by (5) and the trivial uniform
bound on \(|F_U|\). In particular, for \(\beta_r>0\),
\[
                   E_r(T/D)\le E_r(T)D^{-\beta_r}.
\]
Use all smooth \(D\in[T^\tau,yT^\tau]\) and
\(B_D=P_DF_T=F_{T/D}(D\theta)\), with \(P_D\) averaging
the \(D\)-grid. Every smooth root at least \(T^\tau\) has
such a divisor. Since \(r\) is even, every coefficient in the
marked slot pairs nonnegatively with \(|F_T|^{r-2}\overline F_T\)
after integration. Thus
\[
   \sum_D\int |F_T|^{r-2}\overline F_T B_D
                     \ge (1-o(1)) E_r(T).
\]
The omitted small-root contribution is at most
\(T^{\alpha\tau+o(1)}E_r(T)^{1-1/r}=o(E_r(T))\) for large
fixed \(r\). On the complement of \(A_T\) the total absolute
cost is at most
\[
 T^{\alpha\tau+(r-1)(\alpha-\delta)+\alpha(1-\tau)+o(1)}
       =T^{r\alpha-(r-1)\delta+o(1)}=o(E_r(T))
\]
as soon as \((r-1)\delta>1\).
On \(A_T\), the lift bound and \(D\)-periodicity under shifts
by \(1/D\) give
\[
                  \int_{A_T}|B_D|^r
                  \le T^{2\rho}D^{-1} E_r(T/D).
\]
Hölder in the marked pairing, then (5), yield
\[
 \tfrac12 E_r(T)^{1/r}
  \le \sum_D \left(\int_{A_T}|B_D|^r\right)^{1/r}
  \le E_r(T)^{1/r}
       T^{\alpha\tau+[2\rho-\tau(1+\beta_r)]/r+o(1)}
  =E_r(T)^{1/r} T^{-\tau\eta/(4r)+o(1)} .
\]
This contradiction proves (4). In particular, no uniform
bound on the constants as \(\eta\) tends to zero is required.

## 2. Sampling a shorter smooth Fourier sum

Fix \(\eta=\alpha/16\) and an even \(r\ge 10\) for which (4)
holds. We may increase \(r\) once so \(r\alpha>2\).
In the rest of the proof take \(H\) between two fixed positive
powers of \(X\), with \(H\le X\), and retain the frozen cutoff.
For any real \(t\), set \(K=Q_{H^2}(t)\). For any coefficients
\(|w_a|,|v_b|\le1\) on the smooth integers up to \(yH\),
\[
 \left|\sum_{a,b} w_a v_b e(tab)\right|
       \le X^{o(1)} H^{2\alpha}
                       (H^\eta K^{-\alpha})^{1/r}.          \tag{7}
\]
The passage from \(H\) to \(yH\) only costs \(X^{o(1)}\);
the bound (4) applies since \(y\le C'(\log (yH))^B\) for a
constant \(C'\), and the same \(r\) works for each fixed \(C'\).

To see the sampling bound, partition the circle into intervals
of length \(1/M\), \(M=\lceil yH\rceil\). Each such interval
contains \(at\bmod 1\) for at most
\[
                       X^{o(1)}(H/K)^\alpha                 \tag{8}
\]
smooth \(a\le yH\). Indeed choose a reduced
\(b_0/q\) by Dirichlet with \(q\le H,\ t=b_0/q+\lambda,\)
\(|\lambda|\le 1/(qH)\) (an absolute constant here is harmless).
The interval condition permits \(O(1+y)\) residues modulo \(q\)
by \(|a\lambda|\le y/q\). On one such class it permits a union
of \(O(1+y)\) real intervals of length at most
\(\min(yH,1/(M|\lambda|))\), using \(yH\) when \(\lambda=0\).
The corresponding number of indices per progression is at most
\[
  1+\min(yH/q,\ 1/(Mq|\lambda|))\ll
                    1+yH/(q+H^2q|\lambda|)\ll yH/K.
\]
Here \(K\le 2H+O(1)\) by Dirichlet. Apply (5) to get (8).

Let \(G(t')=\sum_b v_b e(bt')\). Even-power positivity after
taking absolute values of coefficients gives
\(\int|G|^r\le H^{r\alpha-1+\eta}X^{o(1)}\) by (4).
Also
\[
                 \sum_I \sup_{t'\in I}|G(t')|^r
                     \ll_r M\int |G|^r .
\]
For each interval use its mean plus total variation. The
variation over the circle is at most
\(2\|G^{r/2}\|_2\|(G^{r/2})'\|_2\), which has the required
bound by Parseval and degree. Consequently
\(\sum_a |G(at)|^r\le X^{o(1)}(H/K)^\alpha H^{r\alpha+\eta}\).
Hölder with the upper count in (5) proves (7).

## 3. Moving to the real denominator scale

Write \(Q=Q_X(\theta)\), so \(1\le Q\le 2\sqrt X+O(1)\).
For now assume \(Q\ge X^\kappa\) for an arbitrary fixed
\(\kappa>0\). Choose
\[
        H=\min(Q^2,X^{1/2}Q^{-1/20}),\qquad Z=X/H^2 .
\]
Thus \(H\) is macroscopic and \(Z\ge Q^{1/10}\).
Let \(a_0/q\) attain \(Q=q+X|q\theta-a_0|\); it is reduced
since a common factor would decrease the objective.

For \(ZQ^{-1/10}\le z\le Z\) with \((z,q)\le Q^{1/10}\),
\[
                          Q_{H^2}(z\theta)\ge Q^{1/2}.       \tag{9}
\]
When \(H=X^{1/2}Q^{-1/20}\), directly
\(Q_X(\theta)\le Z Q_{H^2}(z\theta)\), by using the integer
\(zj\) for every candidate \(j\) in the right-hand minimum.
In the other case \(H=Q^2\). If \(j+H^2|jz\theta-l|<Q^{1/2}\)
for integers \(j\ge1,l\), then
\[
          |jz a_0-lq|
             \le jz Q/X+q Q^{1/2}/H^2<1.
\]
It follows that \(q\mid jz\) and \(j\ge q/(z,q)\).
Moreover \(jz a_0=lq\) makes the error term exactly
\(H^2|jz\theta-l|=(j/q)(z/Z)(Q-q)\).
Adding \(j\) gives at least \(Q^{-1/5}Q\), a contradiction.

## 4. Exact factorization and proof of (1)

The roots \(n\le XQ^{-1/20}\) cost at most
\(X^{\alpha+o(1)}Q^{-\alpha/20}\).
For every remaining smooth \(n\), sort its prime factors in
nondecreasing order, with multiplicity. Let \(a\) be the first
prefix reaching \(H\), \(ab\) the first prefix reaching
\(H^2\), and \(n=abz\). The thresholds are crossed separately
since \(H>y\) and \(n>H^2\) for large \(X\).
Then
\[
 H\le a\le yH,\quad H/y\le b\le yH,\quad
                ZQ^{-1/10}\le z\le Z.
\]
The lower bound on \(z\) uses \(ab\le yH^2\) and
\(y<Q^{1/20}\) for large \(X\). The roots with \((z,q)>Q^{1/10}\)
cost at most
\[
  X^{o(1)}H^{2\alpha}
    \sum_{\substack{d\mid q,\ d>Q^{1/10}\\d\le Z}}
                    (Z/d)^\alpha
                \le X^{\alpha+o(1)}Q^{-\alpha/10}
\]
by (5) and the ordinary divisor bound; a divisor of a smooth
\(z\) is itself smooth.

For each remaining \(z\) and the two final primes \(p\) of \(a\)
and \(p'\) of \(b\), the conditions are precisely:
\(a\) has largest prime \(p\), \(a/p<H\le a\);
\(b\) has largest prime \(p'\), all its primes at least \(p\);
all primes of \(z\) are at least \(p'\); and
\[
             H^2\le ab<p'H^2,\qquad XQ^{-1/20}<abz\le X.
\]
The last two intervals are the only coupling. Equal primes
at the cuts cause no multiplicity, since the first crossing
is unique. For fixed \(a\), admissible \(b\)'s form an interval
of **indices** in the increasing list of smooth \(b\)'s satisfying
the individual conditions. Its indicator on that list of
length \(M_0\) has a finite Fourier expansion in the index:
the coefficient at \(j\bmod M_0\) has modulus at most
\(O(1/(1+\min(j,M_0-j)))\), independently of \(a\), by the
geometric series. The empty list contributes nothing.
Absorb each normalized coefficient into \(w_a\) and the pure
index phase into \(v_b\). Thus (7) applies with just
\(O(\log(2M_0))\) loss. There is no replacement of the original
sum by a larger complex sum.

By (9), \(H^\eta K^{-\alpha}\le Q^{2\eta-\alpha/2}
=Q^{-3\alpha/8}\). Summing (7) over at most \(y^2\) boundary
choices and the \(\le Z^\alpha X^{o(1)}\) genuine \(z\)'s,
and including the two exceptional counts above, proves (1)
with, for instance, \(c=\alpha/(4r)\).
For \(Q<X^\kappa\) use (5) at cost \(X^{c\kappa+o(1)}\).
As \(\kappa\) is arbitrary and \(c\) is independent of it,
this proves the stated \(X^{o(1)}\) version uniformly.
It does not assert a log-free bound when \(Q\) is subpolynomial.

The sorted proof also gives the asserted multiplicative
extension. At fixed \(z,p,p'\) in the two-factor sum, only
\(p,p'\) can divide more than one of \(a,b,z\), by the
ordering of their prime factors. Freeze the exponents of
these at most two primes in \(a,b\); there are
\(O((1+\log X)^4)\) choices. Strip the two primes from all
three factors. The stripped factors are pairwise coprime,
so \(f(abz)\) splits into a fixed number of modulus at most
one times a function of \(a\) times a function of \(b\),
each bounded by one. The same interval argument and (7)
apply; this needs multiplicativity only at coprime
arguments. The initial use of (4) in (7) was solely the
unweighted bound, valid by even-power coefficient domination.

## 5. Full-circle high moments, arbitrary weights, and the gap to four

For \(R\ge1\), the set \(Q_X\le R\) has measure
\(O(\min(1,R^2/X))\), by summing \(\|q\theta\|\le R/X\)
over \(q\le R\). Summing dyadically in (1) proves (2).
For the Fourier extension operator from \(\ell^2(S(X,y))\),
the product with its adjoint is convolution by \(F\).
Young's inequality \(L^{p'}*L^{p/2}\to L^p\), where
\(1/p+1/p'=1\), and (2) at \(p/2\) give (3).

There is a useful additional cost for a true character
average. Put \(F_{f\chi}(\theta)=\sum_{n\in S(X,y)}
f(n)\chi(n)e(n\theta)\) with \(f\) as above. For each
fixed integer \(s\ge1\), every modulus \(D\le X^s\) and
every \(p\ge 2s+2/c\),
\[
 \mathbb E_{\chi\bmod D}\int |F_{f\chi}|^p
          \le X^{p\alpha-1+o(1)} D^{-\alpha}.                \tag{10}
\]
Indeed, at each angle average the \(2s\)-th power over all
characters. Orthogonality keeps unit products equal modulo
\(D\). The first product has at most \(X^{s\alpha+o(1)}\)
choices, and the second lies in one true progression of
length \(\ll X^s/D\). Its smooth choices are bounded by (5),
with divisor-many allocations per product. Thus the average
is at most \(X^{2s\alpha+o(1)}D^{-\alpha}\). Multiply by
the uniform pointwise estimate (1) to power \(p-2s\), then
integrate the rational-approximation factor as above.
In particular the left side of (10) can be summed over
**all smooth \(D\le X^s\)** at total cost
\(X^{p\alpha-1+o(1)}\) by the Rankin Euler product.
This is a statement at large \(p\), not a transfer of
character cancellation at the fourth moment.

Interpolating (2) with Parseval at \(B=3/2\) yields only
\[
            \int|F|^4\le X^{1-4/(3(p-2))+o(1)}
\]
for the available large \(p\). A value \(p<22/3\) in that
interpolation would suffice, but the present construction
does not reach it. In particular (1) does not establish the
requested fourth moment.

[Finite regression](../experiments/polylog_friable_high_restriction.py)
checks marked-root positivity, grid integrals, the exact sorted
factorization, interval Fourier costs, the complexity transfer,
and the sampling inequalities on small inputs.
