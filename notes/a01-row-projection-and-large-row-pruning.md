# A01 — row-normalized conditioning is an orthogonal projection; only small-row cross covariance remains

Status: **PROVED exact normal form + pruning theorem.**  This isolates the final row-coupled obstruction more sharply than the active-row cardinality criterion.

Fix one good first prime \(p\) and the cleaned two-role chord family
\[
\mathcal C_p
=
\{c=(x,y)\}.
\]
For a chord put
\[
\omega(c)=P(x)-P(y)\in\mathbf Z,
\qquad
g(c)=\omega(c)\bmod p.
\]
Let
\[
\mathcal R_g=\{c:g(c)=g\},
\qquad
N_g=|\mathcal R_g|.
\]
The total number of chords is \(n^{2+o(1)}\); harmless role/core constants are absorbed below.

## 1. The first-prime row kernel is an orthogonal projection

On
\[
\ell^2(\mathcal C_p)
\]
define
\[
(\Pi_pf)(c)
=
\frac1{N_{g(c)}}
\sum_{c'\in\mathcal R_{g(c)}}f(c').
\tag{1}
\]
Then
\[
\boxed{
\Pi_p^\ast=\Pi_p,\qquad
\Pi_p^2=\Pi_p.
}
\tag{2}
\]
It is exactly the orthogonal projection onto functions constant on each nonempty score-residue row.

