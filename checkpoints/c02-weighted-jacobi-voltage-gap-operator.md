# C02 checkpoint 34 — weighted Jacobi/voltage gap operator has square-root norm

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED arbitrary-weight complete-gap operator bound. Scalar eighth remains open.

Checkpoint 33 proved that the B04 voltage coordinate
\[
c=\frac r{j-r}
\]
and the A01/B09 Jacobi phase
\[
\lambda=\frac{\Omega}{g}
\equiv \frac jr-\frac rj
\]
are related by
\[
\lambda=\Lambda(c)=\frac{2c+1}{c(c+1)}.
\]

Its first limitation was that a complete character sum does not automatically
control an arbitrary sparse physical weight.

That limitation disappears once one retains the **gap variable** instead of
collapsing immediately to the \(c\)-coordinate.

For a fixed nontrivial Jacobi character and one B04 voltage Fourier
frequency, the joint kernel depends only on the multiplicative ratio of the
two physical gaps.  It is therefore a convolution operator on
\(\mathbf F_p^\times\).  Multiplicative Fourier diagonalization plus the same
Weil/Fu--Wan estimate gives the true arbitrary-weight operator bound
\[
\boxed{
\|T_{\chi,\xi}\|_{\ell^2(\mathbf F_p^\times)\to\ell^2(\mathbf F_p^\times)}
\ll \sqrt p.
}
\tag{1}
\]

After the \(p^{-1}\) Fourier normalization used to impose one modular B04
voltage equation, this becomes
\[
\boxed{
p^{-1}\|T_{\chi,\xi}\|
\ll p^{-1/2}
=
n^{-1+o(1)}
}
\tag{2}
\]
on the live \(p=n^{2+o(1)}\) first-prime scale.

Unlike checkpoint 33's scalar complete kernel, (1) already allows arbitrary
complex gap weights.  The remaining global issue is no longer incomplete
support on one gap variable; it is the aggregation over voltage frequencies,
Jacobi characters, rows, and exact levels.

## 1. Ratio form of the joint kernel

Let
\[
G=\mathbf F_p^\times,
\qquad p>3.
\]
For two nonzero physical chord gaps
\[
j,r\in G
\]
on the cleaned off-diagonal chart, put
\[
\alpha=\frac jr.
\tag{3}
\]
The B04 defect is
\[
h=j-r,
\]
so for
\[
\alpha\ne1
\]
the voltage coefficient is
\[
\boxed{
c(j,r)
=
\frac r{j-r}
=
\frac1{\alpha-1}.
}
\tag{4}
\]

The integrator Jacobi phase is
\[
\boxed{
\lambda(j,r)
=
\frac jr-\frac rj
=
\alpha-\alpha^{-1}.
}
\tag{5}
\]

Thus both coordinates depend only on
\[
\alpha=j/r.
\]

Fix:
- a nontrivial multiplicative character
  \[
  \chi:\mathbf F_p^\times\to\mathbf C^\times,
  \]
  extended by \(\chi(0)=0\);
- an additive voltage frequency
  \[
  \xi\in\mathbf F_p.
  \]

Define the ratio kernel
\[
\boxed{
\kappa_{\chi,\xi}(\alpha)
=
\begin{cases}
\chi(\alpha-\alpha^{-1})
\,e_p\!\left(\dfrac{\xi}{\alpha-1}\right),
&\alpha\ne1,\\[2mm]
0,&\alpha=1.
\end{cases}
}
\tag{6}
\]

The antipodal value \(\alpha=-1\) has
\[
\alpha-\alpha^{-1}=0
\]
and is automatically killed by the nontrivial character extension.

## 2. Multiplicative convolution operator

For arbitrary
\[
f:G\to\mathbf C
\]
define
\[
\boxed{
(T_{\chi,\xi}f)(j)
=
\sum_{r\in G}
\kappa_{\chi,\xi}(j/r)f(r).
}
\tag{7}
\]

This is multiplicative convolution on \(G\).

Hence every multiplicative character
\[
\eta\in\widehat G
\]
is an eigenvector.  With the usual convention, the eigenvalue is
\[
\boxed{
\widehat\kappa_{\chi,\xi}(\eta)
=
\sum_{\substack{\alpha\in G\\\alpha\ne1}}
\kappa_{\chi,\xi}(\alpha)
\overline{\eta(\alpha)}.
}
\tag{8}
\]

Therefore
\[
\boxed{
\|T_{\chi,\xi}\|_{2\to2}
=
\max_{\eta\in\widehat G}
|\widehat\kappa_{\chi,\xi}(\eta)|.
}
\tag{9}
\]

