# The endpoint conjugate norm and three odd-squareclass tests

**Actual algebraic splitting and a density-dependent original mixed cut.**
Use \(f(X)=X^3+kX,\ d\ne0\), and the two integer factors \(Z=A B\)
in the [actual endpoint channels](actual-endpoint-two-prime-channels.md).
All heights are polynomial in \(M\), and \(n\ge M^\sigma\).
Let \(\operatorname{odd}_{\perp S}(v)\) denote the product of primes
outside a supplied nonzero mask \(S\) where a nonzero rational
\(v\) has odd valuation, including negative odd valuations.

## 1. A coherent square root at every fresh B-prime

Set \(\theta_x^2=-3x^2-4k,\quad x_\pm=(-x\pm\theta_x)/2\). These are
the other inverse roots above \(f(x)\), with multiplicities allowed.
Writing \(A_y(h)=f(y)-f(y-h)-d\), the factor \(B\) is precisely
\[
 B=A_{x_+}(h)A_{x_-}(h),\qquad
 4B=E^2+9h^2(h+x)^2(3x^2+4k),\quad
 E=2h^3+3h^2x-3hx^2-4kh-2d .
\]
Indeed \(A_y=3h(y-z)(y-w)\) for virtual \(z,w\), and
\(2A_{x_\pm}=E\mp3h(h+x)\theta_x\). Thus \(B\) is an actual field
norm when \(\theta_x\notin\mathbb Q\); unramified inert primes always
have **even** valuation in \(B\). At \(\ell\mid B\) away from
\(3d(2f(x)-d)(3x^2+4k)\), \(h\) is a unit by \(B(0,x)=d^2\);
also \(h+x\) is a unit by \(B(-x,x)=(2f(x)-d)^2\).
For any squarefree product \(m\) of those primes there is one explicit
root of the same endpoint discriminant
\[
            \left(E/(3h(h+x))\right)^2\equiv-3x^2-4k\pmod m .
\]
For \(k=0\) these component primes are \(1\bmod3\) when \(x\)
is a unit. A set of actual blocks sharing \(x\) thus gives roots of
**one fixed discriminant** on their separate good \(B\) moduli, even
though the rational expressions and root orientations can vary with
\(h\). No common integer square root or cross-edge coprimality follows
from this identity alone.

## 2. Fixing h: two-endpoint channels take any single squareclass only thinly in x

Exclude \(h=0\) and the \(O(1)\) exceptional \(h\)'s below. In
each remaining fibre, for any single rational squareclass \(e\),
each of \(A,B,AB\) has at most \(M^{o(1)}\) integer endpoints \(x\)
of that nonzero class. This is uniform even when \(k,d,h\) vary.
For \(A\), complete the square
\[
              4 A=3h(2x-h)^2+h^3+4kh-4d .
\]
Unless the constant is zero, a specified class is a nonzero
inhomogeneous binary norm with polynomial-height coefficients, giving
the claimed unit/divisor count. For \(AB=27h^3[J-f(x)(d-f(x))]\)
use
\[
            (2f(x)-d)^2-4[J-f(x)(d-f(x))]=d^2-4J .
\]
At \(d^2-4J\ne0\) the same nonzero binary norm gives dividend-size
menus for \(f(x)\), then at most three \(x\)'s.

For \(B\), put \(z+w=h,\ zw=p_h\), \(K=\mathbb Q(z,w)\) (degree
one or two). Denote \(F_z(X)=X^2+zX+z^2+k\), and analogously \(F_w\).
Then \(B=(3h)^2 F_z(x)F_w(x)\). The two monic quadratics are coprime
if \(z\ne w\) and \(2h^3+2kh+d\ne0\): their difference is
\((z-w)(X+h)\) and
\(F_z(-h)=h^2-p_h+k=(2h^3+2kh+d)/(3h)\).
Also exclude \(3z^2+4k=0\) or \(3w^2+4k=0\). There are only
boundedly many such \(h\) at fixed \(d,k\): either inverse variable
has at most two specified values and the other's cubic score is fixed.
The conditions \(z=w\), \(h^3+4kh-4d=0\), \(2h^3+2kh+d=0\) and
\(d^2-4J=0\) also cost only boundedly many \(h\). Pure and nonzero
singular levels are allowed after these explicit removals.

Here are the integer uniformity details. Multiplying by a common
polyheight rational integer which is a *square* makes both quadratics
integral over \(\mathcal O_K\) without changing their classes:
\(3h z,3h w\) are algebraic integers since \(z,w\) solve
\(X^2-hX+p_h=0\), so \((3h)^2 F_z(X),(3h)^2 F_w(X)\) work. Their
nonzero resultant has all conjugates of polynomial height. For a
realized \([B]=e\), use its polynomial-height signed squarefree
representative. Outside the prime ideals over the norm of the
resultant and \(e\) (and the clearers), the valuations of each
individual \(F_z(x)\) are even: their product has specified parity
and the two have no common prime there. The \(O(1)\)-degree prime
support yields \(M^{o(1)}\) ideal-parity profiles. Each yields at
most \(M^{o(1)}\) realized element classes, since the quadratic class
group satisfies \(|\mathrm{Cl}(K)[2]|\ll2^{\omega(D_K)}\), its
discriminant has polynomial height (it is the quadratic field of
\(N(h)\)), and units modulo squares are bounded in degree two.
See the [genus and low-height representative proof](combined-mark-quadratic-class-bound.md).
This bound applies over \(K=\mathbb Q\) as well.

