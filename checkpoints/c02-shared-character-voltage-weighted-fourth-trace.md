# C02 checkpoint — joint shared-character / voltage holonomy has target-scale weighted fourth trace

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED weighted joint-holonomy trace on the generic physical B09/B04 chart. Scalar eighth remains OPEN pending insertion into the exact global selector/normalization chain.

This checkpoint combines two results that are now available on main:

1. the physical B09 branch uses the **single shared character**
   \[
   \chi(\lambda)\overline{\chi(\mu)}
   =\chi(\theta),\qquad \theta=\lambda/\mu;
   \]
2. the B04 voltage Fourier coordinate on the same source/target gap ratio is
   \[
   v(c,d)=\frac{q}{j-q},
   \]
   where \(j\) is the source chord gap and \(q\) the target chord gap.

Main commit \`52f5311\` proves that for two distinct source chords
\(c_1,c_2\), the quotient-holonomy function
\[
\mathcal F_{c_1,c_2}(d)
=
\frac{\theta(c_2,d)}{\theta(c_1,d)}
\]
is a nonconstant bounded-degree rational function of the target chord.
The raw Cartesian consequence was only \(O(n)\) targets and was one factor
\(n\) short.

The voltage frequency supplies exactly the missing transverse equation.
The result below shows that the **joint** character/voltage fourth trace is
already at the natural \(n^{-2+o(1)}\) scale, with the atom cap and no fake
second character.

---

## 1. Weighted physical setup

Let \(\mathcal C\) be any retained physical oriented-chord family on the
fully generic B09/B04 chart, and let
\[
0\le b_c\le\beta,\qquad
\mu:=\sum_{c\in\mathcal C}b_c\le1.
\tag{1}
\]

For the scalar application,
\[
\boxed{\beta=n^{-2+o(1)}}.
\tag{2}
\]

Write one chord as
\[
c=(x,y),\qquad j(c)=x-y\ne0.
\]
For any fixed nonzero integer/residue gap \(j\), there are at most \(n\)
physical chords with that gap: fixing \(x\in A\) determines \(y=x-j\).
Hence the weighted fixed-gap mass
\[
B_j:=\sum_{c:j(c)=j}b_c
\]
satisfies
\[
\boxed{B_j\le n\beta.}
\tag{3}
\]

Consequently
\[
\boxed{
\sum_j B_j^2
\le
(\max_jB_j)\sum_jB_j
\le n\beta\mu.
}
\tag{4}
\]

All statements below remain true after imposing any further physical
support, row, A02/B03 code, exact-lift, or endpoint-disjoint restrictions.

---

## 2. The voltage rectangle equation has exactly two target-gap branches

Fix two source chords
\[
c_i=(x_i,y_i),\qquad
j_i=x_i-y_i,
\]
and a target chord
\[
d=(z,w),\qquad q=z-w.
\]

On the live voltage chart
\[
q\ne0,\qquad q\ne j_i,
\]
the B04 voltage coordinate attached to source \(c_i\) is
\[
\boxed{
v_i(q)
=
\frac{q}{j_i-q}.
}
\tag{5}
\]

In a fourth-trace rectangle
\[
(c_1,c_2;d_1,d_2),
\]
additive Fourier orthogonality in the voltage frequency imposes
\[
v_1(q_1)-v_2(q_1)
=
v_1(q_2)-v_2(q_2).
\tag{6}
\]

If
\[
j_1\ne j_2,
\]
then
\[
v_1(q)-v_2(q)
=
\frac{q(j_2-j_1)}
     {(j_1-q)(j_2-q)}.
\]
After clearing the nonzero denominators, (6) factors exactly as
\[
\boxed{
(q_2-q_1)(j_1j_2-q_1q_2)=0.
}
\tag{7}
\]

Thus
\[
\boxed{
q_2=q_1
\quad\text{or}\quad
q_1q_2=j_1j_2.
}
\tag{8}
\]

So for two distinct source gaps the voltage equation reduces the second
target gap to at most two values.

If \(j_1=j_2\), the voltage coordinate is a source-gap gauge and gives no
extra condition.  That branch will be paid directly by (4).

---

## 3. Restrict the single-character holonomy polynomial to one target-gap line

Use the depressed cubic normalization
\[
P_\kappa(X)=X^3+\kappa X.
\]

Main commit \`52f5311\` gives, after clearing harmless source denominators,
the single-character holonomy level equation
\[
H_C(z,w)=0,
\tag{9}
\]
where \(C=\mathcal F_{c_1,c_2}(d_1)\) is fixed and
\[
\deg H_C\le8.
\]

Put
\[
w=z-q.
\]
After multiplying by the nonzero source gaps \(j_1j_2\), the resulting
one-variable polynomial has degree at most seven in \(z\).  Its leading
coefficient is exactly
\[
\boxed{
-3j_1j_2\Bigl[
(q+2j_1)-C(q+2j_2)
\Bigr].
}
\tag{10}
\]

Therefore, unless
\[
C=\frac{q+2j_1}{q+2j_2},
\tag{11}
\]
the fixed-gap line contains at most seven target chords satisfying the
holonomy level.

When \(j_1\ne j_2\), the denominator in (11) cannot vanish simultaneously
with the numerator, so the leading-coefficient exception is unambiguous.

---

## 4. There are at most three gap lines on which the holonomy level can become a component

Assume now that (11) holds, so the \(z^7\) coefficient vanishes.

Write the source chords in midpoint-gap coordinates
\[
x_i=m_i+\frac{j_i}{2},
\qquad
y_i=m_i-\frac{j_i}{2}.
\tag{12}
\]

After substituting (11), the \(z^6\) coefficient is a nonzero fixed scalar
times
\[
\begin{aligned}
E(q)
={}&
-2j_1j_2m_1+2j_1j_2m_2\\
&-j_1m_1q-2j_1m_2q
+2j_2m_1q+j_2m_2q\\
&+(m_1-m_2)q^2.
\end{aligned}
\tag{13}
\]

This has degree at most two in \(q\).

If \(E\not\equiv0\), then only its at most two roots can possibly support a
whole fixed-gap component.  Outside those roots, (9) has at most six
solutions on that line.

It remains to check when \(E\equiv0\).  Its quadratic coefficient gives
\[
m_1=m_2=:m.
\]
Then its linear coefficient becomes
\[
3m(j_2-j_1).
\]
For distinct source chords with \(j_1\ne j_2\), this forces
\[
m=0.
\tag{14}
\]

On this only residual source configuration
\[
m_1=m_2=0,\qquad j_1\ne j_2,
\]
the next \(z^5\) coefficient is a nonzero fixed scalar times the cubic
polynomial
\[
\begin{aligned}
E_0(q)
={}&
-6j_1^3j_2^2
-6j_1^2j_2^3\\
&-(3j_1^3j_2+7j_1^2j_2^2+3j_1j_2^3+20j_1j_2\kappa)q\\
&+(-2j_1^2j_2-2j_1j_2^2+8j_1\kappa+8j_2\kappa)q^2\\
&+(-7j_1j_2+4\kappa)q^3.
\end{aligned}
\tag{15}
\]

This polynomial is not identically zero on the active prime pool.

Indeed its constant coefficient is
\[
-6j_1^2j_2^2(j_1+j_2).
\]
If \(j_1+j_2\ne0\), we are done.  If
\[
j_2=-j_1,
\]
then
\[
E_0(q)
=
q\Bigl[
-j_1^4+20j_1^2\kappa
+
(7j_1^2+4\kappa)q^2
\Bigr].
\tag{16}
\]
Identical vanishing would require simultaneously
\[
\kappa=\frac{j_1^2}{20},
\qquad
\kappa=-\frac{7j_1^2}{4},
\]
hence \(36=0\).  This is impossible for the active
\[
p\equiv11\pmod{12},
\]
where \(p>3\).

Therefore:

\[
\boxed{
\text{for every }c_1,c_2\text{ with }j_1\ne j_2,
\text{ there is a set }\mathcal E(c_1,c_2)
\text{ of at most three target gaps}
}
\tag{17}
\]
such that for every fixed holonomy level \(C\) and every
\[
q\notin\mathcal E(c_1,c_2),
\]
the line \(z-w=q\) contains only \(O(1)\) physical targets satisfying
\[
\mathcal F_{c_1,c_2}(d)=C.
\tag{18}
\]

The exceptional menu depends only on the source pair, not on \(C\).

---

## 5. Weighted target-pair mass for distinct source gaps

Fix \(c_1,c_2\) with
\[
j_1\ne j_2.
\]

For a first target \(d_1\) of gap \(q_1\), the voltage equation (8) permits
at most
\[
q_2=q_1,\qquad q_2=j_1j_2/q_1.
\]

If both candidate \(q_2\)'s lie outside \(\mathcal E(c_1,c_2)\), then (18)
leaves \(O(1)\) target chords \(d_2\), so
\[
\sum_{d_2\text{ joint-holonomy}}b_{d_2}
\ll \beta.
\tag{19}
\]

If one candidate \(q_2\) lies in \(\mathcal E\), then \(q_1\) lies in the
fixed menu
\[
\mathcal E
\cup
\left\{
\frac{j_1j_2}{e}:e\in\mathcal E
\right\},
\tag{20}
\]
of size at most six.

By (3), the total \(d_1\)-mass on (20) is
\[
O(n\beta),
\tag{21}
\]
and the total \(d_2\)-mass on the at most two exceptional candidate gap
classes is also
\[
O(n\beta).
\tag{22}
\]

Hence for every distinct-gap source pair,
\[
\boxed{
\sum_{\substack{d_1,d_2\\
H_\theta=1\\
H_v=0}}
b_{d_1}b_{d_2}
\ll
\beta\mu+n^2\beta^2.
}
\tag{23}
\]

Here \(H_\theta=1\) is the physical one-character holonomy and \(H_v=0\)
is the additive voltage holonomy.

---

## 6. Equal source gaps are already target-scale by fixed-gap mass

Now take distinct source chords with
\[
j_1=j_2.
\]

The voltage condition is then automatic, but main commit \`52f5311\` still
gives, for fixed \(c_1\ne c_2,d_1\),
\[
O(n)
\]
possible \(d_2\)'s from the nonconstant single-character holonomy curve.
Thus
\[
\sum_{d_2}b_{d_2}
\ll n\beta.
\tag{24}
\]

The total weighted mass of equal-gap source pairs is bounded by (4):
\[
\sum_j B_j^2
\le n\beta\mu.
\]

Therefore their full fourth-trace contribution is
\[
\boxed{
\ll
(n\beta\mu)\cdot\mu\cdot(n\beta)
=
n^2\beta^2\mu^2.
}
\tag{25}
\]

The source diagonal \(c_1=c_2\) is even easier:
\[
\sum_c b_c^2\le\beta\mu,
\]
so its unrestricted target contribution is
\[
\boxed{
\le\beta\mu^3.
}
\tag{26}
\]

---

## 7. Joint character/voltage fourth-trace theorem

For unit edge multipliers \(|\kappa(c,d)|\le1\), define
\[
A_{\chi,\xi}(c,d)
=
1_E(c,d)\sqrt{b_cb_d}\,
\kappa(c,d)\,
\chi(\theta(c,d))\,
e_p(\xi v(c,d))
\tag{27}
\]
on the generic nonzero phase/voltage chart.

Average over the **one physical multiplicative character** and the genuine
voltage Fourier frequency:
\[
\mathfrak T
:=
\frac1{p(p-1)}
\sum_{\chi,\xi}
\|A_{\chi,\xi}\|_{S_4}^4.
\tag{28}
\]

Character and additive orthogonality make (28) exactly a weighted count of
rectangles satisfying
\[
H_\theta=1,\qquad H_v=0.
\]

Using (23), then summing \(b_{c_1}b_{c_2}\) over distinct-gap source pairs,
and adding (25)--(26), gives
\[
\boxed{
\mathfrak T
\ll
\mu^2(\beta\mu+n^2\beta^2)
+n^2\beta^2\mu^2
+\beta\mu^3.
}
\tag{29}
\]

Since \(\mu\le1\),
\[
\boxed{
\mathfrak T
\ll
\beta\mu^2+n^2\beta^2\mu^2.
}
\tag{30}
\]

At the genuine physical atom scale
\[
\beta=n^{-2+o(1)},
\]
both terms have the same target size:
\[
\boxed{
\mathfrak T
\ll
n^{-2+o(1)}\mu^2.
}
\tag{31}
\]

This is the natural fourth-trace scale that the character-only Cartesian
count missed by one factor \(n\).

No invented second character is used.

---

## 8. Scope / integration requirement

This theorem is a **physical weighted trace theorem** on the generic branch.
It does not by itself assert that the global scalar covariance is already
equal to (28).

For final insertion one must retain the exact physical proof order that
produces both transforms:

1. the actual A03/B09 shared character \(\chi(\lambda/\mu)\);
2. the B04 voltage Fourier projector/frequency \(\xi\);
3. the original reciprocal row weights inside \(b_c\);
4. exact lifts, A02 code values, and endpoint-disjoint restrictions only as
   support/Hilbert coordinates.

If the global expansion supplies (28) before taking the endpoint-energy
absolute value, (31) gives the missing target-scale fourth-trace estimate.

The zero-phase, denominator, bad-reduction, shared-root, and repeated-root
lanes remain on their already-paid branches.

---

## 9. Successor

Audit the exact A02/B09/B04 scalar expansion and verify that the voltage
frequency in (28) is a **genuine existing projector**, not an auxiliary
average inserted after the fact.

If yes, combine (31) with the row-to-cofactor Schur transfer and the A02
exact-\(\tau\) secondary-label theorem.  The remaining \(\beta=0\)
exact-\(\tau\) zero mode should then be tested inside this joint
\((\chi,\xi)\) fourth trace rather than by a false edge-color direct sum.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
