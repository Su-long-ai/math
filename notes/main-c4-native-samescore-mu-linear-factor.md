# C4 native same-score B09 switched kernel: exact linear-factor normal form

**Status: PROVED exact algebraic reduction on the bank-first native direction. Main scalar eighth remains OPEN.**

The latest B09 cross-ratio factorization reduces the principal ladder equation to

\[
\frac{(\lambda(b)-\lambda(a))(\lambda(b')-\lambda(a'))}
{(\lambda(a')-\lambda(a))(\lambda(b')-\lambda(b))}
=
\frac{\mu(a,b)\mu(a',b')}
{\mu(a,a')\mu(b,b')}.
\]

On the bank-first C4 carrier, the two native transitions satisfy
\(p\mid D=t_0\), so each native source and target chord has the same cubic
score modulo \(p\).  On exactly this same-score locus the apparently
pair-dependent switched factor \(\mu\) has a much simpler normal form.

For an oriented chord \(c=(x,y)\) write

\[
j=x-y,\qquad s=x+y,
\]

and for \(d=(z,w)\) write

\[
k=z-w,\qquad t=z+w.
\]

Let

\[
Q(u,v)=u^2+uv+v^2+\kappa.
\]

Then

\[
d(c)=jQ(x,y),\qquad d(d)=kQ(z,w).
\]

The literal switched B09 factor is

\[
\mu(c,d)
=
\frac{(z-x)Q(w,y)-(w-y)Q(z,x)}
{(z-x)Q(z,x)}.
\tag{1}
\]

Assume the native same-score relation

\[
jQ(x,y)=kQ(z,w).
\tag{2}
\]

Then

\[
\boxed{
(z-x)Q(w,y)-(w-y)Q(z,x)
=
\frac12(s-t)\bigl(j(2s+t)+k(s+2t)\bigr).
}
\tag{3}
\]

Consequently

\[
\boxed{
\mu(c,d)
=
\frac{(s-t)\bigl(j(2s+t)+k(s+2t)\bigr)}
{2(z-x)Q(z,x)}.
}
\tag{4}
\]

Thus, on the genuine native direction, the entire numerator of the
symmetric switched kernel is the product of two linear factors in the
midpoint-gap coordinates.  The only remaining denominator factors are the
standard B09 clean-chart factors \(z-x\) and \(Q(z,x)\).

---

## 1. Direct derivation

In midpoint-gap coordinates,

\[
Q(x,y)=\frac{j^2+3s^2+4\kappa}{4},
\qquad
Q(z,w)=\frac{k^2+3t^2+4\kappa}{4}.
\tag{5}
\]

Expanding the numerator in (1) gives

\[
\begin{aligned}
4N_\mu
={}&
-j^3-4j\kappa+js^2-2jst-2jt^2\\
&+k^3+4k\kappa+2ks^2+2kst-kt^2.
\end{aligned}
\tag{6}
\]

The same-score relation (2) is

\[
j(j^2+3s^2+4\kappa)
=
k(k^2+3t^2+4\kappa).
\tag{7}
\]

Use (7) to replace \(k^3+4k\kappa\) in (6).  Then

\[
4N_\mu
=
2(s-t)\bigl(j(2s+t)+k(s+2t)\bigr),
\]

which is (3).

No division by the score is used.

---

## 2. The first numerator-zero branch has bounded target fibre

Fix the source chord \(c\), hence fix \((s,j)\), and impose

\[
s=t.
\tag{8}
\]

Then the same-score equation becomes one cubic equation in the target gap:

\[
k(k^2+3s^2+4\kappa)
=
j(j^2+3s^2+4\kappa).
\tag{9}
\]

Hence there are at most three target gap residues \(k\), and each
\((t,k)\) determines the ordered target chord residue.

Therefore

\[
\boxed{
\text{fixed native source chord}
+
(s=t)
\Longrightarrow
O_P(1)\text{ target chord residues}.
}
\tag{10}
\]

On the globally \(p\)-root-injective carrier these are \(O_P(1)\) physical
target chords.

---

## 3. The second numerator-zero branch also has bounded target fibre

Now impose

\[
j(2s+t)+k(s+2t)=0.
\tag{11}
\]

If

\[
s+2t\ne0,
\]

then

\[
k=-j\frac{2s+t}{s+2t}.
\tag{12}
\]

Substituting (12) into the same-score cubic (7), after clearing the fixed
denominator \(s+2t\), gives one bounded-degree polynomial equation in \(t\).
Thus there are \(O_P(1)\) target residues.

If

\[
s+2t=0,
\]

then (11) gives

\[
j(2s+t)=0.
\]

On the live nonzero-gap chart \(j\ne0\), hence \(2s+t=0\) as well.  Together
with \(s+2t=0\) and characteristic \(>3\), this forces

\[
s=t=0.
\]

