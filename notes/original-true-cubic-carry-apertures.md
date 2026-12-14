# Short cube-factor aliases of the original positive ledger

**Proved.** This concerns the unrestricted input on a comparable
shell, with no small-doubling or joint-growth assumption. In contrast
to a [long arbitrary comb](../checkpoints/original-physical-combs.md)
we can take a **power of a sublinear prime**, in particular a cube;
the first digit of its numerator can take polynomially many genuine
values even when the **real offset** must stay in any prescribed
short interval. The shifts in that interval need not be identical.
This is not the missing upper on the scalar moment.

## 1. One positive measure, any fixed depth

Let \(\nu\) be a probability on the circle and
\(a_z=\int e(z\theta)\,d\nu(\theta)\), with
\(e(x)=\exp(2\pi i x)\). Let \(n\) be the asymptotic parameter,
\(Q,B\ge1\) of at most polynomial size with \(Q\to\infty\).
Fix integers \(a\ge2,\ 1\le r<a\), and put
\[
 D=2^r,\quad
 R=\sum_{0<|z|\le 2^{r+a}BQ^a}|a_z|,\qquad
 S=\sum_{Q\le q\le 2Q}\ \sum_{1\le m\le B}|a_{mq^a}|.
\]
The outer sum is over **integers**. With changing subpower
losses \(L=n^{o(1)}\),
\[
 \boxed{\quad
  \frac{S}{Q}\ \le\
  L\left(\frac{B^{D-1}(R+B Q^r)}{Q^{r+1}}\right)^{1/D}.
 \quad}                                                        \tag{1}
\]
In particular no density of any special tuples of primes is needed.

**Proof.** For integers \(v_i\), the Gram inequality
\[
 \Big(\sum_i |a_{v_i}|\Big)^2\le
              \sum_{i,j}|a_{v_i-v_j}|
\]
follows by putting unit phases in front of the characters to align
their integrals and applying Cauchy. For fixed \(m\) start with
\(N_0=\sum_{q\sim Q}|a_{m q^a}|\), where the same closed dyad is
used throughout. At step \(t\), sum the absolute coefficients at
\[
          m\Delta_{h_1}\cdots\Delta_{h_t}x^a,
 \qquad \Delta_h P(x)=P(x+h)-P(x)
\]
over all integer steps and bases \(x\) for which all \(2^t\)
corners are in the dyad; call this \(N_t\). For each fixed
\((t-1)\)-tuple of steps, the pairs of valid bases correspond
exactly to the new step and base, including step zero. Gram then
Cauchy over the old step tuples give
\[
 N_t\gg_a N_{t-1}^2/Q^{t-1},
 \qquad N_r\gg_a N_0^{D}/Q^{D-r-1}.
\]
There are \(O_a(Q^r)\) zero terms for each \(m\). Indeed the
difference is the product of the steps times the average of the
\(r\)-th derivative on their continuous box. All corners and hence
the entire argument are positive. For a nonzero frequency \(z\),
\(m h_1\cdots h_r\mid z\) in the integers, by polynomial
differencing. There are at most \(L\) signed divisor choices
**including the choice of \(m\)**. For each, a polynomial of
degree \(a-r\ge1\) with nonzero leading coefficient fixes the base
up to \(a-r\) choices. All frequencies are in the displayed range.
Thus \(\sum_m N_r\le L(R+B Q^r)\); Hölder in \(m\) proves (1).

For \(a=3,r=2\) the nonzero reading is just
\(3mhk(2x+h+k)\). For \(r=1\) one gets the complementary bound
\(L(BR/Q^2+B^2/Q)^{1/2}\). The diagonal \(BQ^r\) in (1) is
**not** charged as a nonzero divisor.

## 2. True marked octets, uniformly before picking the signs

