# Checkpoint: fixed nonzero levels are nearly injective in chord product

**A07 status: PROVED second branch-local theorem; full generic fixed-level target remains OPEN.**

After depressing the fixed cubic, write a four-root record at nonzero level as
\[
\tau=f(u_1)-f(u_2)-f(u_3)+f(u_4),\qquad f(u)=u^3+\kappa u,
\]
and set
\[
d_1=u_1-u_2,\quad d_2=u_3-u_4,\quad
J=d_1d_2.
\]

For fixed \(J\ne0\), the exact scalar equation becomes
\[
3d_1s_1^2-3d_2s_2^2
=
4\tau-d_1^3+d_2^3-4\kappa(d_1-d_2),
\]
where \(s_i\) are the two chord sums.

* If the right side is nonzero, divisor enumeration of \(d_1d_2=J\) plus the uniform binary quadratic norm bound gives
  \[
  m_{\tau,J}^{\rm nr}\ll M^\eta.
  \]
* If the right side vanishes, put \(h=d_1-d_2,\ g=d_1+d_2\).  Then
  \[
  16\tau=h(3g^2+h^2+16\kappa),
  \]
  so \(h\mid16\tau\), leaving only divisor-many gap pairs on the entire fixed level.  Each homogeneous norm component is at most two affine lines and contributes at most \(n\) actual records.  Thus the whole resonant part is
  \[
  O(M^\eta n).
  \]

Consequently, after deleting a target-sized resonant part, every nonzero fixed level is nearly injective in the chord product:
\[
\#\{J:m_{\tau,J}^{\rm nr}>0\}\gg M^{-\eta}m_\tau^{\rm nr}.
\]
In particular a level of size \(n^{1+\delta}\) must realize \(n^{1+\delta-o(1)}\) distinct chord products.

Globally the nonlinear collision budget is
\[
\sum_{\tau,J}(m_{\tau,J}^{\rm nr})^2\ll M^\eta n^4.
\]

This interfaces with main's smooth-secant identity
\[
\Delta^2=J(Jh^2+4R),
\]
so the surviving fixed-level excess is simultaneously broad in \(J\) and in the previously known resultant \(R\).

Proof: notes/fixed-level-chord-product-fibres.md.

Regression: experiments/fixed_level_chord_product_checks.py.

**NEXT:** exploit the joint \((J,R)\) square constraint across a broad fixed-level family; do not spend another round proving isolated fixed-\(J\) multiplicity bounds.


## Strengthening: three quadratic coordinates are broad

Apply the same binary-norm argument to both opposite-sign matchings and to the same-sign side grouping.  After deleting \(O(M^\eta n)\) records from a fixed nonzero level, each of
\[
A=(u_1-u_2)(u_4-u_3),\qquad
B=(u_1-u_3)(u_4-u_2),\qquad
C=(u_1+u_4)(u_2+u_3)
\]
has fixed-value fibre \(O(M^\eta)\).  Moreover
\[
R=AB,\qquad
A-B=(u_1-u_4)(u_2-u_3).
\]
Thus a fixed-power bad level is simultaneously broad in both factors of its resultant and in an absolute side-centre product.  Its surviving record graph has subpower degree on the \(A\)-side and \(B\)-side, while the existing fixed-resultant theorem gives subpower product multiplicity.

This is now the preferred A07 input for the next incidence step.


## Further strengthening: pair fibres and exact triple degree

With
\[
A=(u_1-u_2)(u_4-u_3),\quad
B=(u_1-u_3)(u_4-u_2),\quad
C=(u_1+u_4)(u_2+u_3),
\]
introduce
\[
h=(u_1+u_4)-(u_2+u_3),\quad
T=u_1+u_2+u_3+u_4,
\]
\[
u=(u_1-u_4)+(u_2-u_3),\quad
v=(u_1-u_4)-(u_2-u_3).
\]
Then
\[
4A=h^2-v^2,\qquad
4B=h^2-u^2,\qquad
4C=T^2-h^2,
\]
and
\[
16\tau=3hT^2+6Tuv+h^3+16\kappa h+3h(u^2+v^2).
\]

These identities give, with no resonant deletion,
\[
m_{\tau,A,B},\ m_{\tau,A,C},\ m_{\tau,B,C}\ll M^\eta.
\]
Moreover \(h\) satisfies the explicit degree-six equation
\[
(8\tau-5h^3-6h(C-A-B)-8\kappa h)^2
=9(h^2+4C)(h^2-4A)(h^2-4B),
\]
whose leading term after subtraction is \(16h^6\).  Hence
\[
m_{\tau,A,B,C}\le48.
\]

So every two-coordinate projection of a bad fixed level is almost collision-free, and the full three-product map has absolute bounded multiplicity.
