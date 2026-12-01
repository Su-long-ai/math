# Pure quadratic terminal charts with one ramified leading digit

This is a partial cut for **supplied** pure-cube quadratic charts,
not a forcing or covering argument. It extends the
[regular-polynomial and affine rigidity cuts](fixed-terminal-three-shift-inverse-and-affine-rigidity.md).

Work over \(\mathbb Z_{(r)}\) with \(r>3\). All six coordinate
polynomials have degree at most two, and
\[
 y_i=x+r^2b_i,\quad c_i=u+r^2a_i,\qquad
 y_i^3-c_i^3=x^3-u^3+V_i,\qquad v_r(V_i)=2
                                                              \tag{1}
\]
for \(i=1,2\). The ordinary contacts are **coefficientwise**.
Translate an actual \(r\)-integral parameter to zero, where the
actual owners \(x_0,u_0\) are units. Write
\(x=x_0+B_xt+A_xt^2,\ u=u_0+B_ut+A_ut^2\).
Assume \(r\mid A_x,A_u\) and
\(\min(v_r(A_x),v_r(A_u))=1\), and put \(A'_j=A_j/r\).
Then either the exact data are impossible or
\(E(0)=a_1(0)b_2(0)-a_2(0)b_1(0)\equiv0\bmod r^2\),
as already cut by the
[actual jet surplus estimate](same-native-anchor-jet-and-terminal-cofactor.md),
except possibly when:
* both \(B_x,B_u\) are units;
* \(F_x(T)=A'_xT+B_x\) and \(F_u(T)=A'_uT+B_u\)
  are proportional mod \(r\);
* \((B_u/B_x)^3\equiv\pm1\bmod r\) and some normalized
  mate gap has a unit quadratic coefficient.

The exception is necessary for survival of these cuts; we do
not assert existence there, or a result for deeper ramification.

## 1. At least one linear coefficient unit, transverse rescaled profiles

Put \(T=rt\) and multiply roots by \(r\), so
\(X=TF_x+rx_0,\ U=TF_u+ru_0\).
The transformed gap \(Y_i-X\) is
\(r b_{i,2}T^2+r^2 b_{i,1}T+r^3 b_{i,0}\), with a
similar formula for \(C_i-U\). The shifted scalar is
\(r^3V_i\), of depth five. Assume here \(F_x,F_u\)
are nonproportional modulo \(r\).

If a gap pair has minimum coefficient depth one or two,
divide the exact Taylor equation by that power and reduce
modulo \(r\). Cancelling \(T^2\) gives
\(bF_x^2=aF_u^2\), with \(a,b\) the resulting reductions.
They have degree at most two and both have zero constant
term. Coprimality and the fact that one profile is linear
give \(a=\lambda F_x^2,\ b=\lambda F_u^2\); at least one
profile has nonzero constant, so \(\lambda=0\), a
contradiction. Thus both transformed gaps have depth at
least three. Modulo \(r\) at that depth the same relation
gives
\[
 (C_i-U)/r^3=\lambda_i F_x^2+r\mathcal A_i,\qquad
 (Y_i-X)/r^3=\lambda_i F_u^2+r\mathcal B_i.
\]
Use the exact Taylor equation modulo \(r^2\) after division
by \(r^3\), then divide the first correction by \(T\):
\[
 T(\mathcal B_i F_x^2-\mathcal A_i F_u^2)
       +2\lambda_i F_xF_u(x_0 F_u-u_0 F_x)\equiv0\pmod r.      \tag{2}
\]
If both \(B_x,B_u\) are units, \(T=0\) yields
\(\lambda_i(x_0B_u-u_0B_x)=0\).
But \(V_i/r^2\bmod r\), evaluated in (1) at zero, is
\(3\lambda_i(x_0^2B_u^2-u_0^2B_x^2)=0\), impossible.

If \(B_u=0\bmod r\), \(B_x\) a unit, then
\(F_u=\gamma T\bmod r\), \(\gamma\ne0\).
Divide (2) by \(T\) and evaluate at zero to get
\(\mathcal B_i(0)=2\lambda_i\gamma u_0\bmod r\).
Returning to the actual original gaps gives
\(a_i(0)\equiv\lambda_iB_x^2\bmod r\) and
\(b_i(0)\equiv2r\lambda_i\gamma u_0\bmod r^2\)
(the term \(\lambda_i F_u(0)^2\) is divisible by \(r^2\)).
Hence \(E(0)\equiv0\bmod r^2\). The reverse case is
symmetric.

## 2. Both linear coefficients are divisible by \(r\)

Use an extension with uniformizer \(\pi^2=r\) and
put \(T=\pi t\), without multiplying the roots. Owners
become \(\widetilde x=x_0+\pi B'_xT+A'_xT^2\),
\(\widetilde u=u_0+\pi B'_uT+A'_uT^2\), with \(B'_j=B_j/r\).
The transformed gap coefficient depths are at least two,
three and four at the quadratic, linear and constant terms.
The exact \(V_i\) has \(\pi\)-depth four.

If the reduced owners are coprime, homogeneous Taylor
at depths two and three forces coefficientwise gaps
\(\pi^4\): the corresponding difference equations have
degree-\(\le2\) gaps and a coprime derivative system
having one degree-four polynomial with unit lead.
Now the regular determinant argument applies with
modulus \(\pi^4\) and gives \(E(t)\equiv0\bmod r^2\)
after substituting \(T=\pi t\).

Otherwise the reduced owners are proportional, since they
are affine in \(T^2\), of unit constants, and one has
a unit quadratic coefficient. Let \(\lambda=u_0/x_0\).
At an exact Hensel lift \(\xi\) of a nonzero simple root
of \(\overline{\widetilde x}\), the value
\(\widetilde u(\xi)\) must have \(\pi\)-depth one.
Otherwise all four cubes in (1) at \(\xi\) have
depth at least six, contradicting \(V_i\).
Since \(A'_u-\lambda A'_x\equiv0\bmod r\), evaluating
\(\widetilde u-\lambda\widetilde x\) proves
\(B'_u-\lambda B'_x\) is a unit.

Return to original \(t\) and divide the exact shifts by
\(r^2\). Modulo \(r\) the Taylor relation reads
\(b_i\equiv\lambda^2 a_i+\nu_i/(3x_0^2)\), where
\(\nu_i=V_i/r^2\).
Modulo \(r^2\), the cubic coefficient of the first
\(r\)-correction is a nonzero unit factor times
\((B'_u-\lambda B'_x)a_{i,2}\): the quadratic term of the
corresponding owner difference is zero modulo \(r\).
All gap polynomials have degree at most two, so this
coefficient must vanish. Thus both normalized leading
gap coefficients are zero mod \(r\). Back at \(\xi\)
the transformed gaps have depth at least three, making
the entire shifted score have depth at least five,
again impossible.

## 3. Both linear coefficients are units, proportional rescaled profiles

Use \(T=rt\) and multiply roots by \(r\) as in §1.
Put \(\rho=B_u/B_x\) and write
\(U=\rho X+rG,\ Y_i-X=r\mathsf B_i,\ C_i-U=r\mathsf A_i\)
with \(\mathsf A_i=a_{i,2}T^2+r a_{i,1}T+r^2a_{i,0}\)
and the analogous \(\mathsf B_i\). The proportional
profiles ensure \(G\) is integral. From the transformed
shift \(r^3 V_i\), the first digit gives
\(\mathsf B_i\equiv\rho^2\mathsf A_i\bmod r\).
The second digit, after cancelling the nonzero reduced
polynomial \(X\), gives
\[
 X(\mathsf B_i-\rho^2\mathsf A_i)/r+
       \rho\mathsf A_i[(\rho^3-1)\mathsf A_i-2G]
                                              \equiv0\bmod r. \tag{3}
\]
The profile \(F_x\bmod r\) is genuinely linear of nonzero
constant. At its nonzero root \(T_*\), if
\(\mathsf A_i(T_*)\ne0\), (3) gives
\(G(T_*)=(\rho^3-1)\mathsf A_i(T_*)/2\).
At a Hensel lift of that same simple root of \(X\),
evaluate the exact shift, divide by \(r^3\), and
reduce mod \(r\):
\(\mathsf B_i^3-(G+\mathsf A_i)^3+G^3=0\).
Substitution gives
\((\rho^6-1)\mathsf A_i(T_*)^3/4=0\).
Thus if \(\rho^3\not\equiv\pm1\bmod r\), both shifts
have \(a_{i,2}\equiv b_{i,2}\equiv0\bmod r\).

Whenever both shifts have zero leading gap coefficients
modulo \(r\), the determinant deletion follows, even
when \(\rho^3=\pm1\bmod r\). At the exact \(X\)-root
over \(T_*\), \(G\) must be a unit: otherwise all
four transformed cubes are divisible by \(r^6\),
but the shifted score has depth five. Now
\(\mathsf A_i,\mathsf B_i\) are both divisible by \(r\).
The normalized shift \(V_i\) has first term
\(-3rG^2(\mathsf A_i/r)\bmod r^2\) at that root,
and \(v_r(V_i)=2\) gives
\[
                    a_{i,2}/r\equiv-a_{i,1}/T_*\bmod r.       \tag{4}
\]
The original reduced owner polynomials in \(t\) are
coprime: a common algebraic root would, by the
coefficientwise mate congruences, make the true \(V_i\)
divisible by \(r^3\) on evaluation at an integral lift.
Thus their derivatives reduce to squares of coprime
linear polynomials, of degree two.
The first-order original relation
\(b_i g_x-a_i g_u=\nu_i\bmod r\) has degree-\(\le1\)
gaps here, and is unique in those degrees. Consequently
\(a_{i,1}\bmod r\) is proportional to \(\nu_i\bmod r\).
Equation (4) makes the quadratic coefficient of
\(\nu_2a_1-\nu_1a_2\) vanish mod \(r^2\); the entire
difference already vanishes mod \(r\). Divide the
homogeneous difference equation by \(r\) and reduce
again. The opposite coefficient to \(g_x\) has degree
less than two, hence is zero, and so is the other.
This proves \(E\equiv0\bmod r^2\).

[Symbolic checks](../experiments/ramified_quadratic_terminal_chart_checks.py)
test the rescaled identities and the exceptional coefficient.
