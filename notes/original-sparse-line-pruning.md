# Inheriting the line bound on sparse true rows

**PROVED under minimal joint growth.** This answers the
[previous pair-projection test](../checkpoints/original-three-prime-powers.md)
on a selected family of inherited rows, not for arbitrary sparse
integer sets. It uses **no upper bound on the cubic projection alone**.

Let \(X\subset[-n^{2+o(1)},n^{2+o(1)}]\) consist of \(n\)
integers. Write
\[
 V(Y)=\{(y,y^2,y^3):y\in Y\},\qquad D_t(Y)=tV(Y)-tV(Y).
\]
Replacing the third coordinate by a fixed genuine cubic only changes
the integer-equality questions by a rational invertible triangular
map. Assume
\[
                   |D_t(X)|\le n^{6+o(1)}
                        \quad\text{for every fixed }t.                \tag{1}
\]
For statements about **all** directions and the exact raw endpoint
assume also
\[
                |s_0 X|\ge n^{2-o(1)}\quad\text{for a fixed }s_0.       \tag{2}
\]
In the [critical low-fold model](../checkpoints/original-critical-all-grids-and-raw-square-lifting.md)
(2) follows by Cauchy on raw differences and Ruzsa or by the
two-letter energy bound directly: that difference energy is
\(n^{2+o(1)}\). But (1) is a separate hypothesis even there.

## 1. A finite chain and its conclusions

Take a fixed finite list of positive step exponents \(\theta_i\).
At each step choose a fresh prime \(p_i\) uniformly in
\([n^{\theta_i},2n^{\theta_i}]\), independently (repetitions can
be discarded). Write \(\beta_j=\sum_{i\le j}\theta_i,\ u_j=1-\beta_j\),
start at \(u_0=1\), and require
\[
                 3\theta_{j+1}<u_j \quad\text{at each step}.
\]
Choose a uniform root in the original set. Starting with \(Y=X\),
at each step keep its current residue row \(r\bmod p\) at the
chosen root and replace that row by
\(Z=\{(y-r)/p:y\in Y,\ y\equiv r\bmod p\}\).
Equivalently these are rows of the product modulus, using its
standard representative. Write \(Y_j\) for the successive sets.

With probability \(1-o(1)\), at **each** step including the start,
\(m_j=|Y_j|=n^{u_j+o(1)}\) and
\[
 \begin{split}
       |6V(Y_j)|&=m_j^{6+o(1)},\qquad |D_t(Y_j)|\le m_j^{6+o(1)},\\
       \max_L |D_t(Y_j)\cap L|
          &\le m_j^2 n^{2\max_{i\le j}\theta_i+o(1)}.                \tag{3}
 \end{split}
\]
Here \(t\) is any fixed order and the maximum step is zero at
the start. The maximum is over rational lines through zero
**not contained in the raw-zero plane**; under (2) and the
mesh bound \(\max_i\theta_i\le\min_j u_j/4\) it is over
**all** rational lines. The lines are chosen even after seeing
the entire row and all the primes. For affine fibres subtract
one base, doubling order. In particular, simultaneously for every
pair of rational coefficients \(a,b\), putting \(Y=Y_j\),
\[
       |6\{(y^2+a y,y^3+b y): y\in Y\}|
                   \ \ge\ m_j^4 n^{-2\max_{i\le j}\theta_i-o(1)}.    \tag{4}
\]
This follows by projecting the six-sums along the line
\((1,-a,-b)\); (2) is not necessary for (4).
The upper loss in (3) is explicit: it is **not** claimed to
be subpower for an arbitrary fixed mesh.

[The endpoint calculation](../checkpoints/original-sparse-line-pruning.md)
gives an entire chain with \(\beta=4/5\) at which the row of width
\(m^{6+o(1)}\) has \(|6Y|=m^{6+o(1)}\) and only subpower many
true higher pairs over any one integer raw sum, while attaining
(4) at any prescribed fixed loss. A final longer step is useful.

## 2. Uniform bookkeeping and two kernel bounds

All upper exponents in this proof are for every fixed order, in
probability. Equivalently one can first allow an arbitrary fixed
positive error in each inequality and discard an \(o(1)\) fraction.
Finitely many uses can be combined, choosing the earlier errors
small enough; diagonalization gives the displayed notation.
Conditional on the current row the chosen root is uniform in it.
The future prime is independent of this history. Bounds on a row
are properties of that entire set, not of the representative root.

Use \(u=u_j,\ \theta=\theta_{j+1},\ p=p_{j+1}\).
Except with probability \(o(1)\) a row has size
\(n^{u-\theta+o(1)}\). Indeed averaging over \(p\), the sum
of squared row sizes is at most \(m+m^2 n^{-\theta+o(1)}\):
a nonzero difference has polynomial height and hence only
boundedly many prime factors on the chosen scale. Markov
and Cauchy give the assertion for large rows, and the total
number of small-row roots is bounded by \(p\) times the size
cut. In particular, even \(n^{\theta-c}\) residue classes
chosen after \(p\), for any fixed \(c>0\), contain only
\(o(m)\) roots outside an exceptional set of primes.

