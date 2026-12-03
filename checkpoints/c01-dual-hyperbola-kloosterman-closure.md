# C01 checkpoint 14 — joint-label dual-hyperbola Gram at the \(n^{-1}\) scale

**Status: PROVED joint-label harmonic upper; NOT a scalar/C01 closure.**  
Branch: \`research/c01-global-endpoint-sum\`  
Issue: #22

This checkpoint attacks the exact residual isolated in
\`notes/a01-modular-three-code-dual-hyperbola.md\`.

The key observation is that the global row coherence does **not** need a
new cross-row large sieve.  After the modular pair-score coordinate \(C\)
is Fourier transformed, the remaining \((A,B)\)-measure is sufficiently
flat that the classical Weil bound for one Kloosterman hyperbola gives the
missing full power of \(n\).

At the genuine first-prime scale
\[
p=n^{2+o(1)},
\]
the nonzero dual-hyperbola Gram term is
\[
\boxed{O(n^{-1+o(1)})}.
\]
The coordinate-axis Fourier blocks are smaller:
\[
\boxed{O(p^{-1}+ (pn)^{-1})=O(n^{-2+o(1)})}.
\]

This proves the harmonic upper for the **joint modular difference label**
\((\Delta C,\Delta A\Delta B)\) asked for in A01 checkpoint
\`a01-modular-three-code-dual-hyperbola.md\`.

**Integration audit correction.**  The normalized scalar lower
\(\sum_{p,t}W_p(t)^2\) does **not** keep \(\Delta C\).  Summing the
switching coordinate projects exactly to the \(\gamma=0\) Fourier mode.
Therefore the estimate below cannot be substituted directly for the scalar
target.  The theorem is a strict intermediate result: it closes the
three-code joint-label Gram while leaving the already-known zero-score
projection obstruction intact.

## 1. First-prime three-code measure

Fix one good first prime \(p\) and its injective root core.

For a retained positive conditional record
\[
r=(x,y,z,w)
\]
put
\[
U=(x,w),\qquad V=(y,z),
\]
\[
C=T(U)=T(V)\pmod p,
\]
\[
A=\Phi(U),\qquad B=\Phi(V),
\]
with
\[
T(a,b)=P(a)+P(b),\qquad
\Phi(a,b)=\phi(a)+\phi(b),
\]
\[
\phi(X)=3a_3X^2+2a_2X.
\]

Let
\[
f(C,A,B)\ge0
\]
be the genuine first-prime row-normalized pushforward.  The physical atom
weight is
\[
\lambda_r=\frac1{n^2N_g},
\]
so
\[
\|f\|_1\le1.
\tag{1}
\]

A01 already proves the modular three-code fibre
\[
(C,A,B)\longmapsto r
\]
has size at most \(36\), and hence
\[
\boxed{
\|f\|_2^2\le \frac{36p}{n^4}.
}
\tag{2}
\]

## 2. Two projection-flatness bounds

The new input needed below is only one-dimensional weaker than (2).

### 2.1 Forget \(C\): the \((A,B)\)-projection has mass at most \(12/n\) per cell

Define
\[
m(A,B)=\sum_C f(C,A,B).
\]

Fix \(A,B\).

For each first root \(x\), the equation
\[
\phi(w)=A-\phi(x)
\]
is quadratic in \(w\), so there are at most two residue roots \(w\).
Thus there are at most
\[
2n
\]
actual outer pairs \(U=(x,w)\) with potential \(A\).

Once \(U\) is fixed, its pair-score residue
\[
C=T(U)
\]
is fixed.  The modular pair-code theorem gives at most \(6\) inner pairs
\(V\) with
\[
T(V)=C,\qquad \Phi(V)=B.
\]
Therefore
\[
\boxed{
\#\{r:(A(r),B(r))=(A,B)\}\le12n.
}
\tag{3}
\]

Since every atom has weight at most \(n^{-2}\),
\[
m(A,B)\le\frac{12}{n}.
\tag{4}
\]
Together with \(\sum m\le1\),
\[
\boxed{
\|m\|_2^2
\le
\frac{12}{n}.
}
\tag{5}
\]

### 2.2 Forget one potential: the \((C,A)\) and \((C,B)\) projections

Fix \(C,A\).  There are at most \(6\) outer pairs \(U\) with
\[
T(U)=C,\qquad\Phi(U)=A.
\]
For each such \(U\), the inner pair \(V\) only needs
\[
T(V)=C.
\]
On the injective root core, fixing the first endpoint of \(V\) determines
the second score residue uniquely, so there are at most \(n\) actual
ordered \(V\)'s.

Hence every \((C,A)\)-cell contains at most \(6n\) physical records.
The same holds for \((C,B)\).  Therefore, if
\[
m_{CA}(C,A)=\sum_B f(C,A,B),
\qquad
m_{CB}(C,B)=\sum_A f(C,A,B),
\]
then
\[
\boxed{
\|m_{CA}\|_2^2,\ \|m_{CB}\|_2^2
\le
\frac6n.
}
\tag{6}
\]

No pseudorandomness of the sparse root set is used in (3)--(6).

## 3. Fourier transform in the pair-score coordinate

For
\[
\gamma\in\mathbf F_p
\]
define
\[
h_\gamma(A,B)
=
\sum_C f(C,A,B)e_p(-\gamma C).
\tag{7}
\]
Then
\[
\widehat f(\gamma,r,s)
=
\sum_{A,B}h_\gamma(A,B)e_p(-rA-sB).
\]

Put
\[
a_\gamma=\|h_\gamma\|_2^2.
\tag{8}
\]

By (5),
\[
\boxed{
a_\gamma
\le
\|m\|_2^2
\le
\frac{12}{n}
}
\tag{9}
\]
uniformly in \(\gamma\).

Parseval in \(C\), followed by (2), gives
\[
\boxed{
\sum_\gamma a_\gamma
=
p\|f\|_2^2
\le
\frac{36p^2}{n^4}.
}
\tag{10}
\]

Consequently
\[
\boxed{
\sum_\gamma a_\gamma^2
\le
\frac{432p^2}{n^5}.
}
\tag{11}
\]

Also, by positivity of \(f\),
\[
\boxed{
\|h_\gamma\|_1\le1.
}
\tag{12}
\]

## 4. One dual hyperbola: Weil + projection flatness

For
\[
\kappa\in\mathbf F_p^\times
\]
let
\[
S_{\gamma,\kappa}
=
\sum_{\substack{r,s\ne0\\rs=\kappa}}
|\widehat f(\gamma,r,s)|^2.
\tag{13}
\]

Expanding in \((A,B)\) gives the restriction kernel
\[
\sum_{r\ne0}
e_p\!\left(
-r\Delta A-\frac{\kappa}{r}\Delta B
\right).
\tag{14}
\]

If
\[
\Delta A=\Delta B=0,
\]
the kernel is \(p-1\).

Otherwise:

- on either coordinate axis it has absolute value \(1\);
- when both differences are nonzero, the classical Weil bound gives
  absolute value at most \(2\sqrt p\).

Therefore, for every \((\gamma,\kappa)\),
\[
\boxed{
S_{\gamma,\kappa}
\le
p\,a_\gamma
+
2\sqrt p\,\|h_\gamma\|_1^2
\le
p\,a_\gamma+2\sqrt p.
}
\tag{15}
\]

On the other hand, every nonzero frequency pair \((r,s)\) lies on exactly
one dual hyperbola, so two-dimensional Parseval gives
\[
\boxed{
\sum_{\kappa\ne0}S_{\gamma,\kappa}
\le
p^2a_\gamma.
}
\tag{16}
\]

Combining (15)--(16),
\[
\sum_{\kappa\ne0}S_{\gamma,\kappa}^2
\le
p^3a_\gamma^2
+
2p^{5/2}a_\gamma.
\tag{17}
\]

Summing \(\gamma\) and using (10)--(11),
\[
\boxed{
\frac1{p^3}
\sum_{\gamma,\kappa\ne0}
S_{\gamma,\kappa}^2
\le
\frac{432p^2}{n^5}
+
\frac{72p^{3/2}}{n^4}.
}
\tag{18}
\]

At the genuine first-prime scale
\[
p=n^{2+o(1)},
\]
this is
\[
\boxed{
\frac1{p^3}
\sum_{\gamma,\kappa}S_{\gamma,\kappa}^2
\ll
n^{-1+o(1)}.
}
\tag{19}
\]

This is exactly the first, potentially positive term in A01's
nonzero-frequency Gram formula.  The second term there is subtractive, so
(19) is already a valid upper bound for the full \(r,s\ne0\) block.

## 5. Coordinate axes are smaller

For completeness, the additive Fourier representation of the nonzero
product fibres can be audited without discarding the axes.

Let
\[
F_\gamma(r,s)
=
|\widehat f(\gamma,r,s)|^2.
\]

For \(w\ne0\), define
\[
K_w(r,s)
=
\sum_{u\ne0}e_p(-ru-sw/u).
\]
Then
\[
K_w(0,0)=p-1,
\]
\[
K_w(0,s)=-1\quad(s\ne0),
\]
\[
K_w(r,0)=-1\quad(r\ne0).
\tag{20}
\]

Hence the entire axis contribution to
\[
H_{\gamma,w}
=
\sum_{r,s}F_\gamma(r,s)K_w(r,s)
\]
is independent of \(w\):
\[
A_\gamma
=
(p-1)F_\gamma(0,0)
-
R_\gamma
-
Q_\gamma,
\tag{21}
\]
where
\[
R_\gamma
=
\sum_{s\ne0}F_\gamma(0,s),
\qquad
Q_\gamma
=
\sum_{r\ne0}F_\gamma(r,0).
\]

The exact correlation-energy normalization is
\[
p^{-5}\sum_\gamma\sum_{w\ne0}|H_{\gamma,w}|^2.
\tag{22}
\]

We now bound (21).

First,
\[
F_\gamma(0,0)\le1,
\]
and Parseval in \(C\) gives
\[
\sum_\gamma F_\gamma(0,0)^2
\le
\sum_\gamma F_\gamma(0,0)
\le p.
\tag{23}
\]

Next define
\[
q_\gamma(B)
=
\sum_{C,A}f(C,A,B)e_p(-\gamma C),
\qquad
b_\gamma=\|q_\gamma\|_2^2.
\]
Then
\[
R_\gamma\le p\,b_\gamma.
\tag{24}
\]
Pointwise,
\[
b_\gamma\le1,
\]
while Parseval in \(C\), using (6), gives
\[
\sum_\gamma b_\gamma
=
p\|m_{CB}\|_2^2
\le
\frac{6p}{n}.
\tag{25}
\]
Therefore
\[
\boxed{
\sum_\gamma R_\gamma^2
\le
\frac{6p^3}{n}.
}
\tag{26}
\]
The same estimate holds for \(Q_\gamma\).

Using
\[
|A_\gamma|^2
\le
3\bigl(
p^2F_\gamma(0,0)^2
+
R_\gamma^2
+
Q_\gamma^2
\bigr),
\]
equations (23), (26) give
\[
\sum_\gamma|A_\gamma|^2
\ll
p^3+\frac{p^3}{n}.
\tag{27}
\]

Since the axis term is constant in \(w\), its contribution to (22) is
\[
\boxed{
\ll
p^{-4}\sum_\gamma|A_\gamma|^2
\ll
\frac1p+\frac1{pn}.
}
\tag{28}
\]

At \(p=n^{2+o(1)}\),
\[
\boxed{
E_{\rm axis}
\ll n^{-2+o(1)}.
}
\tag{29}
\]

Cross terms between the axis part and the \(r,s\ne0\) part may be bounded
by
\[
|A+B|^2\le2|A|^2+2|B|^2.
\]
Thus (19) and (29) together give the full product-fibre Fourier energy
\[
\boxed{
E_{\rm product}
\ll
n^{-1+o(1)}.
}
\tag{30}
\]

## 6. Why this bypasses the earlier cross-row obstruction

The rowwise dual-hyperbola theorem bounds one \(L_g\) at a time and leaves
the phases of different score rows coherent.

The present argument never sums rowwise bounds.

Instead it uses two **global physical flatness facts before Fourier
restriction**:

1. the three-code \((C,A,B)\) is constant-fibre;
2. forgetting \(C\) enlarges a cell only to \(O(n)\), not \(O(n^2)\).

That one-dimensional projection loss is exactly compensated by the
square-root factor
\[
\sqrt p=n^{1+o(1)}
\]
in the Kloosterman Weil bound.

So the previously troublesome cross-row coherence is already encoded in
\(h_\gamma\); it is not estimated row by row.

## 7. External theorem audit

No modern incidence theorem is needed here.

Rudnev--Wheeler type point--Möbius-hyperbola incidence bounds operate on
unweighted Cartesian point sets and at the present critical
\(|A|\asymp\sqrt p\) scale do not preserve the reciprocal row weights.
The elementary complete Kloosterman bound is both sharper for this
specific Fourier kernel and exactly matched to the available projection
flatness.

Likewise the bountiful/gallant trace-sheaf bilinear theorems audited in
A03 do not attach to the natural induced monomial row sheaf.  The proof
above avoids that attachment entirely.

## 8. Integration audit: why this does not yet close C01

**PROVED.**
For the full three-code measure, retaining the switching residue
\(\Delta C\), the product-fibre collision energy obeys
\[
E_{\rm joint}(\Delta C,\Delta A\Delta B)
\ll n^{-1+o(1)}
\]
per genuine first prime.

**THE IRREVERSIBLE PROJECTION.**
The scalar same-level energy
\[
\sum_tW_p(t)^2
\]
is the total mass of same-\(t\) record pairs. It sums over their switching
offsets. In the three-code Fourier representation this is the projection
\[
\sum_{\Delta C}\quad\Longleftrightarrow\quad \gamma=0.
\]
Thus the scalar target does not average the \(\gamma\)-slices appearing in
(18).

For the projected measure \(m(A,B)=\sum_Cf(C,A,B)\), the same Kloosterman
calculation has first positive term
\[
p^{-2}\sum_\kappa S_{0,\kappa}^2.
\]
With only
\[
\|m\|_2^2\ll n^{-1},\qquad \|m\|_1\le1,
\]
the Weil estimate gives only the natural \(O(1)\) scale at
\(p\asymp n^2\), not \(O(n^{-1})\). This is exactly A01's
all-switch zero-score spectral obstruction.

So checkpoint 14 does **not** refute that obstruction; it pinpoints it:
all nonzero \(C\)-frequencies are collectively at target scale, and the
only remaining harmonic loss is the \(\gamma=0\) switching projection.

**NO LONGER NEEDED for the joint-label block.**
- a cross-row large sieve for nonzero \(\gamma\);
- summing fixed-\(\delta\) Gram slices by absolute values;
- a bare Fourier transform in \(\delta\).

**LIVE SUCCESSOR.**
Destroy or re-code the \(\gamma=0\) mode using a coordinate that is not a
coboundary of the row/pair-score endpoints. The existing exact candidate
is A01/A02's affine-center identity
\[
W_\square=-6L(\Delta_{\rm sw}-\Theta),
\]
or equivalently a cofactor / cycle-voltage coordinate retained before the
switching sum. A valid theorem must use the dependence of
\((L,\Theta)\) on the physical records; another uncentered hyperbola
restriction on the projected \((A,B)\)-measure cannot supply the missing
power.

No global STATUS/HANDOFF file is edited.
