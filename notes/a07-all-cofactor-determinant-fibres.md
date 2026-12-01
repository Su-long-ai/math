# A07 — every exact cofactor-determinant fibre is divisor-thin

**Status: PROVED, completing the two exceptional A01 light-cone fibres on a fixed nonzero level.**

Work with the depressed cubic
\[
f(u)=u^3+\kappa u
\]
and orient the two opposite-sign chords as
\[
(x,y),\qquad(z,w).
\]
Put
\[
j=x-y,\qquad j'=z-w,
\]
and their integral cubic cofactors
\[
Q=\frac{f(x)-f(y)}{x-y},
\qquad
Q'=\frac{f(z)-f(w)}{z-w}.
\]
On the four-distinct branch \(j,j'\ne0\).

The fixed scalar level and A01 cofactor determinant are
\[
\tau=jQ-j'Q'\ne0,
\qquad
\Omega=jQ'-j'Q.
\tag{1}
\]

A01 proved
\[
\boxed{\tau+\Omega=(j-j')(Q+Q'),}
\tag{2}
\]
\[
\boxed{\tau-\Omega=(j+j')(Q-Q').}
\tag{3}
\]
Hence fixed \((\tau,\Omega)\) is divisor-thin whenever
\[
\Omega\ne\pm\tau.
\]

For the depressed cubic, if
\[
d=x-y,\qquad s=x+y,
\]
then
\[
\boxed{4Q=d^2+3s^2+4\kappa.}
\tag{4}
\]

## 1. The fibre \(\Omega=\tau\)

Equation (3) gives
\[
(j+j')(Q-Q')=0.
\]

If \(j+j'=0\), write \(j'=-j\). Then
\[
\tau=j(Q+Q'),
\]
so \(j\mid\tau\). With chord sums \(s,s'\),
\[
4\tau
=
j\bigl(2j^2+3s^2+3s'^2+8\kappa\bigr).
\tag{5}
\]
For every signed divisor \(j\mid\tau\), this fixes \(s^2+s'^2\), giving only \(M^{o(1)}\) choices.

If \(Q=Q'\), put \(h=j-j'\). Then
\[
\tau=hQ,
\]
so \(h\mid\tau\) and \(Q=\tau/h\). Each chord separately satisfies
\[
j^2+3s^2=4Q-4\kappa,
\qquad
j'^2+3s'^2=4Q-4\kappa.
\tag{6}
\]
A fixed norm \(a^2+3b^2=N\) has divisor-many integer representations. Thus
\[
\boxed{m_{\tau,\Omega=\tau}\ll_{P,\eta}M^\eta.}
\tag{7}
\]

## 2. The fibre \(\Omega=-\tau\)

Equation (2) gives
\[
(j-j')(Q+Q')=0.
\]

If \(j-j'=0\), this is the exact ordinary-defect-zero branch and is already \(M^{o(1)}\) by the central-hyperplane theorem.

If \(Q=-Q'\), put \(s_0=j+j'\). Then
\[
\tau=s_0Q,
\]
so \(s_0\mid\tau\), and
\[
j^2+3s^2=4Q-4\kappa,
\qquad
j'^2+3s'^2=-4Q-4\kappa.
\tag{8}
\]
Again each fixed binary norm has divisor-many representations. Hence
\[
\boxed{m_{\tau,\Omega=-\tau}\ll_{P,\eta}M^\eta.}
\tag{9}
\]

## 3. Complete determinant fibre theorem

Combining the two exceptional calculations with A01's light-cone divisor argument gives
\[
\boxed{
m_{\tau,\Omega}\ll_{P,\eta}M^\eta
}
\tag{10}
\]
for every nonzero \(\tau\) and every integer \(\Omega\).

Therefore every hypothetical superlinear fixed level is almost injective in the exact cofactor determinant:
\[
\#\{\Omega:m_{\tau,\Omega}>0\}
\gg M^{-\eta}m_\tau,
\tag{11}
\]
and
\[
\sum_\Omega m_{\tau,\Omega}^2
\ll M^\eta m_\tau.
\tag{12}
\]

A07 may thus add \(\Omega\) to the near-injective one-record coordinates
\[
A,\ B,\ C,\ R,\ \Omega.
\]

For every \(L\ge1\),
\[
\#\{(r,r'):|\Omega(r)-\Omega(r')|\le L\}
\ll M^\eta m_\tau(1+L).
\tag{13}
\]
Taking \(L=m_\tau^{1-\rho}\) makes this \(o(m_\tau^2)\) on a fixed-power bad level.
