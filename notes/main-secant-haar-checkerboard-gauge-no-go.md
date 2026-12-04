# Three-shift secant Haar is not the existing complete-checkerboard Haar up to endpoint gauges

**Status: PROVED exact factorization + physical gauge no-go. Scalar eighth remains OPEN.**

This note compares the new three-shift rational squareclass observable from
\`research/multi-prime-entropy-denominator\` with the existing single-full-word
rational Haar observable in
\`notes/support-single-full-word-rational-haar-fans.md\`.

The comparison is important because the secant observable now has a strong
global signed upper.  If it were merely the old checkerboard word multiplied
by source-only and target-only rational squareclasses, the old Haar operator
theorem could potentially supply the positive-to-signed bridge for free.

It is not.

---

## 1. Exact original-variable factorization of the secant observable

For two genuine true rows at one exact nonzero level write
\[
d,\ Q,\ \rho=Q/d,
\qquad
d',\ Q',\ \rho'=Q'/d'.
\]
Outside \(d=d'\), put
\[
D=Qd'-Q'd,
\qquad
C_1=dd'(d-d'),
\qquad
s=\frac{D}{C_1}.
\]

Fix three distinct integer projection labels
\[
\lambda_1,\lambda_2,\lambda_3.
\]
The entropy branch uses
\[
\Xi(s)
=
\left[
\prod_{i=1}^3(s+\lambda_i)
\right]
\in
\mathbf Q^\times/\mathbf Q^{\times2}.
\]

Since
\[
s+\lambda_i
=
\frac{D+\lambda_iC_1}{C_1},
\]
we have the exact rational identity
\[
\prod_{i=1}^3(s+\lambda_i)
=
\frac{\prod_{i=1}^3(D+\lambda_iC_1)}{C_1^3}.
\]
Modulo rational squares,
\[
[C_1^{-3}]=[C_1].
\]
Therefore
\[
\boxed{
\Xi(s)
=
\left[
C_1
\prod_{i=1}^3(D+\lambda_iC_1)
\right].
}
\tag{1}
\]

Equivalently, for every rational quadratic Haar character \(\chi\),
\[
\boxed{
\chi(\Xi(s))
=
\chi(d)\chi(d')\chi(d-d')
\prod_{i=1}^3
\chi(D+\lambda_iC_1).
}
\tag{2}
\]

Thus the new Haar observable is physically tied to

- the literal two row defects \(d,d'\);
- their literal cross-defect \(d-d'\);
- and three genuine projective-secant projection integers
  \(D+\lambda_iC_1\).

It is not an anonymous random signing of the records.

The actual secant-projector prime in slot \(i\) divides the corresponding
integer \(D+\lambda_iC_1\), but, as already audited elsewhere, divisibility
does not determine its squareclass parity.

---

## 2. Gauge-equivalence test

Let \(V(E,F)\) denote the complete-checkerboard rational word from
\`support-single-full-word-rational-haar-fans.md\`, on its live chart.

Suppose there were rational squareclass-valued endpoint gauges
\[
A(E),\qquad B(F)
\]
such that
\[
\boxed{
[\Xi(s(E,F))]
=
[A(E)]\,[B(F)]\,[V(E,F)]
}
\tag{3}
\]
for every genuine live source-target pair at a fixed exact level.

Then
\[
H(E,F)
:=
\frac{\Xi(s(E,F))}{V(E,F)}
\]
would factor in squareclass as
\[
[H(E,F)]=[A(E)][B(F)].
\]

Consequently, for every live physical rectangle
\[
(E_1,E_2;F_1,F_2),
\]
the rectangle holonomy
\[
\mathcal H
=
\frac{H(E_1,F_1)H(E_2,F_2)}
     {H(E_1,F_2)H(E_2,F_1)}
\tag{4}
\]
would be a rational square:
all source and target gauges cancel.

So one live rectangle with nonsquare \(\mathcal H\) disproves (3).

---

## 3. Fully root-disjoint exact fixture

Take
\[
f(x)=x^3+x,
\qquad
t=-4310.
\]

Use the secant-row convention
\[
R=(a,v;b,u),
\qquad
f(a)+f(v)-f(b)-f(u)=t.
\]

Choose
\[
\begin{aligned}
E_1&=(18,8;22,2),\\
E_2&=(9,23;24,15),\\
F_1&=(12,6;11,17),\\
F_2&=(13,7;16,14).
\end{aligned}
\tag{5}
\]

All sixteen displayed physical roots are distinct, and every row has exact
level \(-4310\).

Their moment coordinates are
\[
\begin{array}{c|cc|c}
 & d & Q & \rho=Q/d\\ \hline
E_1&2&-100&-50\\
E_2&-7&-191&191/7\\
F_1&-10&-230&23\\
F_2&-10&-234&117/5.
\end{array}
\tag{6}
\]

Take the three shifts
\[
(\lambda_1,\lambda_2,\lambda_3)=(0,1,2).
\tag{7}
\]

Map one secant row
\[
(a,v;b,u)
\]
to the checkerboard convention
\[
(a,b,u,v),
\]
for which
\[
f(a)-f(b)-f(u)+f(v)=t.
\]
All four pairwise checkerboard words \(V(E_i,F_j)\) are live.

Direct exact rational evaluation of (4) gives
\[
\boxed{
\mathcal H
=
-\frac{
138033064918494762489294189773020730653
}{
242893223510154373267632299509062639840
}.
}
\tag{8}
\]

This is negative, hence it is not a square in
\[
\mathbf Q^\times.
\]
Therefore its rational squareclass is nontrivial.

The exact regression is
\[
\texttt{experiments/main\_secant\_haar\_checkerboard\_gauge\_no\_go.js}.
\]

---

## 4. Consequence

Equation (8) proves
\[
\boxed{
\text{three-shift secant Haar}
\neq
\text{complete-checkerboard Haar}
\times
\text{source gauge}
\times
\text{target gauge}
}
\tag{9}
\]
as a universal physical squareclass identity.

So the new global secant-Haar upper cannot simply be inserted into the
existing complete-word Haar theorem by row/column unitary recalibration.

This no-go is stronger than observing that the two formulas look
different: row/column gauges are exactly the ambiguity invisible to a
Schatten norm, and the rectangle test removes that ambiguity.


---

## 4A. The complete checkerboard word is already the paired-B09 quotient holonomy up to endpoint gauges

There is no separate escape by multiplying in the already-existing paired
B09 quotient phase.  It is already contained in the checkerboard word.

For a source chord
\[
c=(a,b)
\]
and target chord
\[
d=(x,y),
\]
put
\[
j=a-b,\qquad q=Q(a,b),\qquad
k=x-y,\qquad q_d=Q(x,y).
\]
The first and switched B09 phases are
\[
\lambda(c,d)
=
\frac{j q_d-kq}{jq},
\]
\[
\mu(c,d)
=
\frac{
(x-a)Q(y,b)-(y-b)Q(x,a)
}{
(x-a)Q(x,a)
}.
\]
Write
\[
\theta(c,d)=\lambda(c,d)/\mu(c,d).
\]

The complete phase used by
\`support-single-full-word-rational-haar-fans.md\` is
\[
\phi(a,b;x,y)
=
[f(x)-f(a)]
\frac{
j q_d-kq
}{
(x-a)Q(y,b)-(y-b)Q(x,a)
}.
\]
Since
\[
jq=f(a)-f(b),
\qquad
(x-a)Q(x,a)=f(x)-f(a),
\]
we obtain the exact identity
\[
\boxed{
\phi(a,b;x,y)
=
\bigl(f(a)-f(b)\bigr)\,
\theta((a,b),(x,y)).
}
\tag{11}
\]

For
\[
E=(a,b,c,d),
\qquad
F=(x,y,z,w),
\]
the complete checkerboard word is
\[
V(E,F)
=
\frac{
\phi(a,b;x,y)\phi(c,d;z,w)
}{
\phi(a,b;c,d)\phi(x,y;z,w)
}.
\]
Substituting (11),
\[
\boxed{
V(E,F)
=
\frac{f(c)-f(d)}{f(x)-f(y)}
\,
\frac{
\theta((a,b),(x,y))
\theta((c,d),(z,w))
}{
\theta((a,b),(c,d))
\theta((x,y),(z,w))
}.
}
\tag{12}
\]

The first factor in (12) is exactly a source-only times target-only gauge.
Therefore the rational squareclass of \(V\), modulo endpoint gauges, is
already the genuine paired-B09 quotient holonomy.

Combining (12) with the nonsquare rectangle (8) proves the stronger no-go
\[
\boxed{
\Xi(s)
\text{ is not the existing paired-B09 quotient holonomy
up to endpoint gauges.}
}
\tag{13}
\]

Thus adding the already-known B09 quotient word cannot repair the
positive-to-sec\-ant-Haar transfer: that candidate is not independent of
the checkerboard word tested above.

The remaining existing spectral coordinate with genuinely different
typing is the additive B04 voltage/full-frequency state.  It may still be
used as an orthogonal Hilbert coordinate or a physical projector, but it is
not a rational-squareclass factor that can algebraically turn (12) into
\(\Xi\).


---

## 5. What survives

The failure of (9) does **not** make the secant-Haar route useless.

Equation (1) gives a much more precise physical interface than an arbitrary
squareclass:

\[
\boxed{
\Xi(s)
=
\left[
dd'(d-d')
\prod_{i=1}^3
\bigl(
Qd'-Q'd+\lambda_i dd'(d-d')
\bigr)
\right].
}
\tag{10}
\]

Hence a viable positive-to-signed transfer should seek a physical word
whose rectangle holonomy contains exactly the missing factor between
(10) and an existing B09/checkerboard word.

There are now three sharply distinct possibilities.

1. **A bounded extra physical word.**
   Find one already-existing B09/A03/B04 word \(W(E,F)\) such that
   \[
   [\Xi(s)/(V W)]
   \]
   is an endpoint gauge.  Then the old rational-Haar machinery can be
   reused after including \(W\) as a legitimate static/dynamical factor.

2. **Direct secant-Haar trace.**
   Build a Schatten/TT* identity directly for (10), keeping the original
   positive scalar coefficients before the Haar average.

3. **No-go / redirection.**
   Prove that the missing holonomy carries a genuinely independent
   two-row state.  Then the entropy upper cannot by itself close the
   scalar theorem and the two-sided private-packet incidence route remains
   the primary positive route.

The first task should be tested against the paired B09 quotient holonomy and
the genuine B04 voltage before inventing any new projector.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
