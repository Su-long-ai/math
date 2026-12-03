# B09/A02 scalar-source placement — gauge collapse and the affine-center Mellin gain

**Status: PROVED scalar-source no-go + exact quotient-character operator. The unrestricted scalar eighth remains OPEN.**

This note continues the moving-denominator scalar Fourier lift checkpoint.
The previous checkpoint proved that the literal A02 moving denominator can be
carried exactly without freezing it. Here we place that identity back on the
**true fixed-scalar-level record source**.

Two sharply different facts emerge:

1. the additive quotient phase that reconstructs the original switching
   frequency is only a diagonal-unitary gauge on the true record space, so it
   cannot by itself create a scalar saving;
2. the genuinely centered quotient
   \[
   \Delta-\Theta=\frac{(\Delta A)(\Delta B)}{6\,\Delta\Sigma}
   \]
   has a nonprincipal Mellin kernel of complete operator norm \(p^{3/2}\),
   whereas its additive analogue has a real \(p^2\)-scale characteristic
   cone.

Thus the denominator is not the remaining counting problem. The live issue is
whether the **actual B09 non-coboundary character** supplies the reciprocal
denominator on the same physical atoms before the original row-normalized
source is split over outer anchors.

Throughout \(p>3\) is the genuine first prime and
\[
P(X)=X^3+\kappa X.
\]

## 1. True fixed-level record source

A physical record is an edge
\[
e=(U,V),\qquad U=(x,w),\quad V=(y,z),
\]
with genuine scalar score
\[
\tau(e)=T(U)-H(V),
\]
where
\[
T(U)=P(x)+P(w),\qquad H(V)=P(y)+P(z).
\]

Fix one exact scalar level
\[
\tau(e)=t.
\]
For two actual records \(e_0,e_1\) on this same level, put
\[
\Delta=T(U_1)-T(U_0).
\]
Because both records have the same scalar score,
\[
\boxed{
\Delta
=
H(V_1)-H(V_0).
}
\tag{1}
\]

The A02 same-level rectangle uses exactly these two physical records and
recovers the same \(\Delta\) from
\[
\Delta
=
\frac{
6\Delta_\square R
-ab(K_0+4\kappa)
-3cd
}{
2(a-b)
}
\tag{2}
\]
on the already-paid branch \(a-b\ne0\).

Define the true record coordinate
\[
C(e):=T(U).
\]
Then (1) says simply
\[
\boxed{
\Delta=C(e_1)-C(e_0).
}
\tag{3}
\]

## 2. The recovered additive scalar phase is a unitary gauge

For every additive frequency \(\xi\),
\[
e_p(\xi\Delta)
=
e_p(\xi C(e_1))
\overline{e_p(\xi C(e_0))}.
\tag{4}
\]

Let \(D_\xi\) be multiplication on the physical record space by
\[
(D_\xi f)(e)=e_p(\xi C(e))f(e).
\]
For any operator \(K\) on those records,
\[
K_\xi(e_0,e_1)
=
e_p(\xi(C(e_1)-C(e_0)))K(e_0,e_1)
\]
is exactly
\[
\boxed{
K_\xi=D_\xi^* K D_\xi.
}
\tag{5}
\]
Therefore
\[
\boxed{
\|K_\xi\|_{2\to2}=\|K\|_{2\to2}.
}
\tag{6}
\]

This remains true on the weighted physical Hilbert space carrying the original
reciprocal row masses: multiplication by a unit phase is unitary for **any**
positive diagonal measure. In particular no \(N_g\) or \(N_h\) is changed.

Hence the additive moving-denominator identity is a **lossless transport
identity**, not a new scalar cancellation theorem.

## 3. Why the two-dimensional quotient Fourier synthesis does not contradict this

The previous checkpoint proved, with
\[
A=2(a-b)\Delta,\qquad D=2(a-b),
\]
that
\[
1_{D\ne0}e_p(\xi A/D)
=
\frac1p
\sum_{\lambda\ne0}\sum_\mu
e_p\!\left(\lambda A+\mu D-\frac{\mu\xi}{\lambda}\right).
\tag{7}
\]

On the true source \(A=D\Delta\). For one fixed physical atom, the \(\mu\)-sum
in (7) is
\[
\sum_{\mu}
e_p\!\left(\mu\left(D-\frac{\xi}{\lambda}\right)\right).
\]
It vanishes unless
\[
\lambda D=\xi.
\tag{8}
\]
Exactly one \(\lambda\) survives for each moving \(D\ne0\), and the surviving
phase is \(e_p(\xi\Delta)\).

Thus the apparently broad \((\lambda,\mu)\)-synthesis does **not** create an
independent family of oscillations after the physical source constraint is
inserted. It collapses exactly to the diagonal gauge (4).

