# Natural binary score retunes: genuine auxiliary nonzero probes and their stationary baseline

**Proved:** a nonzero two-parameter auxiliary retune of the original signed
eight-root book, with no raw-sum mark kept in that output. A finite-field
complete model already produces the entire leading stationary scale, even
with the true cubic conservation enforced modulo the auxiliary prime. No
upper for the centered physical residual is claimed.

Let \(f(x)=ax^3+bx^2+c_0x+e\in\mathbb Z[x]\), \(a\ne0\), \(A\subset[1,M]\),
and \(T,\mathcal H_{\bf s}\) as in the [mixed-gap note](support-astra63-mixed-cubed-gap-deformation.md).
Suppose \(\mathcal H_{\bf s}\ge T/L,\ T\ge n^{5+\delta}\), with all heights
polynomial in \(n\) and \(L=M^{o(1)}\). Here \({\bf s}\) is fixed; for the
ordinary old \(H(d)\) take \((0,0,d,d)\). For an actual ordered quartet
\(P=(x_1,x_2,x_3,x_4)\) let \(v_P=x_1+x_2\),
\(u_P=x_1-x_2\), and \(D_P=f(x_1)+f(x_2)\). Define the fixed polynomials
\[
 B(v)=3av+2b,\qquad \Pi(v)=av^3+2bv^2+4c_0v+8e .
\]
The exact binary identity is
\[
 4D_P-\Pi(v_P)=B(v_P)u_P^2 . \tag{1}
\]
No finite-field model is used to replace an actual raw pair.

## 1. The unmatched original probe

Let \(q\asymp Q=n^\beta\) be an odd auxiliary prime, outside the finitely
many coefficient exceptions, and call a true quartet good if
\(B(v_P)u_P\ne0\bmod q\). Source and target use the same good-mask.
For fixed original total \(H\), the two shores use the same vector
\(z_P=e(\sum_i s_i f(x_i))\) and its conjugate. In particular the unmarked
good book \(H_g=\sum_H|\sum_{P\text{ good},\,f(P)=H} z_P|^2\) is positive.
Throughout this note \(f(P)\) denotes the sum of the four scores.

Here \(H_g=(1+o(1))\mathcal H_{\bf s}\) for most \(q\) in the bank. To see it
first remove the actual roots in the finite exceptional raw pair sum
\(B(v_P)=0\), which costs \(O_f(T^{7/8})\) by Hölder. For a same-shore
repeated pair \(x_1=x_2\), put \(b_H=\sum_x r_2(H-2f(x))\). A true binary
score has \(L\) representations except at the possible single exceptional
score (by the usual depressed cubic sum factorization, or (1)).
That exceptional score occurs for \(O_f(1)\) choices of \(x\) for fixed
\(H\), so \(\sup b_H\ll Ln,\ \sum b_H=n^3\). By Cauchy the true bad count is
\(\ll Ln^2\sqrt T=o(T/L)\). The remaining bad pair condition involves a
nonzero actual integer \(B(v_P)u_P\), with only \(O_\beta(1)\) prime divisors
in the bank. This costs at most \(LT/Q\) on average in the original book,
before any auxiliary mark. All absolute cut bounds remain valid with the
fixed old phases.

