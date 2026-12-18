# A divisor transpose for independently factored real intercepts

18 December 2026 UTC. **A bound on genuine intercept fibres and on
recoverable intercept relations. It does not restrict the whole
direction Gram to a small intercept menu.**

Use actual balanced factorizations of four \(y\)-friable roots,
with all eight positive factors at most \(T^{1/2+o(1)}\) and
\(y\ll(\log T)^{3/2}\). Retain the original real integer equality
\[
                      ax+by=cz+dw=s .
\]
Use a deterministic genuine factorization where desired; allowing
all actual factorizations of any prescribed physical roots cost
only \(T^{o(1)}\). No assumption of commuting or synchronized
cofactor choices is made.

## 1. Exact transpose of a physical cross-intercept difference

Let the two signed real cross-intercepts be \(dz-bx\) and \(ay-cw\),
and put \(L=(dz-bx)-(ay-cw)\). From each half form the two actual
integer products
\[
 \begin{split}
 S=(a+b)(x+y),\qquad&D=(a-b)(x-y),\\
 S'=(c+d)(z+w),\qquad&D'=(c-d)(z-w).
 \end{split}
\]
The physical equality gives exactly
\[
             S+D=S'+D'=2s,\qquad
             S'-S=L,\qquad D-D'=L .
\]
Thus for a fixed arbitrary integer \(L\), the first true half
determines both opposite products, not just a congruence.
If \(D'\ne0\), the two integer divisor decompositions of \(S'>0\)
and \(D'\ne0\) give at most \(T^{o(1)}\) possibilities for
\((c+d,z+w,c-d,z-w)\), including signs. These four quantities
determine the actual opposite half. Counting the first genuine
half gives \(T^{2/3+o(1)}\) words. If \(D'=0,D\ne0\), instead
expose the opposite half, which recovers the first one.

If both difference products vanish, then \(L=0\). The first half
has an equal pair of coordinates, so its complete true inventory
is at most \(T^{1/2+o(1)}\). At fixed \(S'\), either \(c=d\) or
\(z=w\). In each case the common value divides \(S'\), and the
remaining two true coordinates have a fixed sum. There are at
most \(T^{1/6+o(1)}\) choices. The entire double-zero branch is
therefore \(T^{2/3+o(1)}\), without divisor counting at zero.

Consequently every fixed \(L\), irrespective of its magnitude
or sign, supports at most \(T^{2/3+o(1)}\) actual words, even
in the mutually separated Farey directions. A preset menu
of \(T^{1/12-\epsilon}\) true intercepts is paid by a fixed
power. It also works for a genuine interval of width \(J\)
and one actual residue modulo \(m\), with factor \(1+J/m\) in
place of the menu size. There is no assertion that all words
satisfy such a restriction.

A finer row statement holds off the double-zero branch. If
the actual physical sum \(s\) and the actual \(L\) are both
specified, choose the half with a nonzero target product on
the other side. Its physical pair can be chosen from the
true row of size \(r_s\), with only divisor-many factorizations.
The other half is then recovered as before. Thus the number
at each actual \((s,L)\) is at most \(r_s T^{o(1)}\),
and a genuine sparse joint menu can use this bound instead of
the worst-case full-height one.

## 2. A bounded-degree transfer between the two true intercepts

More generally for each actual physical sum \(s\) prescribe any
relation between the values \(S,S'\). Suppose its two degrees are
at most \(K\): each exposed value has at most \(K\) neighbors
on the other side, in either orientation. For each such neighbor
of an exposed true first half, use \(D'=2s-S'\). When this
product is nonzero, its factorization and that of \(S'\) recover
the literal opposite half as above. If \(D'=0,D\ne0\), apply
the reverse degree and recover the first half. The total of
these branches at each \(s\) is at most \(K r_s T^{o(1)}\).
Since \(\sum_s r_s\le T^{2/3+o(1)}\), this gives a whole
inventory bound \(K T^{2/3+o(1)}\). The double-zero branch is
already paid unconditionally.

An example is a fixed nonzero rational affine multiplier in
\(S'=rS+L_0\), or a short menu of such maps, retaining only
integer targets. The physical equality alone gives no bound
on the degree of the actual unrestricted \(S,S'\) relation.
A near-coincidence modulo an outer modulus does not fix the
literal integer intercept: at full height even one residue
class can contain \(1+T/m\) values. No power saving for the
full signed fourth moment follows from this transfer.

Direct finite replay checked the product and intercept identities
on 116,846 actual balanced-word samples, including both asymmetric
zero products and the double-zero branch.