Here is convenient notation for upper exponents in the
raw-zero plane \(H_t(Y)=D_t(Y)\cap\{h=0\}\), with \(h\) denoting
the first coordinate. Suppose that for every fixed \(t\)
\[
 |H_t(Y)|\le n^{B+o(1)},\qquad
 \max_{L\subset\{h=0\}} |H_t(Y)\cap L|\le n^{E+o(1)} .
\]
For \(a=2,3\) the [planar power profile](original-planar-prime-powers.md)
implies on a typical next prime
\[
 |H_t(Y)\cap p^a\mathbb Z^3|
       \le n^{o(1)}\max(1,n^E/p^a,n^B/p^{2a}).                       \tag{5}
\]
Indeed choose \(v\ge t\) in a bounded dyadic list with
\(|H_{2v}|\le n^\kappa|H_v|\), by telescoping the polynomial
height bound. The length is fixed once \(\kappa>0\) is chosen.
Apply the fixed-loss profile to \(H_v\) in its two coordinates
and add one representative per residue to the kernel at order
\(t\); all sums are distinct in \(H_{2v}\). For the line term,
\(|H_v|/|H_v/L|\le|H_{2v}\cap L|\) by subtraction in a largest
fibre. This proves (5) after making the profile loss and
\(\kappa\) sufficiently small. The same proof in dimension one
for a line fixed **before** the prime gives the bound
\[
 |D_t(Y)\cap L\cap p^3\mathbb Z^3|
       \le n^{o(1)}\max(1,n^F/p^3)                                  \tag{6}
\]
if the line cap is \(n^{F+o(1)}\). Use integer coefficients of
a primitive vector; these too have polynomial height. Lines with
no nonzero vector in the stock require no estimate.

For the full triple kernel, if \(|D_t(Y)|\le n^{6u+o(1)}\)
at every fixed order, we have
\[
 |D_t(Y)\cap p^a\mathbb Z^3|\le n^{6u+o(1)}/p^{3a}
                         \quad(a=2,3).                              \tag{7}
\]
In fact \(a\theta<u\), so the [three-coordinate application](../checkpoints/original-three-prime-powers.md)
gives \(p^{3a}n^{-o(1)}\) different joint residues at a
sufficiently large order for each fixed loss. Add representatives
to the kernel and translate the result into a larger \(D_s\).
The prime scale is a fixed power of the row size up to subpower;
all heights are polynomial in that size. The same conclusions
follow using fixed slack in the exponents, by the uniform
fixed-loss theorems. No union over all possible parents is used:
condition on each good parent, then average the uniform
exceptional probabilities.

## 3. Descent of the full stock and of the raw-zero plane