Define for \(\gamma\bmod q\)
\[
 S_\gamma=
   \sum_{\substack{P,Q'\ \mathrm{good}\\ f(P)=f(Q')}}
    z_P\overline{z_{Q'}}
    \chi\left(\frac{4D_{Q'}-\Pi(v_P)}{B(v_P)}
                 +\gamma(v_{Q'}-v_P)\right), \tag{2}
\]
with \(\chi\) the Legendre character extended by zero. The sum over \(\gamma\)
of the unmatched rows vanishes; on matched rows (1) returns \(+1\). If
\(H_m=\sum_{H,v\bmod q}|\sum_{P\text{ good},\,f(P)=H,\,v_P=v}z_P|^2\),
then
\[
 \sum_\gamma S_\gamma=qH_m,\qquad H_m\ge H_g/q. \tag{3}
\]
This is a same-shore partition of an actual positive exact-total
decomposition, not a Cauchy assertion for two unrelated shifted sets.

At \(\gamma=0\) the matrix on the source read \(v\) and the target binary
score \(D\) is
\(\chi(B(v))\chi(4D-\Pi(v))\). Its operator norm is \(O(\sqrt q)\):
the complete translates of \(\chi\) have additive Fourier norm
\(\sqrt q\), and the row map \(\Pi\) has bounded fibres.
For each \(H\) the two weight vectors are the source \(v\bmod q\) and
target \(D\bmod q\) marginals, with the same goodness mask. Their squared
norm sums over \(H\) are each \(\ll LT/q\) for typical \(q\). Indeed,
nonzero actual read differences contribute only for \(O_\beta(1)\) primes.
For equal actual \(D\), the energy is at most \(T_4^2\ll Ln^4\) by separating
the two true binary scores. For equal actual \(v\), fix the two complete
tail pairs of roots. If their true score difference \(d\ne0\), then by
(1) \(B(v)\mid 4d\), leaving \(L\) values of \(v\), and
\((u-u')(u+u')=4d/B(v)\) has \(L\) possibilities. If \(d=0\), the tail count
is at most \(T_4\), and head raw sums and \(u^2=u'^2\) give at most
\(O(n^2)\) possibilities, plus the already covered one special \(v\).
So this energy is also \(\ll Ln^4\). Positivity after absolute-value
majorization lets us use these bounds for the signed weight vectors.
Cauchy over \(H\) now gives \(|S_0|\ll LT/\sqrt q=o(H_g)\).
We chose \(\beta\) small, so \(n^4\ll T/Q\), and incorporated only
subpower prime-bank constants into \(L\).

It follows from (3) that a genuine \(\gamma\ne0\) has
\(\operatorname{Re}S_\gamma\gg\mathcal H_{\bf s}/q\). Gauss inversion
then gives some **nonzero** \(h\bmod q\) with a true literal target phase
\[
 e_q\left(h\left[
     \frac{4D_{Q'}-\Pi(v_P)}{B(v_P)}
                    +\gamma(v_{Q'}-v_P)\right]\right)
 \tag{4}
\]
against the same signed **unmatched** good original book, with
modulus at least \(\mathcal H_{\bf s}/(Lq^{3/2})\). The target score
coefficient \(4h/B(v_P)\) is chosen from the earlier true source read,
and the target raw-linear coefficient \(h\gamma\) is genuinely nonzero.
All the phases except these retunes are left in their original slots.
By taking \(\beta<\delta/3\), this primitive result can exceed
\(n^{5+\delta/2-o(1)}\). It is not a new lower at an unmodified ordinary
score displacement.

## 2. Explicit stationary complete model

First let the two early pairs be independent over \(\mathbb F_q\), with
the same good mask. Write \(s=v_P,\ t=v_{Q'},\ u=u_{Q'}\).
In these coordinates (2) is the character of
\[
 (B(t)u^2+K)/B(s),\qquad
 K=(t-s)\big[a(t^2+st+s^2)+2b(t+s)+4c_0+\gamma B(s)\big].
\]
For fixed \(s,t\) with \(B(s)B(t)\ne0\), the exact sum over \(u\ne0\) is
\[
 q{\bf1}_{K=0}\chi(B(s)B(t))
       -\chi(B(s)B(t))-\chi(B(s)K). \tag{5}
\]
The middle double sum vanishes. The diagonal \(s=t\) in the first term
gives \(q(q-1)\). Off-diagonal \(K=0\), set \(x=B(s),y=B(t)\); the tangency
conic is
\[
 x^2+xy+y^2+9a\gamma x+12(3ac_0-b^2)=0 . \tag{6}
\]
For \(\gamma\ne0\) and a smooth conic, \(xy\) has a simple zero: if the
constant term is nonzero, use either \(x=0\) intersection with \(y\ne0\);
otherwise use \(y=0,x=-9a\gamma\). Thus the \(\chi(xy)\) sum is
\(O(\sqrt q)\) by the Weil bound on the conic. If the conic splits into
lines, the constant term is \((9a\gamma)^2/3\ne0\); the \(x\)- and
\(y\)-zeros on each affine line are distinct, and its character sum is
\(O(1)\). If nonsplit and singular, only the centre can be rational.
Deleting the finitely many diagonal or zero-coordinate intersections
does not affect the error. Finally for each fixed regular \(s\), the last
term in (5) is the character of a degree-three polynomial in \(t\), thus
nonsquare, giving \(O(\sqrt q)\) per \(s\). After summing, dividing by
\(q^3\) and including the source \(u_P\ne0\) factor \(1-1/q\),
\[
  q^{-4}\sum_{\text{independent early pairs, good}} \chi(\cdots)
             = q^{-1}+O(q^{-3/2})\qquad(\gamma\ne0). \tag{7}
\]

The same leading term holds when all eight coordinates are over
\(\mathbb F_q\) and required to satisfy the true scalar score conservation
modulo \(q\). For fixed head scores \(D_P,D_{Q'}\), the tail completion
weight is \(C_{4,q}(D_P-D_{Q'})=q^3+q^{-1}\sum_{r\ne0}|S_f(r)|^4
e_q(r(D_P-D_{Q'}))\), up to reversing \(r\).
The error has absolute Fourier mass \(O(q^2)\) by the cubic Weil bound.
At each \(r\ne0\) the complete source \(u_P\ne0\) sum is a quadratic
Gauss sum \(O(\sqrt q)\), since the kernel depends on \(v_P\), but not
on \(u_P\). The remaining three early coordinates cost \(q^3\).
The full tail error is therefore \(O(q^{11/2})\), while the main term is
\(q^6+O(q^{11/2})\) from (7). The total eight-coordinate complete
score-conservation count is \(q^7+O(q^4)\). Consequently the normalized
complete value in (2) for \(\gamma\ne0\) is again
\[
 q^{-1}+O(q^{-3/2}). \tag{8}
\]
The "unmatched" nonzero mode in (4) therefore retains the full expected
stationary scale. This computation explains why an uncentered receiver
below that scale cannot follow merely from the complete mod-\(q\)
geometry. Nor is the leading scale a certificate of a true scalar
eighth-moment excess. The missing analytic step is a lower for the
physical, stationary-centered residual, or a bound on the untouched
original centre that uses information not present in (8).
