# A01 checkpoint — uniform physical bilinear chirp theorem refuted

**CLAIM — PROVED obstruction; main theorem OPEN.**

For
\[
\mathcal F_s(\xi)
=
\sum_{\phi(x')-\phi(x)=\xi}
u_{x'}\overline{u_x}
e_p(s(P(x')-P(x))),
\]
one has
\[
\sum_\xi|\mathcal F_s(\xi)|^2
=
\frac1p\sum_r
\left|\sum_xu_xe_p(sP(x)-r\phi(x))\right|^4.
\]

Choosing
\[
u_x=e_p(-sP(x))
\]
cancels the cubic phase and gives
\[
\mathcal F_s(\xi)=r_{\phi(A)-\phi(A)}(\xi).
\]

Since
\[
3a\phi(x)+b^2=(3ax+b)^2,
\]
choose \(A\) by taking square roots of the quadratic residues in a cyclic
interval of length \(2\sqrt p\).  Averaging over interval shifts guarantees
one such interval contains \(\gg\sqrt p\) quadratic residues.  Its sumset
has size \(O(\sqrt p)\), so for
\[
n=|A|\asymp\sqrt p,\qquad M=p\asymp n^2,
\]
\[
E_+(\phi(A))\gg n^3.
\]
Therefore
\[
\boxed{
\sum_\xi|\mathcal F_s(\xi)|^2\gg n^3.
}
\]

So the hoped-for uniform \(n^{2+o(1)}\) bilinear endpoint-chirp theorem is
**false even for genuine rank-one physical weights at critical height**.

**IMPACT.** The new complete chirp frame remains valid, but it cannot close
A01 after forgetting the first-prime score row.  The score-row label,
common exact carry, reciprocal \(1/N_g\) normalization, and tiny-row
mutual-Sidon geometry are mathematically essential.

**NEXT.** Prove or refute a **row-conditioned** bilinear chirp/carry theorem
on the one bad cell.  Do not pursue a uniform arbitrary-\(A\) rank-one
endpoint-transition estimate.

**FILES.**
- \`notes/a01-rank-one-chirp-obstruction.md\`
