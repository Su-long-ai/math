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
Let \(Z\) be the corresponding fixed signed score fold
intersected with \([-C_2\Omega,C_2\Omega]\). If \(h>r\), the
all-grid upper and lower bounds give \(|Z|=Q^{h+o(1)}\) and
\(|2Z|\le L|Z|\). Optimal integer power projection and the
largest-fibre inequality then give \(|Z\cap w^h\mathbb Z|\le L\).
At \(h=r\), apply the same argument to a larger fixed window of
width \(Q^\epsilon\Omega\), where the all-grid lower bound is
available. This costs at most \(Q^{O(\epsilon)+o(1)}\) in the
fibre, and letting \(\epsilon\downarrow0\) gives the stated
subpower bound in the fixed-loss sense. No lower bound at the
exact raw scale \(n\) is needed.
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
 C_\alpha(u)e_{P^j}(-\alpha cG(P)u)e(-\theta_0 u)
       = \sum_{|\tau|\le T}a_{\alpha,\tau} e(\tau u/H)
                            +o(1),
 \qquad \sum_\tau |a_{\alpha,\tau}|\le P^{\eta'} .
\]
The error is uniform on the retained actual labels. Since \(\lvert u(s)-s/\Omega\rvert\le1\), changing the
bounded frequency band to \(e(\tau s/\Xi)\) costs
\(O(P^{\eta'} T/H)=O(P^{\eta'-j+o(1)})\). The common factor
\(e(\theta_0 u)\) is one fixed weight, with no restriction on
the center's size. Provided this error tends to zero, (4)
therefore forces one of the frequencies in (3) at first label
\(-\alpha\) for each such \(\alpha\) to have size \(\gg n/(L P^{\eta+\eta'})\).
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

## 4. Finite score Wiener supply by positive defect averaging

There is no need to assume small **finite** score Wiener norm if
one has the uniform top-band hypothesis with \(\eta'\) small
for all the nonzero test characters. This does not automatically
localize the top factor.

Write the finite section in additive form as
\(\phi:\mathbb Z/G(P)\to\mathbb Z/P^j\), so that
\(A_\alpha(v)=e_{P^j}(\alpha\phi(v))\), and take
\(\delta(v,z)=\phi(v+z)-\phi(v)-\phi(z)\).
The same defect menu of size \(L\) applies to all \(v,z\) and
all \(\alpha\). Replace the finite phase by its cyclic
autocorrelation
\[
 K_\alpha(v)=\mathbb E_z A_\alpha(v+z)\overline{A_\alpha(z)}
       =A_\alpha(v)\mathbb E_z e_{P^j}(\alpha\delta(v,z)).
\]
Its Fourier coefficients are the nonnegative numbers
\(\lvert\widehat A_\alpha(\nu)\rvert^2\); its Wiener norm is
exactly one. For at least one defect value \(b\), the average
over \(x\in X'\) and \(z\) of
\(1_{\delta(f(x)\bmod G(P),z)=b}\) is at least \(1/L\).
Multiply (4) by the correction from \(K_\alpha\), demodulate
by \(c_\alpha e_{P^j}(\alpha b)\), cancel its target left-hand
phase, sum over \(x\), and *then* average over \(\alpha\). By
orthogonality the resulting mean is real and at least
\(|X'|/L\). Every summand is bounded in absolute value by
\(|X'|\), and the single zero test character contributes only
\(|X'|/P^j\) to the mean. Thus \(P^{j-o(1)}\) nonzero
\(\alpha\) have a correlation of magnitude at least \(n/L\)
using \(K_\alpha\) in place of \(A_\alpha\). The band argument
only needs that correlation, not pointwise equality, and so
now works for a top Wiener bound \(P^{\eta'}\) with
\(4\eta'<j\).

One may likewise replace the top phase by a cyclic
autocorrelation and apply the same argument with the *sum*
of the two finite defect menus. This gives top Wiener norm
one on the whole cyclic band, not on the shorter required
physical band. A character of the top cyclic domain is
unchanged by autocorrelation, so this distinction is
essential. If the top-band hypothesis holds only on an
arbitrary subset of the test characters, the positive
averaging does not imply that this subset contains the
correlations just obtained.

## 5. Two real scales exclude large arbitrary top periods

A second obstruction dispenses with the short-band assumption when
the scalar top sections are periodic on the actual paired score
labels. Use two fixed widths
\(\Omega_1,\Omega_2\asymp Q^{3k-r}\) with
\(\Omega_1/\Omega_2=\sqrt2\); real widths are allowed in the floor
definition. Use the same finite block \(G(P)\) and the same cyclic
target \(P^j\). Obtain (4) simultaneously in both charts by keeping
the modal joint section carry. In additive notation write their
finite scalar sections as \(\phi_i\), and their top scalar
sections as \(\vartheta_i\), \(i=1,2\). Retain the same one-sided
large root set \(X'\).

Suppose that on every **actual paired score label**
\(u_i(z)\), \(z\in Y'=2f(X')\), there are arbitrary maps
\(F_i:\mathbb Z/m\to\mathbb Z/P^j\) with one common positive
integer period \(m\) and errors in fixed subpower-size menus:
\[
    \vartheta_i(u_i(z))\in F_i(u_i(z)\bmod m)+E_i,\qquad |E_i|\le L.
                                                                            \tag{5}
\]
The maps, errors, and period may all depend on \(P\). No
polynomial or affine hypothesis is imposed. Then a fixed
power strip
\[
                         m\le Q^{(r+j)/2-\epsilon}                          \tag{6}
\]
is impossible. In particular, when \(j=r\), even arbitrary
periodicity on all but one of the \(r\) top digits is ruled out.
A fit only on the original single-root labels, with no
statement on their actual pair labels, is not the assumption.

For this proof put \(u=u_1(z)\). We have
\(u_2(z)=\lfloor\sqrt2\,u\rfloor+b\) with \(b\) in a fixed
bounded integer set. For each \(a=u\bmod m\), write \(u=a+mv\).
Then
\[
 \lfloor\sqrt2\,u\rfloor\bmod m
       =\big\lfloor m\{\sqrt2\,v+\sqrt2\,a/m\}\big\rfloor .
\]
The allowed \(v\)'s lie in an interval of length \(O(Q^r/m)\).
The elementary bound
\(\|l\sqrt2\|\gg 1/|l|\) for nonzero integers \(l\)
follows by rationalizing \(l\sqrt2-a'\) for the nearest integer
\(a'\). Thus at most \(O(1+Q^r/m^2)\) inputs \(u\) give any
specified pair of residues \((u_1(z),u_2(z))\bmod m\);
the possible values of \(b\) cost only an absolute factor.

Add the two root identities in each chart; their finite and
top additive defects and the single integer floor carry only
cost fixed menus. At one fixed finite label \(v=z\bmod G(P)\),
subtract the chart identities. The actual pair of residues
\((a,b)\) must satisfy \(F_1(a)-F_2(b)\in d(v)+E\), with one
common \(|E|\le L\). On the other hand there are at least
\(Q^k/L\) distinct actual pairs \((v,u_1(z))\) over \(Y'\):
\(|Y'|\ge n^2/L\) by the true pair divisor bound, and the
fixed-window projection at scale \(\Omega_1\) bounds the
fibre by \(L\).

Let \(J=\max(1,m^2/Q^r)\), and call an output of \(F_1\)
popular if its fibre contains at least \(m/(J L^{C})\)
residues. Take \(L\) to dominate all fixed losses above
and \(C\) a sufficiently large absolute constant. There
are at most \(J L^C\) popular outputs. For a fixed \(v,b\),
the number of admissible \(a\)'s with a nonpopular
output is at most \(L m/(J L^C)\).
Multiplying by \(O(Q^h)\) finite labels, \(m\) choices of
\(b\), and the spacing cap \(O(1+Q^r/m^2)\), gives
\(O(Q^k/L^{C-1})\) nonpopular \((v,u)\)'s. Therefore at
least \(Q^k/L\) distinct actual pair scores have
\(\vartheta_1(u_1(z))\) belonging to a set of cardinality
\(J L^{O(1)}\). Each such score comes from at least one
true ordered pair. On every one of those pairs, the sum
of the two *root* top phase labels
\[
                 b=\vartheta_1(u_1(f(x)))+\vartheta_1(u_1(f(y)))
\]
lies in a common menu of size \(J L^{O(1)}\), by the
top additive defect and integer carry. This step uses
(5) only at paired scores.

Group those actual ordered pairs by \(b\). Within each group,
keep a modal finite additive defect; the groups remain
disjoint and retain total size \(\ge n^2/L\). Write \(N_b\)
for their sizes and
\[
              P_b(\theta)=\sum_{(x,y)\ {\rm in\ group}\ b}
                                      e(\theta(f(x)+f(y))).
\]
Within each group the cyclic target phase of the pair score
equals the finite section phase of \(z\bmod G(P)\) times one
fixed character-dependent constant. Apply the positive
autocorrelation argument of §4 to this true pair stock. It
gives \(P^{j-o(1)}\) different \(\alpha\), for each nonempty
group, with \(|P_b(-\alpha/P^j+\nu/G(P))|\ge N_b/L\) for some
\(\nu\). Yet
\[
         \sum_b\sum_{\alpha,\nu}
              |P_b(-\alpha/P^j+\nu/G(P))|^2\ll L n^4 .
\]
Indeed orthogonality counts only pairs of true ordered pairs
from the *same* disjoint group with equal score residue; it
is bounded by the unweighted CRT fourth bank (3) at \(c=0\),
\(\tau=0\). It follows that
\(P^{j-o(1)}\sum_b N_b^2\ll L n^4\).
Cauchy and the total retained pair stock require
\(J L^{O(1)}\ge P^{j-o(1)}\), which (6) contradicts.

This is an obstruction to short periodic scalar completions on
two genuine real scales. Nothing here supplies (5) for the
actual top sections; arbitrary small additive defect alone is
not a periodicity hypothesis.

### Root-only periodic fits transfer to the paired-score condition

In §5 it suffices to have the fit on the **genuine single-root**
top labels, with the top section's additive defect controlled on
its whole cyclic domain as above. No divisibility of \(H\) by
\(m\) is needed.

Retain the usual same-sign high shell \(|x|\ge M/L\), losing only
a subpower factor by the common-pitch low-shell bound. For a
fixed top label at a width \(\Omega_i\), the derivative bound
implies that its two raw roots differ by at most
\(L\Omega_i/M^2\le LQ^{k-r}\). The all-grid square bound and
Cauchy give at most \(LQ^{k-r}\) such ordered pairs across all
top labels, including diagonals, because \(Q^{k-r}\ge n/L\).
Thus the true root top-label set has at least \(Q^r/L\)
distinct labels, a subpower density in the physical interval
of length \(O(H)\).

If the root-only fit holds, choose a most populated residue
modulo \(m\), followed by a modal actual value of the section
\(\vartheta_i\) in its error menu. It gives at least
\(H/(mL)\) actual top integers in one residue class on which
\(\vartheta_i\) is constant. Subtract an anchor from these
integers. They now are multiples of \(m\) and the section
takes only \(L\) values on them, by its additive defect.
After division by \(m\) this is a subpower-dense subset of
an interval of length \(O(H/m)\). Cover the interval of
all physically relevant differences divided by \(m\) by
\(L\) translates of this subset (sample random shifts in a
fixed larger interval and use the union bound). Multiplying
back, the additive defect shows that \(\vartheta_i\) takes
only \(L\) values on all physically relevant multiples of
\(m\). The evaluation is always modulo the actual cyclic
group \(H\), even though the interval covering and the
period labels are taken on integer representatives.

For any actual paired-score top integer \(u\), write
\(u=a+mk\) with \(0\le a<m\). The previous conclusion
and one more additive defect show
\(\vartheta_i(u)\in\vartheta_i(a)+E_i'\) for one
common menu of size \(L\). This is (5), with an
arbitrary new periodic lookup function. In particular the
transfer does not assume that the original lookup function
on root labels was itself approximately additive.

## 6. A limit on short-shift contraction for the genuine section

The canonical finite-translate construction of the top section
in §3 has a stronger restriction than a general small-defect
map. Fix an exponent \(0<\theta\le j\) and \(U=Q^{\theta+o(1)}\)
in a fixed width range. On a typical prime, on **any** interval
of \(U\) consecutive top labels, including an adaptively chosen
center or a cyclically wrapped interval, the low component
\(\vartheta\) of this genuine section takes at least \(U/L\)
distinct values. The same is true after subtracting any
prechosen shear \(cG(P)u\bmod P^j\) on the physical interval.
There is no claim for a prime-adaptive shear.

Indeed the missing-top-axis difference set has zero finite
component. Each of its points has a genuine representative
\(d=s_1-s_2\in Y-Y\) with \(G(P)\mid d\), low component
\(d\bmod P^j\), and top component \(u(d)\bmod H\) up to
one bounded floor carry. The section chooses each label from
one of \(L\) fixed translates of this difference set. Color
by that translate, the floor carry, and the cyclic wrap;
the latter has only a bounded number of possibilities because
the true \(d\)'s have bounded physical height relative to
\(H\Omega\). Within one color distinct top labels have
distinct true \(d\)'s, and differences of their representatives
in the interval have real magnitude \(O(\Omega U)\).

If two such representatives have the same proposed low
read, their difference belongs to a zero or boundedly
translated fibre at \(P^j G(P)\) of
\[
                Z_U=(2Y-2Y)\cap[-C\Omega U,C\Omega U].
\]
For the sheared read use the corresponding shear fibre of
\(Z_U\); subtracting floors changes the shear by only a
bounded number of fixed translates. The short all-grid
estimate gives size and low doubling at scale \(Q^{h+\theta}\)
because the normalized raw length is \(Q^{h+\theta}>n\).
Ordinary polynomial projection, or the proof of §1 applied
to this short host, is optimal and bounds each translated
fibre by \(L\). In the latter application, the good-step
joint labels do not need \(Q^{h+j}\) points: there are
\(Q^{h+\theta}\) points, each real top fibre costs \(L\),
and reducing the top word modulo the step's \(j\)-th power
loses only \(L\) when \(\theta\le j\). Interpolation injects
those representatives as before.

This gives the stated small fibre cap for the top section
itself. In particular merely shrinking the number of
\(\vartheta(v)-cG(P)v\) values on a short shift interval
cannot supply the Fourier gain for these canonical genuine
sections. This does not exclude a different positive
correlation test or genuine cancellation on the zero-defect
bank.
