# A09 checkpoint — multiple-character theorem reduces to a modular-energy barrier

**Correction.** The exact-integer divisor-Sidon energy of
\(\phi(A)\) cannot be inserted directly into a multiplicative-character
argument modulo the first prime \(p\).  Since \(\phi(A)\) has height
\(O(M^2)\) and \(p\asymp M\), nonzero \(p\)-carries can create additional
modular collisions.

The valid support-sensitive Shkredov--Shparlinski reduction is:
\[
|S|
\le
p^{1/2}\|\alpha\|_2
\left(\sum_\lambda K(\lambda)^2\right)^{1/2}.
\]
For the physical three-root composite label,
\[
\sum_\lambda K(\lambda)^2
\le
T_3^+(\phi(A'_p))
\le
n^{2+o(1)}E^+_{\mathbf F_p}(\phi(A'_p)).
\]
Therefore
\[
|S|
\ll
p^{1/2}n^{3/2+o(1)}
E^+_{\mathbf F_p}(\phi(A'_p))^{1/2}.
\]

At \(p=n^{2+o(1)}\), a power saving follows exactly if
\[
E^+_{\mathbf F_p}(\phi(A'_p))
\le n^{3-\varepsilon}.
\]
The generic bound \(n^3\) is precisely critical and gives no saving.

Hence the correct successor is to retain A01's exact-score coordinate:
\((T,\Phi)\) has modular fibre at most \(6\), fixed exact switching
frequencies are already \(\sqrt p\)-bounded, and the positive switching
distribution has a fourth-moment gain.

**Next:** seek/adapt a joint score--potential character theorem that
controls modular \(\Phi\)-aliases across many exact switching frequencies.
Do not treat exact integer potential energy as modular energy.
