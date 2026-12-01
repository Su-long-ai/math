# A03 — all affine pinned-tracking models are O(1) inside one genuine score row

Status: **PROVED, with an explicit negative-control tracker outside the row constraint.**

Checkpoint 36 classified the nondegenerate directions of two affine pinned
stars whose carry and normalized pinned resultant track simultaneously.
The same-direction symmetry is genuinely realizable algebraically, so it
cannot be eliminated from the two labels alone.

However A05's actual pinned fan has one crucial extra input:

> every moving partner chord lies in the SAME nonzero genuine first-prime
> score row.

That score-row provenance kills every affine model at once.

A nonconstant affine line in the chord plane meets one retained smooth score
cubic in at most three points. Therefore a polynomial-size A05 fixed-row fan
is necessarily genuinely nonlinear in its chord geometry.

## 1. Score-row cubic

For a good first prime p and nonzero row color g, the chord residues satisfy

\[
C_g:
P(z)-P(w)=g
\quad\text{in }\mathbf F_p.
\tag{1}
\]

The retained A01/A03 package removes singular score rows. Thus C_g is a
smooth plane cubic.

A smooth plane cubic is irreducible: a reducible plane cubic has distinct
positive-degree components, and two projective components intersect over the
algebraic closure, creating a singular point.

Hence C_g has no line component.

## 2. Any affine partner lane contributes at most three chords

Take any nonconstant affine chord motion

\[
(z,w)
=
(z_0+a r,\ w_0+b r),
\qquad
(a,b)\ne(0,0).
\tag{2}
\]

Substitute it into the score-row equation:

\[
F(r)
=
P(z_0+a r)-P(w_0+b r)-g.
\tag{3}
\]

This is a polynomial of degree at most three in r.

If F were identically zero, the affine line (2) would be contained in C_g,
contradicting irreducibility / absence of a line component.

Therefore F is nonzero and has at most three roots over the algebraic closure:

\[
\boxed{
\#\{r\in\mathbf F_p:(z(r),w(r))\in C_g\}
\le3.
}
\tag{4}
\]

On the cleaned physical root core, one residue pair has at most one actual
chord lift. Hence the same bound holds for actual partner chords on one
affine lane.

This includes all checkpoint-36 sectors:

- a=0: one endpoint fixed;
- b=0: one endpoint fixed;
- a=b: fixed-gap translation lane;
- genuinely cubic a b(a-b)!=0;
- same-direction or swapped/reversed tracking between two stars.

None can contain a polynomial-size subset of A05's fixed-row fan.

## 3. Explicit algebraic tracker showing the row condition is essential

The two-label obstruction from checkpoint 36 is real outside one score row.

For the pure cube P_0(X)=X^3, define two fixed anchors

\[
C_1=(-3,5),
\qquad
C_2=(1,3),
\]

and moving partner chords

\[
c_1(r)=(r,\,7+2r),
\]
\[
c_2(r)=(8+r,\,9+2r).
\]

The exact carries are IDENTICAL:

\[
\omega(C_1)-\omega(c_1(r))
=
\omega(C_2)-\omega(c_2(r))
=
7r^3+84r^2+294r+191.
\tag{5}
\]

The normalized pinned resultants are also IDENTICAL:

\[
\rho_1(r)
=
(-3-r)(2+2r)(7+r),
\]
\[
\rho_2(r)
=
(1-(8+r))(6+2r)(1+r),
\]

and both simplify to

\[
\boxed{
\rho_1(r)=\rho_2(r)
=
-2(r+1)(r+3)(r+7).
}
\tag{6}
\]

The raw anchor gaps are -8 and -2, so the raw resultants even satisfy the
fixed ratio

\[
R_1(r)=4R_2(r).
\tag{7}
\]

Thus carry + normalized-resultant tracking alone does NOT rule out parallel
affine stars.

To make all roots positive with one fixed integral cubic, choose

\[
P(X)=(X-100)^3
\]

and add 100 to every displayed root.  For r>=10 the eight roots are positive
and distinct, while (5)--(7) are unchanged because P(X+100)=X^3 and
resultants are translation-invariant.

The moving partner score on either star is a genuine nonconstant cubic in r,
so for any fixed nonzero score row modulo a good large prime, each affine
lane contributes at most three parameters by (4).

This fixture is therefore a negative control for LABEL-ONLY rigidity, not a
counterexample to the genuine pinned-row theorem.

## 4. Consequence for A05

A05's pinned fan has

\[
L\ge n^{\delta/2-o(1)}
\]

partner chords in one fixed nonzero score row.

By (4), no affine lane can contain more than three of them.

Consequently covering even a fixed positive proportion of the fan requires

\[
\boxed{
n^{\delta/2-o(1)}
}
\]

distinct affine chord directions / lanes.

In particular, the cross-carry high-reuse obstruction cannot reduce to one
or finitely many affine stars, including the exact parallel tracker (5)--(7).

## 5. Strategic consequence

Checkpoints 34--35 provide a resultant-broad, pairwise separated central
fan. Checkpoint 37 now shows that any polynomial-size tracking on the
same score row must also be genuinely nonlinear in the partner-chord plane.

The next meaningful reuse theorem should therefore target bounded-degree
NONLINEAR curves on C_g, or show that extensive cross-carry root reuse forces
one such curve.

A further affine coefficient classification would add no value.
