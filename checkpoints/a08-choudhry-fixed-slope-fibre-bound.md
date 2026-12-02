# A08 checkpoint: Choudhry two-anchor slope fibres are subpower

**Status: PROVED architecture-specific obstruction.**

For the full integer two-anchor family
\[
\begin{aligned}
x&=2Su^2+4Qu+Q,&w&=2Su^2+4Qu-P+2Q,\\
y&=2Su^2-(P-3Q)u-P,&z&=2Su^2+(P+5Q)u-P+2Q,
\end{aligned}
\qquad S=P+Q,
\]
one has \(x^3-y^3-z^3+w^3=T=P^3+Q^3\) and
\[
\sigma-\rho=S,\quad x-y=S(u+1),\quad z-w=Su,
\]
where \(\sigma=x+w,\rho=y+z\).

For fixed nonzero \(T\), there are at most \(2\tau(|T|)\) possible ordered pairs \((P,Q)\), because \(S\mid T\) and
\[
T=S(3P^2-3SP+S^2)
\]
is quadratic in \(P\) for fixed \(S\).

On an A07 first-prime slice \(p=M^{1-o(1)}\), \(p\nmid gh\rho a\):
- if \(p\nmid S\), a fixed slope \(\lambda=\sigma/\rho\pmod p\) solves a genuine quadratic in \(u\bmod p\), hence has at most two residue classes;
- if \(p\mid S\), then \(\lambda=1\), and \(|x-y|=|S(u+1)|\le2M\) gives only \(O(1+M/p)\) integer parameters;
- a fixed first transverse digit on a fixed \((g,h,e,D_*)\) slice solves a degree-six polynomial in \(u\bmod p\), with leading coefficient \(16S^3\), unless \(p\mid S\), when the same direct bound applies.

Thus both fibres are
\[
O\!\left(\tau(|T|)(1+M/p)\right)=M^{o(1)}.
\]

This covers the union over all integer \((P,Q)\) representations of the same level \(T\), but not arbitrary non-Choudhry families.

The finite \(b=400\) regression is committed at:
experiments/a08_depth_one_quadratic_conic.py.
It verifies the full 2,457,056 ordered-chord scan, 476,040 score rows, 3,155,200 nonzero carries, \(R_p(\pm p)=1560\), the exact energy \(0.5919866320892496n^{-2}\), all A07 primitive invariants, and the A02 split \(1060,276,224\).

**Next:** leave the one-parameter Choudhry architecture. Search a multi-parameter fixed-level surface or asynchronous cross-family records.
