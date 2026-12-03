# C02 checkpoint — lifted Singer/Golomb rulers can have quadratic fixed-shift overlap with unique score fibres

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED exact-integer additive-combinatorial no-go. This is not a cubic-image counterexample. Scalar eighth remains OPEN.

The current companion-aware successor asks whether a near-quadratic family of
exact translated chord scores
\[
s\longleftrightarrow s-t
\]
can coexist with the subpower exact-score fibre
\[
P(x)-P(y)=s.
\]

At the level of an abstract exact score set, the answer is emphatically yes.

There are infinitely many integer sets
\[
B\subset[0,N-1],
\qquad
|B|=n,
\qquad
N=n^2-n+1,
\]
with the following simultaneous properties:

1. every nonzero exact integer difference
   \[
   b-b'
   \]
   has multiplicity at most one;
2. the positive difference set has size
   \[
   \binom n2=\frac{N-1}{2};
   \]
3. for some nonzero integer shift
   \[
   1\le t\le N-2,
   \]
   at least
   \[
   \boxed{
   \frac{(N-1)(N-3)}{8(N-2)}
   =
   \left(\frac18+o(1)\right)n^2
   }
   \tag{1}
   \]
   positive differences \(s\) have
   \[
   s+t
   \]
   also in the positive difference set.

Thus the fixed-shift equation
\[
\boxed{
b_1-b_2-(b_3-b_4)=t
}
\tag{2}
\]
has \(\Theta(n^2)\) solutions even though every individual nonzero
difference fibre is exactly one.

The construction is obtained by lifting a classical Singer perfect
difference set from
\[
\mathbf Z/(n^2-n+1)\mathbf Z
\]
to its standard integer representatives.

Consequently:

\[
\boxed{
\text{near-quadratic fixed-}t\text{ translation}
+
\text{unique exact-score fibres}
}
\]
still does **not** force any contradiction.

The remaining arithmetic input must use that in the scalar problem
\[
\boxed{
B=P(A)
}
\]
for one fixed cubic \(P\), rather than an arbitrary Sidon/Golomb ruler.

This is a sharper route separation than the carry-only no-go: it survives
after exact integer lifting, after removing modular wraparound, and after
making every nonzero score fibre as small as possible.

---

## 1. Singer input

For every prime power \(q\), Singer's classical construction gives a cyclic
perfect difference set
\[
D\subset \mathbf Z/N\mathbf Z,
\qquad
N=q^2+q+1,
\qquad
|D|=q+1,
\tag{3}
\]
with the property that every nonzero residue modulo \(N\) has a unique
ordered representation
\[
d-d',
\qquad
d,d'\in D,
\qquad
d\ne d'.
\tag{4}
\]

Put
\[
n=q+1.
\]
Then
\[
\boxed{
N=n^2-n+1.
}
\tag{5}
\]

Choose the standard representatives
\[
B\subset\{0,1,\ldots,N-1\}
\]
of the elements of \(D\).

---

## 2. The integer lift is a Golomb ruler

Suppose two positive integer differences agree:
\[
b_1-b_2=b_3-b_4>0,
\qquad
b_i\in B.
\tag{6}
\]

Reducing modulo \(N\) gives
\[
b_1-b_2\equiv b_3-b_4\pmod N.
\]
The common residue is nonzero because the integer difference lies in
\[
\{1,\ldots,N-1\}.
\]

By the perfect-difference property (4),
\[
(b_1,b_2)=(b_3,b_4).
\]

Therefore all positive integer differences are distinct.