No positivity, support density, or separability of \(f\) is assumed.

## 3. Convert every Mellin eigenvalue to a degree-three mixed character sum

Use the bijection
\[
c=\frac1{\alpha-1},
\qquad
\alpha=\frac{c+1}{c},
\tag{10}
\]
from
\[
G\setminus\{1\}
\]
to
\[
\mathbf F_p\setminus\{0,-1\}.
\]

Checkpoint 33 gives
\[
\alpha-\alpha^{-1}
=
\frac{2c+1}{c(c+1)}.
\tag{11}
\]

Substituting (10)--(11) into (8),
\[
\begin{aligned}
\widehat\kappa_{\chi,\xi}(\eta)
=
\sum_{c\ne0,-1}
&\chi(2c+1)\,
\overline{\chi(c)}\,
\overline{\chi(c+1)}\\
&\cdot
\overline{\eta(c+1)}\eta(c)\,
e_p(\xi c).
\end{aligned}
\tag{12}
\]

Equivalently,
\[
\boxed{
\widehat\kappa_{\chi,\xi}(\eta)
=
\sum_{c\ne0,-1}
\chi(2c+1)\,
(\eta\overline\chi)(c)\,
\overline{\chi\eta}(c+1)\,
e_p(\xi c).
}
\tag{13}
\]

This is a mixed character sum built from the three distinct linear factors
\[
2c+1,\qquad c,\qquad c+1.
\tag{14}
\]

The first factor always carries the nontrivial character \(\chi\), so the
multiplicative sheaf never becomes globally trivial as \(\eta\) varies.

## 4. Uniform square-root eigenvalue bound

### Nonzero additive frequency

If
\[
\xi\ne0,
\]
apply the Fu--Wan/Weil mixed-character estimate to (13).  The square-free
multiplicative divisor has degree at most three and the additive polynomial
has degree one.  Uniformly in \(\eta\),
\[
\boxed{
|\widehat\kappa_{\chi,\xi}(\eta)|
\le 3\sqrt p.
}
\tag{15}
\]

### Zero additive frequency

If
\[
\xi=0,
\]
(13) is a pure multiplicative character sum.

Even if one or both of the characters on \(c\) and \(c+1\) become trivial for
a special \(\eta\), the factor
\[
\chi(2c+1)
\]
remains nontrivial and has a simple zero at
\[
c=-1/2.
\]
No power of \(c\) or \(c+1\) can cancel that local valuation.  Therefore the
resulting rank-one Kummer sheaf is nontrivial.

The ordinary Weil bound gives, uniformly in \(\eta\),
\[
\boxed{
|\widehat\kappa_{\chi,0}(\eta)|
\le 3\sqrt p
}
\tag{16}
\]
with harmless slack.

Combining (15)--(16),
\[
\boxed{
\sup_{\xi\in\mathbf F_p}
\sup_{\eta\in\widehat G}
|\widehat\kappa_{\chi,\xi}(\eta)|
\le 3\sqrt p
}
\tag{17}
\]
for every nontrivial \(\chi\).

Hence, by (9),
\[
\boxed{
\|T_{\chi,\xi}\|_{2\to2}
\le 3\sqrt p.
}
\tag{18}
\]

The same Fu--Wan reference as checkpoint 33 suffices:
Lei Fu and Daqing Wan, *A Class of Incomplete Character Sums*,
Q. J. Math. 65 (2014), 1195--1211,
doi:10.1093/qmath/hau012.

## 5. Arbitrary weighted bilinear form

For arbitrary complex vectors
\[
a,b:G\to\mathbf C,
\]
(18) gives
\[
\boxed{
\left|
\sum_{\substack{j,r\in G\\j\ne r}}
a_j\overline{b_r}\,
\chi\!\left(\frac jr-\frac rj\right)
e_p\!\left(\xi\frac r{j-r}\right)
\right|
\le
3\sqrt p\,
\|a\|_2\|b\|_2.
}
\tag{19}
\]

In particular, for \(a=b\),
\[
\boxed{
\left|
\sum_{j\ne r}
a_j\overline{a_r}\,
\chi\!\left(\frac jr-\frac rj\right)
e_p\!\left(\xi\frac r{j-r}\right)
\right|
\le
3\sqrt p\sum_j|a_j|^2.
}
\tag{20}
\]

This is the weighted version that checkpoint 33 did not provide.

## 6. Collapse actual physical row weights to the gap vector

Fix one genuine first-prime score row
\[
g\ne0.
\]
For one physical chord
\[
e=(x,y)
\]
write
\[
j(e)=x-y.
\]

