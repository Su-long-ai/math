# Dilation graphs with two source coordinates: the arithmetic input

This and [the two-scalar argument](original-dilation-two-scalars.md)
are the new ingredients for the [three-coordinate power profile](original-three-prime-powers.md).
The issue is that a single direction and varying step only sweep out
a **line**, not an ambient plane. In particular an ambient set of size
\(p^{2+o(1)}\) need not be stable under any given map just because
\(p^{1-o(1)}\) of its points return to it. We work with individual
graphs of size \(p^{1+o(1)}\) and a common set of steps instead.

## 1. The dilation problem

Let \(p\) tend to infinity through primes. Use one of two vertical groups:

* modular: \(R_p=\mathbb Z/p^r\mathbb Z\), \(r\ge1\) fixed;
* rational: \(R_p=\mathbb Q\).

In the first case an allowed linear map is \(w\mapsto p^{r-1}a w\)
from \(\mathbb F_p\), \(a\in\mathbb F_p\). In the second only zero
is allowed. Fix \(k=1\) or \(2\). Suppose
\(\mathcal T\subset\mathbb F_p^k\times R_p\) is finite, and
every fixed signed fold of \(\mathcal T\) has at most \(p^{o(1)}\)
vertical values above any one horizontal point. Let
\(W\subset\mathbb F_p,\ |W|\ge p^{1-o(1)}\), and suppose
\[
                   (w e_i,F_i(w))\in\mathcal T
                      \quad(w\in W,\ i=1,\ldots,k),                \tag{1}
\]
where the \(e_i\) are the coordinate vectors. For a bank of indexed rows
\(x=(x_1,\ldots,x_k)\) over \(R_p\), write
\(\bar x\in\mathbb F_p^k\) for their reductions. In the rational case
the coordinates must be \(p\)-integral. Suppose that for each row
there is \(W_x\subset W\) of size \(p^{1-o(1)}\), uniformly, with
\[
          \left(w\bar x,\ \sum x_i F_i(w)+l_x(w)\right)
                         \in\mathcal T\qquad(w\in W_x),             \tag{2}
\]
where \(l_x\) is allowed linear. Require that for every nonzero linear functional
on \(\mathbb F_p^k\), its values on the \(\bar x\) number at least \(p^\eta\)
for some fixed \(\eta>0\). No abundance on a line, Cartesian product,
common parametrization or polynomial model of the bank is assumed.