Let
\[
S
=
\{b-b':b,b'\in B,\ b>b'\}
\subset\{1,\ldots,N-1\}.
\tag{7}
\]
Then
\[
\boxed{
|S|=\binom n2.
}
\tag{8}
\]

Using (5),
\[
\binom n2
=
\frac{n(n-1)}2
=
\boxed{
\frac{N-1}{2}.
}
\tag{9}
\]

Thus the lifted Singer set is an optimal-order Golomb ruler whose positive
difference set occupies exactly half of the available integer interval.

In particular every
\[
s\in S
\]
has one and only one ordered positive-difference representation.

---

## 3. Average translation overlap of the positive differences

For
\[
1\le t\le N-2,
\]
define
\[
I(t)
=
|S\cap(S-t)|
=
\#\{s\in S:s+t\in S\}.
\tag{10}
\]

Every ordered pair
\[
s_1<s_2,
\qquad
s_1,s_2\in S,
\]
contributes exactly once to
\[
I(s_2-s_1).
\]

Hence
\[
\boxed{
\sum_{t=1}^{N-2} I(t)
=
\binom{|S|}{2}.
}
\tag{11}
\]

Therefore some nonzero \(t\) satisfies
\[
I(t)
\ge
\frac{\binom{|S|}{2}}{N-2}.
\tag{12}
\]

Insert
\[
|S|=\frac{N-1}{2}.
\]
Then
\[
\binom{|S|}{2}
=
\frac{(N-1)(N-3)}8,
\]
so
\[
\boxed{
I(t)
\ge
\frac{(N-1)(N-3)}{8(N-2)}.
}
\tag{13}
\]

Since
\[
N=n^2-n+1,
\]
\[
\boxed{
I(t)
\ge
\left(\frac18+o(1)\right)n^2.
}
\tag{14}
\]

This is already at the near-quadratic fixed-level scale.

---

## 4. Convert one overlap to exact fixed-shift records

For each
\[
s\in S
\]
let
\[
(b_s^+,b_s^-)
\]
be its unique ordered representation
\[
b_s^+-b_s^-=s.
\]

If
\[
s,s+t\in S,
\]
then
\[
(b_{s+t}^+-b_{s+t}^-)
-
(b_s^+-b_s^-)
=t.
\tag{15}
\]

Thus every element of
\[
S\cap(S-t)
\]
gives one solution of the exact integer four-variable equation
\[
b_1-b_2-b_3+b_4=t.
\]

By uniqueness of all nonzero difference representations these solutions do
not come from thick score fibres.

Therefore for the shift from (13),
\[
\boxed{
\#\{
(b_1,b_2,b_3,b_4)\in B^4:
b_1-b_2-b_3+b_4=t
\}
\ge
\left(\frac18+o(1)\right)n^2.
}
\tag{16}
\]

No congruence or cyclic wraparound appears in (16).  It is a literal integer
equation.

---

## 5. Small exact examples

### q = 2

A Singer set is
\[
D=\{0,1,3\}\subset\mathbf Z/7\mathbf Z.
\]
Its integer positive differences are
\[
S=\{1,2,3\}.
\]
For
\[
t=1,
\]
\[
I(1)=2.
\]

### q = 3

A Singer set is
\[
D=\{0,1,3,9\}\subset\mathbf Z/13\mathbf Z.
\]
Its integer positive differences are
\[
S=\{1,2,3,6,8,9\}.
\]
Again
\[
t=1
\]
gives
\[
I(1)=3.
\]

Both already display the mechanism of (13).

---

## 6. Why this is stronger than the carry-support no-go

The earlier short-arc models showed that:

- long carry chains need not exist;
- many broad score planes can remain pure matchings;
- support-level exact-shift energy can be large.

The present construction additionally imposes the strongest possible
one-score condition:
\[
\boxed{
r_{B-B}(s)\le1
\qquad(s\ne0).
}
\tag{17}
\]

So even replacing the cubic exact-score theorem
\[
r_{P(A)-P(A)}(s)\le M^{o(1)}
\]
by the idealized bound \(1\) does not remove the quadratic fixed-shift
possibility.

Likewise, the obstruction is genuinely integer and does not rely on
mod-\(p\) folding.

---

## 7. Exact remaining distinction: cubic image

The Singer/Golomb construction is an arbitrary integer set
\[
B.
\]

The scalar problem has
\[
B=P(A)
\]
with
\[
P(X)=aX^3+bX^2+cX+d,
\qquad
|A|=n,
\]
on the retained monotone/injective physical tail.

Therefore a successful strict fixed-level theorem must exploit a property
specific to cubic images which perfect Golomb rulers need not satisfy.

The sharp successor is:

> **Cubic-image Golomb obstruction.**  
> Show that if
> \[
> B=P(A)
> \]
> has subpower nonzero difference multiplicity and one nonzero translation
> \(t\) for which
> \[
> \sum_s r_{B-B}(s)r_{B-B}(s-t)
> \ge n^{2-\varepsilon},
> \]
> then a power fraction of the solutions lies in one of the already-paid
> affine/reflection/cofactor/low-height carriers, or else produces a genuine
> signed phase/lift spread.

The Singer construction proves that no argument using only:

- the size of \(B\);
- the diameter \(O(n^2)\) versus \(O(M^3)\);
- uniqueness/subpower multiplicity of nonzero differences;
- or fixed-shift overlap cardinality

can establish such a theorem.

The proof must see the polynomial parametrization
\[
B=P(A)
\]
itself.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
