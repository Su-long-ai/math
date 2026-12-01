# Checkpoint: bad fixed levels force dyadically homogeneous separated cycles

**A07 status: PROVED reduction; full target remains OPEN.**

If
\[
M\asymp n^2,\qquad c_\tau\ge n^{1+\delta},
\]
the excess-scale balanced normal form first leaves \(n^{1+\delta-o(1)}\)
records for which all six root gaps are at least
\[
H=n^{\delta-o(1)}.
\]

Dyadically pigeonhole the six labelled root gaps, \(|s|,|r|,|a|,|b|\), and
the labelled root order type.  This costs only \(M^{o(1)}\).

Then apply the existing rooted proper-color thinning in
\[
c,d,h,A,B
\]
and the Janzer cycle extraction.

For every fixed
\[
k>1/\delta,
\]
one obtains
\[
\boxed{
Z^{\rm hom}_{k,\tau}\ge n^{2k\delta-o(1)}
}
\]
genuine \(2k\)-cycles such that:

- all \(6k\) physical roots are distinct;
- \(h,A,B\) are rainbow around the cycle;
- every edge has the same numerical root order type;
- every one of the six role gaps lies in one fixed dyadic interval
  \[
  [G_{ij},2G_{ij}),\qquad G_{ij}\ge n^{\delta-o(1)};
  \]
- \(|s|,|r|,|a|,|b|\) also have common dyadic scales;
- the exact complementary-score transition identities remain valid.

On the stronger no-density-increment branch the lower gap scale upgrades to
\[
G_{ij}\ge m n^{-\xi}.
\]

Main's new carry-cycle no-go is explicitly absorbed: no claim here uses a
carry-only phase.  Any future cycle upper must retain a genuinely mixed
physical observable such as \(A,B\), a mixed resultant/centered square
coordinate, or a cofactor chirp.

Proof:
notes/a07-homogeneous-separated-cycles.md.
