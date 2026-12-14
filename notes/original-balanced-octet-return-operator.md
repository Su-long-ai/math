# A return operator for the actual balanced octet, also with extra readings

**PROVED.** This works on a ratio-extremal input, at all amplitudes
and polynomial heights. It does not give a fifth-power bound on the
unrestricted eighth moment. The [associated checkpoint](../checkpoints/original-balanced-winner-tests.md)
records the scalar and native-prime conclusions, and a calibration
of what an isolated central value still need not imply.

## 1. The unprojected equality is not changed

Write \(e(t)=e^{2\pi it}\). Let \(A\) be a finite set of \(n\) letters
with integral scores \(f(x)\), \(F(v)=\sum_A e(vf(x))\), and
\(T=\int_{\mathbb T}|F|^8\). Suppose for some fixed \(4<p<8\)
\[
          T(B)\le T(|B|/n)^p\quad (B\subset A),\qquad
                       \sigma=(p-4)/4.
\]
Here \(T(B)\) is the same eighth integral restricted to \(B\).
Let \(Y_x\) be any additional reading in a finitely generated abelian
group \(G\). We may include the original score itself in \(Y_x\).
For \(\lambda\) in the compact dual define
\[
 F_\lambda(v)=\sum_A \lambda(Y_x)e(vf(x)),\qquad
 W(\lambda)=T^{-1}\int_{\mathbb T}|F(v)|^4|F_\lambda(v)|^4\,dv,\qquad
 P(\lambda)=|F_\lambda(0)/n|^2.
\]
Thus \(0\le W,P\le1,\ W(0)=P(0)=1\): use Cauchy and absolute
majorization of the eighth expansion. The Fourier law of \(W\) is
the probability law of \(Y_1+Y_2-Y_3-Y_4\) on the **original**
uniform octets
\[
 f_1+f_2-f_3-f_4=f_5+f_6-f_7-f_8 .
\]
This is just a relabeling of the positive four-against-four equality.
Taking \(G=\mathbb Z,\ Y=f\) gives \(W=H/T\) at the actual real
displacement. Extra readings do not impose new equalities in the
definition of \(W\).

Let \(\Lambda\) be the whole dual or any closed subgroup, always
with normalized Haar measure. A test \(K\) is a finite sum of
squares \(|\sum_z v_z\lambda(z)|^2\) with finitely many real
\(v_z\ge0\) on the character group of \(\Lambda\). Tests are closed
under addition, nonnegative scaling and multiplication. In particular
\(W\) is a test, even though mere nonnegativity of a Fourier series
and its coefficients would not prove this. Indeed with \(r(s)\)
the true ordered two-score sum count,
\[
 T W(\lambda)=
  \sum_{z\in\mathbb Z}
      \left|\sum_{x,y\in A}r(z+f(x)+f(y))\lambda(Y_x+Y_y)\right|^2 .
 \tag{1}
\]
In expanding the square, the correlation of the two translates of
\(r\) counts precisely the four complementary entries. When restricting
to \(\Lambda\), collect equal characters before squaring.

## 2. Comparison on the same test

For every test,
\[
 \boxed{\quad \int_\Lambda K W\le C_p
         \big(\int_\Lambda K\big)^{1-\kappa}
         \big(\int_\Lambda K P\big)^\kappa ,\qquad
         \kappa=2\sigma/3.\quad}                                   \tag{2}
\]
In the scalar case \(Y=f\) one may take the larger
\(\kappa=\sigma\). The constant does not depend on the readings,
the height, the subgroup or the number of summands in the test.

