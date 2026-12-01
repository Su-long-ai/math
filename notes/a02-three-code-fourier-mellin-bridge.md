# A02 × A01 — three-code incidence and full Fourier--Mellin duality

**Status: PROVED interface + quantified residual loss.**

The two-dimensional A02 hyperbola theorem controls the centered product
\(W_\square\) after forgetting the first-prime score coordinate.  A01's
current signed transform keeps that coordinate.  Its modular three-code is

\[
(C,A,B)\in\mathbf F_p^3,
\]

where

\[
C=P(x)+P(w)\equiv P(y)+P(z)\pmod p,
\]

\[
A=\phi(x)+\phi(w),\qquad
B=\phi(y)+\phi(z),
\qquad
\phi(u)=3au^2+2bu.
\]

A01 has proved that, on the genuine first-prime core,

\[
\boxed{\text{one fixed }(C,A,B)\text{ code has at most }36\text{ actual lifts}.}
\tag{1}
\]

For two records,

\[
\Delta_{\rm sw}=\Delta C,
\qquad
W_\square=-\Delta A\,\Delta B.
\tag{2}
\]

This note combines (1)--(2) with the translated-hyperbola argument and then
takes additive Fourier transform in \(\Delta C\) and Mellin transform in
\(W_\square\).

## 1. Fixed modular \((\Delta C,W)\) has three-code incidence scale

Let \(\mathcal R\) be a record family inside one genuine first-prime color
\(p\).  Push it to \(\mathbf F_p^3\) by the code \((C,A,B)\).  Let
\(w(z)\ge0\) be the multiplicity of a code point and put

\[
m=\sum_z w(z).
\]

By (1),

\[
\max_z w(z)\le36.
\tag{3}
\]

Fix

\[
\tau\in\mathbf F_p,
\qquad
c\in\mathbf F_p^\times.
\]

Count ordered pairs of code points satisfying

\[
C'-C=\tau,
\qquad
(A'-A)(B'-B)=c.
\tag{4}
\]

For a base point \(z=(C,A,B)\), the possible targets lie on the curve

\[
\Gamma_z(\tau,c):
\quad
C'=C+\tau,\qquad
(A'-A)(B'-B)=c.
\tag{5}
\]

Two distinct such curves meet in at most two points:

* if their base \(C\)-coordinates differ, their target \(C'\)-planes are
  disjoint;
* if the base \(C\)-coordinates agree, subtracting the two hyperbola
  equations gives an affine line, hence at most two intersections.

The weighted Cauchy argument from
\`a02-assigned-prime-hyperbola-incidence.md\` therefore applies verbatim.
For general point-weight cap \(K\),

\[
N_{\tau,c}^2\le3K m^3.
\tag{6}
\]

With \(K=36\),

\[
\boxed{
N_{\tau,c}
\le
6\sqrt3\,m^{3/2}.
}
\tag{7}
\]

Thus retaining the score coordinate removes the former
\(M^{\eta/2}n^{1/2}\) point-weight factor from a fixed nonzero centered-residue
fibre.

The already-proved A02 feature-equality deletion pays the sectors
\(\tau=0\) and \(c=0\) on the high colored branch, so (7) applies exactly to
the live nondegenerate residue code.

## 2. Complex weighted version

Let now

\[
F:\mathbf F_p^3\to\mathbf C
\]

be any complex weight with

\[
M_1=\sum_z |F(z)|,
\qquad
\max_z|F(z)|\le K.
\]

Define

\[
\mathcal N_{\tau,c}(F)
=
\sum_{\substack{z,z'\\
C'-C=\tau\\
(A'-A)(B'-B)=c}}
F(z)\overline{F(z')}.
\tag{8}
\]

Triangle inequality and the weighted incidence proof give

\[
\boxed{
|\mathcal N_{\tau,c}(F)|
\le
\sqrt{3K}\,M_1^{3/2}.
}
\tag{9}
\]

Since every ordered pair belongs to at most one \((\tau,c)\),

\[
\sum_{\tau,c\ne0}|\mathcal N_{\tau,c}(F)|
\le M_1^2.
\]

Therefore

\[
\boxed{
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}(F)|^2
\le
\sqrt{3K}\,M_1^{7/2}.
}
\tag{10}
\]

## 3. Three-dimensional Fourier transform

Use the unnormalized transform

\[
\widehat F(\gamma,r,s)
=
\sum_{C,A,B}
F(C,A,B)e_p(-\gamma C-rA-sB).
\tag{11}
\]

For \(c\ne0\), let

\[
K_c(r,s)
=
\sum_{u\ne0}e_p(-ru-sc/u).
\]

The shift correlation formula is

\[
\boxed{
\mathcal N_{\tau,c}(F)
=
\frac1{p^3}
\sum_{\gamma,r,s}
|\widehat F(\gamma,r,s)|^2
e_p(-\gamma\tau)
K_c(r,s).
}
\tag{12}
\]

For a nontrivial multiplicative character \(\chi\), define

\[
\mathcal M_{\lambda,\chi}
=
\sum_{\tau\in\mathbf F_p}
e_p(\lambda\tau)
\sum_{c\ne0}\chi(c)\mathcal N_{\tau,c}(F).
\tag{13}
\]

The additive transform in \(\tau\) fixes \(\gamma=\lambda\), while the Mellin
transform in \(c\) gives the same Gauss-square diagonalization as in the
two-dimensional note.  Hence

\[
\boxed{
\mathcal M_{\lambda,\chi}
=
\frac{G(\chi)^2}{p^2}
\sum_{r,s\ne0}
|\widehat F(\lambda,r,s)|^2
\overline{\chi(rs)}.
}
\tag{14}
\]

Let

\[
E_{\lambda,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat F(\lambda,r,s)|^2.
\tag{15}
\]

Since \(|G(\chi)|=\sqrt p\),

\[
\left|
\sum_{\kappa\ne0}
E_{\lambda,\kappa}\overline{\chi(\kappa)}
\right|
=
p\,|\mathcal M_{\lambda,\chi}|.
\tag{16}
\]

Thus A01's exact Fourier coordinates \((\gamma,r,s)\) and its dual hyperbolas
\(rs=\kappa\) are jointly diagonalized by the physical shift code
\((\Delta C,W_\square)\).

## 4. Full \((\gamma,\kappa)\) variance bound

Put

\[
\overline E_\lambda
=
\frac1{p-1}\sum_{\kappa\ne0}E_{\lambda,\kappa}.
\]

Apply additive Plancherel in \(\tau\) and multiplicative Plancherel in \(c\).
From (16),

\[
\begin{aligned}
(p-1)
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
&=
p^2
\sum_{\lambda,\chi\ne1}
|\mathcal M_{\lambda,\chi}|^2\\
&\le
p^2\,
p(p-1)
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}(F)|^2.
\end{aligned}
\]

Therefore

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\le
p^3
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}(F)|^2.
}
\tag{17}
\]

Combining with (10),

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\le
p^3\sqrt{3K}\,M_1^{7/2}.
}
\tag{18}
\]

This is the full score-slice version of the A02--A01 Mellin bridge.  No
separate triangle sum over the \(p\) Fourier score slices is used.

## 5. Genuine row-normalized atom scale

A01's true conditional atom weights are at most

\[
n^{-2}
\]

in absolute value.  Combining this with the modular code fibre (1), the
normalized three-code point weight satisfies

\[
\boxed{
K_{\rm wt}\le36n^{-2}.
}
\tag{19}
\]

The full positive conditional mass is at most one, so for every signed
pushforward formed by attaching unit phases,

\[
M_1\le1.
\tag{20}
\]

Equations (10) and (18) give

\[
\boxed{
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\ll n^{-1},
}
\tag{21}
\]

and

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\ll
\frac{p^3}{n}.
}
\tag{22}
\]

At the genuine fixed-ratio first-prime scale

\[
p=n^{2-o(1)},
\]

this is

\[
\boxed{
\sum_{\lambda,\kappa}
|E_{\lambda,\kappa}-\overline E_\lambda|^2
\ll
n^{5+o(1)}.
}
\tag{23}
\]

## 6. Exact residual factor

The normalized three-code incidence alone therefore reaches an
\(n^{-1}\)-scale physical \((\Delta C,W)\) energy.

To gain one further full factor of \(n\), one would need

\[
\sum_{\tau,c\ne0}
|\mathcal N_{\tau,c}|^2
\ll n^{-2+o(1)}.
\tag{24}
\]

Then (17) would improve the dual-hyperbola variance from \(n^{5+o(1)}\) to

\[
n^{4+o(1)}.
\]

This is exactly the one-power gap that already appears in A01's sharp static
row-kernel obstruction.  The agreement is structural, not accidental:

* pure incidence / point-fibre information supplies the first \(n^{-1}\);
* the missing second \(n^{-1}\) cannot come from another positive marker or
  static code refinement;
* it must come from the signed row phase, cofactor-chirp orthogonality, or a
  shared-root cancellation mechanism.

Thus the A02/A01 integration has reduced the current signed problem to one
precise quantitative target:

\[
\boxed{
\text{gain one additional factor }n^{-1}
\text{ in the physical }(\Delta C,W_\square)\text{ energy.}
}
\tag{25}
\]

## 7. Next theorem to attempt

The most direct source of the missing factor is A01's exact cofactor chirp
orthogonality.  In the row-factorized representation

\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_g(\gamma,r,s)L_{-g}(\gamma,r,s)}{N_g},
\]

one should apply the cofactor orthogonality **before** taking absolute values
in the \((\tau,c)\) energy expansion.

If this gains square-root cancellation across the \(n\)-scale active rows,
(24) follows at the required scale.  If not, the failure must exhibit a
shared-root row alignment that can be handed to A04/A09's rectangle code.