The positive base kernel of the first conditional walk is
\[
\frac1{n^2}\Pi_p(c,c')
=
\frac1{n^2N_g}
1_{g(c)=g(c')=g}.
\tag{3}
\]

Thus the reciprocal row weight \(1/N_g\) is not an ad hoc normalization: it is the canonical projection kernel.

## 2. Exact carry distribution as the projection orbit

For \(\theta\in\mathbf T\), put
\[
z_\theta(c)=e(\theta\omega(c)).
\]
Then
\[
\boxed{
R_p(\theta)
=
\frac1{n^2}
\langle z_\theta,\Pi_pz_\theta\rangle
=
\frac1{n^2}
\|\Pi_pz_\theta\|_2^2
=
\frac1{n^2}
\sum_g
\frac1{N_g}
\left|
\sum_{c\in\mathcal R_g}e(\theta\omega(c))
\right|^2.
}
\tag{4}
\]
In particular
\[
R_p(\theta)\ge0.
\]

Its Fourier coefficient at a nonzero integer \(t\) is exactly the positive conditional mass
\[
\boxed{
W_p(t)
=
\frac1{n^2}
\sum_g
\frac{C_g(t)}{N_g},
}
\tag{5}
\]
where
\[
C_g(t)
=
\#\{(c,c')\in\mathcal R_g^2:
\omega(c)-\omega(c')=t\}.
\]

The zero coefficient contains the exact-score diagonal which is deleted in the nonzero walk; it is irrelevant for all nonzero heavy levels.

Therefore
\[
\boxed{
\sum_{t\ne0}W_p(t)^2
=
\int_{\mathbf T}
|R_p(\theta)-W_p(0)|^2\,d\theta.
}
\tag{6}
\]

The desired per-prime bound
\[
\sum_{t\ne0}W_p(t)^2\ll n^{-1+o(1)}
\]
is exactly a variance theorem for the one-parameter orbit \(z_\theta\) under the score-row projection.

A static operator estimate for \(\Pi_p\) cannot prove it, since
\[
\|\Pi_p\|=1.
\]

## 3. Every individual row already has target-scale energy

Let
\[
D
=
\sup_{\omega\ne0}
\#\{(x,y)\in A^2:P(x)-P(y)=\omega\}
=
M^{o(1)}.
\tag{7}
\]
Fix a row \(g\).

For one chord \(c\), the equation
\[
\omega(c')=\omega(c)-t
\]
has at most \(D\) physical chord lifts.  Hence
\[
\boxed{
C_g(t)\le D N_g.
}
\tag{8}
\]

Also
\[
\sum_tC_g(t)\le N_g^2.
\]
Consequently
\[
\sum_t
\left(
\frac{C_g(t)}{N_g}
\right)^2
\le
\left(\max_t\frac{C_g(t)}{N_g}\right)
\sum_t\frac{C_g(t)}{N_g}
\le
D N_g.
\tag{9}
\]

Summing (9) over all rows and using
\[
\sum_gN_g=n^{2+o(1)},
\]
the **diagonal-in-row** contribution to the per-prime energy is only
\[
\boxed{
\frac1{n^4}
\sum_g
\sum_t
\left(
\frac{C_g(t)}{N_g}
\right)^2
\ll
D n^{-2+o(1)}.
}
\tag{10}
\]

Thus A08's maximal modular potential energy inside one score row is harmless after the genuine first-prime normalization.

The missing power comes entirely from
\[
g\ne h
\]
cross-row covariance.

## 4. All large score rows are automatically harmless, including cross terms

Let
\[
\mathcal G_{\ge H}
=
\{g:N_g\ge H\}.
\]
Since
\[
\sum_gN_g\le n^{2+o(1)},
\]
\[
|\mathcal G_{\ge H}|
\le
n^{2+o(1)}/H.
\tag{11}
\]

Put
\[
a_g(t)=C_g(t)/N_g.
\]
By (9),
\[
\|a_g\|_2^2\le D N_g.
\]
Hence
\[
\begin{aligned}
\sum_t
\left|
\frac1{n^2}
\sum_{g\in\mathcal G_{\ge H}}a_g(t)
\right|^2
&\le
\frac1{n^4}
\left(
\sum_{g\in\mathcal G_{\ge H}}
\|a_g\|_2
\right)^2\\
&\le
\frac{D}{n^4}
\left(
\sum_{g\in\mathcal G_{\ge H}}\sqrt{N_g}
\right)^2.
\end{aligned}
\tag{12}
\]
Cauchy and (11) give
\[
\left(\sum_{g\in\mathcal G_{\ge H}}\sqrt{N_g}\right)^2
\le
|\mathcal G_{\ge H}|
\sum_gN_g
\le
n^{4+o(1)}/H.
\]
Therefore
\[
\boxed{
\sum_t
\left|
\frac1{n^2}
\sum_{N_g\ge H}\frac{C_g(t)}{N_g}
\right|^2
\ll
\frac{D\,n^{o(1)}}{H}.
}
\tag{13}
\]

Take
\[
H=n^{1-o(1)}.
\]
Then the entire large-row sector, **including every cross-row interaction**, is already
\[
\boxed{
n^{-1+o(1)}.
}
\tag{14}
\]

Thus long AP-like score rows are not the final obstruction.

## 5. Exact surviving row-coupled problem

After (10)--(14), a failure of the target can be assumed to come entirely from rows satisfying
\[
\boxed{
2\le N_g<n^{1-o(1)}.
}
\tag{15}
\]
(The \(N_g=1\) rows create no nonzero conditional output.)

Moreover:

- each row's self-energy is already \(n^{-2+o(1)}\) in aggregate;
- rows of near-linear size are harmless even collectively;
- the active obstruction is only the off-diagonal covariance
  \[
  \boxed{
  \sum_{g\ne h}
  \sum_{t\ne0}
  \frac{C_g(t)C_h(t)}
       {n^4N_gN_h}.
  }
  \tag{16}
  \]

This is the cleanest row formulation of the endpoint problem.

## 6. Why generic functional analysis cannot finish (16)

For an arbitrary multiset of integer frequencies partitioned into residue rows, (16) can be large even when every exact frequency has multiplicity one: take many two-element rows
\[
\{b_g,b_g+t\}
\]
with the same carry \(t\).

So no theorem based only on

- row sizes;
- exact score multiplicity;
- or the projection identity

can prove the target.

The remaining saving must use that all exact frequencies are the **same cubic difference set**
\[
\omega=P(x)-P(y)
\]
coming from only \(n\) physical roots.

This is precisely the cubic carry / cross-row chirp problem.

## 7. Next

The correct next calculation is now restricted to the medium/small rows (15).

Insert the exact cubic cofactor identity
\[
\omega=(x-y)q_{x-y}(y)
\]
into the covariance (16), and use the already-proved complete-field orthogonality
\[
q_j(y)-q_k(y)
=
(j-k)(3ay+a(j+k)+b)
\]
**before** absolute values.

Any successful cross-row estimate only needs to treat the rows (15); the diagonal and large-row sectors are already paid at the normalized \(n^{-1}\) scale.
