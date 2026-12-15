# Repeated physical cofactor fibres: a direct below-target count

2026-12-15 UTC · **Proved subslice. The single-completion
stock and the requested energy bound remain open.**

Write \(T\) for the original height, \(y=(\log T)^{3/2}\),
and \(x_1+x_2=x_3+x_4\) for a true ordered equality in one
positive dyad. Divide its actual common gcd \(g\), put
\(Y=T/g\), and label each resulting actual root
\(x_i/g=q_i u_i\) by a smooth divisor
\(q_i\in[D,yD]\), \(D=Y^\beta\). One can choose these
deterministically by prime-factor prefixes. A repeated
fibre means that the **same four** \(q_i\)'s admit at least
two distinct positive primitive, genuine smooth \(u\)
vectors, with all four resulting physical products in the
stated dyad and obeying the equality. The other vector
need not be the result of a deterministic divisor choice.
We count the original repeated-fibre words, not modular
aliases or words with a common nonprimitive dilation.

For every fixed \(\beta>15/16\) the total after restoration
of \(g\) is
\[
 \ll T^{\,2/3+4(1-\beta)/3+o(1)}.
\]
Thus this entire sector is strictly below \(3/4\).
The result uses the literal sixth Plücker minor; bounding
the other two coordinates independently by the two pivot
minors gives a weaker result.

## 1. Why repetition determines a plane

Put \(H=Y/D\). All actual cofactors lie in
\([H/(2y),H]\) and the signed normal is
\(q=(q_1,q_2,-q_3,-q_4)\). Both \(q\) and every admissible
\(u\) are primitive, since a common factor in either
would divide the physical primitive word in all slots.
If three genuine \(u\)'s were independent, their
nonzero integral exterior normal would be an integer
multiple of primitive \(q\). But its coordinates are
\(O(H^3)<D\), as \(\beta>3/4\). Thus the fibre spans
rank at most two. Distinct positive primitive vectors
cannot be proportional. Every repeated fibre therefore
lies in a unique rational two-plane \(V\).
The cofactor sign convention stays positive; the two
negative signs belong only to the normal.

For a plane \(V\), let its saturated primitive Plücker
vector have maximum absolute minor \(B\). Projection of
the lattice \(V^\perp\cap\mathbb Z^4\) onto the two
coordinates complementary to a maximizing minor
is injective with lattice index \(B\). Indeed, the
primitive Plücker vector of the saturated orthogonal
lattice is the coordinate-wise complementary signed
vector; the image index is the determinant of the
projected integral basis. Both primitive assertions
also follow immediately by extending a saturated
integer lattice basis to a unimodular ambient basis.
A two-dimensional integer lattice of index \(B\) has
triangular coordinate steps \(m_1m_2=B\). As
\(B\ll H^2\ll D\), the two true progression caps bound
the number of smooth signed normals on \(V^\perp\) by
\(Y^{o(1)}D^{2/3}B^{-1/3}\). Signs may simply reflect the
two corresponding coordinate intervals.
The progression cap used here and below is the
[consecutive-index version](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).

## 2. Count the true independent pairs that specify each plane