A child difference \((h,k,l)\) maps injectively to the parent as
\[
 T_{r,p}(h,k,l)=(p h,\ 2rp h+p^2 k,\
                   3r^2p h+3rp^2 k+p^3 l).                          \tag{8}
\]
In particular it lies in the plane congruence
\[
                  C-3rB'+3r^2 A=0\bmod p^3                          \tag{9}
\]
in parent coordinates \((A,B',C)\), with left side exactly
\(p^3 l\). If \(p\mid h\), all three entries are multiples
of \(p^2\). After dividing by \(p^2\), (9) determines at most
two possible \(r\)'s unless all three parent entries are
multiples of \(p^3\). We take primes \(>3\).

Thus by (7), summed over child rows the stock at \(p\mid h\)
is at most \(n^{6u+o(1)}(2/p^6+p/p^9)\). A typical root's row
has at most \(n^{6u+o(1)}/p^7\) such triples by the squared-size
bound of §2 and Markov with any fixed slack. Subtract one base
within each of the \(p\) possible raw residues, doubling order,
to obtain \(|D_t(Z)|\le n^{6u+o(1)}/p^6\). Induction starts
at (1). The six-sum lower at every stage follows by Cauchy and
[Wooley, Theorem 1.1](https://arxiv.org/pdf/1708.01220) for the
first three monomials with the true root indicator weights at
polynomial height. This proves the first line of (3).

For \(h=0\) no raw partition loss is necessary. Use (5)
instead of (7): the average over \(r\) costs twice the \(p^2\)
kernel divided by \(p\), plus the \(p^3\) kernel without division
by \(p\). This gives the admissible update
\[
                     B_{\rm next}=\max(0,B-5\theta,E-3\theta).        \tag{10}
\]
The passage to root-weighted typicality is the same as above.

## 4. The movable-line issue

A line \(L\) fixed in the parent, with a primitive direction
\((A,B',C)\), satisfies \(C-3rB'+3r^2 A\ne0\bmod p\)
outside at most two rows. This holds even for directions
in the raw-zero plane. Hence **every** child vector on that
parent line has its coefficient divisible by \(p^3\), by
(9), and is counted by (6). It would not be valid to choose
a separate parent line for every child in this argument.

To make the line selection before seeing the prime, consider
first the lines with nonzero raw direction. Two different such
lines spanning a plane cannot both contain more than
\(n^{2u+\epsilon}\) points of \(D_t(Y)\), for any fixed
\(\epsilon>0\) and sufficiently large good parents. Indeed their
point sets add injectively. The quotient by their span is a
genuinely nonlinear scalar polynomial on \(V(Y)\), since their
span is not the raw-zero plane. Its two-letter sumset has at
least \(n^{2u-o(1)}\) points by the
[uniform divisor argument](../checkpoints/original-three-prime-powers.md).
Add a representative of each quotient value to the two line
sets. All results are distinct and, after a translation, belong
to \(D_{2t+2}(Y)\). This contradicts the established upper.

Consequently choose one largest parent line of this type at
order \(t\), before \(p\), with arbitrary fixed tie breaking.
A child line with nonzero raw direction maps by (8) to a
parent line of the same type. Its stock either has size at
most \(n^{2u+\epsilon}\) or maps to the chosen line, where
(6) applies for a typical prime and row. The dyadic orders
needed in (6) use the **same chosen line** and the parent
cap for all fixed orders; uniqueness at larger orders is not
needed. If \(F\) bounds the current line exponent this gives
the update
\[
                     F_{\rm next}=\max(2u,F-3\theta).                \tag{11}
\]
At the start \(F=2\) by the raw range. Inductively this gives
\(F_j\le2u_j+2\max_{i\le j}\theta_i\). This already proves
(4) without (2).

There is a second useful application: **inside the raw-zero
plane** two distinct lines with stocks larger than
\(n^{B/2+\epsilon}\) in \(H_t\) would already exceed the size
of \(H_{2t}\) by independent addition. Choose a largest one
as before and apply (6),(9). Thus
\[
                      E_{\rm next}=\max(B/2,E-3\theta).              \tag{12}
\]
Under (2) one can start with \(B=4,\ E=2\): add representatives
of raw sums to \(H_t\) for the first bound. For the second, at
the critical height [the true raw-zero result, (2)](../checkpoints/original-planar-prime-powers.md)
gives at least \(n^{2-o(1)}\) values in every rational
one-dimensional projection of the parent \(H_s\) at a large
fixed order for each fixed loss. Add these representatives
to any line stock and use the first bound.
By (10),(12), \(B_j\le4u_j\) and
\(E_j\le2u_j+2\max_{i\le j}\theta_i\) on any chain with
\(\max_i\theta_i\le\min_j u_j/4\): substitute the inequalities
in both recurrences. In particular (3) for **all** lines
holds under this additional mesh bound. There is also a useful version for a fixed plane test.

## 5. Moving coordinates, preassigned tests

Under (2) let \(g(x)\) be **any** nonconstant rational polynomial
of degree at most three, fixed before the chain is sampled. Its
coefficients may depend on \(X\). In the \(j\)-th row test the
equality of the original sums of \(g\), i.e. the polynomial
\(g(r_j+Q_j y)\) on \(Y_j\), where \(Q_j\) is the prefix product
and \(r_j\) its residue. This defines a rational plane
in the current three coordinates. The pair of bounds
(10),(12), starting at \(B=4,E=2\), applies to its stock and
the largest line inside it, **with exactly the same exponents**.

Indeed at the start the projected polynomial has at least
\(n^{2-o(1)}\) distinct sums at a fixed order, by (2) or the
nonlinear two-letter bound. This gives the plane cap by addition,
and every line has the starting cap just proved.
At a parent take a primitive integral normal \((a,b,c)\) in
its coordinates. Except at the at most two roots of
\(a+2br+3cr^2=0\bmod p\), a child vector mapped by (8) into the
plane necessarily satisfies \(p\mid h\), by dividing its plane
equation by \(p\) and reducing. This gives the same two-kernel
count as for \(h=0\). Formula (5) uses any two coordinates
injective on the parent plane; divisibility in three coordinates
implies divisibility in those two and the line estimates are
unchanged under projection restricted to the plane. For (12)
the two-line argument is intrinsic to the plane and (9) works
in every direction. The exceptional residues have negligible
root mass by §2. This proves the assertion. A fixed finite list
of tests can be used simultaneously. There is no union over
all normals after the child is known.

## 6. Scope

For every fixed target \(0<\beta<1\) and error one can use a
sufficiently fine **fixed** mesh to reach (3),(4) at that
loss. The all-line claim under (2) is understood with the
mesh bound in §4. The fibre upper, not just absence of a
particular counterexample, holds uniformly over all rational
coefficients. The proof does **not** say it holds for the
one-piece prime of a specified large exponent. Nor has a
minimal joint model for all scalar excesses been established.
