# C02 checkpoint 16 — antipodal double resonance is a finite first-line menu

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED cleanup of the only same-line zero-voltage \(C_4\) branch. Scalar eighth remains open.

Checkpoint 15 proves that an \(h\)-rainbow physical \(C_4\) on one
canonical first line
\[
(a,U),\qquad a\ne1,\ U\ne0,
\]
can have zero B04 all-unity voltage only on the antipodal branch
\[
h_3=-h_1,\qquad h_4=-h_2.
\]

Checkpoint 10 gives at most three homogeneous binary-norm defects on one
first line.  Here we sharpen the intersection:

> If both \(h\) and \(-h\) are homogeneous resonances of the same canonical
> first line on one nonzero exact level, then the first lift \(U\) belongs
> to a fixed finite menu depending only on the depressed cubic coefficient
> \(\kappa\).  At fixed \((p,t,U)\), the slope \(a\) belongs to a menu of
> size at most four.

In particular the double-resonant antipodal branch cannot carry a broad
first-line family.

## 1. Canonical resonance polynomial

For
\[
P_\kappa(X)=X^3+\kappa X,
\]
specialize the exact-line resonance polynomial of checkpoint 10 to the
canonical direction
\[
(k,m)=(1,a).
\]
Put
\[
c=pU,\qquad d=a-1.
\]
The homogeneous binary-norm condition at ordinary defect \(h\ne0\) is
\[
\boxed{
h\,A(h)=4t\,d^2,
}
\tag{1}
\]
where
\[
\boxed{
A(h)
=
(c-ah)^2+(c-ah)(c-h)+(c-h)^2+4\kappa d^2.
}
\tag{2}
\]

Expanding,
\[
\boxed{
A(h)
=
3c^2-3(a+1)ch+(a^2+a+1)h^2+4\kappa d^2.
}
\tag{3}
\]

## 2. Simultaneous \(h\) and \(-h\) resonance

Assume both \(h\) and \(-h\) satisfy (1).  Then
\[
hA(h)=4td^2,
\qquad
-hA(-h)=4td^2.
\]
Since \(h\ne0\),
\[
A(h)+A(-h)=0.
\tag{4}
\]

Using (3),
\[
A(h)+A(-h)
=
6c^2+2(a^2+a+1)h^2+8\kappa d^2.
\]
Therefore
\[
\boxed{
(a^2+a+1)h^2
+
3p^2U^2
+
4\kappa(a-1)^2
=
0.
}
\tag{5}
\]

This is the first rigidity equation for an antipodal double resonance.

Also
\[
A(h)-A(-h)
=
-6(a+1)ch.
\]
Together with (4),
\[
A(h)=-3(a+1)ch.
\]
Substitute into (1):
\[
\boxed{
4t(a-1)^2
=
-3(a+1)pU\,h^2.
}
\tag{6}
\]

Writing
\[
t=pK,\qquad K\ne0,
\]
gives the exact integer identity
\[
\boxed{
4K(a-1)^2
=
-3(a+1)U\,h^2.
}
\tag{7}
\]

## 3. If \(\kappa\ge0\), double resonance is impossible

On the canonical chart,
\[
a\in\{1,\ldots,p-1\},
\qquad a\ne1,
\qquad U\ne0.
\]
Hence
\[
a^2+a+1>0,\qquad
h^2>0,\qquad
3p^2U^2>0.
\]
If
\[
\kappa\ge0,
\]
all three terms in (5) are nonnegative and the middle one is strictly
positive.  Thus
\[
\boxed{
\kappa\ge0
\Longrightarrow
\text{no antipodal double resonance.}
}
\tag{8}
\]

So for nonnegative depressed linear coefficient, every antipodal
zero-voltage \(C_4\) has at least one nonresonant edge in each opposite
defect pair.

## 4. If \(\kappa<0\), the first lift is from a constant menu

