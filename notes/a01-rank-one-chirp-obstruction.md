# A01 — sharp obstruction to a uniform rank-one endpoint-chirp bound

Status: **PROVED obstruction.**  The complete quadratic-chirp frame from
\`a01-endpoint-transition-quadratic-chirp-frame.md\` cannot be upgraded to a
uniform \(n^{2+o(1)}\) bound for arbitrary physical rank-one coefficients.
The common score-row / exact-carry structure is genuinely necessary.

## 1. The bilinear endpoint-transition form

For a good prime \(p\nmid6a\), a nonzero additive frequency
\(s\in\mathbf F_p^\times\), a physical root set \(A\subset\mathbf F_p\), and
weights \(|u_x|\le1\), define
\[
\mathcal F_s(\xi)
=
\sum_{\substack{x,x'\in A\\
\phi(x')-\phi(x)=\xi}}
u_{x'}\overline{u_x}\,
e_p\!\left(s(P(x')-P(x))\right),
\qquad
\phi(x)=3ax^2+2bx.
\tag{1}
\]

This is exactly the physical rank-one coefficient class that remained after
the complete endpoint-chirp frame.

Fourier transform in the potential increment gives
\[
\sum_\xi \mathcal F_s(\xi)e_p(-r\xi)
=
\left|
\sum_{x\in A}
u_x\,e_p(sP(x)-r\phi(x))
\right|^2.
\tag{2}
\]
Hence Parseval yields the exact identity
\[
\boxed{
\sum_{\xi\in\mathbf F_p}|\mathcal F_s(\xi)|^2
=
\frac1p
\sum_{r\in\mathbf F_p}
\left|
\sum_{x\in A}
u_x e_p(sP(x)-r\phi(x))
\right|^4.
}
\tag{3}
\]

Thus the desired bilinear chirp estimate is precisely a fixed-\(s\)
cubic/quadratic fourth-moment theorem with arbitrary physical coefficients.

## 2. Physical weights can cancel the cubic chirp completely

Choose
\[
\boxed{
u_x=e_p(-sP(x)).
}
\tag{4}
\]
Then every summand in (1) has phase one:
\[
u_{x'}\overline{u_x}
e_p(s(P(x')-P(x)))=1.
\]
Therefore
\[
\boxed{
\mathcal F_s(\xi)
=
r_{\phi(A)-\phi(A)}(\xi),
}
\tag{5}
\]
and
\[
\boxed{
\sum_\xi|\mathcal F_s(\xi)|^2
=
E_+(\phi(A)).
}
\tag{6}
\]

So a uniform \(n^{2+o(1)}\) theorem would imply near-Sidon additive energy
for \(\phi(A)\) for every physical \(A\), which is false.

## 3. Critical-height physical sets with \(E_+(\phi(A))\gg n^3\)

Complete the square:
\[
\boxed{
3a\phi(x)+b^2=(3ax+b)^2.
}
\tag{7}
\]
Thus, up to an invertible affine change, the potential image is the set of
quadratic residues.

Let
\[
L=\lfloor 2\sqrt p\rfloor.
\]
Among all cyclic intervals
\[
J_t=\{t,t+1,\ldots,t+L-1\}\subset\mathbf F_p,
\]
the average number of nonzero quadratic residues is
\[
L\frac{p-1}{2p}.
\]
Hence some interval \(J\) contains at least
\[
\frac{L(p-1)}{2p}
\gg \sqrt p
\]
quadratic residues.

Put
\[
B'=\mathrm{QR}_p^\times\cap J.
\]
Then
\[
|B'|\asymp\sqrt p.
\tag{8}
\]
Because \(J\) is a cyclic arithmetic progression of length \(L<p/2\),
\[
|B'+B'|
\le
|J+J|
\le
2L-1
\ll |B'|.
\tag{9}
\]
Cauchy therefore gives
\[
\boxed{
E_+(B')
\ge
\frac{|B'|^4}{|B'+B'|}
\gg
|B'|^3.
}
\tag{10}
\]

For every \(z^2\in B'\), choose one square root \(z\), put
\[
x=(z-b)(3a)^{-1}\pmod p,
\]
and choose its representative in \(\{1,\ldots,p\}\).
Let \(A\) be the resulting physical root set.  Then
\[
n:=|A|=|B'|\asymp\sqrt p,
\qquad
M=p\asymp n^2,
\tag{11}
\]
and by (7), \(\phi(A)\) is an invertible affine image of \(B'\).
Additive energy is invariant under such affine changes, so
\[
\boxed{
E_+(\phi(A))\gg n^3.
}
\tag{12}
\]

Combining (6) and (12),
\[
\boxed{
\sum_\xi|\mathcal F_s(\xi)|^2
\gg n^3
}
\tag{13}
\]
for a genuine critical-height physical set and genuine rank-one root
weights.

## 4. What this refutes

The following natural successor is false:
\[
\sum_\xi|\mathcal F_s(\xi)|^2
\ll n^{2+o(1)}
\qquad
\text{uniformly for arbitrary }A,u.
\tag{14}
\]

More generally, the bounded complete chirp frame cannot be lifted through
the physical coefficient matrix
\[
u_{x'}\overline{u_x}
\]
without retaining additional first-prime structure.  The rank-one nature
alone does not prevent saturation: the weights may absorb the entire cubic
transition phase.

This is a sharp normalization obstruction, not merely a weakness of the
proof technique.

## 5. Strongest surviving replacement

The actual A01 bad cell has much more structure than the countermodel used
above:

1. both chords lie in the **same first-prime score row**;
2. their exact score difference is one common nonzero carry \(t\);
3. the cell uses super-square-root many distinct row colors;
4. every active row is tiny:
   \[
   N_g\le n^{\delta/4+o(1)};
   \]
5. the union of the active derivative-potential row sets is mutual-Sidon;
6. the first-prime conditional coefficient includes the canonical
   reciprocal factor \(1/N_g\).

The obstruction only shows that the theorem cannot forget these constraints.

The correct successor is therefore a **row-conditioned bilinear chirp
estimate**.  Any viable bound must keep at least the score-row label and the
common exact carry until after the chirp cancellation is used.

Equivalently, return to the normalized covariance
\[
\sum_{g\ne h}\sum_t
\frac{C_g(t)C_h(t)}{n^4N_gN_h},
\]
but now on the sharpened bad-cell regime of superlinearly many tiny,
mutual-Sidon rows.  A generic endpoint-transition large sieve is no longer a
valid target.
