# C03 checkpoint 40 — augmented B03 full-path decoder extends to arbitrary fixed multi-level triples

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exact residue fibre theorem for the live fixed-edge return book. Scalar eighth remains OPEN.

C06 proves that on a clean three-edge path at one common exact level \(t\), fixing

\[
X_1,\ X_2,\ X_4,\ t,\ D_1,Q_1,D_2,Q_2
\]

leaves at most \(108\) residue realizations of the entire physical path.

The current C01/C02 fixed-edge return book is genuinely **multi-level**: its three complementary B04 edges may carry different exact nonzero levels
\[
t_1,t_2,t_3.
\]

The C06 proof does not use equality of these levels. Every occurrence of \(t\) is local to one edge equation. Hence the same argument gives:

\[
\boxed{
X_1,\ X_2,\ X_4,\ t_1,t_2,t_3,\ D_1,Q_1,D_2,Q_2
\Longrightarrow
\le108
\text{ residue paths}.
}
\]

This strengthens C03 checkpoint 36: the four-coordinate turn code plus the graph boundary and middle anchor recovers the **full** multi-level path, including both outer companion roots, with absolute residue multiplicity.

Thus in a fixed-crossed-edge, fixed-voltage return book, no polynomial multiplicity remains inside one augmented code/middle-anchor cell.

## 1. Multi-level path equations

Let
\[
e_i=(X_i,X_{i+1},c_i,d_i),
\qquad i=1,2,3,
\]
be a clean physical path, with arbitrary prescribed nonzero exact levels
\[
\boxed{
P(X_i)-P(X_{i+1})-P(c_i)+P(d_i)=t_i.
}
\tag{1}
\]

No relation such as
\[
t_1=t_2=t_3
\]
or
\[
t_i\in\{\pm t\}
\]
is assumed.

Retain the B03 two-turn code
\[
D_1=P(d_1)-P(c_2),
\qquad
Q_1=P[d_1,c_2],
\]
\[
D_2=P(d_2)-P(c_3),
\qquad
Q_2=P[d_2,c_3].
\tag{2}
\]

Work on the p-unit turn chart
\[
p\nmid D_i(d_i-c_{i+1}),
\qquad Q_i\ne0.
\]

## 2. The two turns are decoded independently of the edge levels

For one turn code \((D,Q)\), set
\[
h=D/Q.
\]

Exactly as in B03 checkpoint 03, the endpoint \(u\) satisfies
\[
3au^2+(2b-3ah)u+(ah^2-bh+c-Q)=0.
\tag{3}
\]

Therefore:

- \((D_1,Q_1)\) leaves at most two possibilities for \((d_1,c_2)\);
- \((D_2,Q_2)\) leaves at most two possibilities for \((d_2,c_3)\).

Hence
\[
\boxed{
(d_1,c_2,d_2,c_3)
}
\]
has at most
\[
4
\tag{4}
\]
residue realizations.

No \(t_i\) appears in this step.

## 3. The middle graph endpoint uses only \(t_2\)

Fix the middle graph anchor
\[
X_2=X_*.
\]

For one of the at most four turn branches, the middle edge equation is
\[
P(X_2)-P(X_3)-P(c_2)+P(d_2)=t_2.
\]

Thus
\[
\boxed{
P(X_3)
=
P(X_2)-P(c_2)+P(d_2)-t_2
}
\tag{5}
\]
is fixed.

