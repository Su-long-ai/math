# Native coloured chords: an early plane-curve receiver and simultaneous aliases

This supports the [common native colour supply](https://github.com/Su-long-ai/math/blob/c8a33f5c6ffa2448ebafad1530535fc3ea3ca84a/checkpoints/original-native-one-common-color.md).
It does not prove a uniform bound for the integer energy of one
actual colour.

## An early test on just two raw endpoints

Use a fixed integral cubic \(f\), a positive monotone tail, and a
good prime \(p>3\) for which its leading coefficient is a unit.
The set \(B\) has \(n\) roots of polynomial height and injects
under \(f\bmod p\). For \(s\ne0\) write
\[
 \mathcal D_s=\{(x,y)\in B^2:f(x)-f(y)\equiv s\bmod p\},\qquad
 C_s:\ f(X)-f(Y)=s\quad\text{over }\mathbb F_p .
\]
The curve \(C_s\) is geometrically irreducible. An integral affine
depression, invertible at a good prime, reduces the assertion to
\(f(X)=X^3+\kappa X\), with a nonzero new colour. A reducible plane
cubic over the algebraic closure would have a line component. The
line at infinity is not a component. Parametrize an affine line
by affine polynomials \(P(t),Q(t)\), at least one nonconstant.
An identically nonzero constant difference would give
\[
 (P-Q)(P^2+P Q+Q^2+\kappa)=s .
\]
Both factors would have to be constant. But \(P-Q\) nonzero
constant forces both leading linear terms to agree, and the
quadratic term in the second factor is then \(3\) times their
nonzero leading coefficient squared. This is impossible.
No smoothness assumption on this curve is needed.

Fix the other real book (two complete directed chords of colour
\(s\)), its actual nonzero integer lag \(v\), \(s\) and \(p\).
Let this data specify a menu of at most \(J\) nonzero field
polynomials of degree at most \(d\) in the **two actual raw
endpoints of one tested chord** in the first book; no polynomial
may be divisible by the equation of \(C_s\). Neither tested
endpoint may already have been seen when choosing the menu.
The inventory that hits at least one menu curve is at most
\[
                     L J d\, n^2,\qquad L=n^{o(1)} .
\]
Indeed Bézout bounds each intersection by \(3d\) field points.
Raw residue lifts are singleton, because equal raw residues
would imply equal score residues. The exact score of the
remaining chord is already fixed by its partner and \(v\);
the nonzero cubic divisor bound then gives \(L\) lifts.
There are at most \(n^2\) choices of the complete other book
because each colour itself is a directed matching. The same
upper applies to a signed weighted count in absolute value,
since it bounds the absolute inventory.

In particular, fixing the residue of the signed raw gap gives
at most two candidates (solve the residual quadratic; a
nonzero colour makes that gap a unit). Fixing its nonzero raw
cofactor modulo \(p\) also gives at most two, since it determines
the raw gap by \(h\cdot\mathrm{cofactor}=s\). More general
adaptive early affine or bounded-degree tests on one chord are
allowed, but there is no proof that the true excess triggers
one.

## An early exact rational direction of the between-chord translation

There is a different receiver if the test is on the **two
chords together**, rather than on the raw endpoints of one
chord. In the tested book write
\[
 P_1=(x_1,y_1),\quad P_2=(x_2,y_2),\qquad
 R=P_2-P_1=\ell(a,b)
\]
with primitive integral direction \((a,b)\). An early menu of
\(J\) such exact rational directions, still allowed to depend
on the complete opposite book and its nonzero actual \(v\),
costs at most \(LJ n^2\) original proper records. For the known
direction, the common signed scale \(\ell\) divides \(v\) by
integer polynomial subtraction. Thus there are \(L\)
possible **actual** shifts \(R\).

Properness and old residue injectivity imply \(R\not\equiv0
\bmod p\). The two chord endpoints \(P_1,P_1+R\) both lie on
\(C_s\). The additional equation
\(F(P_1+R)-F(P_1)=0\) over \(\mathbb F_p\), with
\(F(X,Y)=f(X)-f(Y)\), is a nonzero quadratic: its top part
is \(3a_3(R_x X^2-R_y Y^2)\), where \(a_3\) is the fixed
leading coefficient. By irreducibility of \(C_s\), its
intersection has at most six points. The raw residue lifts
determine the exact original roots. This proves the bound,
without requiring a Pell regularity gate. For example two
books with parallel actual translations are paid at \(Ln^2\),
not merely if they have equal translations. A slope given
only modulo \(p\) is not a substitute for an exact rational
direction.

## Real simultaneous aliases in every native direction

For pure cubes choose \(p\asymp n\), \(p\equiv2\bmod3\),
and an arbitrary fixed depth \(k\ge2\). For each
\(1\le r<p\), choose the least positive unit root
\[
                      x_r^3\equiv r\pmod{p^k}.
\]
It is unique modulo \(p^k\): cubing permutes the units mod \(p\)
and the derivative is a unit. These are \(p-1\) distinct
actual positive roots of height \(p^k\), with one root per
nonzero old score cell. For any \(s\ne0\bmod p\), the directed
score translation joins residues whose integer representatives
have difference either \(\tilde s\) or \(\tilde s-p\), where
\(1\le\tilde s<p\). One of the two banks has
\(\gg p\) actual chords. All actual score gaps in that bank are
equal modulo \(p^k\).

For each colour, four independent choices from this bank give
\(\gg p^4\) four-chord records satisfying equality of the two
lag readings **modulo \(p^k\)**. The eight raw roots can be
required to be distinct: the directed graph has at most one
incoming and at most one outgoing chord per root, and the
common-vertex deletions cost \(O(p^3)\). Each of the two
actual integer lag readings can be required nonzero as well,
with loss at most \(L p^3\), because any fixed nonzero
actual cubic difference occurs on only \(L\) oriented chords.

Thus the congruence energy can be maximal in *every* nonzero
colour at once, not just in one chosen direction, at every
fixed depth at polynomial height. For \(k=2\) the height is
already critical, \(M\asymp n^2\). One can further impose one
prescribed raw root residue \(x_r\equiv1\bmod q\), for any
\(q\) coprime to \(p\), using CRT and height \(p^k q\).
This also makes every actual raw chord a nonzero multiple of
\(q\). None of these modular counts shows that their two
integer readings agree, or contradicts a typical-prime
integer upper. This construction is allowed to depend on
the prescribed old prime. No computation or regression is
asserted here.
