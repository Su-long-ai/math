# C02 checkpoint 24 — fixed multi-level voltage and closing graph pair have subpower physical fibre

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED strengthening of the multi-level B04 closing theorem. Scalar eighth remains open.

C04 checkpoint 17 gives at most \(4n\) closing chords for a fixed two-chord
prefix and fixed multi-level triangle voltage.  It observes that adding the
closing switched exact level reduces this to \(M^{o(1)}\).

The extra exact level is unnecessary once the **closing graph pair** is
fixed.

For a fixed physical prefix, fixed closing graph pair, and fixed target
multi-level all-unity voltage, the closing companion chord has only
\[
\boxed{M^{o(1)}}
\]
physical realizations.

The proof is a direct divisor identity.  Its only apparent zero-right-hand
side branch is exactly a fixed cubic divided-difference norm, which is also
\(M^{o(1)}\).

## 1. Closing-edge notation

Let
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0,
\]
with fixed rational/integer coefficients after clearing a harmless common
denominator.

Write the closing native B04 edge as
\[
e=(D,C,A,B).
\]
Fix the closing graph pair
\[
(D,C).
\]
Put
\[
r=C-D\ne0,
\qquad
g=P(C)-P(D).
\tag{1}
\]

For the companion chord define
\[
j=A-B\ne0,
\qquad
q=P[A,B]
=
\frac{P(A)-P(B)}{A-B}.
\tag{2}
\]
Then
\[
P(A)-P(B)=jq.
\]

The closing exact level and B04 ordinary defect are
\[
t=jq-g,
\qquad
h=j-r\ne0.
\tag{3}
\]

## 2. Fix the prefix and target total voltage

Fix all previous oriented edges of the physical path/cycle.  Their total
multi-level voltage contribution is one fixed rational number
\[
S.
\]

Fix the desired total voltage
\[
H.
\]
After absorbing the closing traversal sign into the target, the closing edge
must satisfy
\[
\boxed{
t\,\frac r h=c,
}
\tag{4}
\]
for one fixed rational number
\[
c=c(S,H,\varepsilon).
\]

Substitute (3):
\[
r\,\frac{jq-g}{j-r}=c.
\]
Clearing the nonzero denominator \(j-r\),
\[
rjq-rg=cj-cr.
\]
Hence the exact identity
\[
\boxed{
j(rq-c)=r(g-c).
}
\tag{5}
\]

This is the key closing divisor relation.

## 3. Generic branch: \(r(g-c)\ne0\)

After clearing the fixed rational denominators of \(P\) and \(c\), (5)
becomes
\[
j\,M_{A,B}=N
\tag{6}
\]
with one fixed nonzero integer
\[
N=N(D,C,S,H,\varepsilon)
\]
of polynomial height.

Therefore
\[
\boxed{j\mid N}
\tag{7}
\]
up to the fixed coefficient denominator, and the number of possible integer
gaps \(j\) is
\[
M^{o(1)}.
\tag{8}
\]

For one such \(j\), (5) fixes the divided difference \(q\) exactly:
\[
q
=
\frac{c}{r}
+
\frac{g-c}{j}.
\tag{9}
\]

Now write
\[
A=B+j.
\]
The equation
\[
P[B+j,B]=q
\]
is a genuine quadratic equation in \(B\), because \(P\) is cubic and
\(j\ne0\).  Hence one prescribed \((j,q)\) has only \(O(1)\) ordered
physical lifts.

Thus the generic branch contributes
\[
\boxed{M^{o(1)}}
\tag{10}
\]
closing records.

## 4. Resonant branch: \(r(g-c)=0\)

Because
\[
r\ne0,
\]
the exceptional condition is
\[
\boxed{c=g.}
\tag{11}
\]

Equation (5) becomes
\[
j(rq-g)=0.
\]
Since \(j\ne0\),
\[
\boxed{
q=\frac gr
=
\frac{P(C)-P(D)}{C-D}
=
P[C,D].
}
\tag{12}
\]

So the closing companion chord has exactly the same cubic divided difference
as the fixed graph chord.

For a cubic,
\[
P[A,B]
=
a(A^2+AB+B^2)+b(A+B)+c.
\tag{13}
\]
Fixing the value in (12) is a fixed positive-definite binary quadratic norm
after a fixed affine completion of squares.  The standard cubic
divided-difference / Eisenstein-norm divisor theorem used throughout the
repository therefore gives
\[
\boxed{
\#\{(A,B)\in A^2:P[A,B]=P[C,D]\}
\le M^{o(1)}.
}
\tag{14}
\]

The endpoint-distinct and generic conditions only thin this set.

Thus the zero-right-hand-side branch is also subpower; it is not a linear
closing family.

## 5. Closing theorem

Combining the two branches:

\[
\boxed{
\begin{array}{c}
\text{physical prefix fixed},\\
\text{closing graph pair }(D,C)\text{ fixed},\\
\text{target multi-level voltage }H\text{ fixed}
\end{array}
\Longrightarrow
\#\{\text{physical closing records}\}
\le M^{o(1)}.
}
\tag{15}
\]

No closing exact level is prescribed.

The theorem remains valid for:
- varying nonzero closing levels;
- B09 crossed transitions where the original first prime does not divide
  the closing level;
- any finite role/orientation convention.

All original row/carry/C02 labels may be retained as external decorations
and only decrease the fibre.

## 6. Comparison with the existing B04/C04 closing bounds

B04 checkpoint 10 / C02 checkpoint 21:
- fixed prefix;
- fixed closing graph pair;
- fixed closing exact level;
- fixed target voltage;
- at most two physical closings.

C04 checkpoint 17:
- fixed two-chord prefix;
- fixed target triangle voltage;
- closing graph pair free;
- at most \(4n\) closing chords.

Checkpoint 24 sits between them:
- fixed prefix;
- fixed target voltage;
- fixed closing graph pair;
- **closing exact level free**;
- \(M^{o(1)}\) closings.

Thus the \(O(n)\) loss in the global fixed-voltage fibre comes entirely from
the free closing graph endpoint, not from the varying switched exact level.

## 7. Application to multi-level role-switched paths

For a root-private path family with common boundary graph pair, distinct
paths can carry varying exact edge levels.

If all earlier path edges are fixed and the terminal graph pair is fixed,
then one exact target voltage has only \(M^{o(1)}\) possible final physical
edges.

This is the correct local fibre for:
- the checkpoint-23 port-split B04 walk carrier;
- common-boundary theta comparisons after multi-level role switching;
- C04's aggregate monodromy program.

It removes the need to refine by one more exact switched-level coordinate
at the closing step.

## 8. Successor

The remaining aggregate problem is now entirely in the **free boundary
graph pair / prefix count**.

For C04's weighted Cartesian-to-B04 carrier, seek a weighted
common-boundary extraction:
- many role-switched paths with the same ordered graph endpoints;
- distinct C02 external codes;
- original \(1/(N_g^2N_hN_k)\) mass retained.

Once such a family is available, checkpoint 24 makes each fixed voltage
subpower in the final edge, so a polynomial path family is automatically
voltage-rich without separately fixing the switched exact level.

No scalar-eighth closure is claimed.
