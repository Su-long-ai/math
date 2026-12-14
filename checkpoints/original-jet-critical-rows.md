# Forced minimal three-moment growth and exact short relations at the four-fifths split

**PROVED consequence of the hypotheses below; scalar eighth moment OPEN.**
Work under [§1 of the two-root jet test](../notes/original-jet-critical-rows.md)
with \(\lambda=0\), so the actual all-coordinate signed supports
at every fixed order have at most \(n^{6+o(1)}\) elements.
The critical low-fold model is an additional assumption.
This covers in particular its branch in which the cubic defect
at exact raw and square zero is always subpower. No near-sixth
model is assumed to follow from an arbitrary \(n^{5+\delta}\) excess.

Take \(2/3\le\beta\le6/7\) and a typical prime
\(q=n^{\beta+o(1)}\) as there. For all but \(o(n)\) roots,
put \(Y=Y_r\) for their true rescaled row, and \(m=|Y|=n^{1-\beta+o(1)}\).
Let \(V(Y)=\{(y,y^2,y^3):y\in Y\}\). For each fixed \(s\ge6\),
the following **support** exponents are forced:
\[
 \begin{aligned}
   |sV(Y)|&=m^{6+o(1)},\\
   |sY|&=n^{\min(2-\beta,6-6\beta)+o(1)},\\
   |sY\bmod q|&=q^{1+o(1)},\\
   |\{(\Delta y^2,\Delta y^3):\Delta y=0\}|&=n^{(4-5\beta)_++o(1)},\\
   |\{(\Delta y,\Delta y^2,\Delta y^3):q\mid\Delta y\}|
                 &=n^{6-7\beta+o(1)} .
 \end{aligned}                                                       \tag{1}
\]
The last two use differences of two \(s\)-words.
At \(\beta=4/5\) the row has \(m=q^{1/4+o(1)}\) letters of
height \(m^{6+o(1)}\). Its raw sixfold sums occupy
\(m^{6-o(1)}\) different integers **and** \(q^{1-o(1)}\)
residues. Yet both higher moments together have only
\(m^{o(1)}\) possibilities at each fixed integer raw sum.

## 1. Saturation

By [Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220),
the twelve-variable three-moment collision on \(Y\) costs at
most \(m^{6+o(1)}\): use the first three monomials, indicator
weights, nonzero Wronskian \(12\), and polynomial height in \(m\).
Thus \(|6V(Y)|\ge m^{6-o(1)}\) by Cauchy. Padding with fixed
letters gives this lower bound at any larger order. The upper
bound follows by subtracting one base word and using
[(2) of the jet test](../notes/original-jet-critical-rows.md)
since \(6-6\beta\ge\beta\).

Now partition the positive six-word readings by their true
raw sum and subtract a base inside each fibre. The upper bound
on the first restricted stock in that test gives
\[
 |6Y|\ge n^{6-6\beta-(4-5\beta)_+-o(1)}
       = n^{\min(2-\beta,6-6\beta)-o(1)}.
\]
The available integer range and the three-reading bound supply
the matching upper. Conversely a largest fibre has at least the
quotient of the three-reading size by this raw size. It gives
the matching lower in the fourth line of (1). Doing the same
with raw sums **modulo** \(q\) and the second restricted stock
gives both remaining lines, since
\(6-6\beta-(6-7\beta)=\beta\). The argument invokes only
actual triples, not counts of their representations.

## 2. A genuine exact thinning

If \(4/5\le\beta\le6/7\), then inside each such large row one can
retain \(m^{1-o(1)}\) roots \(Y'\) on which
\[
          \boxed{\quad \sum_i y_i=\sum_i z_i
                 \ \Longrightarrow\
                 \sum_i y_i^2=\sum_i z_i^2,\quad
                 \sum_i y_i^3=\sum_i z_i^3 .\quad}                     \tag{2}
\]
This holds for equal lengths through any fixed prescribed order,
even through a sufficiently slowly growing common order. Indeed
at that latter order there are only \(m^{o(1)}\) nonzero pairs
of defects at raw zero, by (1) and diagonalization. Choose a prime
\(\ell=m^{o(1)}\) missing every gcd of these pairs. Each nonzero
pair has only \(O(\log m)\) forbidden prime factors by height, so
the prime number theorem suffices. Keep a most populated residue
class of **the roots** modulo \(\ell\). Every such pair would
then be zero modulo \(\ell\) in both entries, impossible. Pad
shorter comparisons. The prime can depend on the row. All of
(1) holds with unchanged exponents on \(Y'\) by the same support
lower bound and the inherited uppers.

At the other endpoint \(\beta=6/7\) the **modular** restricted
stock is already subpower. The same construction omitting primes
dividing all coordinates of any nonzero restricted triple shows
that on a further full-exponent subset a congruence of the raw
word sums modulo \(q\) forces equality of **all three** integer
sums, including the raw one. Primes for this thinning can be
chosen different from \(q\). Thus the surviving residues
\(A=Y'\bmod q\subset\mathbb F_q\) have size \(q^{1/6+o(1)}\) and \(|6A|\ge q^{1-o(1)}\).
Both \(x^2\) and \(x^3\) are Freiman homomorphisms on \(A\)
through every fixed order: a modular equality of equal-length
sums forces both another equality of square sums and another of
cube sums. In particular \(A\) is a genuine \(B_3\) set, by the
first three Newton identities in characteristic \(>3\): the
three power sums determine the multiset of three roots.

## 3. Why the endpoint test is about genuine roots

All pairs \((u,v)\) in the jet test have \(v\) in a common
integer menu of size \(n^{2-2\beta+o(1)}\) by the scalar
\(q^2\) kernel. At \(\beta=4/5\) this is
\(\sqrt q\,n^{o(1)}\). For intuition, with the pure cubic and
\(q\nmid 3\), changing \(v\) to \(v/3\) gives the tangent condition
\[
                       v/3 = r u-r^2 k\pmod q .
\]
A plane-section bound using just this shape and small additive
growth cannot discard every direction: take \(k,u,v/3\) in
three intervals of \(R=\lfloor\sqrt q\rfloor\) residues. On each
of the \(q\) such planes, the box of differences contains at
least \(R^3/q\) distinct points by taking a largest fibre of
the corresponding linear form and subtracting a base. This costs
only constant dilations of the box. It does **not** realize
the actual words or lifts in (4) there.

The [finite audit](../experiments/original_jet_critical_rows.py)
uses the true integer jet, both root bounds, the exceptional
triple, exact thinning, the plane box and a fifth-scale dilation.
It is not evidence for an asymptotic closure.

**Next falsifiable test.** At the four-fifths split, can a set
of \(m\) actual integers of height \(m^{6+o(1)}\), with sixfold
raw support \(m^{6-o(1)}\), satisfy (2) through every fixed order?
At the six-sevenths split the corresponding question has an
additional modular raw equality at a prime of size \(m^{6+o(1)}\).
Excluding either model would rule out the minimal joint branch,
not the whole scalar excess.
