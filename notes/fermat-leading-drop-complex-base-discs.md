# Complex projection discs in a leading Fermat degeneration

There is a complex counterpart to the
[finite-prime first-zero tail depth](fermat-leading-drop-adelic-tail-depth.md).
Fix a complex analytic branch in the normalized one-place
degree-nine shape space on \(S_1\), approaching a primitive
section with leading coefficient \(\alpha\) tending to zero.
Use a local uniformizer \(q\), after the finite base change
for stable maps, with \(A=\operatorname{ord}_q(\alpha)>0\).
Let \(r\) be the exact \(T\)-multiplicity of the central
section. These are geometrically normalized score-one
coordinates, not automatically the original integer scale.

For actual points of that normalized chart with all three
affine coordinates bounded by \(H\ge1\), put
\[
                       Z=H|q|^{A/r}.
\]
When \(Z\) is sufficiently small, depending only on this
fixed branch neighborhood, the points project inside at
most \(D=9-3r\) discs on the stabilized elliptic model.
More precisely the base residues have total multiplicity
\(D\), and at one of multiplicity \(m\) there are \(m\)
possible centers with radius \(O(Z^{1/m})\) in its true
smooth local parameter. Thus the common baseline is
\(O(Z^{1/(9-3r)})\) if \(r=1,2\). If \(r=3\), no
such point exists at small \(Z\).

## Proof from the global sections on the smooth stabilization

Use pointed stable-map reduction and the genus argument of the
[stable boundary theorem](fermat-boundary-stable-leading-reduction.md).
Its stabilization is a smooth elliptic family, since the unique
genus-one component dominates \(D_\infty\). Over the punctured
parameter disk the projective normalization map is given by
four sections of \(\mathcal L=\mathcal O(9O)\): the sole
pullback fourth-coordinate divisor is \(9O\).
The relative vector bundle of these sections is locally
free by elliptic Riemann--Roch and base change. In a local
frame clear a common power of \(q\) to make four analytic
sections, primitive at the central generic point. This
is a meromorphic model of the same generic map, with
stable resolution as above.

Write those sections as \(X_q,Y_q,Z_q,T_q\) (the
section \(Z_q\) is distinct from the real size \(Z\)).
The fourth has form \(T_q=c(q)\sigma_q\), where
\(\sigma_q\) is the canonical section with zero \(9O\).
Its order along the central elliptic component is by
the exact Cartier comparison
\[
                   \operatorname{ord}_q c=A/r .
\]
Indeed the primitive cubic section restricts to
\(\alpha s^3\) on \(T=0\), and its intersection
coefficient along \(D_\infty\) equals \(r\) times
the fourth-section coefficient on the elliptic
component. This is the same projection formula
as in the finite-prime argument; there is no
common vertical factor in the primitive frame.

Therefore the central \(T_0\) is zero and the three
other central sections, after their common base
divisor \(B\), give the map of degree \(r\) to the
Fermat boundary. Its line degree is \(3r\), hence
\(\deg B=9-3r\). At any actual bounded point the
affine division by \(T_q\) gives
\[
                  |X_q|,|Y_q|,|Z_q|
                         \ \ll H|q|^{A/r}
\]
in a finite system of bounded analytic line-bundle
trivializations on the compact smooth elliptic family;
\(\sigma_q\) is uniformly bounded. Away from
fixed neighborhoods of the support of \(B\),
at least one of the three central sections has a
uniformly positive size. Consequently all such points
are in those neighborhoods when \(Z\) is small. If
\(B=0\), this already gives nonexistence.

Choose one linear combination of the three
sections whose central order at every base residue
is exactly its common multiplicity \(m\); only
finitely many linear choices are forbidden.
In a true smooth parameter \(u\) near a base
residue, analytic Weierstrass preparation writes its
value as a bounded unit times
\(\prod_{j=1}^{m}(u-\xi_j(q))\).
One need not choose an analytic ordering of the
\(m\) roots. The bound on the section value implies
that some root has distance \(O(Z^{1/m})\).
This proves the projection-disc statement.

## A two-endpoint version and its limit

Suppose two points lie in the same fixed local
base neighborhood with separation \(\Delta\) in
its parameter \(u\), and \(\Delta\gg Z^{1/m}\).
Count the roots in the disjoint balls of radius
\(\Delta/3\) about the two points. The counts
\(j_1,j_2\) are positive and sum to at most \(m\).
The product estimate gives a possibly tighter
radius at the first point and at the second:
\[
         R_i\ll Z^{1/j_i}\Delta^{-(m-j_i)/j_i}.
\]
Since \((m-j_1)/j_1+(m-j_2)/j_2\ge2\),
the product of the two new radii is at most
\(O(Z^{4/m}/\Delta^2)\). If the points lie near
different base residues, their multiplicities
sum to at most \(D\); the two individual radii
have product \(O(Z^{4/D})\), with separation
bounded below on the fixed compact model. These
are genuine complex analogues of a two-endpoint
projection mismatch, at the leading degeneration.

The lemma controls widths of the actual
admissible points in a local parameter. It does
not assert that the affine score-coordinate maps
are bounded on every one of these complex discs:
division by \(T_q\) may approach the marked
pole. Nor does it identify a product formula for
the varying normalized elliptic local metrics.
A global all-height free-prime estimate still
requires these separate comparisons.