This is the scalar-source placement no-go that must accompany the earlier
complete \(p\)-norm Fourier calculation.

## 4. The nontrivial affine-center quotient

Now specialize only the centered A02 coordinate, using the standard
first-prime potentials
\[
A(e)=3(x^2+w^2),\qquad
B(e)=3(y^2+z^2).
\]
For two same-level records put
\[
L=\Sigma(e_1)-\Sigma(e_0),
\qquad
\Sigma(e)=x+y+z+w,
\]
and
\[
u=A(e_1)-A(e_0),\qquad
v=B(e_1)-B(e_0).
\]
The centered rectangle phase is
\[
W_\square=-uv.
\tag{9}
\]

On the live branch \(L\ne0\), the exact affine center from A01/A02 is
\[
\boxed{
\Theta
=
\Delta+\frac{W_\square}{6L}
=
\Delta-\frac{uv}{6L}.
}
\tag{10}
\]
Therefore
\[
\boxed{
\Delta-\Theta
=
\frac{uv}{6L}.
}
\tag{11}
\]

Unlike \(\Delta\), the right side of (11) is not a coboundary of a
one-record coordinate. This is the genuine moving-denominator object.

## 5. Additive quotient spectrum: a real characteristic cone

Fix \(c\in\mathbf F_p^\times\). On the complete difference space
\[
(L,u,v)\in\mathbf F_p^\times\times\mathbf F_p^2
\]
consider the additive kernel
\[
k_c(L,u,v)
=
1_{L\ne0}\,e_p(cuv/L).
\tag{12}
\]

Use additive Fourier characters
\[
e_p(\gamma \Sigma+rA+sB).
\]
The convolution eigenvalue is
\[
\lambda_c(\gamma,r,s)
=
\sum_{L\ne0,u,v}
e_p\!\left(
\frac{cuv}{L}
+\gamma L+ru+sv
\right).
\tag{13}
\]

For fixed \(L\), summing first in \(v\) forces
\[
u=-sL/c.
\]
Hence
\[
\lambda_c(\gamma,r,s)
=
p\sum_{L\ne0}
e_p\!\left(
L\left(\gamma-\frac{rs}{c}\right)
\right).
\tag{14}
\]
Thus
\[
\boxed{
\lambda_c(\gamma,r,s)
=
\begin{cases}
p(p-1),&\gamma=rs/c,\\
-p,&\gamma\ne rs/c.
\end{cases}
}
\tag{15}
\]
In particular
\[
\boxed{
\|k_c*\|_{2\to2}=p(p-1).
}
\tag{16}
\]

So the additive moving-center quotient has a genuine quadratic
characteristic cone
\[
\gamma=rs/c.
\]
It gives **no** square-root improvement over the \(p^2\) all-switch scale.

This is a rigorous failed route, not a deficiency of Cauchy or Schur.

## 6. Mellin quotient spectrum: exact \(p^{3/2}\) norm

Let \(\chi\) be a nonprincipal multiplicative character, extended by zero at
the origin. From (11),
\[
\chi(\Delta-\Theta)
=
\chi(6^{-1})\,
\chi(u)\chi(v)\overline{\chi(L)}.
\tag{17}
\]

Discard the harmless unit scalar \(\chi(6^{-1})\) and define
\[
m_\chi(L,u,v)
=
\overline{\chi(L)}\chi(u)\chi(v).
\tag{18}
\]
Its additive-Fourier eigenvalue factors exactly:
\[
\widehat m_\chi(\gamma,r,s)
=
\left(\sum_{L\ne0}\overline{\chi(L)}e_p(\gamma L)\right)
\left(\sum_u\chi(u)e_p(ru)\right)
\left(\sum_v\chi(v)e_p(sv)\right).
\tag{19}
\]

Every factor vanishes at zero additive frequency and is a Gauss sum of
magnitude \(\sqrt p\) at nonzero frequency. Consequently
\[
\boxed{
|\widehat m_\chi(\gamma,r,s)|
=
\begin{cases}
p^{3/2},&\gamma r s\ne0,\\
0,&\gamma r s=0.
\end{cases}
}
\tag{20}
\]
Therefore
\[
\boxed{
\|m_\chi*\|_{2\to2}=p^{3/2}.
}
\tag{21}
\]

This is an exact \(\sqrt p\) gain relative to the old all-switch character
kernel
\[
1_{L\ne0}\chi(u)\chi(v),
\]
whose zero-\(\Sigma\)-frequency mode has norm \(p(p-1)\).

The reciprocal denominator character \(\overline{\chi(L)}\) is exactly what
kills that zero-score mode.

## 7. Bounded physical fibre of the \((\Sigma,A,B)\) state at fixed scalar level

The complete convolution theorem above can be pulled back to actual records
without replacing the scalar variable.

