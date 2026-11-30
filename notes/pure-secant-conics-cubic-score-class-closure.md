# Pure-cube secant conics: a full fixed-support cube class

For pure cubes, the critical-gcd loss in the
[adaptive secant conic bound](adaptive-secant-plane-conics-and-critical-gcd.md)
is entirely unnecessary for any supplied total-degree-at-most-two
equation with **nonzero \(K^2\) coefficient**, and also for
all affine lines. The six-root count for \(J\) such forecasts
supplied after the genuine three anchors is
\(O_\eta(M^\eta(1+J)n^3)\). This is absolute, so it applies
also at the smaller labelled hexagon scale and on the
cross-block \(q\)-contact. No ordinary depth or primitivity
hypothesis is needed. Genuine quadratic equations linear in
\(K\), and the general \(k\ne0\) case, are not claimed.

## 1. Outside a fixed support, the conic excludes every extra prime of the score

Retain the simultaneous regular-anchor set of the
[adaptive selectors](adaptive-exact-secants-and-absolute-sixth-cut.md#2-one-exceptional-source-set-simultaneously-for-all-rational-ratios).
Fix \(P_1,Q_1,P_2\); their notation gives the irreducible monic cubic
\[
 G(V)=A_0(V)+B_0(V)+C_0(V),\qquad
 A_0(V)=u^3+V^3,\quad u=Q_1-P_1\ne0 .
\]
Write \(\theta=C_0/A_0\) in \(\mathbb Q[V]/(G)\), a cubic
element. In particular \(\theta\) is not a root of any
nonzero rational linear or quadratic polynomial. At an
actual completion
\[
 \begin{split}
  D_3&=3P_3^2+3P_3w+w^2,\qquad G(v)=-wD_3,\\
  KG(v)&=(1+r)A_0(v)+B_0(v),\qquad
  K=\frac{w[3P_3+(1+r)w]}{D_3}.
 \end{split}
\]
The genuine \(w,D_3,G(v)\) are nonzero.

Use a prescribed \(\Phi(K,r)=0\) of total degree at most
two. The independent \(K=0\) selector pays that branch;
strip any formal \(K\)-factor. If this changes the degree
to one the affine-line argument below applies. Similarly
a line with no \(K\) term is an independent ratio selector.
In the remaining cases the coefficient \(\Phi_0(r)\)
of \(K^0\) is nonzero. Coefficients can be taken integral
of polynomial height. For a polynomial with arbitrary
coefficients and a true \(K^2\) term, the bounded rational
kernel of actual monomial evaluation rows contains a
polynomial-height rational vector with nonzero \(K^2\)
coefficient: take a rational basis computed from bounded
minors; at least one basis vector is not in the \(K^2=0\)
hyperplane. The same argument in degree one applies to
an arbitrary real line with nonzero \(K\) coefficient.

Take the fixed integer support \(S\) from the
[pure-cube valuation proof](cross-contact-critical-gcd-and-conic-valuations.md#3-on-a-conic-exact-outside-support-valuations);
in particular it contains the primes of \(6\), the
nonzero leading \(K\)-coefficient, and the primes of the
nonzero resultants of \(G\) with \(A_0\), with
\(\Phi_0(C_0/A_0)\) after clearing denominators, and with
\(C_0^2-C_0 A_0+A_0^2\). The support is prescribed by the
three genuine anchors and the supplied polynomial, not
by the remaining tuple. All defining integers have
polynomial height.

**Claim.** If \(\ell\notin S\) and \(\ell\mid G(v)\),
then \(\ell\mid w\).

Otherwise \(w\) is a unit and \(v_\ell(D_3)=v_\ell(G(v))>0\).
If \(r\) has a pole, the bracket \(3P_3+(1+r)w\)
has valuation exactly \(v_\ell(r)<0\), giving
\(v_\ell(K)<v_\ell(r)\). If \(r\) is integral but \(K\)
has a pole, one also has
\(v_\ell(K)<\min(0,v_\ell(r))\). Both cases are impossible:
the \(K^2\) monomial is then the unique term of least
valuation in the conic. In the affine-line case the
\(K\) term is instead uniquely least by the same inequality.
The corresponding coefficient is a unit outside \(S\).
Thus both \(r\) and \(K\) are integral at \(\ell\).

Now \(A_0(v)\) is a unit and the equality \(KG=(1+r)A_0+B_0\)
forces \(r\equiv C_0(v)/A_0(v)\pmod\ell\). Let
\(z=P_3/w\), which is integral here. From \(D_3=0\bmod\ell\)
we get \(3z^2+3z+1=0\bmod\ell\); from the formula for the
integral \(K\) we get \(3z+1+r=0\bmod\ell\).
Combining them gives \(r^2-r+1=0\bmod\ell\), contrary
to the last fixed resultant. This proves the claim.

At every \(\ell\notin S\) with \(\ell\mid w\), the
[pure-cube valuation result](cross-contact-critical-gcd-and-conic-valuations.md#3-on-a-conic-exact-outside-support-valuations)
now applies and gives
\(v_\ell(G(v))=3v_\ell(w)\). At all other primes outside
\(S\) the claim gives \(v_\ell(G(v))=0\). Thus the **whole
actual \(G(v)\)**, not just the part of it attached to
\(|w|\), has cube class supported on the fixed \(S\).

## 2. Exact ideal-norm completion

There are at most \(3^{|S|}=M^{o(1)}\) possible positive
cube-free parts \(c\) of \(|G(v)|\). The sign is absorbed
in a signed integer cube variable. In the pure-cube
setting,
\[
 G(v)=(P_2+v)^3+B,\qquad B=Q_1^3-P_1^3-P_2^3\ne0 .
\]
The constant cannot vanish on the irreducible-anchor set.
For each supplied cube-free part write \(G(v)=c j^3\).
Then
\[
                      (P_2+v)^3-cj^3=-B\ne0 .
\]
The uniform
[pure-cubic binary norm bound](triple-pair-product-powerclass-cuts.md#1-cubic-ring-divisor-bound-for-one-cube-class)
gives only \(O_\eta(M^\eta)\) true \(v,j\) of polynomial
height per class; the split case \(c=1\) is just
difference-of-cubes factorization. After \(v\) is fixed,
the last genuine pair has fixed nonzero binary score,
hence divisor-many completions.

Choose the three true anchors in at most \(n^3\) ways.
The exceptional anchor set is paid once by the prior
\(O_\eta(M^\eta n^3)\) bound. Applying the fixed-support
argument to each supplied polynomial proves the stated
absolute count. If true \(p,q\) labels are requested in
fixed power bands, attach them by nonzero actual gaps
after the roots are exposed, with no entire-band factor.

The argument genuinely uses the absence of a worse pole
than both \(K\) and \(r\). For a mixed quadratic
\(a(r)K+b(r)=0\) with \(\deg a=1\), an integral \(r\)
can attain the rational root of \(a\) at a \(K\)-pole.
For a constant \(a\) and quadratic \(b\), \(K\) can
have twice the pole order of \(r\). Neither is ruled out
by this proof. If \(k\ne0\), even with \(K^2\) present,
the final mod-\(\ell\) equation at an extra prime is
\(w^2(r^2-r+1)+3k=0\), not the impossible quadratic
condition on \(\theta\) alone. No generic closure for
these complementary cases is inferred.