Consider one square, writing \(\bar Y_x\) for the character of
\(\Lambda\) obtained by restricting \(Y_x\), not complex conjugation.
Orthogonality gives
\[
 D(v):=\int_\Lambda K(\lambda)|F_\lambda(v)|^2\,d\lambda
       =\sum_z\left|\sum_x v_{z+\bar Y_x} e(vf(x))\right|^2.
 \tag{3}
\]
For clarity, (3) uses the Fourier coefficients of the **square
root polynomial**, not those of \(K\). Index reflection gives the
displayed plus sign since \(\sum_z v_zv_{z+h}\) is even.
For a nonnegative vector \(a\) the
[hereditary interpolation](../checkpoints/original-physical-winner-eighth-and-angular-dispersion.md#1-a-strong-norm-bound-not-just-a-measure-bound-for-near-unit-winners)
gives
\[
 \left\|\sum_x a_x e(vf(x))\right\|_8
   \le C'_p T^{1/8}n^{-p/8}
                    \|a\|_1^\sigma \|a\|_2^{1-\sigma}.
\]
For example integrate \(|\{x:a_x>u\}|^{p/8}\) by layer cake,
using \(\min(\|a\|_1/u,\|a\|_2^2/u^2)\) for the size and
splitting at \(\|a\|_2^2/\|a\|_1\). Both tails converge.

Apply Minkowski in (3), then this bound squared and Hölder in \(z\).
The two budgets for \(a_x=v_{z+\bar Y_x}\) are exactly
\[
 \sum_z\|a\|_2^2=n\int_\Lambda K,\qquad
 \sum_z\|a\|_1^2=D(0)=n^2\int_\Lambda KP.
\]
Since \(1+\sigma=p/4\), this proves
\[
 \|D\|_4\le C_p T^{1/4}
         \big(\int_\Lambda K\big)^{1-\sigma}
         \big(\int_\Lambda KP\big)^\sigma .                           \tag{4}
\]
Another Hölder over the squares proves (4) for sums. In the scalar case
integrate \(a^4 b^4\le (a^6 b^2+a^2 b^6)/2\) with
\(a=|F(v)|,\ b=|F(v+\lambda)|\). The two terms have the same integral
by evenness of \(K\), and Hölder gives \(T^{-1/4}\|D\|_4\) as an upper
bound for \(\int K W\). For general readings the symmetry need not hold.
Use \((a^6 b^2)^{2/3}(b^8)^{1/3}\) instead and Hölder in both variables,
with \(b=|F_\lambda(v)|\) and \(\int b^8\,dv\le T\).
This proves (2).

## 3. Many independent octets; arbitrary fixed markings

Write \(A_j=\int_\Lambda K W^j\), \(B_s=\int_\Lambda K P^s\), with
\(s\ge1\) integral and \(K\) nonzero. By (1), use (2) on \(K W^j\),
for **every** integer \(j\ge0\). Hölder on the measure \(K\,d\lambda\)
and \(W\le1\) give
\[
 A_{j+1}\le C_p A_j^{1-\kappa/s} B_s^{\kappa/s}.
\]
For \(s=1\) use \(\int K W^jP\le B_1\). Thus with
\(\xi=(1-\kappa/s)^j\) and \(C_p\ge1\),
\[
 \boxed{\quad A_j\le C_p^{s/\kappa} B_s (A_0/B_s)^\xi.\quad}          \tag{5}
\]
In particular when \(K=1\) the right-hand comparator is the probability
that two independent \(s\)-words agree in the projected \(Y\)-reading.
There is no conditioning in this comparator. The left is a return
probability for \(j\) **independent actual matched octets**.
The change of law from one to the other is (2), not a pointwise
minorization. Always \(B_s\ge n^{-s}A_0\) by the diagonal and
nonnegative Fourier coefficients. Consequently an even integer
\(j\ll_p s\log(2+s\log(2n))\) suffices for
\(A_j\le e C_p^{s/\kappa} B_s\). For fixed \(s\), a sufficiently
large fixed \(j\) suffices for \(A_j\ll_{p,s,\epsilon} n^\epsilon B_s\).

For every octet \(\omega\) give its character a complex multiplier
\(c_\omega\), \(|c_\omega|\le1\), and call the resulting normalized
polynomial \(W_c\). For even \(j\) and any fixed displacement
\(\lambda_0\) in the ambient dual,
\[
       \int_\Lambda K(\lambda)|W_c(\lambda_0+\lambda)|^j\,d\lambda
                    \le A_j .                                      \tag{6}
\]
Expand half the factors conjugated, take absolute values, and use the
nonnegative coefficients of \(K\) and the reality of the unmarked
\(W\). For the integral of a product of \(j\) moduli with different
masks or different fixed translations, use (6) and Hölder. A mask can depend on the entire octet,
the prime, and the external displacement. It may **not** be changed
as a function of the integration variable. There is no replacement of
a marked, signed coefficient by its absolute value in the original
equality; (6) is a moment upper only.

## 4. Exact weighted comparison, with a genuine centering qualification

There is also an exact-constant form for a different, extremal
weighted law. Let \(\beta=8/p\). Maximize the \(L^8\) norm of the
score extension over \(\|w\|_\beta=1\), taking \(w\ge0\) by the
eighth expansion and compactness. Define \(F_w,F_{w,\lambda},T_w,W_w\)
as above with these weights, and
\[
 \rho_x=w_x^\beta,\qquad P_\rho=|\sum_x\rho_x\lambda(Y_x)|^2.
\]
Use \(W_w\) and \(P_\rho\) respectively in place of \(W\) and \(P\).
The comparison (2) and (5) hold with **constant one**, without
unweighted heredity. Indeed the weighted version of (1) uses a
weighted \(r\) and the weights of \(x,y\) inside the square. The
\(L^4\) norm estimate (3) now costs at most
\[
 T_w^{1/4} \sum_z\left(\sum_x\rho_x v_{z+\bar Y_x}^\beta\right)^{2/\beta}.
\]
Interpolate \(L^\beta(\rho)\) between \(L^1(\rho)\) and \(L^2(\rho)\)
with exponent \(2/\beta-1=\sigma\). The two budgets are
\(\int KP_\rho\) and \(\int K\), respectively. This proves the claim.

For instance on the \(q\)-grid in the scalar case, with unnormalized
sums over \(a=1,\ldots,q-1\), put \(u_j=\sum W_w(a/q)^j\) and
\(v=\sum P_\rho(a/q)^4\). Keeping the principal term exactly gives
\[
              1+u_{j+1}\le (1+u_j)^{1-\sigma}
                             (1+u_j^{3/4}v^{1/4})^\sigma .
\]
The \(1\)'s cannot both just be removed. A sharper pointwise check
comes from the weighted Minkowski sum above **before** interpolation: on the character group
\(\mathbb Z/q\) take \(v_z=1+\epsilon\cos(2\pi az/q)\) for
\(a\not\equiv0\bmod q,\ 0<\epsilon<1\). Write
\(c_z=\cos(2\pi az/q)\), \(m_2=\mathbb E_z c_z^2>0\).
The left side of the scalar comparison divided by \(q\) is
\(1+\epsilon^2 m_2 W_w(a/q)\) by Parseval and evenness. On the right,
expanding the last displayed norm sum divided by \(q\), the average of
the linear term vanishes, \(\mathbb E_z(\sum_x\rho_x c_{z+f(x)})^2
=m_2P_\rho(a/q)\), and the quadratic coefficient is
\(m_2[(\beta-1)+(2-\beta)P_\rho(a/q)]\).
Letting \(\epsilon\) decrease to zero and using continuity yields
\[
             1-W_w(d)\ \ge\ (2-\beta)(1-P_\rho(d))\quad(d\in\mathbb T).
\]
In particular the principal term can be subtracted in this linear
deficit inequality, not in the nonlinear power comparison. This is not
a bound on a prescribed point where \(W_w\) is merely subpower-large.

When \(4<p<6\) and \(f\) is a fixed integral cubic, these weights cannot
collapse to a few letters near the sixth scale. In fact
\[
       \max_x\rho_x\le (M^{o(1)} n^p/T)^{1/(6-p)}.
\]
At a maximum entry \(m=\max w_x>0\), Lagrange multipliers on the
positive support and Hölder give
\(T_w m^{\beta-1}\le\int|F_w|^7\le T_4(w)^{1/4}T_w^{3/4}\).
The binary score difference divisor bound gives
\(T_4(w)\le M^{o(1)}(\sum w_x^2)^2\): apply Cauchy separately to
each nonzero difference and bounded score multiplicity at zero.
Since \(\sum w_x^2\le m^{2-\beta}\) and the constant trial weight
gives \(T_w\ge T n^{-p}\), we get
\(m^{6\beta-8}\le M^{o(1)}n^p/T\), as asserted. This weighted
extremizer is an optional comparison, not a change in the original
octets of §§1–3.
