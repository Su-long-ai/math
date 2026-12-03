# C08 checkpoint 15 — genuine weighted-voltage + one-character holonomy: equal source gaps are closed

**Status: PROVED the complete \(j_1=j_2\) branch of C02 checkpoint 44's
common-component problem.**

C02 checkpoint 44 identifies the physically correct B04 voltage coordinate
for a crossed multi-level edge:
\[
\mathcal W(c,d)
=
\bigl(G(c)-G(d)\bigr)\frac{q}{j-q},
\]
where
\[
j=x-y,\qquad q=z-w.
\]

For two fixed source chords \(c_1,c_2\), the genuine fourth-trace voltage
condition is a level set of
\[
\mathcal W_{12}(d)
=
\mathcal W(c_1,d)-\mathcal W(c_2,d).
\]

The physical multiplicative-character condition is the one-character B09
quotient holonomy
\[
\mathcal F_{c_1,c_2}(d)
=
\frac{\theta(c_2,d)}{\theta(c_1,d)},
\qquad
\theta=\lambda/\mu.
\]

This checkpoint proves:

> if the two distinct source chords have the same directed gap
> \[
> j_1=j_2=j,
> \]
> then on the live nonzero-phase chart a fixed joint value
> \[
> \bigl(\mathcal F_{c_1,c_2}(d),\mathcal W_{12}(d)\bigr)
> \]
> contains at most \(7\) target chords, unless the two sources already lie in
> one fixed \((j,G)\) cell; that source cell itself has size at most \(2\).

The only algebraic line on which the quotient holonomy can become
identically flat while the source scores differ is a critical symmetric
source chord.  On that line the second B09 phase \(\mu\) is identically
zero, so the entire exception is already outside the live generic sector.

Thus the equal-source-gap branch contributes no live positive-dimensional
common component to the genuine weighted-voltage/character intersection.

---

## 1. Same gap, same score is a bounded source resonance

Write
\[
c_i=(a_i,a_i-j),
\qquad
G_i=P(a_i)-P(a_i-j),
\]
for
\[
P_\kappa(X)=X^3+\kappa X.
\]

For fixed nonzero \(j\), the score equation
\[
P(a)-P(a-j)=G
\]
is quadratic in the basepoint \(a\):
\[
P(a)-P(a-j)
=
j\bigl(3a^2-3ja+j^2+\kappa\bigr).
\]

Hence
\[
\boxed{
\#\{c:\ j(c)=j,\ G(c)=G\}\le2.
}
\tag{1}
\]

Therefore distinct same-gap sources with
\[
G_1=G_2
\]
form only a bounded source pair menu.

This is the natural source-resonance branch and can be charged by the usual
source atom cap / bounded-role multiplicity.  No target-fibre theorem is
needed on this branch.

---

## 2. Same gap, different score: the true voltage fixes the target gap

Assume
\[
j_1=j_2=j,
\qquad
G_1\ne G_2.
\]

C02 checkpoint 44 simplifies the genuine source-difference voltage to
\[
\boxed{
\mathcal W_{12}(d)
=
(G_1-G_2)\frac{q}{j-q}.
}
\tag{2}
\]

On the live chart
\[
q\ne0,j.
\]

For a prescribed value
\[
\mathcal W_{12}(d)=W_0,
\]
equation (2) determines \(q\) uniquely.

Indeed
\[
W_0(j-q)=(G_1-G_2)q.
\]
If the coefficient of \(q\) vanished, then
\[
W_0=-(G_1-G_2)\ne0,
\]
and the left constant term
\[
W_0j
\]
would be nonzero, so no solution would exist.

Thus every nonempty joint fibre lies on one exact target-gap line
\[
\boxed{z-w=q.}
\tag{3}
\]

It remains only to show that the quotient holonomy is not constant along
that live line.

---

## 3. Exact holonomy polynomial on one target-gap line

Write
\[
c_1=(a,a-j),
\qquad
c_2=(b,b-j),
\qquad
a\ne b.
\]

For one target
\[
d=(z,w),
\qquad
w=z-q,
\]
the integrator's single-character note gives the cleared holonomy level
polynomial
\[
H_C(z,w)
=
(Q_d-r_2q)N_1D_2
-
C(Q_d-r_1q)N_2D_1,
\tag{4}
\]
after the harmless fixed source denominators are cleared.

Here
\[
C
\]
is the prescribed quotient-holonomy value up to fixed source units.

After substituting
\[
w=z-q,
\]
\(H_C\) is a polynomial in \(z\) of degree at most seven.

Its leading coefficient factors exactly as
\[
\boxed{
[z^7]H_C
=
3j^2(C-1)(2j+q).
}
\tag{5}
\]

Consequently the restricted holonomy is immediately nonconstant unless

- \(C=1\), or
- \(q=-2j\).

---

## 4. The \(C=1\) branch is automatically nonconstant on the live chart

Set
\[
C=1.
\]

The degree-seven term vanishes, but the degree-six coefficient is
\[
\boxed{
[z^6]H_1
=
6j^2(q-j)(a-b).
}
\tag{6}
\]

The sources are distinct, so
\[
a-b\ne0.
\]

The live B09 chart has
\[
q\ne j
\]
because the shape denominator \(j-q\) is nonzero.

Hence
\[
[z^6]H_1\ne0.
\]

Therefore every \(C=1\) joint fibre has at most six target basepoints.

