# Actual integer sharpness of the crossed cofactor lattice cap

2026-12-16 UTC. **Synthetic AP comparison with true integer
relations, not a counterexample on fully friable roots.**

Fix coprime actual owner scales \(A=2^a\ge2,B=5^b\), a rough
odd prime \(k>y\) of polylogarithmic size, and a true odd
squarefree \(y\)-smooth label \(S\) coprime to \(10k\).
Assume \(A B<T^{1-\epsilon}\) and
\(S<\min(T/A,T/B)/T^\epsilon\) for a fixed positive
margin. For true normalized unit pairs the homogeneous
condition is
\[
                         A x+B z=0\pmod S .
\]
The bare AP cap gives
\(X^{o(1)}(T^2/(A B S))^{1/3}\) such pairs at these
heights: choose the first true root and then the second
in its one prescribed progression. This particular upper
is sharp from that information alone, even if one adds
the literal smooth mark structure and a divisor-injective
product tag. It is **not** a sharpness claim for true full
smoothness of the roots.

Put \(M=10k\), let \(x=M i+1,z=M j+1\), and use
the affine bijection \(j=\mu i+\lambda\bmod S\) implied by
the displayed congruence; \(\mu\) is a unit. For each
prime \(p\mid S\), choose a set of
\(\asymp p^{1/3}\) low \(i\)-residues avoiding
\(x=0\) and \(x=Bk\bmod p\), with an absolute constant
in the comparison and size at most \(p^{1/3}\).
Use its prescribed affine image for \(j\). The CRT
then gives \(S^{1/3-o(1)}\) paired low addresses,
all four forthcoming normalized roots units at \(S\).

Take integer high coordinates with digits in \(\{0,1,2\}\)
in base \(27\), independently on both shores. Concatenate
each fixed low residue with \(S\) times a high coordinate
and a fixed multiple of \(S\). Place the two resulting
normalized stocks \(x,z\) in strict interior constant
fractions of the dyadic windows at heights \(T/A,T/B\).
Using as many complete high-digit positions as fit gives
\((T/(A M S))^{1/3}\) and \((T/(B M S))^{1/3}\)
entries per paired address, up to fixed factors.
The exact total number of lattice points is thus
\((T^2/(A B S))^{1/3}T^{-o(1)}\).

These stocks obey the ordinary AP cap at **every** step.
For the base-27 high digits, remove the step's
3-adic valuation; among the next \(q\) ternary digits
there are at most \(\lceil q/3\rceil\) free positions.
Take \(3^q\) at least the AP length and within factor
3 of it; the parameter is injective modulo \(3^q\).
For a concatenated stock in a \(J\)-term integer AP
of step \(d\), let \(q=S/(S,d)\).
If \(q\ge J\), select a divisor \(D\mid q\) by
successively taking actual primes until \(J\le D\le yJ\).
The AP parameter maps injectively onto its residues
modulo \(D\); the small CRT menus give at most \(D^{1/3}\)
choices. If \(q<J\), split parameter classes modulo
\(q\); only \(q^{1/3}\) low-address classes survive.
Each becomes a high-digit AP with \(O(J/q)\) indices.
The total is \(O(y^{1/3}J^{1/3})\). The fixed affine
scaling \(M i+1\), arbitrary center shifts, and adjoining
a bounded union of translated mate stocks preserve this
cap with a constant loss.

A genuine lattice point gives the **real** word
\[
       A x+B z=A(x-Bk)+B(z+Ak).
\]
Since \(x,z\) are \(1\bmod M\), the two exact owner gcds
of the difference chart are \(A,B\), and the global
word is primitive. Its exact native unit core is \(k\),
fully rough, and the other literal score has strict
label \(S\). Both A-shore roots are even while both
B-shore roots are odd, and the mates within each shore
are distinct. All are in the original positive dyadic
band for large heights by the fixed margin on \(AB/T\).
One can double the stock to obtain an even integer
comparison; its primitive kernel is the original word.

The real product \(P=xz\) has at most \(T^{o(1)}\)
witnesses by the genuine divisor bound.
The exact squared constraint is
\[
               (Ax-Bz)^2\equiv -4AB P\pmod {S^2}.
\]
For odd squarefree \(S\), the possible unit \(P\) on the
unrestricted local lattice are exactly one square coset
modulo \(S^2\): any allowed square root \(d\) gives
\(x=d/(2A),z=-d/(2B)\) in this ring. Its index is
\(2^{\omega(S)}=T^{o(1)}\). This does not by itself imply a
real below-cap count. The comparison therefore also
excludes a fixed saving from just the AP caps combined
with the exact product injection and square congruence.

The **genuine fully smooth** fixed-parameter slice is
different. The [uniform nonzero difference theorem](polylog-friable-energy-smooth-gap-pairs.md#4-uniform-nonzero-difference-and-positive-sum-counts)
applies to \(x,x-Bk\) at height \(T/A\); their gap is
literal and nonzero. If the height is polynomial,
this saves a fixed power over the first stock count
\((T/A)^{1/3}\) before applying the Y AP cap. By the
small-progression [affine pair theorem](polylog-friable-energy-smooth-gap-pairs.md#5-an-affine-pair-bound-at-the-genuine-progression-scale),
one can also gain on the Y progression for sufficiently
small fixed \(S\) scales. The synthetic mates in this
file need not be fully friable and are not covered by
either result. The new structural gap is how to **sum**
such genuine fixed-\((A,B,S,k)\) gains over all actual
labels and score cores with their relative energy
budget, not whether true fixed-gap roots beat a bare
AP capacity on this one slice.