**Claim.** Each \(F_i\) differs on \(W\) from some allowed linear
map by a function taking only \(p^{o(1)}\) values, and
\(l_x=0\) for every row for sufficiently large \(p\). We prove this
using only additive graphs and the [planar stabilizer facts](original-planar-prime-powers-lift.md#1-two-elementary-stabilizer-facts).
The bank may include the unit rows.

## 2. Local linear calculus and the meaning of zero

Pass to an arbitrary sequence of these data and a nonprincipal
ultrafilter on its indices. All limits and eventual assertions
in the proof can be taken along it. The use of this convention is
only to let all the given and subsequently chosen scalar sequences
act at once. A failure by a fixed exponent, or a sequence of rows
with \(l_x\ne0\), could be imposed before choosing the ultrafilter.

Let \(K=\prod_\omega\mathbb F_p\) and \(R=\prod_\omega R_p\).
Thus two sequences are equal if equal on an index set belonging to
the ultrafilter. \(K\) is a field of characteristic zero: any
fixed nonzero integer is a unit for large \(p\). In the rational
case \(R\) is a field as well. We use the terms **low** for the
first field acting by horizontal dilations, and **high** for the
vertical scalars. Their actions are not identified.

For each \(i\) set \(\Gamma_i=\{(w,F_i(w)):w\in W\}\) and
\(D_i=\Gamma_i-\Gamma_i\). Consider finite formal expressions
\[
                E=\sum_{\nu=1}^s c_\nu S_{\lambda_\nu} F_{i_\nu},
                  \qquad c_\nu\in R,\quad\lambda_\nu\in K .
\]
The finite evaluation graph of \(E\) consists of all
\[
     (w,\sum c_\nu y_\nu),\qquad
           (\lambda_\nu w,y_\nu)\in D_{i_\nu}\quad(1\le\nu\le s).     \tag{3}
\]
Use representatives of the scalars at that prime. The zero formal
sum has graph \(\{(w,0)\}\). One can also enlarge each \(D_i\)
to a fixed multiple \(t D_i\). The following bookkeeping applies
to every fixed number of terms and enlargements.

* The common domain has size \(p^{1-o(1)}\). For the nonzero
  multipliers take the sets \(\lambda_\nu^{-1}W\), all of this
  size. In their Cartesian product fix the differences of the other
  coordinates from the first in a largest fibre and subtract one
  base. This gives \(p^{1-o(1)}\) common differences. A zero
  multiplier places no restriction. The same proof accommodates
  finitely many other sets of this size, for instance \(W_x\).
* For fixed \(w\) each slot has only \(p^{o(1)}\) possible
  values, by (1) and the fold assumption. Thus the graph has size
  \(p^{1+o(1)}\), with every fixed signed fold of it of size
  at most \(p^{1+o(1)}\): the fold is in an enlargement of (3).
* Call the expression zero if after subtracting one allowed
  linear map its vertical projection has size \(p^{o(1)}\).
  This holds on the whole graph and all fixed enlargements as
  soon as it holds on a selection over \(p^{1-o(1)}\) horizontal
  values. Indeed after that subtraction there is a single
  horizontal slice of size \(p^{1-o(1)}\) at one vertical value.
  Add this slice to one representative per vertical value of any
  enlargement. These sums are distinct and belong to a further
  enlarged graph after the same linear subtraction.

These tests are internal at every fixed accuracy: for a displayed
expression take the minimum vertical cardinality after the finitely
many permitted subtractions and take its base-\(p\) logarithm.
Zero means that this cost tends to zero. In particular, if every
choice of parameters from finite lists makes the expression zero,
the worst cost on those lists tends to zero, by selecting maximizers.
We will not use an exchange of quantifiers for unbounded expression
lengths.

Quotient finite expressions by the zero relations just defined.
Here are details that they give a module. A conjunction of
zero tests may be made on the large common domain in (3);
sums and high scalar multiples preserve the test, since allowed
linear errors stay allowed linear and finitely many small projections
have small sumset. Two copies of a slot can be combined or cancelled,
as the ambiguities at equal low input lie in a fixed zero fibre.
This also makes the test independent of such simplifications in
either direction by the large-domain criterion. Low \(S_\lambda\)
acts by multiplying all horizontal arguments by \(\lambda\),
preserving zero by change of variable (for \(\lambda=0\) use
the small zero fibres). The relation
\(S_{\lambda+\mu}=S_\lambda+S_\mu\) holds because the corresponding
three slots have difference in a fixed zero fibre, on the common
domain. Composition is multiplication, the identity acts trivially,
and both scalar actions commute. Thus the quotient is an additive
module with the two indicated actions, in particular a vector space
for the low field \(K\). We denote the class of \(S_1 F_i\) by \(F_i\).

For a row sequence in (2) we obtain the genuine relation
\[
                \sum_i(S_{\bar x_i}-x_i)F_i=0 .                     \tag{4}
\]
In fact select \(w=w'-w''\) with \(w',w''\in W_x\), also
\(\bar x_i w\in W-W\) for each \(i\), on a large common domain.
Read the difference from (2), and subtract the sum of differences
from (1) at those low arguments. The horizontal coordinates
cancel in \(\mathcal T\). The vertical discrepancy has subpower
many possibilities, up to \(l_x(w)\). This proves (4), with no
large coefficients expanded as long additive words.

Conversely if every \(F_i\) is zero in this module, (3) at
\(\lambda=1\) and translation by one fixed base in \(W\) give
the claimed description on \(W\). In the modular case the allowed
slopes satisfy \(x_i l(w)=l(\bar x_i w)\) exactly.
In the comparison just made for (4) all these slopes cancel,
so \(l_x(w)\) has only \(p^{o(1)}\) values on \(p^{1-o(1)}\)
arguments. A nonzero allowed slope is injective, so \(l_x=0\)
for every row, by applying this also to a putative sequence of
failing rows. It remains to exclude a nonzero module of the
generators in (4).

## 3. A scalar fact in the modular case

Let \(G\) be any nonzero class, represented by a fixed expression,
in the modular case. There cannot be a bank \(\Lambda_p\subset
\mathbb F_p\) of at least \(p^\xi\) multipliers, for fixed
\(\xi>0\), with
\[
                          S_\lambda G=\widehat\lambda G               \tag{5}
\]
for every choice from the bank. Here one may choose representatives
\(\widehat\lambda\in R_p\) lifting \(\lambda\) in advance; when
\(pG=0\) in the module the choice is immaterial. In this notation
\(p\) acting on the vertical group means the sequence of primes.

Indeed let \(\Gamma\) be the graph (3) for \(G\).
For each nonzero bank element, on \(p^{1-o(1)}\) horizontal
arguments the points \((a,b)\) and \((\lambda a,b')\) in
\(\Gamma\) satisfy
\(b'-\widehat\lambda b-p^{r-1}v a\) in one set of subpower
size for a suitable \(v\in\mathbb F_p\). This follows directly
from (3) for the expression in (5), and is uniform by taking
worst costs. One vertical translate of the image under
\[
           B(u,v):(a,b)\mapsto(\bar u a,u b+p^{r-1}v a),
           \qquad u=\widehat\lambda ,
\]
therefore meets \(\Gamma\) in \(p^{1-o(1)}\) points.
Ruzsa's triangle inequality (translation does not affect sizes)
gives \(|\Gamma+B(u,v)\Gamma|\le p^{1+o(1)}\).

The [modular stabilizer argument](original-planar-prime-powers-lift.md#1-two-elementary-stabilizer-facts)
now applies with this \(\Gamma\). It supplies stable representatives
of every first multiplier at bounded depth, and zero second
parameters, including in the comparisons of representatives.
For \(r\ge2\) it also supplies a stable difference \(B(pc,0)\)
with \(c\) a unit: otherwise reduction modulo \(p^2\) would give
an additive section. By the vertical-image bound there are only
\(p^{o(1)}\) values of \(p b\) on \(\Gamma\). This last conclusion
is automatic at \(r=1\). Choose a largest such class, translate
its vertical coordinates and divide by \(p^{r-1}\).
This gives \(\Gamma'\subset\mathbb F_p^2\) of size \(p^{1-o(1)}\)
with subpower vertical fibres. For **every** \(\lambda\in\mathbb F_p\)
\[
                          |\Gamma'+\lambda\Gamma'|\le p^{1+o(1)},
\]
by using the corresponding stable representative on the original
class before translation and division.

By Cauchy, for each nonzero \(\lambda\) there are \(p^{3-o(1)}\)
solutions of \(a-b=\lambda(c-d)\) in \((\Gamma')^4\). Summing
over \(\lambda\), the coincident pairs cost at most \(p^{3+o(1)}\).
The remaining sum is \(\sum_L m_L^2\) where \(m_L\) counts
ordered distinct pairs in direction \(L\). Since
\(\sum m_L\le p^{2+o(1)}\), one direction accounts for
\(p^{2-o(1)}\) pairs, giving an affine line with \(p^{1-o(1)}\)
points. It cannot be vertical. Lifting its slope and using the
large-domain criterion of §2 gives \(G=0\), impossible.

[Completion using bounded field generation, two scalar actions
and polarization](original-dilation-two-scalars.md)
