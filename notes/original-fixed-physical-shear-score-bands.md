# Fixed physical shears and a tilted score-frequency test

**Proved arithmetic projection and conditional Fourier obstruction.**
These results concern the critical near-sixth low-fold model, not
arbitrary \(n^{5+\delta}\) excess. All reads below are of *actual
integer scores*. The concentration of the section phases required in
the last section is **not supplied**.

Use the assumptions of the [all-grid theorem](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md).
Write \(L=n^{o(1)}\), \(Y=2f(X)\), \(M=n^{2+o(1)}\). Fix integers
\(k=h+r\), \(h\ge r\ge 1\), and \(1\le j\le r\). Work in a prime dyad
\(P\in[Q,2Q]\), \(Q\asymp M^{1/k}\). Fix \(\Omega\asymp Q^{3k-r}\)
and \(H\asymp Q^r\) *before* selecting \(P\), with \(H\) large enough
to separate all the actual \(u(s)=\lfloor s/\Omega\rfloor\) for
\(s\in Y\cup f(X)\) modulo \(H\). Set
\[
 G(P)=(P-\lambda)^h,\quad B(P)=P^j G(P),\qquad
 \lambda\in\mathbb Z\setminus\{0\}\ \text{fixed}.
\]
In particular \((P,G(P))=1\) for large \(P\). A preselected shear
coefficient \(c\) may depend on the instance and the dyad, but not
on the selected prime. We allow a fixed integer \(c\), including zero,
or a preselected nonzero integer of absolute value \(Q^{o(1)}\).

## 1. Typical sheared projections

For \(A=Y\), and also for
\[
       A=(Y-Y)\cap[-C_1\Omega Q^j,C_1\Omega Q^j]
\]
with any fixed \(C_1>0\), define the signed physical shear reading
\[
      \pi_P(s)=s-cG(P)u(s)\pmod{B(P)} .
\]
Then in both cases
\[
                  |\pi_P(A)|=Q^{h+j+o(1)}                                \tag{1}
\]
on a density-one set of primes in the dyad, in the fixed-loss sense
of [polynomial projection](../checkpoints/original-polynomially-sampled-physical-projection.md).
The same proof applies to typical integers. For the short \(A\), its
size is \(Q^{h+j+o(1)}\) by the all-grid bounds: the real width has
normalized raw length \(Q^{h+j}\), a fixed power larger than \(n\).
Both lifted sets \(\mathcal A=\{(s,u(s)):s\in A\}\) have subpower
doubling and bounded signed folds of size at most \(L|\mathcal A|\).
This follows from the all-grid bound on the relevant expanded real
windows for short \(A\), the low-fold hypothesis for \(Y\), and the
bounded integer floor carries at each fixed fold.

