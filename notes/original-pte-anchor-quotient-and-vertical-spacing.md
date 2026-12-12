# Finite anchor quotients and the integer vertical-spacing sieve

**Proved receiver bounds, not a fixed-order existence theorem for arbitrary
polynomial height.** Here \(H\subset\mathbb Z\) is an actual set of \(m\ge4\)
roots with width \(R\). A witness means two equal-length multisets from
\(H\) with equal first two moments and unequal third moment.
Translate \(H\) freely: this does not affect whether a witness exists.
This note isolates two different tests. Neither supplies true bounded-word
convex filling in a general sparse input.

## 1. A witness from a dense quotient or a short Cayley diameter

Write \(u(h)=(1,h,h^2)\). Choose an actual triple \(a,b,c\in H\)
maximizing the absolute Vandermonde determinant, and put
\[
 L=\mathbb Zu(a)+\mathbb Zu(b)+\mathbb Zu(c),\quad
 U=\{u(h)\bmod L:h\in H\},\quad
 G=\langle U\rangle\subset\mathbb Z^3/L .
\]
All Lagrange coordinates of any \(u(h)\) in this basis have absolute
value at most one by maximality. \(0\in U\). Define
\(g(h)=(h-a)(h-b)(h-c)\).
For fixed \(k\ge1\), put \(W=kU-kU\) and let \(D_W\) be the diameter
of the Cayley graph of \(G\) with symmetric generating set \(W\).
There is a witness of length at most
\[
         12k(D_W+1)\ \le\ 36k(1+|G|/|kU|).
\]

Indeed, a signed list of \(s\) raw roots with signed \(u\)-sum in \(L\)
can be balanced by adding at most \(3s\) signed anchor copies, since
each basis coordinate of its sum is an integer of size at most \(s\).
The resulting first two moments and the zeroth moment vanish. Its
third defect is the signed sum of \(g(h)\), because the degree-two
interpolation part cancels and \(g(a)=g(b)=g(c)=0\).