---

## 5. The only remaining line is \(q=-2j\)

Assume now
\[
q=-2j,
\qquad
C\ne1.
\]

The next coefficient is
\[
\boxed{
[z^6]H_C
=
-9j^3
\bigl(
Cj-2Cb-j+2a
\bigr).
}
\tag{7}
\]

If this is nonzero, the target fibre is already bounded.

If it vanishes, then distinctness of the sources implies
\[
j-2b\ne0
\]
unless simultaneously
\[
a=b=j/2,
\]
which is impossible.

Thus
\[
\boxed{
C=\frac{j-2a}{j-2b}.
}
\tag{8}
\]

Substitute (8).  The degree-five coefficient becomes, up to a nonzero fixed
scalar,
\[
\boxed{
(a-b)
\bigl(
-j^2-j(a+b)+2ab-2\kappa
\bigr).
}
\tag{9}
\]

Since
\[
a\ne b,
\]
a further degeneration requires
\[
\boxed{
2\kappa
=
2ab-j(a+b)-j^2.
}
\tag{10}
\]

Under (10), the degree-four coefficient factors as
\[
\boxed{
-36j^3
(2a-j)(2b-j)(a-b)(a+b-j).
}
\tag{11}
\]

The factor
\[
a+b-j
\]
is exactly the same-gap score-difference factor:
\[
\boxed{
G_1-G_2
=
3j(a-b)(a+b-j).
}
\tag{12}
\]

We are in the branch
\[
G_1\ne G_2,
\]
so
\[
a+b-j\ne0.
\]

Therefore the only remaining way (11) can vanish is
\[
2a=j
\quad\text{or}\quad
2b=j.
\]

By symmetry suppose
\[
a=j/2.
\]

Then (10) becomes
\[
\boxed{
4\kappa+3j^2=0.
}
\tag{13}
\]

Thus the only possible positive-dimensional target-gap line has one source
chord
\[
c_1=(j/2,-j/2)
\]
with
\[
P_\kappa'(j/2)
=
P_\kappa'(-j/2)
=
0.
\]

It is exactly the chord joining the two critical points of the depressed
cubic.

---

## 6. The critical-chord exception is entirely zero second phase

Keep
\[
c_1=(j/2,-j/2),
\qquad
4\kappa+3j^2=0,
\qquad
q=-2j.
\]

Let
\[
d=(z,z+2j).
\]

A direct substitution into the exact B09 switched phase gives
\[
\boxed{
\mu(c_1,d)=0
}
\tag{14}
\]
identically whenever the remaining denominators are defined.

For completeness, the exact intermediate quantities are
\[
G(c_1)=-\frac{j^3}{2},
\]
\[
G(d)
=
-\frac j2
\left(
13j^2+24jz+12z^2
\right),
\]
and the switched phase simplifies completely to zero.

Hence the only line on which the restricted quotient holonomy can become
algebraically flat lies in the already-separated
\[
\mu=0
\]
lane.

That lane is not part of the live generic B09 quotient phase
\[
\theta=\lambda/\mu.
\]

Therefore it cannot be a common live component of the genuine
weighted-voltage and one-character holonomy curves.

---

## 7. Uniform equal-gap target fibre

Combining Sections 2--6:

for two distinct same-gap sources with different exact scores, every live
joint fibre
\[
\left(
\frac{\theta(c_2,d)}{\theta(c_1,d)},
\ \mathcal W(c_1,d)-\mathcal W(c_2,d)
\right)
=
(C,W_0)
\]
lies on one exact target-gap line and a nonzero polynomial in the target
basepoint of degree at most seven.

Thus
\[
\boxed{
\#\{d\text{ live}:
(\mathcal F,\mathcal W_{12})=(C,W_0)\}
\le7.
}
\tag{15}
\]

Together with the bounded source resonance (1), this completely closes the
branch
\[
j_1=j_2.
\]

---

## 8. Regression

The standard-library finite-field regression
\[
\texttt{experiments/c08\_equal\_gap\_weighted\_voltage\_holonomy.py}
\]
(commit \`baa4ec91aba8d1c480f36e34c415ee06a4aa4611\`)
checks over every nonzero
\[
\kappa\in\mathbf F_{11}
\]
that

1. every fixed \((j,G)\) source cell contains at most two chords;
2. every same-gap/different-score live joint fibre has size at most seven;
3. whenever a critical centered source
   \[
   4\kappa+3j^2=0
   \]
   exists, every live-denominator target on the candidate line
   \[
   q=-2j
   \]
   has
   \[
   \mu=0.
   \]

The observed fibres are smaller than the proved degree bound.

---

## 9. Impact on C02 checkpoint 44

C02 checkpoint 44 reduces the genuine multilevel fourth-trace problem to
showing that the degree-\(\le8\) quotient-holonomy curve and the
degree-\(\le4\) weighted-voltage curve have no common live component.

This checkpoint proves that statement completely when
\[
j_1=j_2.
\]

The only remaining algebraic branch is
\[
\boxed{j_1\ne j_2.}
\]

There the voltage equation is quadratic in the target basepoint and fixes
the exact target chord score once the target gap is fixed.  The natural
next step is the quadratic resultant in the target basepoint.

Finite-field experiments already indicate that the only growing joint
fibres occur in the bounded same-\((j,G)\) source resonance handled above.

No scalar-eighth closure is claimed.
