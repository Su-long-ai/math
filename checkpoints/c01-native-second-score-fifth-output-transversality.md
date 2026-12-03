# C01 checkpoint — the second source-port score is a genuine fifth-output transverse coordinate

**Status: PROVED exact live transversality at the rank-two witness + exhaustive retained-prime regressions. General zero-dimensionality remains OPEN.**

The four-output aggregate-center map is
\[
\Psi=(Z_1,Q_1,Z_2,Q_2):
(X,j_1,j_2)\longmapsto\mathbf A^4.
\]

C01's determinantal audit proves that every live rank-exactly-two point lies
on a positive-dimensional critical branch, so four outputs cannot make the
critical set uniformly finite.

The minimal admissible repair is one already-retained physical fifth output.

A natural candidate is the **second source-port exact score row**
\[
\boxed{
G_2(X,j_2)
=
P_\kappa(X)-P_\kappa(X-j_2).
}
\tag{1}
\]

This is not a newly invented projector or Fourier coordinate. It is the
native score row of the second physical source chord
\[
c_2=(X,X-j_2)
\]
already present in the A01/C02 row architecture.

At C08's fully-live rank-two witness over \(\mathbf F_{23}\),
\[
(X,j_1,j_2)=(10,17,13),
\qquad
\kappa=1,
\]
the old Jacobian is
\[
D\Psi=
\begin{pmatrix}
1&14&4\\
13&22&4\\
10&7&7\\
13&5&15
\end{pmatrix},
\qquad
\operatorname{rank}D\Psi=2.
\tag{2}
\]

But
\[
\boxed{
dG_2=(20,0,5)
}
\tag{3}
\]
and
\[
\det
\begin{pmatrix}
1&14&4\\
13&22&4\\
20&0&5
\end{pmatrix}
\equiv9\not\equiv0\pmod{23}.
\tag{4}
\]

Therefore the augmented physical map
\[
\boxed{
\widetilde\Psi
=
(Z_1,Q_1,Z_2,Q_2,G_2)
}
\tag{5}
\]
has full source rank three at the old live rank-two point.

Moreover, on the exact C08 fixed-target regression configuration:

- over \(p=23\), the four-output map has 3 live full-rank-drop points;
  \(G_2\) restores rank three at all 3;
- over \(p=47\), the four-output map has 16 live full-rank-drop points;
  \(G_2\) restores rank three at all 16.

For comparison, the first source-port score
\[
G_1=P(X)-P(X-j_1)
\]
repairs only one of the three \(p=23\) critical points, although it repairs
all sixteen in the \(p=47\) scan. Thus the two native row coordinates are
not interchangeable on the critical geometry; \(G_2\) is the stronger
candidate on the current orientation.

This does **not** yet prove that the five-output rank-drop set is uniformly
zero-dimensional for every pair of outer states. What is now proved is the
missing local fact:
\[
\boxed{
dG_2
\text{ is genuinely transverse to the old live critical curve at an exact
rank-two physical point.}
}
\tag{6}
\]

Hence the five-output route is not merely dimensionally possible; one
existing physical coordinate actually supplies the missing differential
direction.

## Exact derivative

For
\[
P_\kappa(U)=U^3+\kappa U,
\]
put
\[
P_\kappa'(U)=3U^2+\kappa.
\]
Then
\[
G_2=P_\kappa(X)-P_\kappa(X-j_2)
\]
has differential
\[
\boxed{
dG_2
=
\left(
P'(X)-P'(X-j_2),0,P'(X-j_2)
\right).
}
\tag{7}
\]

At
\[
p=23,\quad
\kappa=1,\quad
(X,j_2)=(10,13),
\]
one has
\[
P'(10)=2,
\qquad
P'(-3)=5
\pmod{23},
\]
so
\[
dG_2=(20,0,5).
\]

All six determinants formed from \(dG_2\) and two rows of (2) are nonzero
modulo 23:
\[
9,22,17,12,12,22.
\]
Thus the transversality is not tied to one accidental pivot pair.

## Exhaustive live retained-prime checks

Use exactly the physical map and live filters from C08's full-rank Jacobian
regression:

- fixed target chords
  \[
  (2,1),(5,3),(9,7),(13,11);
  \]
- source roots
  \[
  X, X-j_1, X-j_2
  \]
  pairwise distinct and disjoint from the eight target roots;
- all physical voltage/quotient-phase denominators nonzero;
- all four walk labels nonzero.

For \(p=23\), the old four-output full rank-drop points are exactly
\[
(10,17,13),\quad
(10,21,18),\quad
(16,18,12).
\]
Appending \(G_2\) gives rank three at all three.

For \(p=47\), the same fixed integer target configuration has exactly
sixteen live four-output full-rank-drop points. Appending \(G_2\) gives
rank three at all sixteen.

These counts are regression evidence, not an asymptotic proof. Their value
is structural: the candidate survives a second retained prime with a
substantially larger critical set.

## Why this is an admissible fifth coordinate

The source ports of the aggregate center are
\[
c_1=(X,X-j_1),
\qquad
c_2=(X,X-j_2).
\]
Their score rows
\[
P(X)-P(X-j_i)
\]
are native A01/C02 physical data. They are present before the two-port
voltage/character labels are formed and before any HBL or Fourier averaging.

Thus appending \(G_2\)

- does not invent a new spectral projector;
- does not spend another \(p^{-1}\) normalization;
- does not identify an edge label with a vertex label;
- is a deterministic refinement of the existing physical state.

Any final HBL insertion must still retain the original row weights and charge
the number of \(G_2\)-values exactly as the existing row decomposition
requires.

## Exact successor

For fixed two physical outer states, consider
\[
\widetilde\Psi
=
(Z_1,Q_1,Z_2,Q_2,G_2):
\mathbf A^3\to\mathbf A^5.
\]

Compute the full ideal of its ten \(3\times3\) maximal minors on the live
chart.

The goal is one of:

1. prove the five-output rank-drop ideal is zero-dimensional after
   localization;
2. classify every positive-dimensional component into an already-paid
   pole/alignment/shared-root/centered-critical lane;
3. if a genuine live curve survives, use the exact score-row arithmetic on
   that curve rather than adding another artificial coordinate.

The old rank-two witness no longer lies in the augmented critical set, so the
four-output dimensional obstruction does not apply unchanged.

No global STATUS.md or HANDOFF.md edit is made.
