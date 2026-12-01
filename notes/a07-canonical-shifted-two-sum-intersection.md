# A07 — canonical reduction to a shifted binary cubic two-sum intersection

**Status: PROVED reduction.**  After target-sized repeated-root and finite-tail
cleanup, the generic nonzero fixed-level theorem is equivalent up to
\(M^{o(1)}\) factors to a single translate-intersection bound for the binary
same-sign cubic sum set.

Work in the eventual one-sign depressed coordinate
\[
f(u)=u^3+\kappa u
\]
and let \(A\) denote the surviving transformed actual root set, \(|A|\le n\).

Define the binary cubic two-sum representation function
\[
r_+(S)
=
\#\{(x,w)\in A^2:f(x)+f(w)=S\}
\]
and its support
\[
\mathcal S_2(A)=\{S:r_+(S)>0\}.
\]

## 1. Every attained binary same-sign score has divisor multiplicity

On the one-sign tail,
\[
f(x)+f(w)
=
(x+w)(x^2-xw+w^2+\kappa).
\tag{1}
\]
Both factors are nonzero for every attained score after discarding the
fixed initial exceptional set.

For \(S\ne0\), choose the signed divisor
\[
s=x+w\mid S.
\]
Then
\[
xw=\frac{s^2+\kappa-S/s}{3}
\]
is fixed, so the ordered roots are determined up to the two roots of one
quadratic.

The zero score has no tail solution.  Hence
\[
\boxed{
\|r_+\|_\infty\ll_{P,\eta}M^\eta.
}
\tag{2}
\]

This is uniform after restricting to the sparse actual set \(A\).

## 2. The full ordered fixed-level count is a translated support correlation

Let
\[
C_t
=
\#\{(x,w,y,z)\in A^4:
f(x)+f(w)-f(y)-f(z)=t\}.
\]
Then exactly
\[
\boxed{
C_t=\sum_S r_+(S)r_+(S-t).
}
\tag{3}
\]

Therefore, for every nonzero \(t\),
\[
\boxed{
|\mathcal S_2(A)\cap(\mathcal S_2(A)+t)|
\le C_t
\le
M^\eta\,
|\mathcal S_2(A)\cap(\mathcal S_2(A)+t)|.
}
\tag{4}
\]
As usual the exponent in (2) is chosen smaller before multiplying the two
binary multiplicities.

So the weighted count and the cardinality of the shifted self-intersection
are the same at subpower scale.

## 3. Repeated-root records are already target-sized

The A07 target concerns genuine four-distinct records.  The difference
between \(C_t\) and that count is target-sized.

### Opposite-side repetition

For example \(x=y\) leaves
\[
f(w)-f(z)=t\ne0.
\]
The repeated root \(x\) has \(n\) choices and the nonzero binary cubic
difference has only \(M^{o(1)}\) actual lifts.  The other cross-side
repetition patterns are identical.

### Same-side repetition

For example \(x=w\) leaves
\[
f(y)+f(z)=2f(x)-t.
\]
Choose the repeated actual root \(x\) in \(n\) ways; the remaining same-sign
binary sum has only \(M^{o(1)}\) lifts by (1).  Likewise for \(y=z\).

All multiple coincidences are contained in these cases.  Hence
\[
\boxed{
C_t=c_t^{\rm four\text{-}distinct}+O(M^\eta n).
}
\tag{5}
\]

The fixed \(O_P(1)\) transformed roots discarded before the one-sign tail
also contribute only \(O(M^\eta n)\): expose the exceptional slot and
complete the remaining binary score after one further actual root choice,
using the same binary divisor bounds.

## 4. Canonical equivalent residual

Combining (4)--(5), the pointwise theorem
\[
c_t^{\rm four\text{-}distinct}\ll M^\eta n
\qquad(t\ne0)
\]
is equivalent, after harmless epsilon reassignment, to
\[
\boxed{
|\mathcal S_2(A)\cap(\mathcal S_2(A)+t)|
\ll M^\eta n
\qquad(t\ne0).
}
\tag{6}
\]

Conversely, any counterexample with
\[
c_t\ge n^{1+\delta}
\]
forces
\[
\boxed{
|\mathcal S_2(A)\cap(\mathcal S_2(A)+t)|
\ge n^{1+\delta-o(1)}.
}
\tag{7}
\]

Thus the generic fixed-level problem is exactly a nonzero shifted
self-intersection problem for the sparse binary cubic two-sum set.

## 5. Interpretation of the existing A07 codes inside this reduction

Choose one actual pair representative \(U_S=(x,w)\) for each attained
\(S\), losing only a subpower factor.

A record at level \(t\) is then essentially a matching
\[
S\longleftrightarrow S-t
\]
inside the intersection (6).

The previous A07 coordinates refine pairs of matching edges:

- \(\delta\) is the exact difference of two \(S\)-values;
- \(\alpha\) is the difference of the ordinary pair sums \(x+w\);
- \(W_\square\) is the product of the two derivative-potential increments;
- \((\Delta h,\Delta q,\Delta R)\) is the raw four-root cell shift;
- \(N\) is the curved center-norm shift between the two underlying true
  chords.

The near-Sidon theorems show that pairs of matching edges admit many
almost-injective refinements.  They do **not** by themselves bound the size
of the matching (6): a large set may still embed Sidon-like into a much
larger integer label universe.

This explains why accumulating one more exact code no longer moves the
pointwise exponent.

## 6. Successor criterion

Any genuinely useful A07 successor must now reduce the translate
intersection (6) itself, for example by proving one of:

1. a nontrivial shifted-intersection theorem for the factorized cubic
   two-sum set;
2. a structural inverse saying a superlinear intersection forces an
   already-paid affine/commensurate/low-height family;
3. a signed/two-phase argument whose cancellation can be converted back to
   a positive bound on the matching size.

A theorem that only makes the pair-of-record code more injective without
shrinking (6) is no longer sufficient.
