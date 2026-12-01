# A08 checkpoint: one-prime \(r\)-support has sharp square-root expansion and maximal set energy

**Status: PROVED exact obstruction.**

For the pure cube at \(p\equiv2\pmod3\), fix one same-sign pair-score
potential \(S\ne0\).  Parameterize pair vertices by
\[
x_X^3=X,\qquad w_X^3=S-X.
\]
Then every \(p\)-marked edge between \(U_X\) and \(V_Y\) has chord-score
residue
\[
\boxed{r=X-Y.}
\]

Thus the \(p,S\)-component is a difference-colored bipartite graph.  Each
fixed \(r\) is a matching.

After the current root-collision, \(h=0\), \(q=0\), \(\Delta=0\) and
exceptional-slope cuts, only \(O(p)\) of the \(p^2\) potential edges are
lost:
\[
E_{\rm generic}=p^2-O(p).
\]
Consequently
\[
|\operatorname{supp}r|=p-O(1)\asymp E_{\rm generic}^{1/2}.
\]
This square-root scale is sharp; no \(E^{1/2+\delta}\) expansion can hold.

Moreover the occupied \(r\)-set may be almost all of \(\mathbf F_p\), so
\[
E^+(R)\asymp E^\times(R)\asymp p^3.
\]
Hence generic low additive/multiplicative **set energy** of the \(r\)-support
is also false.

At \(p=101,S=1\), exhaustive exact enumeration gives:
- 9620 generic edges out of 10201;
- all 100 nonzero score residues occupied;
- 92--98 retained edges in every \(r\)-matching;
- exact additive energy 990100;
- exact multiplicative energy 1000000.

The model has an integer realization with
\[
n=p,\qquad M\asymp p^2
\]
by lifting residue \(a\) to \(p+(p+1)a\).

**Strongest surviving replacement:** the only plausible gain is
vector/signed Fourier dispersion across the matching rows \(r\).  Unweighted
support expansion and generic sum-product energy are exhausted.

Proof:
[notes/a08-one-prime-difference-colored-component.md](../notes/a08-one-prime-difference-colored-component.md)

Regression:
[experiments/a08_one_prime_difference_component.py](../experiments/a08_one_prime_difference_component.py)

**NEXT:** use this exact model as the first stress test for any proposed A01
signed/vector dispersion inequality.
