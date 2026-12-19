# Single affine windows in two genuine products

19 December 2026 UTC. **A positive local bound, not a covering
theorem or a proof of S01.** A translated window in the *sum* of
the two products is one example. It is not either of the
[determinant windows](polylog-friable-energy-real-determinant-windows.md),
or a window in a product's
[squarefree kernel](polylog-friable-energy-product-kernel-windows.md).

Freeze the smoothness threshold at \(y_0\le C_0(\log V)^{3/2}\),
where \(V^{c_0}\le H\le V\) with \(c_0>0\) fixed. Work with
actual positive \(y_0\)-smooth roots \(x,z,t,v\in[cH,H]\)
for fixed \(0<c<1\), with
\[
 h=x-z=t-v\ne0,\qquad k=x-t=z-v\ne0,\qquad P=xz,\quad P'=tv .
\]
Any subsets of this frozen stock, and in particular the strict
[cross-coprime stock](polylog-friable-energy-cross-coprime-reduction.md),
are allowed. The equal gap is an integer equality: once \(z,x,t\)
are chosen, \(v=t+z-x\) is forced.

## 1. Nonnegative slopes with both original moduli

For each actual first root \(z\), prescribe a slope
\(0\le\lambda_z\le C_1\), real centre \(C_z\), and positive
integers \(q_h(z),q_k(z)\) before looking at \(x,t\). Use a common
\(H\le U\le H^2\), and require
\[
        |P'-\lambda_zP-C_z|\le U,\qquad q_h(z)\mid h,\quad
        q_k(z)\mid k .
\]
Let \(m_1=\operatorname{lcm}(q_h,q_k)\), \(m_2=q_k\), and
\(R_i(z)=m_iH^2/U\). Suppose both \(R_i(z)\) lie between
\(H^\kappa\) and \(H^{1-\eta}\) for fixed \(\kappa,\eta>0\).
Then for some uniform \(\rho>0\) the count is at most
\[
 H^{2/3+o(1)}
 \sum_{\substack{z\in[cH,H]\\z\ \mathrm{smooth}}}
                      (R_1(z)R_2(z))^{-(1+\rho)/6}.             \tag{1}
\]
For a uniform lower bound \(R_1R_2\ge H^r\), this is
\(H^{1-r(1+\rho)/6+o(1)}\). In particular \(q_h=q_k=1\)
and \(U=H^{5/4}\) give \(H^{3/4-\rho/4+o(1)}\); a sufficiently
small fixed increase in the width exponent is also admissible.
For \(q_h=q_k=1\), smaller \(U\) may be included by monotonicity
at the indicated admissible width.

Indeed, at fixed \(z\), abbreviate \(\lambda_z=\lambda\), and
write
\[
 f(t)=\frac{t^2+zt-C_z}{t+\lambda z},\qquad
 g(t)=t+z-f(t)=\frac{\lambda zt+\lambda z^2+C_z}{t+\lambda z}.
\]
The exact residual is
\[
             P'-\lambda P-C_z=(t+\lambda z)(f(t)-x).           \tag{2}
\]
In the indicated range of nonnegative slopes the denominator
is comparable with \(H\). Thus \(x=f(t)+O(B)\) for \(B=U/H\).
When \(B\) is below a sufficiently small fixed multiple of
\(H\), the actual \(v\in[cH,H]\) makes \(g(t)\in[cH/2,2H]\).
This latter restriction cuts \([cH,H]\) to an interval: \(g\)
is monotone or constant there. On it
\[
                      f'(t)=\frac{t+g(t)}{t+\lambda z}
\]
is bounded above and below by positive constants. Hence the
real bins of width comparable with \(B\) link with bounded
degrees on both sides. For larger \(B\) there are just a
bounded number of real bins anyway.