First, for typical actual integers \(w\asymp Q\), the set
\[
                \big\{(s\bmod |w|^h,\ u(s)\bmod |w|^j):s\in A\big\}
\]
has cardinality \(Q^{h+j+o(1)}\). Before reducing \(u\), fixing both
labels makes score differences belong to a fixed short window
\(\lvert s-s'\rvert\le \Omega\) and to \(w^h\mathbb Z\).
For \(Z=(Y-Y)\cap[-C_2\Omega,C_2\Omega]\), or the corresponding fixed
larger signed fold when \(A\subset Y-Y\), the all-grid bound gives
\(|Z|\le LQ^h\) and bounds \(2Z\) by \(LQ^h\). More precisely
\(|2Z|\le L|Z|\) whenever \(|Z|=Q^{h+o(1)}\). If on a subsequence
\(|Z|=Q^{b+o(1)}\) with \(b<h\), the same relative doubling follows
by translating an occupied half-window \(Z'\subset Z\) of size at
least \(|Z|/O(1)\) and applying the all-grid window cap at the
actual scale if saturated. Alternatively, and without a saturation
assumption, enlarge the fixed window slightly: when \(h>r\) the
all-grid lower bound gives \(Q^{h-o(1)}\); when \(h=r\), inflate its
width to a fixed \(Q^\epsilon\Omega\), use that lower bound and
integer power projection with loss \(O(\epsilon)\), and then let
\(\epsilon\downarrow0\). The largest-fibre argument thus gives
\(|Z\cap w^h\mathbb Z|\le L\) in the fixed-loss sense, also at \(h=r\).
So the uncollapsed pair of labels has \(Q^{k-o(1)}\) images for \(Y\)
and \(Q^{h+j-o(1)}\) for short \(A\). Reducing the top label loses
at most \(Q^{r-j+o(1)}\) in the first case and \(L\) in the second.
The argument is unchanged for \(w\) varying in any fixed positive
fraction of the dyad scale; then discard the smaller steps by
density.

Suppose (1) fails with a fixed exponent loss on a positive
proportion. Take a long arithmetic progression \(p_s=v+ws\) of
bad parameters, with \(w=Q^{1+o(1)}\) a typical step for the preceding
joint projection and with \((v-\lambda,w),(v,w)\le Q^\epsilon\).
This is exactly the relative Szemerédi and second-moment
step-selection argument in the polynomial projection theorem:
the extra gcd removes only \(O(Q^{2-\epsilon+o(1)})\) lifted
(origin, step) pairs. For an all-prime progression \((v,w)=1\)
automatically. Take \(N_0\) coefficient positions and the same
\(N_0+O(1)\) terms as in physical interpolation.

Use coefficient pairs \((s,u(s))\in\mathcal A\), one representative
per good-step joint class, after dropping the subpower gcd losses
below. Suppose the sheared readings of two families of pair
polynomials coincide. If \(V,W\) denote the two difference
polynomials, then
\[
       p_s^j G(p_s)\mid V(s)-cG(p_s)W(s)
                       \quad(1\le s\le N_0+O(1)).                        \tag{2}
\]
Write \(g_0=(v-\lambda,w)\) and
\(G_0(T)=((v-\lambda+wT)/g_0)^h\). First \(G(p_s)\mid V(s)\),
so the physical divisibility lemma gives \(V=G_0 J\) exactly
over \(\mathbb Z[T]\), with \(J\) of controlled polynomial height.
Now \(p_s^j\mid J(s)-cg_0^h W(s)\), so the same lemma for \(T^j\)
gives divisibility of \(J-cg_0^hW\) by the \(j\)-th power of the
primitive part of \(v+wT\). At the highest differing *pair index*
\(t\), the coefficient \(V_t\), if nonzero, is a multiple of
\((w/g_0)^h\). Since \(\deg J\le t-h<t\), the coefficient \(W_t\),
if nonzero, must be divisible by \(|w|^j\) after losing only the
content of \(v+wT\) and \((c g_0^h,w^j)\). Both losses are
\(Q^{O(\epsilon)+o(1)}\). This contradicts distinct coefficient
representatives in the reduced joint projection. It does not
require either polynomial to have the same degree as the other.
The zero-shear case follows directly from polynomial projection.

Therefore the \(N_0+O(1)\) readings inject the coefficient arrays.
Each reading belongs to the projection of a fixed fold of
\(\mathcal A\) under the homomorphism \((s,u)\mapsto s-cG(p_s)u\)
modulo \(B(p_s)\), with at most \(L|\pi_{p_s}(A)|\) possibilities by
the largest-fibre estimate. Taking \(N_0\) sufficiently large and
then \(\epsilon\) sufficiently small contradicts the prescribed
fixed exponent loss. This proves (1). In particular each translated
fibre on short \(A\) costs at most \(L\), using projection
representatives and its small doubling. The extrapolation does
not make a separate choice of \(c\) for each prime.

## 2. A joint tilted fourth moment

Let \(\Xi=H\Omega\), \(T\asymp Q^{r-j}\) with fixed comparison
constants and \(T\ge1\), and let \(w_x\) be arbitrary fixed weights
of modulus at most one. We may retain one side of the real inflection
point of \(f\) throughout, losing at most a factor two and finitely
many roots. This excludes the one exceptional constant in the
integer pair-score divisor bound: after depressing the cubic
\(f(x)+f(y)-2f(\xi)\) factors by the sum of the two shifted roots,
and on one strict side that sum cannot vanish. The remaining
critical sum has only \(O_f(1)\) integer representations.

Use the *same actual* finite and real score readings:
\[
 F_w(\alpha,\nu,\tau)=
 \sum_x w_x\,e\left(
    \frac{\alpha(f(x)-cG(P)u(f(x)))}{P^j}
    +\frac{\nu f(x)}{G(P)}
    +\frac{\tau f(x)}{\Xi}\right).
\]
On typical primes,
\[
 \boxed{\quad
  \sum_{\alpha\bmod P^j}\sum_{\nu\bmod G(P)}
          \sum_{|\tau|\le T}|F_w(\alpha,\nu,\tau)|^4\ \ll L n^4 .
 \quad}                                                                   \tag{3}
\]
Majorize the \(\tau\) sum with twice a Fejér kernel of order \(2T+2\).
Expansion and \((P,G(P))=1\) leave only pairs of actual two-root
scores \(z,y\) whose *sums of sheared individual scores* agree
modulo \(B(P)\). Passing from the two individual floors to the
floor of the pair score introduces one bounded carry on either
side. Thus \(\pi_P(y)\) lies in \(O(1)\) fixed translated classes
depending on the first pair and the carries. In a fixed real
window of length \(O(\Xi/T)\), this gives at most \(L\) actual
values of \(y\): difference from one representative in the
window has size \(O(\Omega Q^j)\), and the carry of differencing
\(u\) costs only another fixed number of labels in the short
fibre of (1). Such \(y\) have \(L\) actual root-pair
representations by the integer divisor bound on the chosen side.

The score differences are \(O(\Xi)\). Around each of the constantly
many multiples of \(\Xi\), a window of radius \(U\Xi/T\) is
covered by \(O(1+U)\) base windows; the Fejér kernel on its
dyadic ring is \(O(T/(1+U^2))\). Summing this convergent series
costs \(O(T)\) per first root pair, including the central window.
The total is \(L B(P)n^2T \ll Ln^4\), as claimed. This proof does
not replace a physical band by a digital or periodic zero-mode
assertion. With \(c=0\) it is the un-tilted mixed physical band
bound; the one-prime tilted bound is the extra application of (1).

## 3. Falsifiable score-Fourier condition

In the *fixed-real-scale* chart, put
\[
  \mathcal W_Y=\{(s\bmod P^j,\ s\bmod G(P),\ u(s)\bmod H):s\in Y\}.
\]
The finite/real projection onto \(\mathbb Z/G(P)\times\mathbb Z/H\)
is nearly full by the same short-window fibre estimate, and fixed
folds of \(\mathcal W_Y\) have small size by the floor carry rule.
The [full-domain section construction](../checkpoints/original-adjacent-moduli-and-common-field-stencils.md#3-full-domain-sections-one-small-carry-all-full-stencils-at-once)
uses only the direct-product block projections and hence also
works for these actual cyclic blocks. An anchored translate
\(f(x)+f(x_0)\in Y\) shows that each single-root lift lies in one of
two fixed translates of this set, depending on an integer floor
carry. Retaining a common section residual and the anchored
carry leaves \(X'\) of size \(n/L\). It gives, for every \(\alpha\),
\[
      e_{P^j}(\alpha f(x))
       =c_\alpha\,A_\alpha(f(x)\bmod G(P))\,C_\alpha(u(f(x))),
                  \qquad x\in X',                                        \tag{4}
\]
where \(A_\alpha,C_\alpha\) are pointwise unit-modulus on their
domains, and \(|c_\alpha|=1\).

For a preselected real band center \(\theta_0\), suppose that for
\(P^{\gamma-o(1)}\) distinct \(\alpha\), the cyclic Fourier
\(\ell^1\) norm of \(A_\alpha\) is at most \(P^\eta\) and the
top factor after removing the common shear can be expressed on
the actual top labels in the form
\[
 C_\alpha(u)e_{P^j}(\alpha cG(P)u)e(-\theta_0 u)
       = \sum_{|\tau|\le T}a_{\alpha,\tau} e(\tau u/H)
                            +O(L^{-1}_{\mathrm{err}}),
 \qquad \sum_\tau |a_{\alpha,\tau}|\le P^{\eta'} .
\]
Here the uniform error is \(o(1)\). Use the chosen sign of \(c\)
with (3) reversed if necessary; the shear theorem holds with
both signs. Since \(\lvert u(s)-s/\Omega\rvert\le1\), changing the
bounded frequency band to \(e(\tau s/\Xi)\) costs
\(O(P^{\eta'} T/H)=O(P^{\eta'-j+o(1)})\). The common factor
\(e(\theta_0 u)\) is one fixed weight, with no restriction on
the center's size. Provided this error tends to zero, (4)
therefore forces one of the frequencies in (3) for each such
\(\alpha\) to have size \(\gg n/(L P^{\eta+\eta'})\).
Consequently the condition is impossible when
\(\gamma>4(\eta+\eta')\). In particular there is no counting loss
for an \(\alpha\)-dependent finite frequency or an arbitrary
number of modes inside the permitted top band.

Neither (4) nor small additive defect of the isolated sections
is known to give this Fourier condition. Arbitrary fast or
\(\alpha\)-dependent centers are not covered, nor arbitrary
prime-adaptive shear coefficients. The full Nyquist top band
without a matching shear has exactly the extra capacity
\(P^j\) already from the true integer zero-defect contribution.
