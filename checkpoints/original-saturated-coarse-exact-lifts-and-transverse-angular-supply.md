# Saturated coarse readings give exact lifts and transverse angular supply

**Conditional.** The unrestricted near-six obstruction is not removed by
these conclusions. Here is the precise other-end statement to pair
with a sparse-coarse-reading Taylor-cube argument.

Consider a polynomial-height sequence \(A\) of \(n\) genuine roots, on
a shell with \(|x|\asymp M=n^{2+o(1)}\), where a fixed integral cubic
\(f\) is monotone. Fix an integer \(R_0\asymp M^2\). Write
\[
 f(x)=R_0 h(x)+r(x),\quad h(x)=\lfloor f(x)/R_0\rfloor,\quad
 0\le r(x)<R_0,\qquad S=f(A),\ H=h(A).
\]
The map \(x\mapsto h(x)\) has bounded multiplicity on the chosen
large shell, by the derivative bound; retain one actual representative
per reading. Assume \(|kS|\le n^{2+o(1)}\) for every fixed \(k\), and
suppose that for some fixed \(\ell\) the coarse set satisfies
\[
                        |\ell H|=n^{2-o(1)} .                \tag{1}
\]
The claims below preserve real roots and their actual integer
defects.

## 1. A vertical defect can be removed at each fixed order

Let \(B=\{(h(x),r(x)):x\in A\}\). In any fixed signed fold of \(B\),
the physical reading \(R_0 h+r\) has at most \(O_k(1)\) preimages
within the folded address set, since its \(r\) coordinate belongs to
an interval of length \(O_k(R_0)\). Thus all fixed signed folds have
size at most \(n^{2+o(1)}\), by the positive-fold hypothesis and the
ordinary Ruzsa inequality for signed folds (or Plünnecke).

For fixed large \(k\) consider the exact aligned vertical kernel
\[
 {\cal K}_k=\{r:(0,r)\in kB-kB\}.
\]
Choose a true lift of each point of \(\ell H\) from \(\ell B\).
Their translates by \(\{0\}\times{\cal K}_k\) are disjoint because
their first coordinates are different. They are all in one fixed
signed fold of \(B\). It follows that \(|{\cal K}_k|=n^{o(1)}\).
This is a vertical kernel for a **real coarse equality**, not the
entire set of physical defects of size \(O(R_0)\).
Each nonzero integer in it has size \(O_k(R_0)\) and therefore only
\(O(\log n)\) prime divisors. There exists a prime \(q=n^{o(1)}\)
which avoids every nonzero element, for instance by a range whose
prime count exceeds \((|{\cal K}_k|+1)O(\log n)\).
Color the roots by \(r\bmod q\), and, if needed, by \(h\bmod K_0\)
for any fixed positive integer \(K_0\).
For either shore comprising the same fixed ordered list of root
colors, two genuine coarse sums that coincide give a vertical
difference divisible by \(q\), hence zero if the number of slots
is at most \(k\). Thus their true scores coincide.

The full \(\ell H\) is the union of the mixed folds from its
\(\ell\)-tuples of colors; there are only \(n^{o(1)}\) of these.
Choose one such tuple with mixed coarse set \(A_0\) of size
\(n^{2-o(1)}\). Separately choose a largest root color \(A'\) of
size \(n^{1-o(1)}\), and let \(H'=h(A')\). The inclusion of
both tuples does not claim all \(\ell\)-fold sums from a single color
are saturated. The lift is well-defined on \(A_0\) and any fixed
\(A_0+j H'\) with \(\ell+j\le k\), for those fixed mixed tuples.

## 2. A genuine mixed-frequency supply at every real center

For a prescribed real \(\alpha\), set
\(u_\alpha(b)=1_{A_0}(b)e(\alpha\,L_0(b))\), where \(L_0(b)\)
is the actual unique lifted score, and
\(v_\alpha(h)=1_{H'}(h)e(\alpha f(x_h))\) with the actual root
\(x_h\). The convolution \(u_\alpha*v_\alpha^{*j}\) has one common
phase in each true coarse sum on which it is supported. Hence
Parseval and Cauchy–Schwarz give
\[
 \int_{\mathbb T}|\widehat u_\alpha(\theta)|^2
                   |\widehat v_\alpha(\theta)|^{2j}\,d\theta
   =\big\|1_{A_0}*1_{H'}^{*j}\big\|_2^2
   \ge \frac{|A_0|^2 |H'|^{2j}}{|A_0+jH'|}.
\]
Since \(\|\widehat u_\alpha\|_2^2=|A_0|\) and the coarse
range of the sumset has \(O((\ell+j)M)\) labels,
there exists a real \(\theta\bmod1\) with
\[
 \left|\sum_{x\in A'} e(\alpha f(x)+\theta h(x))\right|
   \ge |H'|\left(\frac{|A_0|}{O((\ell+j)M)}\right)^{1/(2j)}. \tag{2}
\]
The sign convention for the Fourier transform is immaterial.
The bound and the root color are uniform in the real center
\(\alpha\). At fixed \(j\) this is \(n^{1-o(1)}\), not
\((1-o(1))|H'|\) in general.

## 3. Remove the floor with no mask on the original polynomial sum

Choose \(K_0=2\) in the color above. For
\(\theta\in[-1/2,1/2]\), take a smooth 2-periodic function that agrees
with \(e(-\theta z)\) for \(z\in[0,1]\): multiply this exponential
on a representative real interval containing \([0,1]\) in its
interior by a fixed cutoff and periodize. Its Fourier coefficients
\(c_j(\theta)\) have uniform bounded Wiener norm and rapid decay.
With \(h\bmod2\) fixed to \(h_0\),
\[
 \sum_{x\in A'} e(\alpha f(x)+\theta h(x))
 =\sum_{j\in\mathbb Z} c_j(\theta)(-1)^{j h_0}
      F_{A'}\big(\alpha+\theta/R_0+j/(2R_0)\big).
\]
This is exact on the original root color and introduces no
angular-dependent or remainder-dependent mask. Truncate at
\(J=n^{o(1)}\) according to the actual loss in (2); the high-order
decay bounds the omitted terms by half that lower bound. Thus
**every real center \(\alpha\)** has an actual detuning
\(|\tau|\le n^{o(1)}/R_0\) such that
\[
                        |F_{A'}(\alpha+\tau)|\ge n^{1-o(1)}.
\]

If (2) gave an already near-unit bound, a fixed sufficiently large
\(K_0\) in place of 2 would preserve it without Wiener loss:
replace \(\theta\) by the closest \(j/K_0\). The \(h\)-part of
\(e(j f/(K_0R_0))\) is a fixed phase on that color, and the remaining
phase mismatch is at most \(1/(2K_0)\) in angle per term. But
fixed-fold exactness has not furnished a near-unit input bound.
The unresolved step is to veto the all-centers
\(n^{1-o(1)}\) detuning supply at width \(n^{o(1)}/M^2\), or
amplify it to fixed near-unit without using uncontrolled growing
folds. No statement about a generic single Fourier maximum or
a continuous near-unit moment alone proves either claim.
