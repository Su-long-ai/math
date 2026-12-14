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

## 3. Simultaneous true changes of coordinates in the deeper kernel

Here are two further consequences, using the *same* good base
triple. For all but \(o(n)\) target roots, adding their row
\(s\) to the list makes (3) of the mixed theorem valid for
every three among the four, and the raw test valid separately
on all four. This follows by the finite union bound and Markov
on the conditional bad-root probability. We can also ask for
the same property at all fixed orders by a slow diagonal.

Use (2) with \(a=2,d=3\), and divide the entire representation
by \(Q^2\). On a subcollection of \(A_s(6)=B^{(2)}_{s,6}/Q^2\)
of size \(N^{1-o(1)}\), we get an actual identity
\[
              z_0=e_s+z_1+z_2+z_3,\qquad
              z_i\in A_{r_i}(12),                                   \tag{4}
\]
with one fixed translation. Here \(B^{(2)}_{s,6}\) means the
second-kernel stock of row \(s\), and \(e_s\) is integral.
Choose one representation per target. Each individual \(z_i\)
has at most \(L\) preimages: subtract two such identities at
the same \(z_i\), and apply the mixed zero bound to the other
three rows. The same is true for the raw coordinate of each
\(z_i\), by the scalar raw test.

In fact thin once more at subpower cost. For each of the four
rows the possible nonzero triple defects at zero raw form a
subpower stock at bounded order. For every three of the four
rows, so do all nonzero tuples of triples with signed total
zero, by the mixed theorem (change signs using symmetry).
Keep the common factors \(Q^2\) divided out everywhere.
Choose a prime of subpower size avoiding the gcd of the entries
of every such nonzero vector or tuple, and fix the residues
of **all four triples** at this prime by pigeonholing.
This is possible even at sufficiently slowly increasing order:
the entries have polynomial height, each gcd forbids only
\(O(\log m)\) primes, and there are fixed order multipliers
from (4). For an equal-length raw relation in any one of the
four slots, its triple defect is now exactly zero by the first
test. Relation (4) then gives a signed zero among the other
three defects, each of which must vanish by the second test.
Thus on the retained collection, of size \(N^{1-o(1)}\),
**all four raw readings correspond bijectively and preserve
short equal-length sums in both directions**. This is not a
claim of linear extension outside that collection.

One can see the size of these changes of coordinates across
many rows. Fix one anchor in (4) for each such target row
and subtract it. The nonzero raw differences \(h\) in slot
zero lie in a common interval of length \(L N\). There are
\(N^{1-o(1)}\) choices per row. Discard nonunits modulo \(Q\),
costing at most \(\sum_{p\mid Q}O(1+L N/p)\), negligible on
the fixed power scales. There are \(Q^{1-o(1)}\) eligible
target rows: their total root mass and the squared-size bound
give this by Cauchy. Hence there is **one unit \(h\)** with
\(Q^{1-o(1)}\) target rows. Write the three base raw
differences as \(b_1,b_2,b_3\), with \(b_3=h-b_1-b_2\).
Each fixed pair \((b_1,b_2)\) determines at most \(L\) actual
target triples by the raw tests on the base rows and (4)
after subtraction. The jet (6) of the mixed proof then gives
at most \(2^J\) rows per triple, because \(h\) is a unit.
Thus \(N^{2-o(1)}\) distinct pairs occur in the true two-axis
box of side at most \(L N\). This is full exponent, not
density one, and no independence between the two axes and
the target row is asserted.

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
