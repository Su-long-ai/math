# A fixed power saving for true gaps with polynomial smooth divisors

2026-12-15 UTC · **New unconditional pair bound at the original
cutoff.** This uses the existing
[fixed-power fourth moment](polylog-friable-energy-bourgain-fixed-power.md)
only as an input against near-cubic saturation. It does not prove
the \(3/4\)-type fourth moment and does not establish random
residue-pair density.

## Statement

Let \(y\le C(\log T)^{3/2}\), \(A\subseteq \mathcal S(T;y)\).
For every fixed \(c>0\) there exists \(\delta_c>0\) such that
uniformly for actual smooth divisor banks at
\(T^c\le Q\le 2T\),
\[
 \sum_{\substack{Q\le q\le yQ\\q\text{ smooth}}}
    \#\{(a,b)\in A^2:a\ne b,\ q\mid(a-b)\}
       \ll_c T^{2/3-\delta_c}.                                    \tag{1}
\]
The same bound holds on a selected subbank or with unit
conditions imposed. Nonunits were not silently omitted.
In particular actual nonzero differences with \(y\)-smooth
part at least \(T^c\) carry at most this many ordered
root pairs. All constants may depend on \(C\).

By greedy truncation it suffices to show (1) at \(Q_0=T^{1/m}\)
for each fixed integer \(m\ge2\). For any \(q\ge Q_0\)
choose a genuine smooth divisor in \([Q_0,yQ_0]\) by
the first prime-factor prefix. For a true nonzero gap
each resulting pair can be counted by at most \(T^{o(1)}\)
original \(q\)'s, bounded by its divisor count.
Choose \(m\) with \(1/m\le c\), absorbing that subpower
by reducing \(\delta_c\). It is enough to work at sufficiently
large \(T\) and a fixed cutoff multiple, just as in the
existing uniform fixed-power energy proof.

## Heavy actual residue classes and almost-coprime labels

