# C01 checkpoint — the unique quadratic rooted-hyperbola coherence character is target-scale by Mellin normalization

**Status: PROVED payment of the only nonprincipal \(\chi^2=1\) exception. Scalar eighth remains OPEN only on characters with \(\chi^2\ne1\).**

The rooted native-hyperbola checkpoint proves that, inside one fixed physical
native cell \((\tau,c)\), the petal-petal kernel for the same physical
multiplicative character \(\chi\) is, up to diagonal vertex gauges,
\[
K_\chi(a_i,a_j)=\chi^2(a_j-a_i).
\]

For every nonquadratic \(\chi\), this is a Paley/Gauss kernel of complete
operator norm \(\sqrt p\).

The unique nonprincipal algebraic full-coherence exception is the quadratic
character
\[
\chi_2,
\qquad
\chi_2^2=1.
\]

This exception is already target-scale globally for a simpler reason:
the exact A01 Mellin decomposition carries the normalization
\[
\frac1{p-1}.
\]
There is only one such quadratic character.

Let
\[
N_{\tau,c}\ge0,
\qquad c\ne0,
\]
be the genuine native matched-label masses.  Put
\[
m_\tau=\sum_{c\ne0}N_{\tau,c}.
\]
The total matched mass satisfies
\[
\sum_\tau m_\tau
=
\sum_{\tau,c\ne0}N_{\tau,c}
\le1
\]
under the genuine A01 three-code normalization.

For the quadratic mode,
\[
M_\tau(\chi_2)
=
\sum_{c\ne0}\chi_2(c)N_{\tau,c}.
\]
Therefore
\[
|M_\tau(\chi_2)|
\le m_\tau
\]
and
\[
\sum_\tau|M_\tau(\chi_2)|^2
\le
\sum_\tau m_\tau^2
\le
\left(\sum_\tau m_\tau\right)^2
\le1.
\]

Consequently its exact contribution to the nonprincipal A01 block is
\[
\boxed{
\frac1{p-1}
\sum_\tau
|M_\tau(\chi_2)|^2
\le
\frac1{p-1}.
}
\tag{1}
\]

On the retained first-prime scale
\[
p=n^{2+o(1)},
\]
\[
\boxed{
Q_{\chi_2}
\le n^{-2+o(1)}.
}
\tag{2}
\]

Thus the quadratic rooted-hyperbola coherence is a real algebraic exception,
but it is harmless at the scalar target because it occupies only one Mellin
character.

The principal character was already paid separately by A01's original
negative rank-one correction / principal-product theorem.  Hence every
fixed-power excess in the live centered block may now be assumed to occur
among
\[
\boxed{
\chi\ne1,\chi_2
\quad\Longleftrightarrow\quad
\chi^2\ne1.
}
\tag{3}
\]

This is exactly the branch on which the rooted petal-petal kernel has
complete norm
\[
\sqrt p.
\]

## Important limitation

Equation (2) does **not** by itself close the remaining nonquadratic
characters.

A rooted fan forced by a fixed-power heavy cell can have only
\(n^\delta\) petals for small fixed \(\delta\), and on such a small
compression the trivial support norm \(n^\delta\) is smaller than
\(\sqrt p\asymp n\).

Therefore the next gain must use the **global collection of rooted fans /
row-pair coherence book**, not merely the operator norm of one small
compressed Paley block.

No global STATUS.md / HANDOFF.md edit is made.
