# C02 checkpoint 17 — exact all-t carry Fourier transform of the row-normalized obstruction

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact spectral reformulation. Scalar eighth remains open.

Checkpoint 16 shows that one genuine score row and one exact level are already
locally flat.  The remaining obstruction is coherent aggregation across rows
and across the exact levels
\[
t=pT.
\]

A direct Hilbert sum in \(T\) is invalid because \(T\) is an edge label and
duplicates endpoint coefficients.  This checkpoint gives a different,
legitimate all-\(T\) transform: Fourier transform the **integer carry
coordinate inside each original row before forming the covariance**.

The resulting target is a row-normalized spectral-flatness theorem for
shifted cubic Weyl intensities.

## 1. Integer carry inside one score row

Fix a good first prime \(p\), and identify every residue
\[
g\in\mathbf F_p
\]
with its representative
\[
\bar g\in\{0,\ldots,p-1\}.
\]

For one ordered physical chord
\[
e=(x,y)
\]
write its exact score
\[
d(e)=P(x)-P(y).
\]

If
\[
d(e)\equiv g\pmod p,
\]
define the integer row carry
\[
\boxed{
m(e)=\frac{d(e)-\bar g}{p}\in\mathbb Z.
}
\tag{1}
\]

Let
\[
r_g(m)
=
\#\{e:d(e)\equiv g\pmod p,\ m(e)=m\}.
\tag{2}
\]
Then the original row population is
\[
\boxed{
N_g=\sum_m r_g(m).
}
\tag{3}
\]

On the injective cleaned root core this agrees with
\[
N_g=|P(A_p')\cap(P(A_p')+g)|.
\]

## 2. Exact-level covariance is carry autocorrelation

For
\[
t=pT,
\qquad
T\in\mathbb Z,
\]
the original fixed-row transition count is
\[
C_g(pT)
=
\#\{(e_1,e_2):
      e_1,e_2\text{ lie in row }g,\ 
      d(e_1)-d(e_2)=pT\}.
\]

In carry variables,
\[
\boxed{
C_g(pT)
=
\sum_m r_g(m)r_g(m-T).
}
\tag{4}
\]

Thus the normalized row coefficient used by C01 is
\[
\boxed{
a_g(pT)
=
\frac{C_g(pT)}{N_g}.
}
\tag{5}
\]

No endpoint is duplicated in (4): it is an identity inside the original row.

## 3. Legitimate Fourier transform in the carry variable

Put
\[
e(\theta)=e^{2\pi i\theta}
\]
and define
\[
\boxed{
R_g(\theta)
=
\sum_m r_g(m)e(\theta m),
\qquad
\theta\in\mathbb R/\mathbb Z.
}
\tag{6}
\]

Then
\[
|R_g(\theta)|^2
=
\sum_T C_g(pT)e(\theta T).
\tag{7}
\]

Define the row-normalized periodogram
\[
\boxed{
F_p(\theta)
=
\sum_{g:N_g>0}
\frac{|R_g(\theta)|^2}{N_g}.
}
\tag{8}
\]

Its \(T\)-th Fourier coefficient is exactly
\[
\boxed{
\widehat F_p(T)
=
\sum_g\frac{C_g(pT)}{N_g}.
}
\tag{9}
\]

In C01 notation,
\[
W_p(pT)
=
\frac1{n^2}\widehat F_p(T).
\tag{10}
\]

Therefore the full exact-level square sum is not an abstract direct sum:
it is the ordinary Parseval identity
\[
\boxed{
\sum_T
\left|
\sum_g\frac{C_g(pT)}{N_g}
\right|^2
=
\int_0^1|F_p(\theta)|^2\,d\theta.
}
\tag{11}
\]

No endpoint coefficient has been copied into multiple Hilbert coordinates.
The same physical row sequence is transformed unitarily in its genuine
integer carry variable.

## 4. Exact nonzero-t target

The zero exact level is the constant Fourier coefficient
\[
\widehat F_p(0)
=
\sum_g\frac{C_g(0)}{N_g}.
\tag{12}
\]

Hence
\[
\boxed{
\sum_{T\ne0}
\left|
\sum_g\frac{C_g(pT)}{N_g}
\right|^2
=
\int_0^1
\left|
F_p(\theta)-\widehat F_p(0)
\right|^2\,d\theta.
}
\tag{13}
\]

C01 requires
\[
\sum_{T\ne0}W_p(pT)^2
\le
n^{-1+o(1)}
\tag{14}
\]
at one first prime.  By (10), this is exactly equivalent to
\[
\boxed{
\int_0^1
\left|
F_p(\theta)-\widehat F_p(0)
\right|^2\,d\theta
\le
n^{3+o(1)}.
}
\tag{15}
\]

Thus the all-\(t\) fan-load problem is a concrete spectral-variance theorem.

## 5. Shifted cubic Weyl intensity identity

