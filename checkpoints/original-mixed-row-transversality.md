# Three fixed true rows coordinate the whole first and second kernels

**PROVED under the critical low-fold and minimal joint hypotheses.**
Use [sampling 2 and the notation here](../notes/original-mixed-row-transversality.md),
with \(Q=n^{4/5+o(1)},m=n^{1/5},N=n^2/Q^2=m^{2+o(1)}\).
These are arbitrary fixed lists of prime exponents summing to
\(4/5\), not just the special chain with a larger last step.
The conclusions below hold for typical choices and a typical
triple of fixed base rows \(r_1,r_2,r_3\). Write \(L=m^{o(1)}\)
for changing losses.

There are three complementary conclusions:

* [Mixed integer fibres and weighted moments](../notes/original-mixed-row-transversality.md).
  For \(d=1,2,3\) independent equations in \(d\) typical
  rows at once, the number of individual triple-difference
  tuples at projected zero is subpower. Weighted mixed
  diagonal bounds extend through six slots per row and
  \(6d\) slots in total. A single prime works for that
  result even without the scalar low-fold assumption.
* **Common coordinates:** every genuine first-kernel reading
  is a sum of three actual base-row differences up to a single
  common subpower translation bank, with subpower ambiguity
  in the three individual integer triples. The same three
  rows also work on the deeper kernel; see below.
* [Deep line cap](../notes/original-deep-row-lines.md). In
  each typical deep row there are \(N^{1+o(1)}\) genuine
  values, but no affine line, even selected after seeing the
  row, contains more than \(N^{1/3+o(1)}\) of them. It follows
  that a fresh typical prime power of size \(m^{1+o(1)}\)
  already sees \(m^{2-o(1)}\) distinct deep triples.

## 1. Ordinary and deep coordinates

In original integer triples, put
\[
      K^{(a)}_t=D_t\cap Q^a\mathbb Z^3,\qquad
      B^{(a)}_{i,t}=D_t(r_i)\cap Q^a\mathbb Z^3
                         \quad(a=1,2).
\]
In the first kernel each \(B^{(1)}_{i,6}\) has at least
\(m^{6-o(1)}\) points by weighted Vinogradov and translation
by a base; the second has at least \(m^{2-o(1)}\) by the
[raw residue count](../notes/original-deep-row-lines.md#1-the-common-digits).
All three can be added with at most \(L\) ambiguity by
the mixed estimate at \(d=3\). This saturation also works
projected to the original raw and score with just the first
two rows by \(d=2\), and projected to the score with one
row by \(d=1\). Explicitly write
\[
 \begin{split}
 \pi_1 V(x)&=f(x)-f(0),\\
 \pi_2 V(x)&=(x,f(x)-f(0)),\\
 \pi_3 V(x)&=V(x),\qquad
 W_{a,d}=\sum_{i=1}^d \pi_d B^{(a)}_{i,6}.
 \end{split}
\]
The projections here are linear on triples. For any fixed
\(t\ge6\) we have
\[
 |W_{a,d}|\ge L^{-1}(n^2/Q^a)^d,\qquad
 |W_{a,d}+\pi_d K^{(a)}_t|\le L(n^2/Q^a)^d.                           \tag{1}
\]
The upper is the raw, score and conditional-square count on
the corresponding kernel at enlarged order. There is no need
to infer the size of a common kernel from abstract saturation
of its modular image.

Choose a maximal disjoint family of translates of \(W_{a,d}\)
by members of \(\pi_d K^{(a)}_t\). Its set \(E\) of translation
vectors has size at most \(L\) by (1). Maximality gives
\[
    \pi_d K^{(a)}_t\ \subset\
          E+\sum_{i=1}^d \pi_d B^{(a)}_{i,12}.                        \tag{2}
\]
The bank is independent of the target row, and each left
member has at most \(L\) such representations in the bank and
the individual **true triple values**: fix its translation,
subtract a base representation, and use the mixed theorem
at order 24. The words realizing these triples need not be
unique. One can take \(t\) larger without changing the
base rows, with the usual fixed-order qualification.
Different pairs \(a,d\) can have different banks.

## 2. The residue action is not free

Write \(v(r)=(1,2r,3r^2)\). For either of two representations
of two target readings from the same row \(s\) with the
**same** translation in (2) for \(a=1\), subtract them and
write \(h=\Delta x/Q,\ h_i=\Delta x_i/Q\) for the corresponding
target and individual base-row raw differences in those
subtracted triples. Reduction modulo \(Q\) gives
\[
             \sum_{i=1}^d \pi_d v(r_i)\, h_i=\pi_d v(s)\,h .
\]
Each of these three square systems is invertible for typical
base rows, by the tangent argument (exclude also the finitely
many small prime divisors of the fixed cubic lead). Thus
\(h_i=\lambda_i(s)h\bmod Q\), with
\[
 \begin{array}{ll}
 d=1:& f'(s)/f'(r_1),\\
 d=2:& (f'(s)-f'(r_j))/(f'(r_i)-f'(r_j)),\quad j\ne i,\\
 d=3:& \displaystyle\prod_{j\ne i}(s-r_j)/(r_i-r_j).
 \end{array}                                                        \tag{3}
\]
Each quotient denotes multiplication by a unit inverse of
the denominator. In the last case these are ordinary quadratic
interpolation coefficients over the residue ring, since
\(1,2,3\) are units.

For instance one may take the first-kernel differences of
each single root of \(X_s\) from a reference root in that
same row. Choose one representation per root for each
\(d\). A single tuple of three translations retains at least
\(|X_s|/L\) roots simultaneously. Every two of those roots
then satisfy all three rules (3), with true base differences
of order at most 24 for each rule. At higher precision each
individual base triple still satisfies its own exact jet
\[
                  \Delta x^3-3r_i\Delta x^2+3r_i^2\Delta x
                                   \equiv0\bmod Q^3
\]
where \(\Delta x^j\) denotes a difference of sums of powers.
The first digits alone do not determine the higher ones.

**Boundary and next test.** Subpower ambiguity applies to
a prescribed *total* and the appropriate coordinates, not to
the first digit \(h_i\bmod Q\). Each true base row has a
deep kernel of size \(m^{2+o(1)}\). One falsifiable way
forward is to test whether those deep stocks can have a
plane carrying more than \(m^{4/3+\delta}\) values for
fixed \(\delta>0\), given their common lifts and the new
line bound. Even a negative answer would still require
a passage from the mixed vector restrictions to a scalar
bound. No proof of the unrestricted eighth moment is claimed.

[Finite arithmetic](../experiments/original_mixed_row_transversality.py)