The same-score condition then reduces to

\[
k(k^2+4\kappa)
=
j(j^2+4\kappa),
\tag{13}
\]

again leaving at most three target gaps.

Therefore

\[
\boxed{
\text{fixed native source chord}
+
j(2s+t)+k(s+2t)=0
\Longrightarrow
O_P(1)\text{ target chord residues}.
}
\tag{14}
\]

---

## 4. Consequence for the new lambda-mu cross-ratio frontier

The current main theorem already pays every side \(\lambda\)-collision.
Equation (4) adds the corresponding statement for the native switched
numerators.

On a fixed source transition, neither of the two numerator-zero mechanisms

\[
s=t,
\qquad
j(2s+t)+k(s+2t)=0
\]

can support a polynomial target fan.  Standard denominator zeros

\[
z=x,\qquad Q(z,x)=0
\]

are the existing root/score/denominator clean-chart lanes.

Hence a dimension-two B09-principal escape on the native C4 residual cannot
be carried by a vertical \(\mu\) zero or high-multiplicity zero set.  It
must live on the genuinely nonzero variation of the rational quantity (4).

This sharpens the latest main successor:

> intersect the two root-disjoint principal ladder correspondences only on
> the chart where all four \(\lambda\)-differences and all native
> \(\mu\)-numerator/denominator factors are nonzero.

On that chart the remaining nonlinear object is the cross-ratio variation
of four explicit low-degree rational functions, not an unspecified B09
denominator surface.

---

## 5. What is not proved

This note does not prove the two-pairing intersection theorem and does not
claim a principal-population bound.

In particular, fixed nonzero \(\mu(c,d)\) has not yet been shown to have
bounded target fibre uniformly in the source.  The proved statement is the
exact normal form (4) plus bounded fibres for both numerator-zero branches.

The next highest-value calculation is the intersection of the two
root-disjoint ladder principal equations after substituting (4) on their
native sides.


---

## 6. Fixed nonzero mu value also has bounded target fibre

The linear-factor formula is strong enough to control an arbitrary prescribed
switched value, not only its zeros.

Fix one native source chord \(c\), hence fix \((s,j)\), and write its
nonzero score as

\[
S
=
j(j^2+3s^2+4\kappa).
\tag{15}
\]

The harmless factor \(4\) has been absorbed into \(S\).

The same-score target locus in variables \((t,k)\) is

\[
\boxed{
F(t,k)
=
k^3+3kt^2+4\kappa k-S
=
0.
}
\tag{16}
\]

Because \(S\ne0\), this cubic is absolutely irreducible.

Indeed any reducible plane cubic over the algebraic closure has a linear
factor.

* A nonvertical line \(t=ak+b\) could divide \(F\) only if
  \[
  F(k,ak+b)\equiv0.
  \]
  Its constant term is \(-S\ne0\), impossible.
* A vertical line \(k=k_0\) could divide \(F\) only if
  \(F(k_0,t)\equiv0\).  The \(t^2\)-coefficient forces \(k_0=0\), and then
  the constant is again \(-S\).

Thus \(F\) has no linear factor.

Now prescribe one value

\[
\mu(c,d)=m.
\]

Using (4) and clearing the standard denominator gives

\[
\boxed{
G_m(t,k)
=
(s-t)\bigl(j(2s+t)+k(s+2t)\bigr)
-
2m(z-x)Q(z,x)
=
0.
}
\tag{17}
\]

This has degree at most three.

For \(m=0\), \(G_m\) has degree at most two and therefore cannot contain
the irreducible cubic \(F\).

For \(m\ne0\), compare degree-three homogeneous parts.  Since

\[
z-x=\frac{t+k-s-j}{2}
\]

and

\[
Q(z,x)
=
\frac14
\left(
k^2+2kt+t^2+\text{lower-degree terms in }t,k
\right),
\]

we have

\[
\boxed{
(G_m)_3
=
-\frac m4(t+k)^3.
}
\tag{18}
\]

By contrast,

\[
\boxed{
F_3
=
k^3+3kt^2.
}
\tag{19}
\]

These two homogeneous cubics are not proportional: \((t+k)^3\) has
nonzero \(t^3\) and \(k^2t\) coefficients, while \(F_3\) has neither.

Hence \(G_m\) is not a scalar multiple of \(F\), so the irreducible cubic
\(F\) is not a component of \(G_m=0\).

Bézout gives

\[
\boxed{
\#\{(t,k):
F(t,k)=0,\ \mu(c,d)=m\}
\le 9
}
\tag{20}
\]

over the algebraic closure, counting multiplicity, outside the already
removed denominator chart.

Therefore on the root-injective physical carrier,

\[
\boxed{
\text{fixed native source chord + fixed switched value }\mu
\Longrightarrow
O_P(1)\text{ physical target chords}.
}
\tag{21}
\]