Write \(B=T^{1/(3m)}\) and \(M=T^{(1-1/m)/3}\).
There are at most \(BT^{o(1)}\) genuine labels \(q\) at
height \(Q_0\), and each residue contains at most
\(MT^{o(1)}\) true roots by the uniform
[arithmetic-progression cap](polylog-friable-energy-primitive-envelope.md#1-two-basic-controls-proved).
Suppose the left side of (1) were at least \(T^{2/3-\epsilon}\).
For each \(q\), let \(S_q\) consist of the real roots at residues
with at least \(MT^{-3\epsilon}\) representatives.
The discarded ordered-pair cost is \(T^{2/3-3\epsilon+o(1)}\).
The root-label incidence count therefore is at least
\[
      \sum_q |S_q|\ge T^{1/3}B\,T^{-\epsilon-o(1)},\qquad
      |S_q\bmod q|\le B\,T^{3\epsilon+o(1)} .
\]
Put \(s=m+1\). Convexity on the incidence degrees of each
actual root gives
\[
 \sum_{q_1,\ldots,q_s}\big|\bigcap_i S_{q_i}\big|
       \ge T^{1/3} B^s T^{-s\epsilon-o(1)} .
\]
The tuples with some \((q_i,q_j)>T^\zeta\) have contribution
at most \(T^{1/3}B^s T^{-\zeta/3+o(1)}\). Indeed for one
fixed \(q_i\), enumerate its subpower-many large divisors
\(d\) and count the smooth multiples \(q_j=d k\), at most
\(B T^{-\zeta/3+o(1)}\) total. Choose \(\zeta=10s\epsilon\).
Thus a good tuple has at least \(T^{1/3-O_m(\epsilon)-o(1)}\)
common true roots.

Retain each prime power only in a lane where its exponent
is largest. The removed part of each \(q_i\) divides the
product of its pair gcds, so the new genuine \(q_i'\)
are pairwise coprime and
\(q_i'=T^{1/m+O_m(\epsilon)+o(1)}\).
Every small projection remains small after reduction modulo
its divisor \(q_i'\). No modular root is substituted back
for an actual integer in this step.

## Literal CRT grid and a common retained low-doubling subgraph

For the first \(m\) labels put \(D=\prod_{i\le m}q_i'\).
The CRT reconstruction of every actual root in the
intersection can be written
\[
      x=\sum_{i=1}^m(D/q_i')u_i-kD,\qquad 0\le u_i<q_i',
\]
where \(u_i\) permutes the residue \(x\bmod q_i'\) by a
unit. Freeze \(k\), and in each coordinate
\(\lfloor u_i/q_{m+1}'\rfloor\), by pigeonholing.
There are \(T^{O_m(\epsilon)+o(1)}\) such choices, so the
remaining set of true roots has \(T^{1/3-O_m(\epsilon)-o(1)}\)
elements. Their address vectors are distinct.
Every coordinate \(U_i\) has size \(B T^{O_m(\epsilon)+o(1)}\)
as an upper bound and now lies in one interval of length
\(q_{m+1}'\). Along the actual address hypergraph, the last
projection says that the restricted modular sum of all
\(m\) unit-scaled coefficients lies in at most
\(B T^{O_m(\epsilon)+o(1)}\) classes.

The coordinate restrictions can be made **with their same
actual graph**. For a given axis \(i\), prune vertices of
that axis below half its average degree, keeping half the
edges. Freeze all coordinates except \(i\) and one other
axis \(j\) in a fiber with at least
\(B^2 T^{-O_m(\epsilon)-o(1)}\) actual pairs, by averaging
over at most \(B^{m-2}T^{O_m(\epsilon)+o(1)}\) addresses.
Its restricted \(i,j\) sums have at most
\(B T^{O_m(\epsilon)+o(1)}\) residues.
The coordinate maps in this fiber are injective modulo
\(q_{m+1}'\) because of the frozen intervals. Cauchy on sums
gives mixed additive energy
\(\ge B^3T^{-O_m(\epsilon)-o(1)}\). Mixed energy is at most
the geometric mean of the two ordinary energies, and the
other axis has energy at most
\(B^3T^{O_m(\epsilon)+o(1)}\).
The active axis \(i\) therefore has near-cubic energy.
The polynomial
[Balog–Szemerédi–Gowers theorem](https://link.springer.com/article/10.1007/s00493-024-00092-5)
in the cyclic additive group gives a subset \(U_i'\) of
size \(B T^{-O_m(\epsilon)-o(1)}\) with sumset at most
\(B T^{O_m(\epsilon)+o(1)}\). One may use its difference-set
version and the ordinary sum-difference inequality.
Multiplying back by the unit does not change these bounds.
The chosen vertices were all active in the pruned graph,
so restricting to \(U_i'\) retains at least
\(B^m T^{-O_m(\epsilon)-o(1)}\) **genuine** edges, by their
minimum degree. Iterate over all axes, preserving earlier
sumset upper bounds as their vertex sets shrink.

Finally the integer sumset in each coordinate is at most
twice its modular size, because the coordinate stayed in
one interval of length \(q_{m+1}'\). Thus the real reconstructed
subset \(A_1\subseteq A\) satisfies
\[
 |A_1|\ge T^{1/3-O_m(\epsilon)-o(1)},\qquad
 |A_1+A_1|\le \prod_i |U_i'+U_i'|
              \le T^{1/3+O_m(\epsilon)+o(1)} .
\]
By Cauchy its genuine integer energy is
\(\ge T^{1-O_m(\epsilon)-o(1)}\), a contradiction to the
known \(T^{1-\eta}\) bound for sufficiently small fixed
\(\epsilon\) depending on \(m\) and \(\eta\).
This proves (1). The saved exponent is fixed, not the
\(Q^{-2/3}\) random-density estimate; the latter is not
inferred from this inverse argument.
