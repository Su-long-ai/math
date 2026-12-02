# A08 checkpoint: critical-height depth-one quadratic conic

**Status: PROVED exact finite stress test in the A07 depth-one/small-gcd branch.**

For
\[
p=3b^2-3b+1,\qquad
\begin{aligned}
x&=2u^2+4bu+4u+7b+1,\\
y&=2u^2+4bu+3u+5b,\\
z&=2u^2+4bu+5u+7b+2,\\
w&=2u^2+4bu+4u+5b+2,
\end{aligned}
\]
one has
\[
x^3-y^3-z^3+w^3=p.
\]

At \(b=400,p=478801\), deterministic generic/root-score thinning leaves \(392\) parameters and \(n=1568\) positive roots, with \(M=955205\) and \(M/n^2=0.388512\). The full ordered-chord audit has \(476040\) rows of size \(1\)--\(17\), \(R_p(\pm p)=1560\), and all other carries have support at most \(8\). All \(1560\) common-level rows have four-distinct generic witnesses and \(1560\) distinct gap pairs; the ordinary defect is \(h_-=1\).

The exact normalized energy is
\[
\sum_{t\ne0}W_p(t)^2
=2.4077965239469297\cdot10^{-7}
=0.5919866320892496\,n^{-2}.
\]

A07's primitive determinant data are exact on every selected witness:
\[
s=x+w,\quad r=y+z,\quad a=x^2-xw+w^2,\quad c=y^2-yz+z^2,
\]
\[
s-r=1,\quad sa-rc=p,\quad
\gcd(s,r)=\gcd(a,c)=1.
\]
Thus \(g=h=1\), \(D=p\), and \(e=1\). Nevertheless, there are \(392\) distinct projective slopes, each represented by at most four orientations. The first transverse digits are also distinct across parameters.

**Conclusion:** depth one and small gcd alone do not create a large projective fibre. A08's next target is a non-affine critical-height family with a genuinely large fixed-slope fibre, or a physical theorem ruling such fibres out.

Larger designated-level check: \(b=1008,p=3045169,n=3984\), with \(M/p\approx1.998\), \(M/n^2\approx0.382\), and \(R_p(p)\ge n\) after orientation-row thinning.

Proof/regression:
experiments/a08_depth_one_quadratic_conic.py


Regression status: the exact pure-Python full audit is committed and reproducible at experiments/a08_depth_one_quadratic_conic.py. The full carry count and exact energy are asserted, not merely printed.