Fix
\[
(t,\Sigma,A,B)\in\mathbf F_p^4.
\]
Write
\[
s=x+w,\qquad r=y+z=\Sigma-s,
\]
and
\[
Q_U=A/3,\qquad Q_V=B/3.
\]
For the depressed cubic,
\[
T(U)=\frac{3sQ_U-s^3}{2}+\kappa s,
\]
and similarly for \(H(V)\). The equation \(T(U)-H(V)=t\) becomes
\[
2t
=
sA-s^3-rB+r^3+2\kappa(s-r),
\qquad r=\Sigma-s.
\tag{22}
\]
As a polynomial in \(s\), its leading coefficient is \(-2\ne0\), so it has
at most three residue solutions.

For each \(s\), the pair \(U=(x,w)\) has prescribed sum \(s\) and prescribed
square sum \(Q_U\), hence prescribed product
\[
xw=(s^2-Q_U)/2
\]
and at most two ordered residue lifts. The same holds for \(V\).

Thus
\[
\boxed{
\#\{e:\ (\tau,\Sigma,A,B)=(t,\sigma,a,b)\}\le12
}
\tag{23}
\]
on the first-prime root-injective physical core.

Let \(R\) be the pushforward from actual records at level \(t\) to their
\((\Sigma,A,B)\)-state. Then
\[
\|R\|^2\le12.
\]
Hence the physical pullback of the Mellin quotient kernel satisfies
\[
\boxed{
\|R^*(m_\chi*)R\|_{2\to2}
\le12\,p^{3/2}.
}
\tag{24}
\]

The same bound is Hilbert-valued. Exact lifts, B09 provenance, original score
rows, A02 code, endpoint labels, and the original reciprocal row factors may
all remain in the coefficient Hilbert space. No crossed-row population is
introduced.

## 8. Why this does not automatically bound the old centered character

The original centered character is
\[
\chi(W_\square)=\chi(-uv).
\]
Using (11),
\[
\boxed{
\chi(W_\square)
=
\chi(-6)\chi(L)\chi(\Delta-\Theta).
}
\tag{25}
\]
Multiplying the quotient kernel (18) by \(\chi(L)\) cancels the crucial
\(\overline{\chi(L)}\). One returns exactly to
\[
\chi(u)\chi(v),
\]
and the old \(p^2\)-scale zero-\(\Sigma\) obstruction reappears.

Therefore the \(p^{3/2}\) theorem is **not** a hidden proof of the previous
A01 centered-character problem.

It is useful only when the actual physical operator already contains the
reciprocal denominator character before the outer-anchor square is taken.

## 9. Interface with the literal B09 port

The current literal B09 first-port denominator is
\[
B_{\rm B09}
=
(a-x)R_2(b,y)-(b-y)R_2(a,x),
\tag{26}
\]
equivalently
\[
B_{\rm B09}
=
(D-G)+2(s-t)\{e(2s+t)+q(s+2t)\}.
\tag{27}
\]
This is not the A02 affine-center denominator
\[
L=\Delta\Sigma.
\tag{28}
\]

No algebraic identification
\[
B_{\rm B09}
\equiv
(\text{vertex gauges})\cdot L
\]
has been proved on the same physical atom set.

Accordingly:

- the exact \(p^{3/2}\) theorem (24) is a valid A02 moving-denominator Mellin
  interface;
- the existing reverse-mixed B09 theorem remains a valid literal-B09
  moving-voltage/moving-Mellin interface;
- **they must not be identified merely because both contain a moving
  denominator.**

A successful B09/A02 scalar bridge must provide an exact role map showing
that the literal B09 character contributes the reciprocal \(L\)-character
(or another genuinely non-coboundary denominator character) on the same
source atoms, with the original \(1/(N_gN_h)\) weights still attached.

## 10. Exact next target

The additive denominator problem is now fully diagnosed:

\[
\boxed{
\text{A02 scalar quotient}
\quad\Longrightarrow\quad
\text{lossless gauge only}.
}
\]

The first genuinely saving complete operator is

\[
\boxed{
\chi\!\left(\frac{\Delta A\,\Delta B}{\Delta\Sigma}\right)
\quad\text{with norm}\quad
O(p^{3/2})
}
\]
on the fixed-level physical source, up to the absolute fibre \(12\).

The next task is therefore not another denominator count. It is to prove or
disprove an exact same-atom intertwiner
\[
\text{literal B09 non-coboundary phase}
\longrightarrow
\overline{\chi(\Delta\Sigma)}
\times
\text{A02 centered differences}
\]
before the scalar source is atomwise squared.

If the intertwiner fails, the failure must be recorded as an explicit
algebraic mismatch of denominators/roles, and the strongest surviving mixed
operator remains the literal reverse-B09 \(O(p)\) theorem rather than this
A02 \(p^{3/2}\) quotient theorem.