Let
\[
\boxed{
S(\alpha)=\sum_{x\in A_p'}e(\alpha P(x)).
}
\tag{16}
\]

For an edge in row \(g\),
\[
e(\theta m(e))
=
e\!\left(
\frac{\theta(d(e)-\bar g)}p
\right).
\]
Insert the residue projector
\[
1_{d(e)\equiv g\;(p)}
=
\frac1p
\sum_{s\bmod p}
e_p(s(d(e)-g)).
\]

After separating \(x\) and \(y\),
\[
\boxed{
R_g(\theta)
=
\frac{e(-\theta\bar g/p)}p
\sum_{s\bmod p}
e_p(-sg)
\left|
S\!\left(\frac{s+\theta}{p}\right)
\right|^2.
}
\tag{17}
\]

The prefactor has modulus one.  Thus, for every fixed \(\theta\),
the vector
\[
(R_g(\theta))_{g\bmod p}
\]
is exactly the finite Fourier transform of the shifted cubic Weyl intensity
samples
\[
\left(
\left|S\!\left(\frac{s+\theta}{p}\right)\right|^2
\right)_{s\bmod p},
\]
up to the normalization \(1/p\) and harmless diagonal phases.

This is the exact row/carry spectral dictionary.

## 6. Two useful automatic bounds

### Exact-score multiplicity

For one nonzero exact cubic difference,
the divisor argument gives
\[
r_g(m)\le M^{o(1)}.
\tag{18}
\]
Hence
\[
\int_0^1|R_g(\theta)|^2\,d\theta
=
\sum_m r_g(m)^2
\le
M^{o(1)}N_g.
\tag{19}
\]

Summing rows,
\[
\boxed{
\int_0^1F_p(\theta)\,d\theta
\le
M^{o(1)}\,\#\{g:N_g>0\}.
}
\tag{20}
\]
This is only an \(L^1\) statement and is not enough for (15).

### Unweighted row Parseval

If the crucial reciprocal weights \(1/N_g\) are discarded, finite Fourier
Parseval applied to (17) gives
\[
\boxed{
\sum_g|R_g(\theta)|^2
=
\frac1p
\sum_{s\bmod p}
\left|
S\!\left(\frac{s+\theta}{p}\right)
\right|^4.
}
\tag{21}
\]

This is useful diagnostically, but it does not prove the theorem.

## 7. Exact circularity of the unweighted shortcut

Put
\[
G_p(\theta)
=
\sum_g|R_g(\theta)|^2.
\]
By (21),
\[
G_p(\theta)
=
\frac1p
\sum_s
\left|
S\!\left(\frac{s+\theta}{p}\right)
\right|^4.
\]

Jensen gives
\[
G_p(\theta)^2
\le
\frac1p
\sum_s
\left|
S\!\left(\frac{s+\theta}{p}\right)
\right|^8.
\tag{22}
\]

Integrating \(\theta\in[0,1]\) and using the change of variables
\[
\alpha=\frac{s+\theta}{p}
\]
over the \(p\) adjacent subintervals,
\[
\boxed{
\int_0^1G_p(\theta)^2\,d\theta
\le
\int_0^1|S(\alpha)|^8\,d\alpha.
}
\tag{23}
\]

The right side is precisely the original scalar eighth moment.

Therefore:

> **No-go.** Dropping the original row weights and trying to control the
> all-\(t\) transform only through the unweighted shifted Weyl intensities is
> exactly circular.  The missing saving must use the \(1/N_g\) structure
> before or during the spectral estimate.

This matches all earlier normalization audits.

## 8. Relation to the row-difference square function

C01's other exact formulation fixes \(T\) first and studies
\[
D_{p,pT}(\delta)
=
\sum_g
\frac{C_g(pT)}{N_g}
\frac{C_{g-\delta}(pT)}{N_{g-\delta}}.
\]

The carry-Fourier formulation instead transforms in \(T\) first.

These are two Fourier orders of the same row/exact-level array:

- row-difference transform: additive Fourier analysis in \(g\);
- carry transform: ordinary Fourier analysis in the integer lift \(T\).

A successful proof may therefore use a two-parameter Fourier transform,
retaining both the finite row frequency and the continuous carry frequency
before absolute values.

## 9. Highest-value successor

The live target is now:

> **Row-normalized spectral flatness.** Prove
> \[
> \int_0^1
> \left|
> \sum_g\frac{|R_g(\theta)|^2}{N_g}
> -
> \widehat F_p(0)
> \right|^2d\theta
> \le n^{3+o(1)}.
> \]

Equation (17) says this is a weighted quadratic statistic of shifted cubic
Weyl intensities.

The strongest existing interfaces are:

1. A01's multiplicative-character / dual-hyperbola row transforms;
2. B09's fixed-row-difference phase-line contraction;
3. C02 checkpoint 16's all-slope one-row flatness;
4. A05's cycle-rich inverse if the spectral variance is supercritical.

The result must keep \(1/N_g\) inside the transform.  Any argument that
replaces it by \(1\) returns to (23) and is circular.

No scalar-eighth closure is claimed.