Let \(X\) be \(n\) integers on a dyadic shell \(|x|\asymp M\),
\(M=n^{C+o(1)}\) of polynomial height. Take the fixed integer cubic
\(f\) of degree three. Write
\[
 F(\theta)=\sum_{x\in X} e(\theta f(x)),\quad G=|F|^4,\quad
 C_4(u)=\widehat G(u),\quad T_j=\int |F|^j,\quad
 T=T_8=n^{5+\delta+o(1)},\quad 0<\delta\le1.
\]
One may pass to a subsequence to state the moment exponent;
the usual dyadic decomposition suffices for testing a power excess.
In particular \(T_4\le Ln^2\): the nonzero differences of two
cubic readings have only subpower multiplicity by factoring the
raw difference, then solving a quadratic. Zero differences cost
\(O(n)\) pairs. This also gives \(T\le Ln^6\).

In an actual ordered octet let \(u,v\) be the two signed
two-against-two score differences. Use \(P=p=1\) without a mark;
alternatively first fix a typical **old** prime \(p\asymp P\)
with \(P=n^{1+o(1)}\) and mark \(p\mid u\). The nonnegative
majorant in angle is
\[
 A_p(\theta)=G(\theta)\frac1p\sum_{i\bmod p}G(\theta+i/p),
 \qquad c_z=\widehat A_p(z)=\sum_{p\mid u} C_4(u)C_4(z-u).
\]
For the chosen prime
\[
  T/p\le c_0\le LT/P,\qquad \sum_{p\mid u} C_4(u)\le L n^4/P.
\]
Indeed \(c_0=p^{-1}\sum_i H(i/p)\), where
\(H(d)=\int G(\theta)G(\theta+d)\,d\theta\). For the uppers
average the nonzero \(u\)'s over primes by divisibility and add
\(T_4^2\) and \(T_4\), respectively, for \(u=0\).
The derivative on either half shell has magnitude \(\gg_f M^2\)
for large \(n\). Fixing three roots in the second quartet gives,
for each \(W>0\),
\[
 \sum_{|z|\le W} c_z\le
       L(n^7/P)(1+W/M^2),\qquad
 \sum_{|z|\le W} C_4(z)\le L n^3(1+W/M^2).                         \tag{2}
\]

Put \(Q=n^\beta,\ 0<\beta\le1,\ B=n^\eta\), and
\(\lambda=(a\beta+\eta-2C)_+\). Assume
\[
 \boxed{\quad D\eta<\beta,\qquad
      2-\delta+\lambda+(D-1)\eta < (r+1)\beta .\quad}              \tag{3}
\]
Applying (1) to \(A_p/c_0\) and \(G/T_4\), both probability
densities, uses \(R\le L n^{2-\delta+\lambda}\) and
\(R\le L n^{1+\lambda}\) respectively. There is \(\xi>0\)
such that for almost every prime \(q\asymp Q\), conditionally
on the selected \(p\), both
\[
 \sum_{1\le m\le B} c_{m q^a}\le n^{-\xi}T/P,\qquad
 \sum_{1\le m\le B} C_4(m q^a)\le n^{-\xi}T_4 .                    \tag{4}
\]
This follows by Markov on the whole dyad; the logarithmic cost
of restricting to primes is harmless. The good bank can always
include the unmarked assertion as well. Here and below all such
statements also hold for almost all integers \(q\) where
primality is not needed. No step replaces the original score
difference by a digit model.

Fix a nonnegative smooth compactly supported function \(\psi\)
on \((-1,1)\) of mass one, positive and bounded below on
\([-1/2,1/2]\). Put
\(\psi_{w,t}(u)=w^{-1}\psi((u-t)/w)\). For a periodic function \(A\)
define the actual translated average
\[
 {\cal C}_{q,w,t} A=
   \frac1{q^a}\sum_{k\bmod q^a}\int_{\mathbb R}
     \psi_{w,t}(u) A\!\left(\frac{k+u}{q^a}\right)\,du.
\]
For **any** octet-dependent weights \(|W_\omega|\le1\), possibly
chosen after \(p,q,w,t\) but fixed across this average, put
\(A_W(\theta)=\sum_{\omega:p\mid u_\omega}
 W_\omega e(\theta(u_\omega+v_\omega))\). For every real \(t\)
