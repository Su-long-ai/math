# C01 checkpoint — birational two-port walk-label alignment has only a ten-boundary exceptional menu

**Status: PROVED exact algebraic classification of the birational positive-dimensional alignment branch. Scalar eighth remains OPEN.**

Work with one fixed physical center and two source ports for the depressed cubic
\[
P_\kappa(U)=U^3+\kappa U.
\]

For one port let

- source chord be \((x,x-j)\), with \(j\ne0\);
- source score be
  \[
  g=P_\kappa(x)-P_\kappa(x-j);
  \]
- target boundary root be \(a\);
- target companion be the moving variable \(v\).

The genuine physical port labels are
\[
\zeta(v)
=
\frac{(a-v)\,[g-P_\kappa(a)+P_\kappa(v)]}
{v-a+j},
\tag{1}
\]
and
\[
\theta(v)=\frac{\lambda(v)}{\mu(v)}
\tag{2}
\]
with the standard B09 quotient-phase factors.

Suppose two live port curves admit a positive-dimensional **birational affine alignment**
\[
v_2=v_1+B,
\tag{3}
\]
under which the total walk labels differ by one fixed group element:
\[
\zeta_2(v+B)=\zeta_1(v)+Z_0,
\qquad
\theta_2(v+B)=Q_0\theta_1(v).
\tag{4}
\]

Then, outside the literal identical-port lane, the voltage pole divisor and
the quotient-phase zero/pole divisor force one explicit branch:
\[
\boxed{
a_2=-a_1,
\qquad
j_2=j_1-\frac32 a_1,
\qquad
B=-\frac12 a_1.
}
\tag{5}
\]

Write
\[
a=a_1,qquad j=j_1.
\]
On this branch the voltage condition and one translation-invariant
quotient-phase condition imply two exact polynomial equations in the common
source anchor \(x\):
\[
F(a,j,x)=0,
\qquad
N_\kappa(a,j,x)=0.
\tag{6}
\]

They have no common polynomial factor:
\[
\boxed{
\gcd_{\mathbf Q[a,j,\kappa,x]}(F,N_\kappa)=1.
}
\tag{7}
\]

Eliminating \(x\) gives
\[
\boxed{
\operatorname{Res}_x(F,N_\kappa)
=
18j(3a-2j)\,H_\kappa(a,j),
}
\tag{8}
\]
where \(H_\kappa\) is irreducible over \(\mathbf Q[a,j,\kappa]\) and has
weighted degree ten with \(\deg a=\deg j=1,\deg\kappa=2\).

On the live two-port chart,
\[
j\ne0,
\qquad
j_2=j-\frac32a\ne0,
\]
so both displayed linear factors in (8) are forbidden source-gap
degeneracies. Hence the exotic birational alignment necessarily satisfies
\[
\boxed{
H_\kappa(a,j)=0.
}
\tag{9}
\]

Most importantly,
\[
\boxed{
[a^{10}]H_\kappa(a,j)=59049\ne0.
}
\tag{10}
\]

Therefore for one fixed physical source chord, hence fixed \(j\),
\[
\boxed{
\#\{a:\text{a live target boundary can support the exotic birational
alignment}\}
\le10
}
\tag{11}
\]
over the algebraic closure, before any physical-root restriction.

Thus the birational exceptional alignment is a constant-size rooted boundary
menu.  It cannot support the polynomial boundary multiplicity in the current
fixed-center critical book.

---

## 1. Voltage Laurent structure forces the affine alignment

Polynomial division of (1) gives
\[
\zeta(v)
=
-v^3+jv^2+
\bigl(j(a-j)-\kappa\bigr)v+C_0
+
\frac{R}{v-a+j},
\tag{12}
\]
where
\[
C_0
=
a^3+a^2j-2aj^2+a\kappa-g+j^3+j\kappa,
\]
and
\[
R
=
-j\left(
3a^2j-3aj^2-g+j^3+j\kappa
\right).
\tag{13}
\]

Hence, on the nonzero-residue live chart, \(\zeta\) has

- one triple pole at infinity;
- one simple finite pole at \(v=a-j\).

A birational self-reparametrization preserving the pole partition must be
affine:
\[
v_2=A v_1+B.
\]
Comparison of the cubic leading term in (12) gives
\[
A=1.
\]

For two ports \((a_i,j_i)\), matching the simple pole and the \(v^2\)
coefficient yields
\[
B=\frac{j_2-j_1}{3},
\qquad
3(a_2-a_1)=4(j_2-j_1).
\tag{14}
\]

Matching the linear coefficient gives
\[
(j_1-j_2)
\left(3a_1-2j_1+2j_2\right)=0.
\tag{15}
\]

Therefore either

### identical lane
\[
j_2=j_1,qquad a_2=a_1,qquad B=0,
\tag{16}
\]
or the only nontrivial branch is exactly (5).

For a fixed center the identical lane identifies the two source gaps as well,
so it is the already-separated same-port/diagonal branch, not the live
independent-port book.

---

## 2. Residue equality on the exotic branch