Suppose no witness occurs up to \(12k(D_W+1)\).
Represent each element \(z\in G\) by a shortest path with at most
\(D_W\) letters in \(W\), and represent each letter by its \(k+k\)
true roots. Its signed \(g\)-sum defines a function on \(G\):
two different such representations have the same value by anchor
balancing. To compare the chosen representation of \(z+z'\) with
concatenation of the representatives of \(z,z'\), use at most
\(6kD_W\) original entries, at most \(24kD_W\) including corrections,
hence at most \(12kD_W\) per shore. The function is a homomorphism
\(G\to\mathbb Z\), so it is zero. Applying the same comparison to the
single true root \(h\) gives \(g(h)=0\) for every \(h\), contradicting
\(m\ge4\). The argument also covers a trivial \(G\).
For the volume bound, every third point on a geodesic of length
\(D_W\) has a disjoint translate of \(W\) as its one-step neighborhood.
Thus \((\lfloor D_W/3\rfloor+1)|W|\le |G|\), and \(|W|\ge |kU|\).

The denominator here is the **actual** quotient sumset, not an
ambient progression size. Distinct vectors of \(k\,u(H)\) in one
quotient class have Lagrange-coordinate differences in \(\mathbb Z^3\)
inside a box of width \(2k\), hence there are at most \((2k+1)^3\)
per class. If there is no witness at order six, the sixfold sumset of
\((h,h^2)\) projects bijectively from the sixfold sumset of
\((h,h^2,h^3)\). By the [weighted Vinogradov mean value theorem,
Wooley's Corollary 1.4](https://arxiv.org/abs/1708.01220) at cubic critical order,
Cauchy gives size \(\gg_\epsilon R^{-\epsilon}m^6\) for that latter
sumset. Consequently \(|6U|\gg_\epsilon R^{-\epsilon}m^6\).
Since \(|G|\le [\mathbb Z^3:L]\ll (1+R)^3\), either the order-six
test already succeeds or the receiver gives a witness of order
\[
                 O_\epsilon\bigl(1+R^\epsilon((1+R)/m^2)^3\bigr).
\]
This is in general not bounded as \(m\to\infty\), even if the
height is polynomial in \(m\). At actual quotient density
\(|kU|\gg |G|\) for a fixed \(k\), it is a fixed-order test.

## 2. Root counting in a full-rank lattice coset

Let \(B(h)=(h,h^2,h^3)\), and suppose \(B(H)\) is contained in one coset
of a full-rank lattice \(\Lambda\subset\mathbb Z^3\). Define its
vertical spacing \(v>0\) by
\[
           \Lambda\cap(\{0\}^2\times\mathbb Z)=(0,0,v)\mathbb Z.
\]
Then
\[
     m\ \le\ 3^{\omega(v)}
        \left(1+\frac{R}{\prod_{p^e\parallel v}p^{\lceil e/3\rceil}}\right)
       \ \le\ 3^{\omega(v)}(1+R/v^{1/3}).
\]
To see the precise modulus, let \(\Lambda'\subset\mathbb Z^2\)
be the lower projection of \(\Lambda\) and
\(d=[\mathbb Z^2:\Lambda']\). The vertical coordinate modulo \(v\)
is a homomorphism on \(\Lambda'\). Lift it to an integer-valued
homomorphism on \(\Lambda'\) by lifting its values on a basis, and
extend rationally to \(\mathbb Q^2\). Its denominators divide \(d\).
After subtracting the coset offset and multiplying by \(d\), every
root obeys one congruence
\[
           d h^3 + B_2 h^2+B_1h+B_0 \equiv 0\pmod{dv}
\]
with integer coefficients. The modulus is \(dv\), not merely \(v\).
At \(p^e\parallel v\), factor this cubic over
\(\overline{\mathbb Q}_p\). The valuation of the leading \(d\) cancels
exactly against its contribution to the modulus, so the three
root-distance valuations have sum at least \(e\).
For at least one root the distance valuation is at least \(e/3\).
The integers in each such ball occupy at most one class
modulo \(p^{\lceil e/3\rceil}\), by the ultrametric inequality on two
integer points. CRT now proves the bound. This proof does not require
\(d\) or the polynomial discriminant to be prime to \(v\).

For instance, for \(R\le m^C\) and a fixed \(\eta>0\), a bounded number
of actual four-moment anchors generate a full-rank lattice for which
a single coset contains at least \(m^{1-3\eta-o(1)}\) true roots.
Start with a base root \(h_0\) and three other distinct roots, whose
difference vectors from \(B(h_0)\) are linearly independent. The
initial index is at most \(O(R^6)\) by the Vandermonde determinant.
Whenever a true root has \(B(h)-B(h_0)\) of order greater than \(m^\eta\)
in the current quotient, add its vector to the lattice. This reduces
the index by that order, so at most \(O(C/\eta)\) additions occur.
In the final quotient each true label has order at most \(m^\eta\).
For each possible divisor order \(j\) the \(j\)-torsion has at most
\(j^3\) elements, and the number of divisor orders is \(m^{o(1)}\).
Pigeonhole the true labels. The vertical sieve bounds this final
spacing by \(R^3 m^{-3+9\eta+o(1)}\) when \(\eta<1/3\), since its
spacing divides the bounded initial index. This is a bounded
description by actual anchors, not a bound on word coefficients.

## 3. What would connect the tests

If four actual roots are pairwise separated by at least a fixed
multiple of \(R\), the convex hull of the differences of their
\(B(h)\) contains a vertical segment \(\{(0,0,t):|t|\le cR^3\}\).
Translate and scale the raw roots to \([0,1]\), use the bounded
inverse of their Vandermonde matrix, and undo the scaling; on the
vertical axis it scales by \(R^3\). The spacing above can be far
smaller than this segment. Thus a **true** bounded sumset
representation of its first nonzero vertical lattice point would
give the desired witness. Mere membership in the convex hull or
in the lattice generated by boundedly many raw anchors does not
give that representation. Likewise the first test requires actual
short quotient paths; counting all convex addresses is not a
replacement for counting \(|kU|\).

[Finite checks](../experiments/original_pte_anchor_quotient.py) cover
true anchor carries, actual quotient diameters and several composite
vertical congruences, including primes dividing \(d\).
