# All source aliases can be put on true minor arcs jointly

This extends the [trimmed four-distinct score-alias
transfer](large-q-trimmed-distinct-alias-finite-transfer.md).
For the genuine \(q\)-light matrices entering that reduction,
one can discard the **signed** contribution whenever **any**
of the \(q\) translated score phases lies on a classical reduced
arc, not just when the base phase does. This is a joint
minor-arc reduction. It supplies no upper bound on the remaining
signed integrand and does not claim absolute major pruning.

Use the fourth-mean target
\[
   B_4=\frac{n^{6+2\delta}}{P^5 Q^4},\qquad
   M\asymp n^2,\quad Q=n^b,\quad b=1/2+\beta ,
\]
with the usual strict margins in the
[four-index collision estimate](large-q-four-distinct-score-alias-reduction.md).
At each \((p,q,i,j)\) let \(D_{p,q,i,j}(\alpha)\) be the signed
four-distinct term, summed over its four shift indices.
The preceding \(q\)-light exact positive majorants give
\[
     \sum_{p,q,i,j}\|\widehat D_{p,q,i,j}\|_1
                    \ll M^\eta n^8/(P^5Q^3),
\]
including all inclusion-exclusion terms in the signed integrand.
The original real bank caps are kept; larger untrimmed
score banks are not sampled at the same finite alias budget.

## 1. Exact union of the shifted reduced arcs

Let \(\Omega\) be the union of the standard reduced rational arcs
\(a/\ell\) with \(\ell\le L_0\) and radii
\(\lambda_\ell=c L_0/(\ell M^3)\).
A common additional real translation is harmless. Assume
\(qL_0^2/M^3\) is small with a fixed power margin.
Let \(\Theta_q(\alpha)\) be the indicator that
\(\alpha+c'/q\in\Omega\) for at least one \(c'\bmod q\).
Distinct translated centers are separated by at least
\(1/(q\ell\ell')\), measured on the torus, because the
common \(q\) occurs only once in the rational difference.
The sum of radii is at most
\(2cL_0^2/(M^3\ell\ell')\). Therefore distinct centers do
not produce overlapping arcs. Repeated centers use the
largest radius. The exact arithmetic is:

* If \(q\nmid\ell\), the \(q\) translates of all reduced
  \(a/\ell\) give all reduced centers of denominators
  \(\ell\) and \(q\ell\), each once, all with radius
  \(\lambda_\ell\).
* If \(\ell=qh\), \(q\nmid h\), its translates use only
  those same centers already supplied by the \(h\)-arcs,
  which have the larger radius \(\lambda_h\).
* If \(q^2\mid\ell\), translation permutes the reduced
  numerators of denominator \(\ell\): adding a multiple
  of \(\ell/q\) preserves coprimality at all its primes.
  This family is invariant and contributes exactly once.

Thus \(\Theta_q\) is exactly the sum of all translates of
the \(q\)-coprime denominator mask plus the one unchanged
mask with \(q^2\mid\ell\). In particular its Fourier
coefficient at frequency \(t\) is the sum of
\(q1_{q\mid t}\) times the \(q\)-coprime mask coefficient
and the coefficient of the unchanged mask. The mean is
\(\mu_q\ll q L_0^2/M^3\). At a nonzero polynomial-height
frequency the same Ramanujan calculation as in the
[base signed arc cut](large-q-hexagon-off-native-grid-transfer.md)
gives
\[
                |\widehat\Theta_q(t)|\ll
                       M^\eta q L_0/M^3 .
\]
The claims hold for the true sharp union indicator, not
for a positive majorant substituted into a signed integral.

## 2. Signed mass on the genuine joint complement

Use \(L_0\le n^{3-b/2-\xi}\) at the critical window,
with \(\xi>0\) fixed. Then \(\sup_q\mu_q=o(1)\).
Testing the nonzero coefficients against the genuine
Fourier \(\ell^1\)-budget above gives total error
\[
          O_\eta\!\left(M^\eta
                 \frac{n^8}{P^5 Q^3}\frac{Q L_0}{M^3}\right)
             =o(B_4)
\]
at small \(a,\beta,\delta\) with the stated margins.
Indeed its ratio to \(B_4\) is at most
\(M^\eta n^{2+2b-2\delta}L_0/M^3\), and the worst exponent
is \(-1+3b/2-2\delta-\xi<0\) in that window.
The mean terms need not have the same sign for all labels,
but the explicit repeated-index estimates give
\(\sum_{p,q,i,j}|\int D_{p,q,i,j}|
 \ll\mathcal E_4+S+\sqrt{S\mathcal E_4}\).
Their weighted contribution is consequently
\(o(\mathcal E_4+S)\). If the fourth route has genuine
excess at this scale, then the four-distinct signed
mass on \(\Theta_q=0\) remains large. In this regime
\(\Theta_q=0\) excludes **every source alias**
\(\alpha+c'/q\) from the specified classical arcs,
whether or not that index was used in the particular
product term.

For the genuine independent finite sample
\(A_{r,\vartheta}F=r^{-1}\sum_{j\bmod r}F(\vartheta+j/r)\),
use the same normalized evaluation operator. The preceding divisor-transfer note
makes the whole \(D\) sample agree with its integral to a
small error for every \(\vartheta\), for almost all
\(r\asymp n^{2+b-2\delta+\text{margin}}\).
For each such \(r\), average the signed \(\Theta_qD\) samples
over a common real \(\vartheta\) (shared across all labels);
their average equals the small continuous marked mass
just calculated. Hence there is at least one such common
\(\vartheta_r\) for every good \(r\) for which the joint
minor sample retains the large signed mass. Sharp masks
need not transport uniformly in the shift. No claim here
bounds that signed many-prime sample.

[Exact regression](../experiments/joint_minor_alias_union_checks.py)
checks the reduced-denominator union and radii at a range
of prime and classical denominator parameters.