and every \(w\ge n^{-\eta'}\) with fixed \(0<\eta'<\eta\),
\[
 \boxed{\quad {\cal C}_{q,w,t} A_W=
 \sum_{\omega:p\mid u_\omega,\ u_\omega+v_\omega=0} W_\omega
                   +O(n^{-\xi'}T/P).\quad}                         \tag{5}
\]
Here \(\xi'>0\) can be smaller. Indeed the multiplier at \(z\)
vanishes unless \(q^a\mid z\); for \(z=m q^a\) it is
\(e(mt)\widehat\psi(-wm)\). Its tail beyond \(B\) costs less
than every negative power by smoothness and the polynomial
total weight. Both signs of the remaining nonzero coefficients
are bounded by (4). This is a total-variation estimate on the
individual records, not an assertion about one nonprincipal
term. In particular the weight \(e(d u_\omega)\) keeps exactly
the real displacement \(d\) and has central value
\(p^{-1}\sum_i H(d+i/p)\ge H(d)/p\).
The same argument gives \({\cal C}_{q,w,t}G=(1+O(n^{-\xi'}))T_4\)
and allows any translated \(G\).

## 3. Every aperture, many different numerator prefixes

Suppose \(H(d)\ge T/L\), including \(d=0\). For each
\(1\le j<a\), the number of different **residues \(k\bmod q^j\)**
for which some lift \(k\bmod q^a\) and some \(|u-t|<w\) give
\[
 \theta=(k+u)/q^a,\qquad
        \min(|F(\theta)|,|F(\theta+d)|)
                        \ge n^{(3+\delta)/4-o(1)}
\]
is at least
\[
           \boxed{\qquad n^{(j+1)\beta-2+\delta-\lambda-o(1)}.\qquad}     \tag{6}
\]
The exponent may be uninformative if nonpositive.
This is simultaneous in the admissible \(d,t,w\). Different
prefixes may use different \(u\)'s in the very same interval.
The representatives of \(u\) are on the real line, so no
numerator convention at the endpoints of the circle is needed.

For the proof use (5) without a mark on
\(G(\theta)G(\theta+d)\). Its average is \(H(d)+o(H(d))\).
Points with one of the two amplitudes below
\(c(H(d)/T_4)^{1/4}\) cost at most
\((2+o(1))c^4 H(d)\) by the single-factor formulas above. Take
a small fixed \(c>0\). For any given prefix \(k_0\bmod q^j\)
and either factor \(G(\theta+s)\), its contribution to the
**normalized** comb is bounded by
\[
 q^{-j}\left(T_4+
 \sum_{\substack{0<|z|\le q^a B\\ q^{a-j}\mid z}} C_4(z)\right)
       + O(n^{-100})\ \le\ L n^{3+\lambda}Q^{-j-1}.               \tag{7}
\]
In fact after summing the lifts the Fourier weight is
\(\widehat\psi(-wz/q^a)\) times a unit phase. The cutoff for
\(z/q^{a-j}\) is \(q^j B\), **not** \(B\). For the last
inequality enlarge the range to \((2Q)^a B\), use (2), and
average over \(q\) using the divisors of each nonzero \(z\).
This is a further typical condition independent of all translations.
Use \(Q\le n\) for the zero term. Now bound the other factor
by \(n^4\), giving (6). For a dyadic part on which the **smaller**
amplitude has size \(n^{1-\tau+o(1)}\), the contribution per prefix
instead costs \(n^{7-4\tau+\lambda+o(1)}Q^{-j-1}\).

For example at \(M=n^{2+o(1)}\) take \(a=3,r=2\) and
\(1-\delta/2<\beta\le1\); any
\(\eta<\min(\beta/4,(3\beta-2+\delta)/3)\) works.
The first digit then has **positive** exponent \(2\beta-2+\delta\).
At \(a=4,r=3\) the same strict lower condition and \(\beta<1\)
allow sufficiently small \(\eta>0\); the three-digit prefix
reaches \(4\beta-2+\delta\). None of these estimates requires
the earlier score low-fold hypothesis or a tapering to amplitude
\(n^{1-o(1)}\).

See the [actual row and fine-resolution consequences](../checkpoints/original-true-cubic-carry-apertures.md)
and the [finite tests](../experiments/original_true_cubic_carry_apertures.py).
