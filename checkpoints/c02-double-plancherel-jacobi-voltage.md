# C02 checkpoint 36 — full Jacobi-character × voltage-frequency Hilbert energy is S/p

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact double-Plancherel theorem. Scalar eighth remains open.

Checkpoint 35 pays all B04 voltage Fourier frequencies for one fixed Jacobi
character at the row-normalized scale
\[
S/p.
\]

There is **no additional loss at all** from allowing every multiplicative
Jacobi character simultaneously, provided the character coordinate is kept
in its natural \(\ell^2\) normalization.

The reason is simple but important: voltage-frequency Parseval already
diagonalizes the multiplicative gap ratio.  After that, the absolute square
of a multiplicative character is just one on every nonzero phase.

For arbitrary gap weights,
\[
\boxed{
\sum_{\chi\in\widehat{\mathbf F_p^\times}}
\sum_{\xi\in\mathbf F_p}
|B_{\chi,\xi}(a,b)|^2
=
p(p-1)
\sum_{\substack{\alpha\in\mathbf F_p^\times\\
\alpha\ne\pm1}}
|C_{a,b}(\alpha)|^2.
}
\tag{1}
\]

Thus if the modular B04 voltage constraint supplies its exact \(p^{-1}\)
Fourier factor and the character axis is normalized by
\((p-1)^{-1/2}\),
\[
\boxed{
\sum_{\chi,\xi}
\left|
\frac{B_{\chi,\xi}(a,b)}
{p\sqrt{p-1}}
\right|^2
\le
\frac{\min(S_a,S_b)}p
\|a\|_2^2\|b\|_2^2.
}
\tag{2}
\]

In one original score row,
\[
S_a,S_b\le N_g\le n,
\qquad
p=n^{2+o(1)},
\]
so the whole joint spectral family satisfies
\[
\boxed{
\sum_{\chi,\xi}
\left|
\frac{B_{\chi,\xi}^{\rm row}}
{p\sqrt{p-1}}
\right|^2
\le
n^{-1+o(1)}
}
\tag{3}
\]
for row-normalized input vectors, up to the already-known subpower fixed-gap
physical multiplicity.

This removes the character-aggregation concern left open in checkpoint 35.
The remaining problem is now entirely the **cross-row / exact-level
placement** of this joint transform inside the actual A01/B09 covariance.

## 1. Recall the joint form

For
\[
G=\mathbf F_p^\times,
\]
let
\[
C_{a,b}(\alpha)
=
\sum_{r\in G}
a_{\alpha r}\overline{b_r}.
\tag{4}
\]
For
\[
\alpha\ne1
\]
put
\[
c(\alpha)=\frac1{\alpha-1},
\qquad
\lambda(\alpha)=\alpha-\alpha^{-1}.
\tag{5}
\]

For a multiplicative character \(\chi\), extended by
\[
\chi(0)=0,
\]
and
\[
\xi\in\mathbf F_p,
\]
define
\[
\boxed{
B_{\chi,\xi}(a,b)
=
\sum_{\alpha\ne1}
C_{a,b}(\alpha)
\chi(\lambda(\alpha))
e_p(\xi c(\alpha)).
}
\tag{6}
\]

This is exactly the ratio-grouped form of checkpoint 35's arbitrary weighted
gap bilinear form.

## 2. First Parseval: the voltage coordinate kills every cross-ratio term

Since
\[
\alpha\mapsto c(\alpha)=\frac1{\alpha-1}
\]
is injective on
\[
G\setminus\{1\},
\]
additive orthogonality gives, for each fixed \(\chi\),
\[
\boxed{
\sum_{\xi}
|B_{\chi,\xi}(a,b)|^2
=
p
\sum_{\alpha\ne1}
|C_{a,b}(\alpha)|^2
|\chi(\lambda(\alpha))|^2.
}
\tag{7}
\]

No equality-of-phase relation is left to analyze: all
\[
\alpha\ne\beta
\]
terms are already zero.

## 3. Second Parseval: summing all multiplicative characters is exact

Now sum (7) over all
\[
p-1
\]
multiplicative characters of \(G\), each extended by zero at zero.

For
\[
\lambda(\alpha)\ne0,
\]
every character has modulus one:
\[
|\chi(\lambda(\alpha))|^2=1.
\]
For
\[
\lambda(\alpha)=0,
\]
all extended characters vanish.

The equation
\[
\alpha-\alpha^{-1}=0
\]
with
\[
\alpha\ne1
\]
has exactly the antipodal solution
\[
\alpha=-1.
\]

Therefore
\[
\boxed{
\sum_{\chi}
|\chi(\lambda(\alpha))|^2
=
\begin{cases}
p-1,&\alpha\ne\pm1,\\
0,&\alpha=-1.
\end{cases}
}
\tag{8}
\]

