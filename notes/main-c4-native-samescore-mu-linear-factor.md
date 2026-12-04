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
