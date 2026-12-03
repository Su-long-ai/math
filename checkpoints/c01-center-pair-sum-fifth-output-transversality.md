# C01 checkpoint — the center negative pair-sum is a legitimate fifth output and is transverse to the live rank-two witness

**Status: PROVED admissible fifth-coordinate witness / local transversality. Scalar eighth remains OPEN.**

The previous checkpoint proves that the four-output aggregate-center map
\[
\Psi=(Z_1,Q_1,Z_2,Q_2)
\]
cannot have a uniformly zero-dimensional rank-drop locus: at a live rank-two
point, the \(4\times3\) maximal-minor ideal has local codimension at most two.

This note identifies a **genuine already-retained physical fifth output**
which can cut that critical curve without inventing a new projector:

\[
\boxed{
\Gamma=S_-:=y_1+y_2=2X-j_1-j_2.
}
\tag{1}
\]

Here the center source ports are
\[
c_1=(X,y_1)=(X,X-j_1),\qquad
c_2=(X,y_2)=(X,X-j_2).
\]

Thus \(S_-\) is simply the same-sign pair sum of the two negative center
roots. It is a vertex coordinate of the physical center record, equivalently
\[
S_-=\frac{\Sigma_c-h_c}{2}
\]
in C02's natural record coordinates.

Consequently retaining \(S_-\) is a deterministic partition of the center
Hilbert space. It creates **no endpoint-to-edge copy map**, no new Fourier
variable, and no extra projector normalization.

## 1. Differential

As a function of the three source variables,
\[
\Gamma(X,j_1,j_2)=2X-j_1-j_2,
\]
so
\[
\boxed{
d\Gamma=(2,-1,-1).
}
\tag{2}
\]

No fourth center root and no choice of exact-level lift is needed.

## 2. Exact live C08 rank-two witness

Use C08's fully live retained-prime witness
\[
p=23,\qquad \kappa=1,
\]
with the same four target chords and source triple as in the full
determinantal correction.

At
\[
(X,j_1,j_2)=(10,17,13)
\]
the four-output Jacobian is
\[
J=
\begin{pmatrix}
1&14&4\\
13&22&4\\
10&7&7\\
13&5&15
\end{pmatrix}
\pmod{23}.
\tag{3}
\]

All four \(3\times3\) minors of \(J\) vanish, while a \(2\times2\) minor is
nonzero, so \(\operatorname{rank}J=2\).

Append the physical row (2). Then already the minor using
\[
(Z_1,Q_1,\Gamma)
\]
is
\[
\det
\begin{pmatrix}
1&14&4\\
13&22&4\\
2&-1&-1
\end{pmatrix}
\equiv
\boxed{2}
\pmod{23}.
\tag{4}
\]

Therefore
\[
\boxed{
\operatorname{rank}D(Z_1,Q_1,Z_2,Q_2,S_-)=3
}
\tag{5}
\]
at this fully live point.

In fact all six minors obtained from any two of the four old output rows
together with \(dS_-\) are nonzero at this witness:
\[
2,10,14,18,18,10\pmod{23}.
\tag{6}
\]

So the transversality is not tied to one accidental pair of old outputs.

## 3. Meaning

The live rank-two branch through the C08 witness is **not forced** by the
physical source geometry once the already-existing center pair-sum is
retained.

This is exactly the type of augmentation allowed by the P0-A ledger:

- \(S_-\) is attached to one physical center vertex;
- direct-summing in \(S_-\) is a true partition, not an incidence-copy
  embedding;
- it is already present in the C02 natural-coordinate dictionary;
- no character or additive projector is introduced.

Thus the augmented physical map
\[
\boxed{
\widetilde\Psi
=
(Z_1,Q_1,Z_2,Q_2,S_-):
\mathbf A^3\to\mathbf A^5
}
\tag{7}
\]
is a legitimate object for the aggregate-center HBL analysis.

## 4. Why one live witness is not yet a global proof

Equation (5) proves local transversality at one genuine rank-two critical
point. It does **not** prove that every component of the old critical curve
is cut by \(S_-\).

The remaining algebraic target is now precise:

> compute the \(5\times3\) maximal-minor ideal of
> \(\widetilde\Psi\), or equivalently restrict \(dS_-\) to each
> positive-dimensional component of the old four-output critical locus, and
> classify the components on which it remains tangent.

Unlike the \(4\times3\) case, a \(5\times3\) maximal-minor ideal may have
height three:
\[
(5-3+1)(3-3+1)=3.
\]
So zero-dimensional criticality is now dimensionally possible.

## 5. Immediate successor

1. Reuse the existing C08 automatic-differentiation regression and append
   the constant row \((2,-1,-1)\).
2. Scan the full live critical set on retained small primes as a regression,
   not as proof.
3. Algebraically eliminate/factor any surviving augmented rank-drop
   components.
4. If a component survives, test the other already-retained same-sign pair
   sum \(S_+=(\Sigma_c+h_c)/2\) or a C02 exact center potential before
   considering any edge-attached code.

No scalar-eighth closure is claimed and no global STATUS/HANDOFF file is
edited.
