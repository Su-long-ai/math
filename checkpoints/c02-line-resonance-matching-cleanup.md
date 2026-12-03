# C02 checkpoint 11 — the three exact-line resonances are fixed-gap matchings

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED structural cleanup of checkpoint 10's homogeneous branch.

Checkpoint 10 leaves, for one fixed B01 exact line
\[
L=(p,t,k,m,U),
\]
at most three ordinary defects \(h\) where the binary quadratic norm becomes
homogeneous and may carry linear physical mass.

Those exceptional fibres are not cycle-rich: each is a fixed graph-gap
matching in the native A05 bipartite graph.

## 1. Fixed line + fixed defect fixes the graph gap

Use the native orientation
\[
e=(D,C,A,B),
\qquad
r=C-D,\qquad
j=A-B,\qquad
h=j-r.
\]
The exact line equation is
\[
kj-mr=pU.
\]
For \(k\ne m\),
\[
\boxed{
r=\frac{pU-kh}{k-m},
\qquad
j=\frac{pU-mh}{k-m}.
}
\tag{1}
\]
Thus for fixed \((p,k,m,U,h)\), the A05 graph gap \(r=C-D\) is one exact
integer.

## 2. The simple graph support is a matching

A05's role-separated graph has \(D\)-roots on one side and \(C\)-roots on
the other.  On the fixed gap \(r\),
\[
C=D+r.
\tag{2}
\]
For each left vertex \(D\) there is at most one possible right vertex
\(C\), and conversely for each \(C\) there is at most one \(D=C-r\).

Therefore, after the standard passage to the simple physical graph,
\[
\boxed{
\{e:L(e)=L,\ h(e)=h\}
\text{ is a matching.}
}
\tag{3}
\]

This statement does not require the binary norm to be nonzero.  In
particular it applies to the homogeneous resonance fibres where physical
record multiplicity on one algebraic line may be linear.

Multiple four-root records can project to the same graph edge before the
simple-graph selection; (3) is a statement about the physical A05 graph
support used by the cycle/theta extraction, not an assertion that the raw
record multiplicity is one.

## 3. A fixed line has at most three resonant matching colours

Checkpoint 10 defines the resonance polynomial
\[
\mathcal R_L(h)
\]
and proves
\[
|\{h:\mathcal R_L(h)=0\}|\le3.
\]
Hence the entire homogeneous branch of one exact line is a union of at most
three fixed-gap matchings:
\[
\boxed{
\mathcal G_L^{\rm res}
=
M_{r_1}\cup M_{r_2}\cup M_{r_3},
}
\tag{4}
\]
with absent terms omitted.

This is the precise structural form of the exceptional branch.

## 4. Consequence on the A05 rainbow carriers

The A05 fully-rainbow cycle and common-boundary theta constructions retain
the ordinary defect \(h\) as a rainbow conflict colour.

Therefore one such carrier uses each exact \(h\) at most once.  For one
prescribed line label \(L\), only the at-most-three values in its resonance
menu can be homogeneous.  Consequently
\[
\boxed{
\#\{\text{resonant edges of line }L
\text{ on one }h\text{-rainbow carrier}\}
\le3.
}
\tag{5}
\]

Thus a line label that occurs many times on a fully-rainbow cycle/theta is
forced, except for three edges, into checkpoint 10's nonzero-norm regime
where each prescribed defect has only \(M^{o(1)}\) physical lifts.

This is exactly compatible with the A08/B08 controls: a single fixed-gap
matching can have linear size while containing no cycle by itself.

## 5. What is and is not paid

**Proved**
- the only large fixed-\((L,h)\) fibres are among three explicit defects;
- every such fibre is a fixed graph-gap matching;
- on an \(h\)-rainbow A05 carrier, one line label contributes at most three
  resonant edges.

**Not proved**
- the union over many different line labels is small;
- a mixed cycle cannot use resonant edges from many different lines;
- the scalar eighth is closed.

The live obstruction is therefore a **many-line** phenomenon, not repeated
use of one homogeneous exact-line component.

## 6. Successor

Combine the many-line conclusion with B01's phase-or-lift dichotomy.

For every line label appearing more than \(O(1)\) times on a rainbow
carrier, discard its at-most-three resonant edges and retain the
nonresonant edges.  Checkpoint 10 then gives defect-thin physical fibres.
The remaining task is to charge the resulting many line labels into either

1. many cofactor phases, kept as a genuine Hilbert/Fourier coordinate with
   the score-row constraints still present; or
2. many exact first lifts \(U\), kept as an integer frequency.

Do not attempt to gain from one fixed resonant line: its linear matching
scale is real and already understood.