Substitute
\[
a_2=-a,qquad
j_2=j-\frac32a,qquad
B=-\frac a2
\tag{17}
\]
and the physical source scores
\[
g_1=P_\kappa(x)-P_\kappa(x-j),
\]
\[
g_2=P_\kappa(x)-P_\kappa\left(x-j+\frac32a\right).
\]

After the finite poles have been aligned, equality up to an additive
constant requires equality of the finite-pole residues.  Exact simplification
gives
\[
R_2-R_1
=
\frac{3a}{8}F(a,j,x),
\tag{18}
\]
with
\[
\boxed{
\begin{aligned}
F={}&
9a^3-30a^2j+27a^2x
+36aj^2-54ajx+18ax^2\\
&-16j^3+36j^2x-24jx^2.
\end{aligned}
}
\tag{19}
\]

The zero-boundary value \(a=0\) belongs to the separate centered/degenerate
lane.  On the live exotic branch,
\[
F=0.
\tag{20}
\]

As a polynomial in the common anchor \(x\),
\[
\deg_xF\le2.
\]
It is never the zero polynomial on live \(j\ne0\): if the quadratic
coefficient
\[
6(3a-4j)
\]
vanishes, the linear coefficient remains nonzero.

---

## 3. A translation-invariant quotient-phase obstruction

For one port write the quotient phase as a ratio of two quadratics in the
moving companion:
\[
\theta(v)=\frac{L(v)}{M(v)}.
\]

Let
\[
S_L=\text{sum of the two roots of }L,
\qquad
S_M=\text{sum of the two roots of }M.
\]
The difference
\[
\mathcal I=S_L-S_M
\tag{21}
\]
is invariant under a common translation of the variable and under multiplying
\(\theta\) by a nonzero scalar.

Directly from the physical quotient-phase formula,
\[
\mathcal I
=
-\frac{(-a-j+x)(2aj-2jx+\kappa+3x^2)}
{j(-a+x)}.
\tag{22}
\]

Thus (4) forces
\[
\mathcal I_2=\mathcal I_1.
\]

On the exotic branch (17),
\[
\mathcal I_2-\mathcal I_1
=
\frac{a\,N_\kappa(a,j,x)}
{j(-a+x)(a+x)(3a-2j)},
\tag{23}
\]
where
\[
\boxed{
\begin{aligned}
N_\kappa={}&
-21a^3j+14a^2j^2
-3a^2\kappa-9a^2x^2
-6aj\kappa+3ajx^2\\
&+4j^2\kappa-2j^2x^2
+3\kappa x^2+9x^4.
\end{aligned}
}
\tag{24}
\]

Every denominator in (23) is already excluded on the live quotient-phase
chart.  Hence the exotic branch also requires
\[
N_\kappa=0.
\tag{25}
\]

---

## 4. Exact elimination

The two polynomials (19),(24) satisfy
\[
\gcd(F,N_\kappa)=1.
\]

Their exact resultant in the common center anchor is (8), with
\[
\boxed{
\begin{aligned}
H_\kappa(a,j)={}&
59049a^{10}
+236196a^9j
-2834352a^8j^2
+98415a^8\kappa\\
&+7558272a^7j^3
-26244a^7j\kappa
-8876304a^6j^4
-2239488a^6j^2\kappa
+26244a^6\kappa^2\\
&+5272128a^5j^5
+7196688a^5j^3\kappa
-34992a^5j\kappa^2\\
&-2840832a^4j^6
-9218448a^4j^4\kappa
-431568a^4j^2\kappa^2\\
&+2903040a^3j^7
+5158080a^3j^5\kappa
+1570752a^3j^3\kappa^2\\
&-2108160a^2j^8
-815616a^2j^6\kappa
-2130624a^2j^4\kappa^2\\
&+721920aj^9
-188928aj^7\kappa
+1285632aj^5\kappa^2\\
&-96256j^{10}
+31488j^8\kappa
-285696j^6\kappa^2.
\end{aligned}
}
\tag{26}
\]

Exact factorization over \(\mathbf Q[a,j,\kappa]\) leaves
\[
H_\kappa
\]
irreducible.

Its discriminant as a quadratic in the normalized ratio
\[
q=\kappa/j^2,
\qquad
r=a/j
\]
factors as
\[
243(3r^2-6r+4)^3
(9r^2+30r-20)
(243r^4-432r^3-1044r^2+1776r-592)^2,
\]
which is useful for later classification but is not needed for the
ten-boundary conclusion.

---

## 5. Quantitative use in the fixed-center book

The current critical-line stability route produces a huge fixed-center book
and then fixes a physical source port.

For that rooted source chord, \(j\) is fixed.

Equation (10) gives an absolute degree-ten polynomial in the target boundary
root \(a\).  Thus the entire exotic birational alignment can involve at
most ten boundary roots for that source port.

This is subpower and may be put into the physical conflict/exception menu
without changing any Janzer/HBL exponent.

Therefore any polynomial-size surviving two-port correlation must lie in the
remaining **non-birational/common-cover** branch, not in a birational
translation alignment.

That is the exact next target.

No global STATUS.md or HANDOFF.md edit is made.
