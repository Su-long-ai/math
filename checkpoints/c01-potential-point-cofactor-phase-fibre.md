# C01 checkpoint — potential point plus cofactor phase has constant physical fibre

**Status: PROVED generic constant fibre + one explicit target-scale resonance. Scalar eighth remains OPEN.**

This checkpoint resolves the square-root cluster barrier isolated in
\`c01-centered-residue-potential-cluster-barrier.md\`.

Fix one depressed cubic
\[
P_\kappa(X)=X^3+\kappa X
\]
over one good first prime
\[
p\equiv 11\pmod{12}.
\]
Work on the cleaned p-unit fixed-level branch
\[
p\mid D,\qquad D\ne0
\]
with original chord gaps
\[
j=x-y,\qquad j'=z-w.
\]

Let the natural potential point be
\[
(\Tau,k),
\]
where
\[
\Tau=x^2+y^2+z^2+w^2,
\qquad
k=x^2-y^2-z^2+w^2.
\]

Let the genuine cofactor slope be
\[
a=\frac{j}{j'}\in\mathbf F_p^\times
\]
and the cofactor phase
\[
\lambda_{\rm cof}=a-a^{-1}.
\]
On the generic sector
\[
a\ne\pm1.
\]

Then, except for one explicit resonance,
\[
\boxed{
(D,\Tau,k,\lambda_{\rm cof})
\quad\Longrightarrow\quad
O(1)\text{ residue records}.
}
\tag{1}
\]

The only positive-dimensional exception is
\[
\boxed{
k=0,\qquad
a^2+4a+1=0,\qquad
\Tau=-\frac{8\kappa}{3}.
}
\tag{2}
\]
Equivalently
\[
\boxed{\lambda_{\rm cof}^2=12.}
\tag{3}
\]

There are at most two such phase values and one exceptional potential point.
Its full physical mass is only
\[
n^{-1+o(1)}
\]
under the genuine atom cap \(n^{-2}\), so it is already at the beta-zero
target scale.

Thus the generic \(O(n)\) potential-point cluster from the previous
checkpoint is split to constant size by the true cofactor phase.

## 1. Midpoint-gap coordinates

Put
\[
A=x+y,\qquad B=z+w,\qquad d=j'.
\]
Then modulo \(p\),
\[
j=ad.
\tag{4}
\]

The natural potential coordinates become
\[
\boxed{
2\Tau=A^2+a^2d^2+B^2+d^2,
}
\tag{5}
\]
and
\[
\boxed{
k=Aj-Bj'=d(aA-B).
}
\tag{6}
\]

Because
\[
p\mid D,
\]
the two original chord scores are equal modulo \(p\). For the depressed
cubic,
\[
4(P_\kappa(x)-P_\kappa(y))
=
j(3A^2+j^2+4\kappa),
\]
and similarly for the second chord. Hence
\[
\boxed{
a(3A^2+a^2d^2+4\kappa)
=
3B^2+d^2+4\kappa.
}
\tag{7}
\]

Equations (5)--(7) are the complete residue system.

A fixed nonzero cofactor phase determines at most two slopes \(a\), since
\[
a^2-\lambda_{\rm cof}a-1=0.
\tag{8}
\]
So it suffices to work at fixed \(a\).

## 2. Generic case \(k\ne0\)

From (6),
\[
\boxed{
B=aA-\frac{k}{d}.
}
\tag{9}
\]
The p-unit chord chart has
\[
d\ne0.
\]

Put
\[
z=d^2,\qquad
X=A^2d^2,\qquad
Y=Ad.
\tag{10}
\]
Substituting (9) into (5) and (7), and multiplying by \(d^2\), gives two
linear equations in \(X,Y\):
\[
\boxed{
(1+a^2)X-2akY
+
k^2-2\Tau z+(a^2+1)z^2
=0,
}
\tag{11}
\]
\[
\boxed{
3a(1-a)X+6akY
-3k^2+(a^3-1)z^2+4\kappa(a-1)z
=0.
}
\tag{12}
\]

Their coefficient determinant is
\[
\boxed{
6ak(a+1).
}
\tag{13}
\]
On the live branch
\[
a\ne0,-1,\qquad k\ne0,
\]
so \(X,Y\) are uniquely determined as rational polynomials in \(z\).

Explicitly,
\[
\boxed{
X=
-\frac{
z\bigl(
-6\Tau
+a^3z+3a^2z+4a\kappa-4\kappa+2z
\bigr)}
{3(a+1)}.
}
\tag{14}
\]

The exact formula for \(Y\) is not needed; only that its denominator is
\[
6ak(a+1)
\]
and its numerator has degree at most two in \(z\).

The definitions (10) impose the consistency identity
\[
\boxed{X=Y^2.}
\tag{15}
\]

After clearing the fixed denominator, (15) is a polynomial equation
\[
\boxed{P_{a,k,\Tau,\kappa}(z)=0}
\tag{16}
\]
of degree at most four.

Most importantly, its constant coefficient is
\[
\boxed{
P_{a,k,\Tau,\kappa}(0)
=
9k^4(a+1)^2.
}
\tag{17}
\]
Therefore on the live branch
\[
P\not\equiv0.
\]

So
\[
\boxed{\#\{z=d^2\}\le4.}
\tag{18}
\]
Each \(z\) has at most two \(d\)'s. Then \(Y=Ad\) fixes \(A\), (9) fixes
\(B\), and
\[
x=\frac{A+ad}{2},\quad
y=\frac{A-ad}{2},\quad
z_{\rm root}=\frac{B+d}{2},\quad
w=\frac{B-d}{2}
\]
fix the ordered residue record.

Thus, for one fixed slope \(a\),
\[
\boxed{
\#\{\text{residue records at fixed }(D,\Tau,k,a)\}\le8.
}
\tag{19}
\]
For fixed cofactor phase, the at-most-two slope choices give
\[
\boxed{
\#\{\text{residue records at fixed }(D,\Tau,k,\lambda_{\rm cof})\}\le16
}
\tag{20}
\]
when \(k\ne0\).

## 3. The \(k=0\) case

Now suppose
\[
k=0.
\]
Equation (6) and \(d\ne0\) give
\[
\boxed{B=aA.}
\tag{21}
\]

Equation (5) becomes
\[
\boxed{
(1+a^2)(A^2+d^2)=2\Tau.
}
\tag{22}
\]

Equation (7), after substituting (21) and dividing by \(a-1\), becomes
\[
\boxed{
-3aA^2+(a^2+a+1)d^2+4\kappa=0.
}
\tag{23}
\]

Set
\[
C=\frac{2\Tau}{1+a^2}.
\]
The prime condition
\[
p\equiv3\pmod4
\]
implies
\[
1+a^2\ne0.
\]

Using
\[
A^2=C-d^2
\]
in (23),
\[
\boxed{
(a^2+4a+1)d^2
-3aC+4\kappa
=0.
}
\tag{24}
\]

### Generic \(k=0\) slope

If
\[
a^2+4a+1\ne0,
\]
equation (24) fixes \(d^2\), hence gives only \(O(1)\) records exactly as
above.

### Positive-dimensional resonance

For (24) to lose the \(d^2\)-constraint, one needs
\[
a^2+4a+1=0
\tag{25}
\]
and
\[
-3aC+4\kappa=0.
\tag{26}
\]

From (25),
\[
1+a^2=-4a.
\]
Thus
\[
C=-\frac{\Tau}{2a},
\]
and (26) is equivalent to
\[
\boxed{
\Tau=-\frac{8\kappa}{3}.
}
\tag{27}
\]

This proves (2).

Dividing (25) by \(a\),
\[
a+a^{-1}=-4.
\]
Hence
\[
\lambda_{\rm cof}^2
=
(a-a^{-1})^2
=
(a+a^{-1})^2-4
=
\boxed{12},
\]
which proves (3).

## 4. The exceptional cluster is already target-scale

There is only one potential point
\[
\boxed{
(\Tau,k)=\left(-\frac{8\kappa}{3},0\right)
}
\tag{28}
\]
and at most two cofactor phases satisfying (3).

The previous potential-cluster theorem gives, uniformly,
\[
\#\{\text{physical records at fixed }(D,\Tau,k)\}
\ll nM^{o(1)}.
\]
Therefore each exceptional phase cell also has at most that many records.

With the true conditional atom cap
\[
b_q\le n^{-2},
\]
its total positive mass is
\[
\boxed{
n^{-1+o(1)}.
}
\tag{29}
\]

A bounded number of such cells is already at the beta-zero target scale.

No pointwise subpower claim is needed on the exceptional conic.

## 5. Consequence for the centered-residue potential graph

The earlier barrier checkpoint showed that fixed
\[
(D,\Tau,k)
\]
alone has an \(O(n)\) cluster, causing a square-root loss in the positive
fixed-\(W_\square\) KST argument.

Equations (20) and (29) show that after retaining the genuine cofactor phase:

- every generic potential-point/phase cell has \(M^{o(1)}\) physical lifts;
- the only nonconstant cluster is one bounded exceptional phase/potential
  cell already carrying only \(n^{-1+o(1)}\) mass.

Thus the missing \(\sqrt n\) is not an intrinsic physical multiplicity.
It can be removed by the real A01/B09 cofactor-phase coordinate.

## 6. Operator warning

This theorem is a **vertex-cell fibre theorem**.

It does not by itself justify replacing the fixed-\(W_\square\) physical
graph by a record-level \(K_{2,O(1)}\) graph, because the target cofactor
phase is not determined by the source potential point and the
\(W_\square\)-edge relation.

The correct next step must retain the cofactor character/phase on both
sides, or average over the character family, before collapsing the
potential-point clusters.

In particular:

> constant potential-point/phase fibres remove the physical cluster
> replication, but one still needs a two-coordinate operator/trace estimate
> to combine the centered-residue character with the cofactor phase.

Do not convert support spread in \(\lambda_{\rm cof}\) into cancellation.

## 7. Successor

Build the two-character weighted fourth trace for the fixed nonzero
centered residue \(W_\square=w\):

1. one character is the assigned-prime residue character of \(W_\square\);
2. the second is the genuine cofactor character on
   \(\lambda_{\rm cof}=a-a^{-1}\).

Use:
- the \(K_{2,3}\)-free geometry on potential points;
- the constant generic fibre (20);
- the target-scale exceptional cell (29);
- multiplicative-character Parseval in the cofactor phase.

The target is to upgrade the \(n^{-1/2}\) one-character KST bound to the
full \(n^{-1+o(1)}\) beta-zero scale without assuming pseudorandomness of
either phase support.

No global STATUS.md or HANDOFF.md edit is made.