So \(\mu(c,d)\) itself is a bounded-fibre native transition label on the
same-score B09 direction.

---

## 7. Updated lambda-mu reading

Main already proves that the native lambda ratio

\[
\Lambda_E=\lambda(\text{target})/\lambda(\text{source})
\]

is bounded-fibre at fixed source.

Equation (21) shows the same for the genuinely pair-dependent switched
factor.

Thus both native ingredients in

\[
\varphi(c,d)
=
\frac{
j_cj_d(\lambda(d)-\lambda(c))
}{
\mu(c,d)
}
\]

are individually finite-to-one in the target once the source is fixed.

This does not make the four-edge principal cross-ratio decomposable.  It
does, however, rule out a dimension-two escape produced merely by a thick
single-transition fibre of either lambda or mu.

Any surviving double-principal C4 escape must therefore use a genuine
correlation among the four bounded-fibre transition labels across two
root-disjoint pairings.


---

## 8. The full antisymmetric native B09 kernel is also bounded-fibre

The same argument applies to the complete vertical kernel

\[
\varphi(c,d)
=
j k\,
\frac{\lambda(d)-\lambda(c)}{\mu(c,d)}.
\tag{22}
\]

Keep the fixed source midpoint/gap \((s,j)\), and put

\[
A=j^2+3s^2+4\kappa.
\]

The source score is nonzero, so

\[
jA\ne0.
\tag{23}
\]

For the target \((t,k)\), same-score means

\[
k(k^2+3t^2+4\kappa)=jA.
\tag{24}
\]

Also

\[
\lambda(c)=\frac{A}{4j},
\qquad
\lambda(d)=\frac{k^2+3t^2+4\kappa}{4k}.
\]

Using (24),

\[
\boxed{
jk\bigl(\lambda(d)-\lambda(c)\bigr)
=
\frac{A(j^2-k^2)}{4k}.
}
\tag{25}
\]

Insert the native \(\mu\) factorization (4).  Up to the harmless fixed
normalization convention,

\[
\boxed{
\varphi(c,d)
=
\frac{
A(j^2-k^2)(z-x)Q(z,x)
}{
2k(s-t)\bigl(j(2s+t)+k(s+2t)\bigr)
}.
}
\tag{26}
\]

Now prescribe

\[
\varphi(c,d)=m.
\]

After clearing denominators,

\[
\boxed{
H_m(t,k)
=
A(j^2-k^2)(z-x)Q(z,x)
-
2mk(s-t)\bigl(j(2s+t)+k(s+2t)\bigr)
=
0.
}
\tag{27}
\]

This polynomial has total degree at most five.

The same-score cubic is

\[
F(t,k)
=
k^3+3kt^2+4\kappa k-jA.
\tag{28}
\]

Section 6 proves \(F\) absolutely irreducible.

To rule out an identity component, inspect the degree-five homogeneous part
of (27).  Since

\[
z-x=\frac{t+k-s-j}{2}
\]

and

\[
Q(z,x)_2=\frac{(t+k)^2}{4},
\]

while the second term of (27) has degree at most three,

\[
\boxed{
(H_m)_5
=
-\frac{A}{8}\,k^2(t+k)^3.
}
\tag{29}
\]

If \(F\mid H_m\), then its top homogeneous part

\[
F_3=k(k^2+3t^2)
\]

would divide (29).  This is impossible: the quadratic
\(k^2+3t^2\) does not divide \(k(t+k)^3\) in characteristic outside the
fixed bad set.

Therefore \(F\) is not a component of \(H_m=0\) for **any** prescribed
kernel value \(m\).

Bézout gives

\[
\boxed{
\#\{(t,k):
F(t,k)=0,\ \varphi(c,d)=m\}
\le 15
}
\tag{30}
\]

over the algebraic closure, counting multiplicity, on the clean chart.

Hence on the bank-first root-injective carrier,

\[
\boxed{
\text{fixed native source transition chord}
+
\text{fixed literal antisymmetric B09 value}
\Longrightarrow
O_P(1)\text{ native target chords}.
}
\tag{31}
\]

This is stronger than separate bounded fibres for \(\lambda\) and \(\mu\):
the **actual literal vertical B09 kernel** is finite-to-one.

---

## 9. Consequence for the dimension-two escape

The modular rank-one escape on main cannot be explained by a thick fibre of

\[
b\longmapsto\bar\varphi(a,b)
\]

for fixed native source \(a\).

Any two-dimensional principal component must instead correlate the varying
source \(a\) and target \(b\) through the genuinely separable laws

\[
U(a)V(b)=c,
\qquad
\bar\varphi(a,b)=A(a)B(b).
\]

Thus the residual is now a true **two-variable rank-one correspondence**.
All one-transition vertical degeneracies of the literal B09 label have been
removed at bounded cost.
