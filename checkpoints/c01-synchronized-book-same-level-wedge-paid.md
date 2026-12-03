# C01 checkpoint — same-crossed-level wedges in a synchronized B09 book are only linear

**Status: PROVED positive diagonal cleanup for the C04 synchronized-book carrier. Scalar eighth remains OPEN.**

C04 checkpoints 12--13 start from one genuine fixed-\((p,t)\)
endpoint-disjoint cell and force a row-normalized Cartesian wedge mass
\[
\mathcal P
\ge
\frac{S^2}{M^{o(1)}n^2},
\]
where
\[
S=\sum_{g\ne h}\frac{A_{g,h}}{N_gN_h}
\]
is the original row-pair mass.

After the A04 covariance switch, one wedge
\[
(s,r,u)
\]
becomes two synchronized rooted B09 books with common center chords
\[
c,\qquad c'.
\]

For one leaf \(s=(d,d')\), the two crossed records have one exact crossed
level
\[
m_s
=
\omega(c)-\omega(d)
=
\omega(c')-\omega(d').
\]

C04 checkpoint 13 proves, for fixed center record \(r\) and fixed exact
integer \(m\),
\[
\boxed{
\#\{s:m_s=m\}\le M^{o(1)}.
}
\tag{1}
\]

This already pays the same-\(m\) diagonal of the Cartesian wedge at only
linear scale in \(S\).

Hence every fixed-power supercritical wedge reservoir may be assumed to
satisfy
\[
\boxed{m_s\ne m_u.}
\tag{2}
\]

Combined with the preceding fixed-affine-color cleanup, the live wedge has
simultaneously
\[
\boxed{
m_s\ne m_u,
\qquad
(z_s,\eta_s)\ne(z_u,\eta_u).
}
\tag{3}
\]

## 1. Rooted reciprocal-row loads

Fix a center record
\[
r\in\mathcal R_g(t).
\]

As in C04 checkpoint 12, define
\[
L(r)
=
\sum_{s\cap r=\varnothing}
\frac1{N_{h(s)}}.
\tag{4}
\]

Resolve by crossed exact level:
\[
L_m(r)
=
\sum_{\substack{s\cap r=\varnothing\\m_s=m}}
\frac1{N_{h(s)}}.
\tag{5}
\]

Since every
\[
N_h\ge1
\]
and (1) holds,
\[
\boxed{
L_m(r)\le M^{o(1)}.
}
\tag{6}
\]

## 2. Same-\(m\) wedge mass

The original row-normalized Cartesian wedge through \(r\) carries the
factor
\[
\frac1{N_g^2}.
\]

Define its same-crossed-level part
\[
\mathcal P_{\rm same\text{-}m}
=
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
\sum_m L_m(r)^2.
\tag{7}
\]

By (6),
\[
\sum_mL_m(r)^2
\le
M^{o(1)}
\sum_mL_m(r)
=
M^{o(1)}L(r).
\tag{8}
\]

Therefore
\[
\mathcal P_{\rm same\text{-}m}
\le
M^{o(1)}
\sum_g
\frac1{N_g^2}
\sum_{r\in\mathcal R_g(t)}
L(r).
\tag{9}
\]

C04's exact identity
\[
\sum_{r\in\mathcal R_g(t)}L(r)
=
N_gd_g
\tag{10}
\]
gives
\[
\mathcal P_{\rm same\text{-}m}
\le
M^{o(1)}
\sum_g\frac{d_g}{N_g}
\le
\boxed{
M^{o(1)}S
}
\tag{11}
\]
because \(N_g\ge1\) and \(\sum_gd_g=S\).

No signed cancellation is used.

## 3. Comparison with the forced quadratic wedge scale

C04 checkpoint 12 proves
\[
\mathcal P
\ge
\frac{S^2}{M^{o(1)}n^2}.
\tag{12}
\]

If the original fixed cell is supercritical,
\[
S\ge n^{2+\varepsilon-o(1)}
\]
for some fixed \(\varepsilon>0\), then
\[
\frac{\mathcal P_{\rm same\text{-}m}}{\mathcal P}
\le
M^{o(1)}
\frac{n^2}{S}
=
n^{-\varepsilon+o(1)}.
\tag{13}
\]

Thus the same-\(m\) diagonal is negligible.

The surviving wedge mass satisfies
\[
\boxed{
\mathcal P_{m\ne m'}
=
\mathcal P-\mathcal P_{\rm same\text{-}m}
=
(1-o(1))\mathcal P.
}
\tag{14}
\]

## 4. Exact translation exposed by two different book levels

For two leaves
\[
s=(d,d'),
\qquad
u=(e,e')
\]
through the same center,
\[
m_s=\omega(c)-\omega(d),
\]
\[
m_u=\omega(c)-\omega(e).
\]

Hence
\[
\boxed{
m_s-m_u
=
\omega(e)-\omega(d).
}
\tag{15}
\]

On the synchronized minus-book,
\[
m_s-m_u
=
\omega(e')-\omega(d')
\tag{16}
\]
as well.

Therefore every live cross-\(m\) wedge produces two synchronized exact
binary-score translations
\[
\boxed{
\omega(e)-\omega(d)
=
\omega(e')-\omega(d')
=
m_s-m_u
\ne0.
}
\tag{17}
\]

This is a genuine integer identity.

## 5. Fixed cross-level pair is subpower

Fix the center \(r\) and two exact crossed levels
\[
m_1\ne m_2.
\]

By (1), there are only \(M^{o(1)}\) leaves at each level. Hence the number
of ordered leaf pairs
\[
(s,u)
\]
with
\[
(m_s,m_u)=(m_1,m_2)
\]
is
\[
\boxed{M^{o(1)}.}
\tag{18}
\]

Thus the surviving supercritical wedge family is broad in ordered crossed
level pairs, and therefore broad in the exact nonzero translation
\[
\Delta m=m_s-m_u
\]
unless many different pairs share one difference.

The latter possibility is now an exact additive-energy question on the
rooted book-level set, rather than an endpoint-fibre problem.

## 6. Combine with the affine-center-color cleanup

C01's fixed-affine-color weighted KST theorem pays every wedge whose two
edges lie in the same nonneutral affine-center graph
\[
(z,\eta).
\]

Therefore the live Cartesian/B09 book carrier may simultaneously assume
\[
\boxed{
\begin{aligned}
m_s&\ne m_u,\\
(z_s,\eta_s)&\ne(z_u,\eta_u),\\
\lambda_{\rm C02}(r,s)&\ne\lambda_{\rm C02}(r,u).
\end{aligned}
}
\tag{19}
\]

Each individual exact color
\[
(\tau,z,\Theta)
\]
still has bounded forward/reverse fibre, and each exact crossed level
\(m\) has only \(M^{o(1)}\) leaves.

There is no remaining one-color or one-level fan.

## 7. Successor

The next live positive quantity is the additive energy of crossed book
levels through one center:
\[
E_m(r)
=
\sum_{\Delta\ne0}
\left|
\{(s,u):
m_s-m_u=\Delta\}
\right|_{\rm row\text{-}weighted}^2.
\]

Equation (17) identifies the same \(\Delta\) simultaneously on the plus and
minus physical chords.

A high \(E_m(r)\) should therefore be attacked by the existing exact
translation / pair-gap collision tools:

- A01 pair-gap collision budget;
- C04 two-center exact-translation Schur theorem;
- B03 turn-vector decoder after one more shared leaf is introduced.

The key point is that another fixed-\(m\) fibre theorem is no longer useful;
that diagonal is already paid by (11).

No global STATUS.md or HANDOFF.md edit is made.
