# True modal triangles and bounded-fibre exclusion on an entropy macro

**Proved local receivers.** No full product of original addresses is assumed.
No macro with the quantitative leakage needed at a prescribed original
moment amplitude is supplied here, and the unrestricted cubic eighth
moment remains open.

We use the notation and estimate (11) of the
[common-mode macro checkpoint](https://github.com/Su-long-ai/math/blob/5455e29269b3dd318ecf8de3f710af6955285d16/checkpoints/original-variable-entropy-macros-and-direct-sum-lift.md#5-adjacent-carry-obstruction-and-common-cyclic-fourier-mode).
The reference tested below uniformizes a **single** macro conditional on
each original context; it does not uniformize the entire address box.

Write \(K=PQ\) for the physical stride beyond this macro, \(L>1\) for
its (dyadic) active length, \(\alpha\) for its true lower context
including the inactive label, and \(t\) for the active label. Conditional
on an eligible \((\alpha,t)\), write \(W\) for the actual integer suffix
above \(K\), so that
\[
 X=\ell_\alpha+(K/L)t+KW,\qquad
 G_\alpha(t;\theta)=e(\theta t/L)\,m_{\alpha,t}(\theta),
 \quad m_{\alpha,t}(\theta)=\mathbb E[e(\theta W)\mid\alpha,t].
\]
Use \(\mathcal Q\) for the law of the genuine contexts \(\alpha\) with
uniform conditional \(t\); give unused reference labels an arbitrary
normalized suffix law. Let \(\mathcal P\) be the actual joint context
and active law. The mean relative entropy costs \(O(D_i)\), whence
\(\|\mathcal P-\mathcal Q\|_{\rm TV}\ll\sqrt{\delta}\) and the Hellinger
comparison (8) in the macro checkpoint, where \(\delta=\iota_i+D_i\).
At every real \(\theta\), put \(E=E(\theta)=\mathbb E_{\mathcal Q}|G|^2\).
Choose a maximizing shared mode \(j=j(\theta)\) and use the normalized
coefficient \(c_\alpha=\widehat G_\alpha(j;\theta)\). Equation (11) gives
\[
 \|G-c_\alpha e(jt/L)\|_{2,\mathcal Q}^{\,2}
          =E-e_j\ll\delta/E .                                      \tag{1}
\]
Indeed \(\sum_\ell e_\ell^2\le (\max_\ell e_\ell)E\). The claim is
interpreted trivially at \(E=0\). The model has modulus at most one and
squared norm at most \(E\). When \(E^2\gg\delta\) the shared mode is unique.

## 1. Actual three-suffix signal supplies additive mode triangles

Condition on one **actual** \((\alpha,t)\), and draw three independent
copies \(X_1,X_2,X_3\) in that true fibre. Define
\[
 C(\xi,\eta)=\mathbb E_{\mathcal P}
    \mathbb E[e(\xi(X_1-X_3)+\eta(X_2-X_3))\mid\alpha,t].
                                                                    \tag{2}
\]
Thus \(C\) is a positive probability characteristic function of genuine
two-coordinate physical differences, and \(C(0,0)=1\). The twist cancels
in the expression for (2) as the true mean of
\[
 G_\alpha(t;K\xi)G_\alpha(t;K\eta)
                  \overline{G_\alpha(t;K(\xi+\eta))}.
\]
The reference mean differs by \(O(\sqrt\delta)\). If
\(|C(\xi,\eta)|\ge\rho\) and \(\delta\le c\rho^4\) for a sufficiently
small absolute \(c>0\), Cauchy--Schwarz first implies that the three
\(E\)-values are \(\gg\rho^2\). Replacing the three factors by their
dominant-mode models costs \(O(\sqrt\delta/\rho)\) by (1), since all
other factors have modulus at most one. The uniform \(t\)-mean of the
product of those models vanishes unless
\[
          j(K\xi)+j(K\eta)=j(K(\xi+\eta))\pmod L.                    \tag{3}
\]
The assumed signal forbids that vanishing. This is an exact additivity
conclusion about three genuine angles, not continuity of a branch of
the mode across an intervening gap.

The signal in (2) has exact coset interpolation. Let \(B\) be the true
physical support for either coordinate of (2); it is contained in
\((Y-Y)\cap K\mathbb Z\) for the original integer support \(Y\).
Given \(k\ge1\), take \(D_1,D_2\) such that
\((kB-kB)\cap D_i\mathbb Z=\{0\}\).
Apply the [exact modular extension](https://github.com/Su-long-ai/math/blob/a08ed9027ebc66ba55a78039c4259433b73ade69/checkpoints/original-exact-modular-extension-real-recurrence.md)
separately on the two actual difference variables, with arbitrary
prescribed offsets \(s_1,s_2\), and coefficient norms \(A_1,A_2\).
Multiplying the two exact identities and averaging the actual joint
law in (2) expresses 1 as
\[
 \sum_{b\bmod D_1,\ d\bmod D_2}
                 c_b c'_d C(s_1+b/D_1,s_2+d/D_2).
\]
There is a simultaneous retune with \(|C|\ge(A_1A_2)^{-1}\). Under
\(\delta\ll(A_1A_2)^{-4}\) its actual directions therefore satisfy (3).
One may use different supported coordinate sets in the two extensions.
Coordinates in (2) share the third actual suffix; no independence of
these coordinate labels is required.

## 2. Dyadic mixing of same-label original suffix sums

Let \(q\ge2\) divide \(L\), with \(q\) a power of two. For
\(a\in\{1,\dots,q-1\}\), substitute \(\theta=a/q\). Pointwise for
\(|z|,|w|\le1\),
\(|z^q-w^q|\le q|z-w|(|z|+|w|)\).
Thus the difference between the \(q\)th powers of \(G\) and its model
has \(\mathcal Q\)-mean absolute value \(O(q\sqrt\delta)\), by
Cauchy--Schwarz and (1), with no loss from a small \(E\). In replacing
\(m_{\alpha,t}(a/q)^q=e(-at/L)G_\alpha(t;a/q)^q\), the modeled
\(t\)-mode is \(qj-a\), nonzero modulo \(L\). It follows that
\[
 \mathbb E_\alpha\left|
  \mathbb E_{\mathcal P}\!\left[m_{\alpha,t}(a/q)^q\mid\alpha\right]\right|
                    \ll q\sqrt\delta .                            \tag{4}
\]
Passing back to the actual \(t\) law costs only \(O(\sqrt\delta)\).

Conditional on an actual context \(\alpha\), choose one genuine \(t\)
and then \(q\) independent suffixes within that same label. By (4)
and finite Fourier inversion, their real integer sum reduced modulo
\(q\) has total variation \(O(q^2\sqrt\delta)\) from uniform, averaged
over the true contexts. There are no invented suffixes in this sum.
It is the sum of \(q\) suffixes, not the residue distribution of one
original suffix.

For the parity of one suffix there is a stronger direct argument.
At \(\theta=1/2\), the multiplier \(m_{\alpha,t}\) is real, so
\(e_j=e_{1-j}\). Since \(L\) is even the involution has no fixed
index, and \(\max e_j\le E/2\). Hence (11) forces
\(E(1/2)\ll\sqrt\delta\). By the Hellinger comparison the true mean
of the squared conditional parity imbalance is also \(O(\sqrt\delta)\).
No uniformity hypothesis on the next macro is used.

## 3. All-density bounded-fibre exclusion by literal cyclic transfers

There is a stronger true-integer consequence not requiring Fourier
quantization. For a fixed context \(\alpha\), set
\(\mathcal A_{\alpha,t}=\mathcal L(t+LW\mid\alpha,t)\) on \(\mathbb Z\).
At actual labels this is the original physical fibre after removing
a context constant and a common dilation. At unused reference labels
use the same arbitrary finite reference completion as above.
Write \(\mathsf h^2(\lambda,\lambda')=\sum_z
(\sqrt{\lambda(z)}-\sqrt{\lambda'(z)})^2\) for squared Hellinger
distance. Its square root is a metric; convolution by a fixed law
contracts it.

For independent reference contexts and labels, the following
two-label transfer holds for **every** fixed \(h\bmod L\):
\[
 \mathbb E_{\mathcal Q^2}
 \mathsf h^2\!\left(\mathcal A_{\alpha,t}*\mathcal A_{\beta,u},
                   \mathcal A_{\alpha,t+h}*\mathcal A_{\beta,u-h}\right)
 \ll\delta .                                                       \tag{5}
\]
The shifted subscripts are canonical labels modulo \(L\). Indeed,
their cyclic sum is unchanged. For fixed contexts and
\(m=(t+u+b_{\alpha\beta})\bmod L\), knowing \(t\) fixes \(u\).
The bound \(I(t;Z\mid m,\alpha,\beta)\le\iota_i+O(D_i)\)
from the macro proof therefore says that the actual pair law is
close in mean squared Hellinger distance to its mixture given
\((\alpha,\beta,m)\). In these fixed contexts the physical sum \(Z\)
is a common affine image of the law
\(\mathcal A_{\alpha,t}*\mathcal A_{\beta,u}\), so no actual carry
is deleted. The Hellinger comparison (8) applies to that bounded
squared distance and passes to reference uniform labels. The
shifted tuple is again uniform and has the same mixture; the
metric triangle inequality then proves (5). At a context and \(m\)
with no actual support choose an arbitrary reference mixture.
No nonexistent tuple is used as an actual original support point.

More generally, for \(k\) independent reference contexts and labels,
any **fixed** vector of cyclic shifts of sum zero modulo \(L\)
changes their actual-lift \(k\)-fold convolution by mean squared
Hellinger distance \(O(k^2\delta)\). Transfer each of the first
\(k-1\) shifts against the last label. Each intermediate reference
tuple is still product-uniform within its own contexts; (5) applies.
The other \(k-2\) laws are fixed in that comparison, so convolution
contracts the metric. Cauchy--Schwarz along at most \(k-1\) steps
gives the claimed total.

Now let \(B_J\) be the true labels whose conditional integer suffix
law has minimum support atom of weight at least \(1/J\), and let
\(\rho=\mathcal Q(B_J)>0\). For uniform original \(Y\) this is precisely
the event \(1\le N(\alpha,t)\le J\), where \(N\) is the actual physical
suffix fibre cardinality. There is no need for uniformity otherwise.
Choose a dyadic \(K_0\mid L\) with \(2/\rho\le K_0<4/\rho\),
if \(L\) is large enough to allow it. Average
\[
   \Pr_{\mathcal Q}\big((\alpha,t)\in B_J,\
                          (\alpha,t+cL/K_0)\in B_J\big)
          \qquad(c\bmod K_0).
\]
By Cauchy--Schwarz within the cosets of the subgroup and then across
contexts, this average is at least \(\rho^2\). Its zero-shift
contribution to the average is \(\rho/K_0\le\rho^2/2\).
Thus there is a nonzero \(h\) with overlap at least \(\rho^2/2\),
and write its reduction as \(h=aL/k\), \(1\le a<k\le K_0\),
\((a,k)=1\). For \(k\) independent labels, the event that every
original and shifted label lies in \(B_J\) has reference probability
at least \((\rho^2/2)^k\).

On that event, write \(b_i\) for the integer minimum of
\(\mathcal A_{\alpha_i,t_i}\) and \(b_i^+\) for the one at the
canonical shifted label. Then \(b_i^+-b_i=h+L d_i\) for some
integer \(d_i\); this congruence includes all cyclic wrap.
If two \(d_i\) differ, compare the pair convolution shifting just
\(i\) with that shifting just \(j\). The two conditional laws have
different true minima. At the smaller minimum one law has mass at
least \(J^{-2}\) and the other has zero, so their squared Hellinger
distance is at least \(J^{-2}\). This is a two-label transfer under
(5) from a fixed translate of reference-uniform labels.
If all \(d_i\) are equal to \(d\), instead compare the baseline
\(k\)-fold law and the one shifting every label by \(h\).
Their actual minima differ by \(L(a+kd)\ne0\). Hence their squared
Hellinger distance is at least \(J^{-k}\). This is an admissible
vector of shifts because \(kh=aL\).

In all cases the sum of the \(\binom{k}{2}\) mixed comparisons and
the all-shift comparison is at least \(J^{-k}\) on the indicated
event, and has expectation \(O(k^2\delta)\). We conclude
\[
   \boxed{\qquad
   \delta\ \gg\ k^{-2}\left(\frac{\rho^2}{2J}\right)^k
       \quad\text{for some } 2\le k<4/\rho,\quad
                 \text{provided } L\ge4/\rho .\qquad}              \tag{6}
\]
All support-gap lower bounds use only conditional laws at genuine
endpoint labels. The artificial reference completions are only
intermediate laws in the upper bound (5).

The Hellinger comparison also gives
\(\mathcal P(B_J)\le 2\mathcal Q(B_J)+O(D_i)\).
For uniform \(Y\), if a fixed positive fraction has small fibres of
size at most \(J\), (6) gives a **power** lower bound on the leakage
in \(J\), with exponent depending only on that fraction. In
particular at an active macro with \(L\to\infty\), \(\delta\to0\),
the genuine fibre cardinality tends to infinity in probability.
It is not enough to infer a polynomial-sized fibre from arbitrary
subpower leakage, and the same constraint can in principle be paid
by a common future suffix across several active macros. Neither
this receiver nor §1 supplies a near-unit phase chart for all
near-six inputs.