Because \(P\) is cubic,
\[
\boxed{\#\{X_3\}\le3.}
\tag{6}
\]

So the code plus \(X_2,t_2\) leaves at most
\[
4\cdot3=12
\tag{7}
\]
possibilities for
\[
(X_2,X_3,d_1,c_2,d_2,c_3).
\]

The values \(t_1,t_3\) are irrelevant here.

## 4. The first outer companion uses only \(t_1\)

Now fix the left graph boundary
\[
X_1.
\]

The first edge equation gives
\[
P(X_1)-P(X_2)-P(c_1)+P(d_1)=t_1,
\]
so
\[
\boxed{
P(c_1)
=
P(X_1)-P(X_2)+P(d_1)-t_1.
}
\tag{8}
\]

The right side is fixed on each branch. Hence
\[
\boxed{\#\{c_1\}\le3.}
\tag{9}
\]

Again only the local edge level \(t_1\) appears.

## 5. The last outer companion uses only \(t_3\)

Fix the right graph boundary
\[
X_4.
\]

The third edge equation gives
\[
P(X_3)-P(X_4)-P(c_3)+P(d_3)=t_3,
\]
hence
\[
\boxed{
P(d_3)
=
t_3-P(X_3)+P(X_4)+P(c_3).
}
\tag{10}
\]

Therefore
\[
\boxed{\#\{d_3\}\le3.}
\tag{11}
\]

Only \(t_3\) appears.

## 6. Full multi-level residue fibre

Multiplying the independent bounded branch counts,
\[
4\cdot3\cdot3\cdot3=108.
\]

Therefore
\[
\boxed{
\begin{array}{c}
X_1,\ X_2,\ X_4,\\
t_1,t_2,t_3,\\
D_1,Q_1,D_2,Q_2
\end{array}
\ \text{fixed}
\Longrightarrow
\#\{\text{full three-edge residue paths}\}
\le108.
}
\tag{12}
\]

Physical endpoint membership, root privacy, A02/B03/B09 code restrictions, exact lifts and a prescribed multi-level voltage only thin this fibre.

At physical height \(M\le pM^{o(1)}\), the standard lifting convention changes the absolute residue count by at most \(M^{o(1)}\).

Thus
\[
\boxed{
\text{augmented multi-level code}
\Longrightarrow
M^{o(1)}
\text{ physical paths}.
}
\tag{13}
\]

## 7. Application to the fixed-edge fixed-voltage book

C01's high prefix-load branch fixes one decorated crossed edge \(e_*\). Cutting it from each common-boundary four-edge word produces a three-edge return arm with fixed ordered graph boundary
\[
(X_1,X_4).
\]

C01's heavy fixed-voltage extraction may additionally fix one actual total return voltage
\[
H_*.
\]

For the complementary arm, \(H_*\) is an extra algebraic restriction and does not enlarge (12).

Hence a power-large fixed-edge, fixed-\(H_*\) book cannot concentrate inside one cell
\[
\boxed{
(X_2,\ t_1,t_2,t_3,\ D_1,Q_1,D_2,Q_2).
}
\tag{14}
\]

It must spread over polynomially many middle anchors \(X_2\), exact level triples, or four-coordinate turn codes.

The outer companions are no longer a hidden source of replication.

## 8. Return-germ consequence

A fixed-order B04 path/return germ is an algebraic function of the physical roots of the three edges.

By (12), after fixing the augmented code, the complete path germ belongs to an absolute finite algebraic menu.

Therefore any prescribed return-germ scalar
\[
J=\lambda
\]
can be eliminated over at most \(108\) residue branches to yield a bounded-degree algebraic condition in
\[
X_2,\ t_1,t_2,t_3,\ D_1,Q_1,D_2,Q_2
\tag{15}
\]
with the graph boundary fixed.

The remaining task is **nonconstancy**, not fibre size.

## 9. Exact next target

C06 proves that edge-voltage rainbowness does not imply arm-voltage dispersion.

Therefore the correct next theorem is:

> On every nonexceptional augmented-code component in the fixed-boundary book, prove that one genuine return invariant — begin with the multi-level B04 voltage or first nonzero return-germ coefficient — is a nonconstant bounded-degree function of
> \[
> (X_2,t_1,t_2,t_3,D_1,Q_1,D_2,Q_2).
> \]

If this holds, B03's four-coordinate hypersurface avoidance can force invariant variation on the clean branch.

If nonconstancy fails on one component, that component is the exact exceptional successor to classify.

## 10. Verdict

**PROVED:** C06's 108-residue full-path decoder is level-by-level and extends unchanged to arbitrary fixed nonzero multi-level triples.

**BOOK IMPACT:** a fixed-edge, fixed-voltage return book has no large hidden full-path fibre after the middle anchor and exact turn/level code are retained.

**ONLY LIVE ISSUE:** aggregation/nonconstancy across augmented code cells.