Let \(w_e\) be arbitrary complex physical weights, possibly already carrying:
- the exact integer carry Fourier phase from checkpoint 17;
- endpoint coefficients;
- deterministic A02/B03/B09 labels;
- any support deletion.

Group by the actual gap:
\[
a_j
=
\sum_{\substack{e\in\mathcal R_g\\j(e)=j}}w_e.
\tag{21}
\]

For fixed
\[
(g,j)
\]
the score equation
\[
P(y+j)-P(y)\equiv g\pmod p
\]
is quadratic in \(y\).  On the live large-first-prime chart,
\[
M/p=M^{o(1)},
\]
so one gap has only
\[
\boxed{M^{o(1)}}
\tag{22}
\]
physical row chords.

Therefore Cauchy gives
\[
\boxed{
\sum_j|a_j|^2
\le
M^{o(1)}
\sum_{e\in\mathcal R_g}|w_e|^2.
}
\tag{23}
\]

Combining with (20),
\[
\boxed{
\left|
\sum_{e\ne e'\in\mathcal R_g}
w_e\overline{w_{e'}}\,
\chi(\lambda(e,e'))\,
e_p(\xi c(e,e'))
\right|
\le
p^{1/2+o(1)}
\sum_{e\in\mathcal R_g}|w_e|^2.
}
\tag{24}
\]

This is a genuine arbitrary-physical-weight row estimate.

## 7. One modular voltage constraint supplies the missing normalized power

A modular linear voltage condition is imposed by
\[
1_{\mathcal V\equiv0\;(p)}
=
\frac1p
\sum_{\xi\in\mathbf F_p}
e_p(\xi\mathcal V).
\tag{25}
\]

On a minimal-p-adic-valuation edge of checkpoint 30, the normalized exact
level coefficient is a p-unit.  Its local contribution is therefore of the
form
\[
e_p(\xi u c)
\]
with
\[
u\in\mathbf F_p^\times.
\]
The change
\[
\xi\mapsto \xi u
\]
does not affect (18).

Consequently, **for one fixed nontrivial Jacobi character and one voltage
Fourier mode**, the \(p^{-1}\) from (25) turns (18) into
\[
\boxed{
\frac1p\|T_{\chi,\xi}\|
\le
3p^{-1/2}.
}
\tag{26}
\]

At
\[
p=n^{2+o(1)},
\]
\[
\boxed{
\frac1p\|T_{\chi,\xi}\|
\le
n^{-1+o(1)}.
}
\tag{27}
\]

This is now an arbitrary-weight operator saving, not merely a scalar
complete-sum cancellation.

## 8. Why this still does not close the global covariance

Equation (27) is the correct local exponent, but two aggregations remain:

1. the voltage delta (25) contains all
   \[
   \xi\in\mathbf F_p;
   \]
2. the A01/B09 signed expansion may contain many multiplicative characters
   \[
   \chi.
   \]

Taking absolute values and summing (26) over all \(\xi\) or all \(\chi\)
would destroy the gain.

Therefore the next theorem must retain the \((\chi,\xi)\) transform in
Hilbert space.

The good news is that the **physical support issue is no longer the
obstruction**: (24) already accepts arbitrary row weights.

The remaining problem is purely spectral:

> prove a square-summable joint \((\chi,\xi)\) estimate, or show that the
> actual A01/B09 coefficient occupies only a subcritical menu of these modes,
> before absolute values.

This is much narrower than checkpoint 33's successor.

## 9. Immediate successor: joint transform rather than another fibre bound

The two natural next calculations are:

### A. Plancherel in the voltage frequency

For each nontrivial \(\chi\), estimate
\[
\sum_{\xi}
\left|
\sum_{j\ne r}
a_j\overline{b_r}
\chi\!\left(\frac jr-\frac rj\right)
e_p\!\left(\xi\frac r{j-r}\right)
\right|^2.
\tag{28}
\]
This is an exact energy of the ratio/voltage map and can be compared with
the degree-two fibre of \(\Lambda(c)\) plus the known row gap multiplicity.

### B. Mellin Plancherel in the Jacobi phase

For fixed \(\xi\), sum (19) over nontrivial \(\chi\).  Multiplicative
orthogonality forces equality of the phase
\[
\lambda(j,r)=\lambda(j',r'),
\]
whose slope ratio has only the two branches
\[
\alpha=\alpha',
\qquad
\alpha\alpha'=-1.
\]
The same-ratio branch is multiplicative convolution-diagonal; the antipodal
branch is the explicit involution already isolated in the cofactor-phase
analysis.

Either calculation can potentially upgrade (26) from a fixed mode to the
actual joint transform needed by the row-normalized covariance.

No scalar-eighth closure is claimed.