For two true primitive independent cofactor vectors \(u,v\),
choose a pivot \((i,j)\) maximizing
\(L=|u_i v_j-u_j v_i|>0\). Let \(d\) be the gcd of all six
minors, so \(B=L/d\). Freeze \(u,v_i,v_j\) and \(d\), the
latter being a divisor of the fixed nonzero \(L\) with
only \(Y^{o(1)}\) options. Put \(G=(u_i,u_j)\),
\(g'=(d,u_i,u_j)\), and \(P=d/g'\).
The congruences for the minors in which one coordinate
is a pivot require each remaining \(v_k\) to belong
to a single residue class modulo \(P\), if solvable.
Indeed, the difference of two candidates is annihilated
by both \(u_i,u_j\) modulo \(d\).
Also \(|u_i v_k-u_k v_i|\le L\) constrains each
to a real interval of length \(O(yL/H)\). If \(v_k=r_k+
Pz_k\), its \(z_k\) interval therefore has length
\(O(yB g'/H)\).

There is still the **sixth actual minor**, between the
two nonpivot coordinates \(k,l\). If its constants are
compatible after dividing by \(P\), it says
\[
       u_k z_l-u_l z_k\equiv c\pmod {g'}.
\]
Since \(u\) is primitive, \((g',u_k,u_l)=1\), so this
rank-two affine lattice has index \(g'\), regardless of
pairwise cofactor gcds. With triangular steps
\(m_1m_2=g'\), the true smooth progression cap on
\(v_k,v_l\) costs
\[
 Y^{o(1)}
 \left(1+\frac{B g'}H+\frac{B^2 g'}{H^2}\right)^{1/3}.
\]
The polylogarithmic \(y\) is absorbed in the subpower
factor. The cap holds even when the available index
interval is shorter than one progression step, by
retaining the constant 1 in each coordinate.

In a dyadic \(G\)-bin the number of \(u\)'s is
\(\ll Y^{o(1)} H^{4/3}G^{-1/3}\): enumerate the true
smooth common divisor, its two shorter smooth multiples,
and the other two independent coordinates. The raw
\((v_i,v_j)\) bank costs \(Y^{o(1)}H^{2/3}\).
Since \(g'\le G\), after summing dyadic bins the genuine
ordered independent-pair inventory at \(B\) is at most
\[
       Y^{o(1)}H^2\max(1,(B/H)^{2/3}).
\]
For a fixed plane containing \(r\ge2\) allowable
primitive cofactors its \(r(r-1)\) ordered independent
pairs cover the required factor \(r\); each independent
pair specifies just one plane. We may count all such
cofactors in the stipulated height box before enforcing
the exact product dyad. Multiplying by the bound for
actual normals and using \(1\le B\ll H^2\), the
total over all repeated planes is therefore
\[
       \ll Y^{o(1)}D^{2/3}H^2
          =Y^{\,2/3+4(1-\beta)/3+o(1)}.
\]
This count does not rely on a polynomially rich fibre.

For \(Y\ge T^c\) with \(c>0\) fixed, all short smooth
counts are uniform in the original frozen cutoff,
by the Rankin bounds at exponent \(1/3\) with
\(T^{o(1)}\) losses. Summing the last upper over true
smooth \(g\) costs a subpower factor because the height
exponent is \(>1/3\). For example \(Y<T^{1/4}\) is
already paid by the trivial primitive cube and
summing the actual smooth \(g>T^{3/4}\), at
\(T^{1/2+o(1)}\). Evenness is not needed for an upper.

## 3. What is still missing

The determinant argument cannot force the repeats by
choosing unequal marker sizes. If \(q_i\) has scale \(D_i\)
and \(u_i\) scale \(H_i\simeq Y/D_i\), the sufficient
magnitude comparison in any coordinate is
\(D_i\gg\prod_{j\ne i} H_j\), equivalently
\(\prod_i D_i\gg Y^3\). The independent actual marker
table at such scales can have \((\prod_i D_i)^{1/3+o(1)}
\ge Y^{1-o(1)}\) entries. Near-\(Y^{3/4}\) energy does
not force a repeated projection by counting that table.
The same warning applies to whichever sign arm has the
largest mark. The next needed supply is an actual
non-singleton fraction at such scales, or a genuine
new bound on the support of the single-completion
marked words, not a stronger estimate on repeated cells.

The exact finite regression checks sixth-minor
congruences and projected annihilator indices, plus
true repeated and singleton physical marked fixtures after
exact common power-of-two dilation into the original cutoff.
[Exact research CI](https://github.com/Su-long-ai/math/actions/runs/49623132633/job/152823584773)
passed 279 physical independent pairs, 176 tests in which the
sixth minor excludes a candidate left by the five others, and
64 exact projected lattice indices. The fixed-cutoff fixtures
have respectively two and one literal primitive completions.
This does not verify the analytic exponent.