Now assume
\[
\kappa<0.
\]
Equation (5) implies
\[
3p^2U^2
<
4|\kappa|(a-1)^2.
\]
Since
\[
|a-1|<p,
\]
we obtain
\[
\boxed{
0<|U|<
2\sqrt{\frac{|\kappa|}{3}}.
}
\tag{9}
\]

Thus the integer first lift belongs to a finite set
\[
\boxed{
\mathcal U_\kappa
=
\left\{
U\in\mathbb Z\setminus\{0\}:
3U^2<4|\kappa|
\right\},
}
\tag{10}
\]
whose cardinality is \(O_\kappa(1)\), independent of
\[
n,\ M,\ p,\ t.
\]

This is a genuine collapse of the lift-rich branch on the only
antipodal double-resonant component.

## 5. At fixed \((p,t,U)\), at most four canonical slopes

Eliminate \(h^2\) between (5) and (7).  Multiplying by
\[
3(a+1)U
\]
gives the polynomial equation
\[
\boxed{
-4K(a-1)^2(a^2+a+1)
+
9(a+1)p^2U^3
+
12\kappa(a+1)U(a-1)^2
=
0.
}
\tag{11}
\]

As a polynomial in \(a\), its leading term is
\[
-4K\,a^4,
\]
and
\[
K=t/p\ne0.
\]
Hence (11) is a genuine degree-four equation.  Therefore
\[
\boxed{
\#\{a:
\text{an antipodal double resonance exists at fixed }(p,t,U)\}
\le4.
}
\tag{12}
\]

Combining (10) and (12),
\[
\boxed{
\#\{(a,U):
\text{antipodal double-resonant first line at fixed }(p,t)\}
=
O_\kappa(1).
}
\tag{13}
\]

For each such line, (5) fixes \(h^2\), hence at most the two defects
\[
\pm h.
\]

## 6. Stronger simple observation on a rainbow \(C_4\)

Checkpoint 10 already proves that one exact first line has at most three
homogeneous resonant defects total.

An \(h\)-rainbow antipodal \(C_4\) from checkpoint 15 uses four distinct
defects
\[
h_1,\ h_2,\ -h_1,\ -h_2.
\]
Therefore:
\[
\boxed{
\text{not all four edges of such a }C_4
\text{ can lie in the homogeneous C2 resonance.}
}
\tag{14}
\]

At least one edge is automatically in checkpoint 10's nonzero-norm
defect-thin regime.

Equation (13) is stronger when one opposite antipodal pair is itself
double-resonant: even that possibility lives on only a constant first-line
menu at fixed \((p,t)\).

## 7. Interface with the canonical cross-label partition

The integrated main partition leaves:
- A: phase-separated labels;
- B: first-lift-separated labels;
- C1: same first line, nonresonant;
- C2: same first line, homogeneous resonance, with \(V\) injective by
  checkpoint 13.

Checkpoint 16 shows that the only B04 zero-voltage same-line \(C_4\)
cannot remain broadly inside C2:
- for \(\kappa\ge0\), antipodal double resonance is absent;
- for \(\kappa<0\), it forces \(U\in\mathcal U_\kappa\) and only
  \(O_\kappa(1)\) slopes \(a\) at fixed \((p,t)\).

Thus a broad same-line zero-voltage family must repeatedly enter the
nonresonant C1 sector, where prescribed \(J\) fibres are already
Hilbert-thin.

## 8. Successor

The highest-value next step is a weighted charge for the antipodal
zero-voltage \(C_4\):

1. orient each such cycle by an opposite pair containing a nonresonant
   edge;
2. use
   \[
   J=-8th/3
   \]
   to charge that pair to one exact nonzero \(J\);
3. insert checkpoint 09's genuine dyadic
   \[
   n^{-4+o(1)}/(GH)
   \]
   fixed-\(J\) estimate;
4. keep the constant-menu double-resonant lines from (13) as an explicit
   finite exceptional sector.

If this charge cannot be made injective/finite-to-one because many physical
\(C_4\)'s reuse the same charged opposite pair, the reuse itself is the next
precise codegree quantity to bound.

No scalar-eighth closure is claimed.
