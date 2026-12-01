# Checkpoint: rooted fixed-level rows are divisor-sized

**A07 status: PROVED root-incidence theorem; full generic fixed-level target remains OPEN.**

After the integral depressed-coordinate change \(f(u)=u^3+\kappa u\), fix one root \(u_1=x\), one nonzero scalar level \(\tau\), and the ordinary defect
\[
h=u_1-u_2-u_3+u_4.
\]
Then
\[
\boxed{
\tau-\bigl(f(x)-f(x-h)\bigr)
=
3(u_2+u_3)(u_2-x+h)(u_3-x+h).
}
\]

If the left side is nonzero, ordered divisor factorization gives only \(M^{o(1)}\) completions. If it vanishes, the two factors \(u_2=x-h\) and \(u_3=x-h\) force cross-side root cancellation and are excluded on the four-distinct branch; the remaining factor \(u_2+u_3=0\) corresponds in physical coordinates to one fixed bounded root sum and contributes only \(O_P(1)\).

Hence
\[
d_{\tau,h}(x)\ll M^\eta
\]
for every root, level and ordinary defect, in every slot.

Consequently any high-degree root is broad in ordinary defects:
\[
\#\{h:d_{\tau,h}(x)>0\}\gg M^{-\eta}d_\tau(x),
\]
and
\[
\sum_{\tau,x,h}d_{\tau,h}(x)^2\ll M^\eta n^4.
\]

This is the missing root-incidence-to-label interface highlighted by A05. It does not yet improve the total rooted completion bound \(B_3\), because a high-degree root may still spread over many \(h\)'s.

Proof: notes/a07-rooted-fixed-level-factorization.md.

Regression: experiments/a07_rooted_fixed_level_factorization.py.

**NEXT:** combine this rooted \(h\)-dispersion with the global low-codegree \((A,B,C)\) product coordinates. A bad level must now be simultaneously broad around high-degree roots in \(h\) and globally in all quadratic product projections.


## Rooted factor products

The same divisor mechanism also gives
\[
d_{\tau,A}(x),\ d_{\tau,B}(x)\ll M^\eta
\]
for a fixed root \(x\), where
\[
A=(u_1-u_2)(u_4-u_3),\qquad
B=(u_1-u_3)(u_4-u_2).
\]
Indeed a signed divisor of \(A\) fixes the first gap and root \(u_2\), the complementary divisor fixes \(u_4-u_3\), and the remaining scalar equation is a genuine quadratic.

Thus every high-degree root must be broad simultaneously in \(h,A,B\), not only in \(h\).
