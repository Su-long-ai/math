# Stationary cross-level pairs project to derived eight-root pairs with subpower fibre

**Branch:** \`research/five-root-multiprime-raw-supplier\`  
**Status:** proves the projection interface needed after stationary same-root cancellation.  Forgetting the two common stationary roots \(z_A,z_B\), the two exact levels, and the native labels costs only \(M^{o(1)}\) per derived A/B eight-root pair.  Thus the power amplification in the stationary same-\((z_A,z_B)\) pair count survives projection to the actual source/target four-root blocks.  This is a normalization/provenance result; it does not by itself compare the projected count to the global \(n^5\) target.

## 1. Paired stationary input

Take two distinct exact stationary levels
\[
W_1\ne W_2
\]
with the same actual ordered stationary roots
\[
(z_A,z_B).
\]

Write the four stationary triples as
\[
A_i=(z_A,u_{A_i};v_{A_i}),
\qquad
B_i=(z_B,u_{B_i};v_{B_i}),
\qquad i=1,2,
\]
with
\[
\boxed{
W_i
=
P(z_A)+P(u_{A_i})-P(v_{A_i})
=
P(z_B)+P(u_{B_i})-P(v_{B_i}).
}
\tag{1}
\]

The derived same-scalar blocks are
\[
R_A=(u_{A_1},v_{A_2};\,v_{A_1},u_{A_2}),
\]
\[
R_B=(u_{B_1},v_{B_2};\,v_{B_1},u_{B_2}).
\tag{2}
\]

Suppose the complete eight physical roots in (2) are given, with the finite
role ordering retained.

We show that the forgotten data have only subpower ambiguity.

## 2. The stationary-root score difference is determined by the eight roots

Define the four literal binary score differences
\[
A_i^*
=
P(u_{A_i})-P(v_{A_i}),
\qquad
B_i^*
=
P(u_{B_i})-P(v_{B_i}).
\tag{3}
\]

Equation (1) gives
\[
P(z_A)-P(z_B)
=
B_i^*-A_i^*,
\qquad i=1,2.
\tag{4}
\]

Therefore the derived eight roots determine the exact integer
\[
\boxed{
C_z
=
P(z_A)-P(z_B)
=
B_1^*-A_1^*
=
B_2^*-A_2^*.
}
\tag{5}
\]

The equality of the two right sides is a necessary consistency condition on
a derived pair; it only deletes candidate eight-root tuples.

## 3. The stationary-root difference is nonzero

Every original stationary hexagon has six distinct actual roots.  In
particular
\[
z_A\ne z_B.
\]

The source is restricted to the common one-sign interval on which the fixed
cubic is injective.  Hence
\[
\boxed{
C_z\ne0.
}
\tag{6}
\]

This matters: no zero-score pair fibre is being used to recover the
forgotten stationary roots.

## 4. Recover z_A,z_B by the binary cubic difference theorem

From (5)--(6),
\[
P(z_A)-P(z_B)=C_z\ne0.
\]

For a fixed cubic of polynomial height, the standard binary score-difference
divisor theorem gives
\[
\boxed{
\#\{(z_A,z_B)\in A^2:
P(z_A)-P(z_B)=C_z\}
\le M^{o(1)}.
}
\tag{7}
\]

Thus the two physical roots which disappeared under stationary cancellation
have only subpower preimage multiplicity.

## 5. Recover the exact stationary levels

Once \(z_A\) is chosen, (1) gives
\[
\boxed{
W_i
=
P(z_A)+A_i^*,
\qquad i=1,2.
}
\tag{8}
\]

So the two exact levels are uniquely determined.

The consistency with the B-column is automatic only for genuine preimages;
otherwise it deletes the candidate.

In particular the nonzero derived scalar
\[
W_1-W_2
\]
was already determined by the eight roots and does not create an additional
level label.

## 6. Native prime and colour labels are divisor-attached

For a genuine stationary preimage, the original nonzero physical gaps retain
the true native matchings.

For example, at level \(1\),
\[
q^2\mid u_{A_1}-v_{A_1},
\]
and one of the true p-matches gives a nonzero gap divisible by \(p\).

The prime bands are fixed-power bands.  A nonzero polynomial-height integer
has only \(M^{o(1)}\) eligible prime or prime-square divisors in those
bands.  Hence the derived roots and recovered stationary roots admit only
\[
M^{o(1)}
\]
possible \((p,q)\) labels.

Once \(p,q\) are fixed, the remaining colour coordinates
\[
r,i,j,b',h_A,h_B
\]
are just the actual residue classes of the already recovered roots.
They are determined.

Finite cyclic orientations and port roles cost only an absolute factor.

Therefore:
\[
\boxed{
\#\{\text{stationary paired preimages of one derived eight-root pair}\}
\le M^{o(1)}.
}
\tag{9}
\]

## 7. Consequence for the amplified stationary pair lower

The stationary supplier construction proves, inside each surviving colour,
a power-amplified count of ordered pairs of entries with

- the same actual \((z_A,z_B)\);
- different exact levels.

Equation (9) shows that after mapping every such pair to the derived
same-scalar eight-root pair
\[
(R_B,R_A),
\]
the lower loses only a subpower factor.

So:
\[
\boxed{
\text{stationary pair amplification}
\Longrightarrow
\text{same-power lower on genuine derived eight-root pairs}.
}
\tag{10}
\]

This is exactly the projection order required to combine the positive
stationary source with the local five-root terminals:

- four-distinct A-blocks are paid by q² scalar exactification;
- repeated A-blocks are paid by the repeated-endpoint terminal.

No hidden \(n\)- or \(n^2\)-scale stationary-root fibre remains.

## 8. Remaining normalization question

This note does **not** claim that the absolute number of projected stationary
pairs exceeds the global scalar fifth-scale benchmark.

The stationary source was extracted from a normalized common-depth-two
positive branch and carries its own \(p,q\), colour and cell weights.

The remaining global composition task is to compare the projected
five-root upper with that original weighted lower in the same units.

What is now removed is one possible obstruction to that comparison:
forgetting the exact stationary anchors and levels costs only \(M^{o(1)}\),
not a positive power.