The residues obey \(x\equiv z\bmod q_h\) and
\(x\equiv t\bmod q_k\). A class of \(t\bmod m_2\) determines
at most one compatible class of \(x\bmod m_1\) by CRT, and a
class of \(x\bmod m_1\) fixes the class of \(t\bmod m_2\).
No coprimality of the two moduli and no unit assumption on
the roots are required. Apply the
[ordinary mixed-cell estimate, Theorem 1](polylog-friable-energy-mixed-cell-ap.md#1-ordinary-mixed-cells-on-both-shores-up-to-linear-resolution)
to this bounded-degree graph on actual \(x,t\) cells. The finite
physical dyads of \([cH,H]\) change the resolutions only by
fixed factors; use the uniform fixed margins. This gives
\(H^{2/3+o(1)}(R_1R_2)^{-(1+\rho)/6}\) for that \(z\).
Retain the actual completion \(v\) and sum over the first
roots to obtain (1).

## 2. Fixed negative slope, without modulus restrictions

Fix one \(-C_1\le\lambda<0\), independent of \(z\).
The centres \(C_z\) can again be arbitrary functions of the
first root fixed in advance. **With \(q_h=q_k=1\)**, there
are constants \(\epsilon,\gamma>0\) such that
\[
      |P'-\lambda P-C_z|\le U,\qquad U\le H^{5/4+\epsilon}
         \quad\Longrightarrow\quad
      \#\text{words}\ll H^{3/4-\gamma+o(1)}.                    \tag{3}
\]
For \(\lambda=-1\) this is a window in \(P'+P\), not a
product-difference condition.

By positivity we can take \(U=H^{5/4+\epsilon}\); denote its
exponent by \(u\). Apart from \(|t+\lambda z|\le H^{1/5}\),
where \(z,t,x\) cost \(H^{2/3+1/15+o(1)}\) by the true short
interval bound on \(t\), split the actual
\(|t+\lambda z|\asymp D=H^d\) in dyads and signs.
This also pays the exact zero denominator and does not
divide by it.

* If \(H^{1/5}\ll D\le H^{1-\delta}\), feasibility with
  \(z,t\in[cH,H]\) implies \(|\lambda|\ge c/2\) for large \(H\).
  Use the genuine fixed-slope strip \(|t-|\lambda|z|\ll D\),
  whose real bins have bounded degrees. The mixed-cell bound
  gives \(H^{1/3+o(1)}D^{1/3}(H/D)^{-\rho_1/3}\) actual
  \((z,t)\), with \(\rho_1>0\) uniform on this compact range
  of resolutions. With those roots fixed, (2) gives an
  actual interval of length \(O(U/D)\) for \(x\).
  The genuine smooth interval cap and the forced \(v\)
  yield \(H^{(1+u)/3-\delta\rho_1/3+o(1)}\).

* If \(D\ge H^{1-\delta}\), use (2) at a fixed real \(z\)
  and on one pole side and one denominator dyad. The predicted
  \(g(t)\) differs from the actual \(v\) by \(O(U/D)=o(H)\),
  so it suffices to take \(g(t)\in[cH/2,2H]\).
  Its derivative has constant numerator and squared denominator,
  hence that condition cuts the sign-dyad interval to an
  interval. There \(f'\) has constant sign and
  \(|f'|\asymp H/D\). Use widths \(U/D\) for \(x\) and
  \(U/H\) for \(t\). Every cell has bounded degree in both
  directions by this genuine slope comparison and (2).
  Their resolution exponents are \(1+d-u\) and \(2-u\);
  summation over the actual \(z\)'s gives
  \(H^{1-(1+\rho_0)(3+d-2u)/6+o(1)}\).

For the last estimate first choose \(\rho_0>0\) uniformly
for resolution exponents in \([.65,.85]\) and shrink it
to at most \(1/10\). Then fix
\(0<\delta<\min(1/100,\rho_0/20)\).
Choose the medium-range \(\rho_1\) only after fixing \(\delta\).
Take \(0<\epsilon<\min(\delta/10,\delta\rho_1/4)\).
The asserted resolution range now holds in the large-\(D\)
case, and each of the three estimates has a strict fixed
margin below \(3/4\), absorbing dyad counts and all uniform
\(H^{o(1)}\) factors. The constants can depend on the original
height/cutoff margins and the fixed bound for the slope.
The medium strip proof does not allow a free change of
negative slope with \(z\), or assert the two-modulus bound
from section 1 for this whole case.

## 3. Scope

For \(H=8192,\ y_0=47\), actual roots
\((x,z,t,v)=(7337,5890,5661,4214)\) give \(h=1447\),
\(k=1676\). Their prime supports are disjoint across the
two shores \((x,t)\) and \((z,v)\):
\[
 7337=11\cdot23\cdot29,\quad 5890=2\cdot5\cdot19\cdot31,
 \quad5661=3^2\cdot17\cdot37,\quad4214=2\cdot7^2\cdot43 .
\]
The genuine products have
\(P+P'=67070384\), within \(38480\) of the fixed centre
\(H^2=67108864\), and both gaps are nonzero and physically
large in this example. It only illustrates the product-sum
geometry, not asymptotic coverage.

The centres, slopes, and designated moduli above cannot be
chosen after seeing the unexposed roots for free. A menu of
\(M\) admissible predictor records per first root costs up to
\(M\) by positive summation, or the sum of their individual
bounds in (1). There is no claim that any of the needed
windows captures general rich rows. Exact multiplicative
energy of one fixed-gap product set would not give this
missing coverage: the map \(x\mapsto x(x-h)\) on actual
positive pairs is injective, so its ordered product diagonal
already costs \(2r(h)^2-r(h)\). The estimate above instead
uses the literal affine *real* window and the same original
physical completion throughout.