Substitute into (7):
\[
\boxed{
\sum_{\chi,\xi}
|B_{\chi,\xi}(a,b)|^2
=
p(p-1)
\sum_{\alpha\ne\pm1}
|C_{a,b}(\alpha)|^2.
}
\tag{9}
\]

This is the exact double-Plancherel identity (1).

The phase-zero antipodal branch is not an error term here: it is deleted
automatically by the standard extension
\[
\chi(0)=0.
\]
If a separate unsigned/principal treatment wishes to retain it, it is the
explicit \(\alpha=-1\) direction already isolated by the B01/C01 split
analysis.

## 4. Insert the modular voltage projection

The zero-voltage congruence is represented exactly by
\[
1_{\mathcal V\equiv0\;(p)}
=
\frac1p
\sum_{\xi}e_p(\xi\mathcal V).
\tag{10}
\]

Thus the relevant voltage mode carries
\[
p^{-1}.
\]

For the character coordinate, use the Hilbert normalization
\[
(p-1)^{-1/2}.
\]
Define
\[
\boxed{
\widetilde B_{\chi,\xi}
=
\frac{1}{p\sqrt{p-1}}
B_{\chi,\xi}.
}
\tag{11}
\]

Then (9) gives
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi}(a,b)|^2
=
\frac1p
\sum_{\alpha\ne\pm1}
|C_{a,b}(\alpha)|^2.
}
\tag{12}
\]

This is the exact place where the \(p^{-1}\) energy saving appears.

## 5. Support-size bound

Checkpoint 35's multiplicative Young estimate gives
\[
\sum_\alpha|C_{a,b}(\alpha)|^2
\le
\min(S_a,S_b)
\|a\|_2^2\|b\|_2^2.
\tag{13}
\]

Hence
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi}(a,b)|^2
\le
\frac{\min(S_a,S_b)}p
\|a\|_2^2\|b\|_2^2.
}
\tag{14}
\]

This proves (2).

No Weil bound is needed for the all-mode energy theorem.  Checkpoint 34's
Weil bound remains useful when one mode is frozen pointwise; double
Plancherel is stronger when the full mode family is kept.

## 6. Physical row specialization

Fix one original first-prime row
\[
\mathcal R_g
\]
of population
\[
N_g.
\]

After collapsing arbitrary physical row weights to the actual gap vector,
the number of active gaps satisfies
\[
S_g\le N_g,
\]
and the fixed-\((g,j)\) physical fibre costs only
\[
M^{o(1)}
\]
on the live large-prime chart.

Thus for row-normalized physical inputs,
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi}^{(g)}|^2
\ll
M^{o(1)}\frac{N_g}{p}.
}
\tag{15}
\]

Since
\[
N_g\le n,\qquad
p=n^{2+o(1)},
\]
\[
\boxed{
\sum_{\chi,\xi}
|\widetilde B_{\chi,\xi}^{(g)}|^2
\le
n^{-1+o(1)}.
}
\tag{16}
\]

This is already the full missing one-power scale **inside one original row**,
with both spectral axes summed.

## 7. Relation to A01/B09 normalization

The theorem is designed to be inserted before absolute values.

The row factor
\[
N_g^{-1/2}
\]
must remain attached to the physical gap vector before (15) is used.
After pairing the two sides of a covariance atom, the original
\[
\frac1{N_gN_h}
\]
is recovered exactly as in the existing A01/B09 normalization.

What checkpoint 36 does **not** authorize is:
- summing different rows by absolute values;
- treating the exact level \(t\) as a free orthogonal coordinate unless the
  row-carry Fourier transform has first been applied;
- replacing the actual Jacobi-character coefficients produced by A01/B09 by
  arbitrary unnormalized coefficients.

The theorem says that if those coefficients are placed in the natural
character Hilbert coordinate, the character count itself costs nothing.

## 8. Updated frontier

The local spectral problem is now closed at the exponent level:

- arbitrary physical gap weights: paid;
- every voltage frequency \(\xi\): paid jointly;
- every Jacobi character \(\chi\): paid jointly;
- original row normalization: compatible;
- local scale: \(N_g/p\le n^{-1+o(1)}\).

The remaining obstruction is exactly:
\[
\boxed{
\text{coherent aggregation over distinct original rows and exact levels.}
}
\tag{17}
\]

This matches independently:
- checkpoint 16's conclusion that one fixed \((p,t,g)\) row pays all slopes;
- checkpoint 17's row-carry Fourier reformulation;
- A01's rowwise dual-hyperbola theorem, which says a single row is already
  optimal and only cross-row coherence remains.

The highest-value successor is therefore no longer another phase/voltage
kernel.  It is a **cross-row placement theorem**:

> express the row-carry Fourier mean-zero covariance as a Hilbert sum of the
> normalized joint modes (11), so that (15) can be summed across rows using
> the true row masses rather than absolute values.

A successful identity of that form would reduce the global endpoint to a
row orthogonality / Bessel problem with the desired \(n^{-1}\) already
present locally.

No scalar-eighth closure is claimed.
