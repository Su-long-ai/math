# One-witness arcs and a common six-role positive majorant

2026-12-15 UTC · **Proved reduction; the complementary sixth moment remains to be bounded.**

Keep \(y=(\log X)^{3/2}\) fixed, and work at the [near-extremal
fixed-cutoff height](polylog-friable-energy-primitive-envelope.md),
renaming that height \(X\) with the original cutoff equivalent up
to a fixed factor. Let \(A={\cal S}(X;y)\), \(N=|A|\), and \(E=E^+(A)\).
The [strand with two witnessed frequencies](polylog-friable-energy-reciprocal-dilate-peaks.md)
pays doubly-witnessed arcs at sixth-moment scale. For the initial
fourth moment there is more room: even all **single** soft witness arcs
can be removed first. Do not infer positivity of a Fourier count
on a truncated circle from positivity over the full circle.

Fix \(a=4/25<1/6\), \(D=X^a\), and \(g=1-6a=1/25\).
Trim the \(L^4\) norm of the union of roots below \(X^{1-\epsilon}\)
or with a full prime power at least \(X^\epsilon\) using the
same fixed-cutoff extremal envelope; this is \(o(E^{1/4})\).
Word configurations using any such root are \(o(E)\) by Hölder.
We use this only to obtain a good covering, not as an artificial
mask on any enlarged cofactor Fourier stock. If all marks are
to be odd, also remove the factor of two from the color supply:
on the trimmed range its logarithmic mass is at most \(\epsilon\log X\).

Independently color each available odd prime into six palettes.
On each retained root, its logarithmic mass in a given color has
mean at least \((1-2\epsilon)\log X/6\) and variance
\(O(\epsilon(\log X)^2)\). By Chebyshev, for small enough fixed
\(\epsilon\) a root has in each color a true divisor \(q_i\in[D,yD]\)
except with an arbitrarily small fixed probability (union over
six colors, greedily prefix each palette). For an ordered
retained equality, failure of any of its four roots costs at most
four times the uniform root failure probability. Therefore there
is one coloring keeping a fixed positive fraction of the actual
fourth moment on roots usable in all six roles.

For that single coloring, let \({\cal Q}_j\) contain **all** genuinely
smooth integers \(\in[D,yD]\) supported on palette \(j\), and let
\({\cal B}={\cal S}(X/D^6;y)\). Use the product multiset
\[
 {\cal V}={\cal Q}_1\cdots{\cal Q}_6\,{\cal B}.
\]
Every usable root is represented: the six chosen factors of that
root are pairwise coprime and the true remaining factor is at most
\(X/D^6\). No palette mask on \({\cal B}\) is necessary. The
multiset expands the upper height by at most \(y^6\); it has
total weight at most \(X^{1/3+o(1)}\), each weight is at most
\(\tau_7(v)=X^{o(1)}\), and \(I_2({\cal V})\le X^{1/3+o(1)}\).
By full-circle positivity \(E(A)\ll E({\cal V})\). There is
no pointwise absolute Fourier comparison.

Crucially it is the **same** Fourier polynomial in all six roles:
\[
 G(\theta)=\sum_{q_i\in {\cal Q}_i}
      F_i(q_i\theta),\qquad
 F_i(t)=\sum_{u\in \mathcal U_i}e(tu),\quad
 \mathcal U_i={\cal B}\!\prod_{j\ne i}{\cal Q}_j \quad
 \text{(as actual multisets).}
\]
Each \(F_i\) is independent of the selected \(q_i\) and is a literal
product of independently sampled factor blocks, not an adversarial
thinning. The other role marks are coprime to \(q_i\) by their
palettes; this does **not** assert every product in its cofactor
stock is a unit modulo the complementary marks.

The [new Ramanujan arc ledger](polylog-friable-energy-real-ramanujan-arcs.md)
also pays all ordinary (including nonsmooth) denominators below
\(X^{5/12-\epsilon}\) at this real width. It may be used instead
of the elementary narrower family derived just below.

For fixed \(h>0\) with \(a+g+h<5/16\), let \(\mathfrak W\) be the
union of all ordinary real arcs of width \(X^{-1+o(1)}\) around
rationals with smooth denominator at most \(X^{a+g+h+o(1)}\).
It contains all soft reciprocal witness centers \(b/(q_i m)\)
from \(\|\theta q_i m\|\ll m/U_i\), with smooth \(m\le X^{g+h+o(1)}\)
and physical \(q_i U_i=X^{1+o(1)}\) under the harmless height width.
The measure bound is \(X^{-1+4(a+g+h)/3+o(1)}\) by the real
smooth count and summing all numerators. Thus
\[
 \int_{\mathfrak W}|G(\theta)|^4\,d\theta
 \ll X^{1/3+4(a+g+h)/3+o(1)}<X^{3/4-\epsilon'}
\]
for a fixed \(\epsilon'>0\). For example \(h=1/25\) is allowed.
On the exact complement \(\Omega\),
\[
 \int_\Omega |G|^4\le I_2({\cal V})^{1/2}
                      \left(\int_\Omega |G|^6\right)^{1/2}.
\]
An \(X^{7/6-\epsilon''}\) bound for the same complementary
sixth moment would suffice. One can expand the sixth power using
the six independent role identities above, when estimating this
real integral; every tuple is a genuine coprime palette modulus.

**Still missing:** a signed estimate on \(\Omega\) (or a sufficient
absolute six-amplitude integral) for these literal independent
product cofactors. Exact whole-circle expansion and positive
congruence enclosure are not allowed as if they preserved \(\Omega\).
No medium-amplitude witness necessity is proved. Observing enough
characters for uniform behavior in each axis separately, even
after eliminating \(\mathfrak W\), does not by itself supply the
multilinear integral.
