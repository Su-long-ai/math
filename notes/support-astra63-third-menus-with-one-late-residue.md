# Source-adaptive quadric menus after one disclosed target residue

**Proved upper only, on the same true native match.** Let \(f\) be
a fixed integral cubic, \(n=|A|\), \(M\le n^C\),
\(T=T_8(A)\ge n^{5+\delta}\). Work with the genuine old cells
\(i=(z,t\bmod p)\) and their original multiplicities \(m_i\), at
the same typical old prime \(p\asymp n\) and a smaller independent
prime \(q\asymp n^\gamma\), \(0<\gamma\le\delta/16\), as in the
[marked crossing and Walsh cap](../checkpoints/original-marked-crossing-walsh.md).
The root normalization is \(g(x)=x^3+\kappa x\) outside
the fixed bad primes. Keep the full original physical phase,
if desired.

Fix one target slot, say slot 4. For each actual source \(P\),
**after** finding out \(r=Q_4\bmod q\), allow it to pick \(J\)
equations in the true target \(Q\) of the form
\[
                 (\sigma P)\cdot Q^{\odot2}+a\cdot Q+c=0
                            \quad\bmod q,                        \tag{1}
\]
with arbitrary dependent lower coefficients and permutation
\(\sigma\) from a fixed finite list. There is no restriction on
how the source uses \(r\). For \(0<\eta<1/2\), the absolute
number of covered original records is bounded by
\[
             L(T/p)\left(q^{-\eta/2}+Jq^{-1/2+\eta/2}\right).
                                                                    \tag{2}
\]
As usual \(L=n^{o(1)}\) absorbs uniform divisor and slowly growing
typicality losses. For \(J\le q^\beta,\ \beta<1/2\), choose
\(\eta=1/2-\beta\), taking a slightly smaller \(\eta\) if
necessary at the boundary, to get a fixed power saving.
The conclusion depends on only one **small-prime residue**,
not the full physical target root.

## Reduction at infinity with one variable already read

Discard the bounded initial interval of roots to make all
normalized coordinates positive, and internal repeats in the
original proper stock, as in the marked crossing proof.
The standard deletion estimate leaves subprobabilities
\(\mu_i\) normalized by the **old** \(m_i\), with any two
coordinate marginal bounded by \(q^{-2+\eta}\), and
total weighted deletion cost \(L(T/p)q^{-\eta/2}\).
Retain the original \(X_z:\sum_j g(Q_j)=z\), or the affine
slice \(Q_4=r\), as appropriate. No smoothness assumption on
this slice is needed below.

For two actual source rows \(P,P'\), and one permitted
orientation of each, let \(V,V'\) be their first three
coefficients. Put \(d=V\times V'\) and \(w_j=d_j^3\), and define
\[
                   \Delta=(w_1+w_2-w_3)^2-4w_1w_2 .
\]
If \(\Delta\ne0\bmod q\), then for every fixed \(r\) and
arbitrary lower coefficients the two equations (1)
plus \(X_z\) have at most \(12\) solutions in this slice.
At projective infinity in the three remaining coordinates,
\(Y_j^2\) would be proportional to \(d_j\) by the two
leading quadratic equations. The Fermat cubic
\(\sum_{j\le3}Y_j^3=0\) would then force a signed sum of
the three \(\sqrt{w_j}\) to be zero, and hence
\(\Delta=0\). There is therefore no point at infinity
and the degree bound \(3\cdot2^2\) applies to all affine
geometric points. This works for \(d_j=0\) as well.

For independent **true integral** \(V,V'\), the above
\(\Delta\) cannot vanish exactly. The nonzero real \(d\) is
orthogonal to positive \(V\), and hence has both signs.
In a complex signed sum of the three \(\sqrt{d_j^3}\),
the positive and negative entries are respectively real
and purely imaginary. With at most three entries they
cannot separately sum to zero unless some entry is zero
and the others are opposite of equal magnitude; even that
would already require the remaining real and imaginary
terms each to vanish, which is impossible with exactly one
of each sign. Equivalently no nonzero mixed-sign \(d\)
of length three can produce such a signed sum. The
converse from \(\Delta=0\) follows by taking square roots
in characteristic zero or over the algebraic closure.
Thus every exact nonproportional pair fails the field test
for only \(L\) possible primes. Average over the independent
small bank with external weights \(m_i^2\) and normalized
source-pair weight \(1/m_i^2\), including the finite union
of orientations before any \(q\) is known. This costs
\(L(T/p)q^{-1}\) at typical \(p,q\) by the same Markov
typicality used in the [three-source receiver](../checkpoints/original-triple-source-menus.md).

The remaining pairs have \(V,V'\) proportional as integer
rows, hence their mod-\(q\) first-three projections are
proportional. Remove source owners with a zero coordinate
modulo \(q\); the two-coordinate cap bounds this error by
\(O(q^{-1+\eta})\) regardless of the true large modulus.
For fixed \(P\), the proportional three-coordinate target
prefix then ranges over at most \(q-1\) possibilities,
and \(\sum g(P_j')=z\) leaves at most three fourth
coordinates for each prefix. The atom cap gives a
conditional probability \(O(q^{-1+\eta})\).
Thus all failed source pairs have weighted mass
\(O(L(T/p)q^{-1+\eta})\). The source-pair orientations
may depend on the disclosed residue and on the menu
entry, since the external averaging covers the entire
bounded list.

## Transfer of the incidence square

For each true target \(Q\) let \(B_i(Q)\) be the
\(\mu_i\)-mass of sources with at least one allowed menu
hit, at \(r=Q_4\bmod q\). Expand \(B_i(Q)^2\) by two
independent actual sources. For a good source pair and
fixed \(r\) there are at most \(12J^2\) target residues
of any orientation (a bounded factor) and mass at most
\(O(J^2 q^{-2+\eta})\). Summing across the \(q\) possible
values of \(r\), the intersection has mass at most
\(O(J^2 q^{-1+\eta})\). Failed pairs have target mass at
most one, with their independent paid source mass.
Therefore
\[
 \sum_i m_i^2\int B_i(Q)^2\,d\mu_i(Q)
                         \ll L(T/p)J^2q^{-1+\eta}.
\]
Apply Cauchy--Schwarz using total target weight
\(\sum_i m_i^2\le LT/p\), then restore the absolute
deletions, to prove (2). This preserves the same native
prime and true signed stock when the count on the left
is additionally bounded in absolute value by its
original \(O(L)\) weight. It does not place any new
constraint on the unfiltered center or force a menu hit.