For each resulting class use one actual representative
\(\lambda=(3h)^2 F_z(x_0)\ne0\), integral of polynomial height. Then
\(\lambda\gamma^2=(3h)^2 F_z(x)\). Multiplying
\((2x+z)^2-4F_z(x)=-(3z^2+4k)\) by \((3h)^2\) gives a fixed
nonzero inhomogeneous norm over \(K\). In \(K(\sqrt\lambda)\) the
two factors \(3h(2x+z)\pm2\sqrt\lambda\,\gamma\) have a product
of polynomial height. Multiplying each by the nonzero rational
integer \(|N_{K/\mathbb Q}(\lambda)|\) clears the possible
denominators of \(\gamma\), as in the reference. Count integral ideal
divisors of their fixed product by divisors of the absolute rational
norm, and then generators by uniform unit log-packing in degree at
most four. All archimedean conjugates have polynomial height; the
nonzero product gives lower embedding bounds. This gives \(M^{o(1)}\)
possibilities even for varying fields, without a quartic class-group
assumption. Recover \(2x+z\) from both factors; the cases
\(\sqrt\lambda\in K\) or \(K=\mathbb Q\) do not affect the bound.

## 3. What becomes odd in the original mixed count

On the **unmarked outer** block, with the actual marked inner exposed,
take any nonzero polynomial-height support \(S\) depending on that whole
inner. Enlarge \(S\) by \(3d\). Each individual one of
\[
                  hA,\qquad hB,\qquad hAB                        \tag{1}
\]
outside the exceptional zero-tag sectors has
\(\operatorname{odd}_{\perp S}>n^\tau\) on all but
\[
     O\!\left(M^{o(1)}\,\frac{n^4}{P}
                           \left(n+\sqrt M\,n^\tau\right)\right)           \tag{2}
\]
original mixed mass, assuming the horizontal height
\(|h|\ll M\) (replace \(\sqrt M\) by the square root of the *actual*
upper height bound otherwise). The squareclass of the last mark is
that of \(T_x\) up to \(3\) since \(Z=27h^3T_x=AB\).

Indeed an outside odd part at most \(n^\tau\) gives \(M^{o(1)}n^\tau\)
classes for the chosen mark. For fixed such \(e\), any \(\ell\mid h\)
with \(\ell\nmid3d\) is a unit on \(A,B\) by their nonzero constant
terms \(-d,d^2\). Hence the signed squarefree kernel of \(h\) is
supported on \(3de\); only divisor-many choices occur. This leaves
\(O(M^{o(1)}\sqrt M)\) candidate integers \(h\). For each nonexceptional
one, the squareclass of \(A,B\), or \(AB\), respectively, is fixed
and §2 gives \(M^{o(1)}\) actual \(x\). A fixed \(d,h,x\) completes
the actual signed triple divisor-many ways. At the boundedly many
exceptional \(h\)'s instead choose \(x\) in \(O(n)\) ways per inner,
once, not once per class. Exact zero \(A\) or \(B\) is disposed
of by the two-endpoint numerical menus of the
[ordinary channel lemma](actual-endpoint-two-prime-channels.md)
(\(0\ne d^2\)). Multiply by the actual raw inner \(M^{o(1)}n^4/P\)
to obtain (2). For \(M\asymp n^2\) every fixed \(\tau<\delta\) gives
a power saving relative to \(T/P\); away from that scale the required
strict inequality is \(\sqrt M\,n^\tau<n^{1+\delta}\) with power slack.
A fixed union of the three failures is still negligible.

**Important:** The odd part in (1) can come entirely from primes of
\(h\). Those are *pole primes*, and do not certify finite virtual
roots. In particular (2) does not prove that \(B\) (or \(A\), or
the reduced numerator of \(T_x\)) has a large fresh odd part by
itself. At any new pole prime \(\ell\mid h,\ell\nmid3d\), in the
actual positive orientation \(u=x-x',\ h=u+y'-y\), the integer
identity is instead the sum-row relation
\[
       x+y'\equiv x'+y,\qquad
       d\equiv3(x-x')(x-y)(x'+y)\not\equiv0\pmod\ell .
\]
The previously proved large *ordinary* \(B\)-radical outside its
same-vertex branch masks retains the finite-root interpretation in §1.
Neither alternative is a full generic weighted upper.
