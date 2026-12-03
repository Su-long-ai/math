# C01 checkpoint — fixed-prefix m=5 return data determine the closing physical edge

**Status: PROVED exact fixed-prefix closing theorem for the second additive B04 voltage. Scalar eighth remains OPEN at global prefix/weight synthesis.**

The current harmonic-row common-boundary theta has a fixed exact alternating
level pattern.  On the \(m=5\) branch the first two relevant all-unity path
coordinates are the exact additive voltages
\[
C(F)=c_2(F),
\qquad
E(F)=c_5(F)+c_2(F)^2.
\]

This note proves that their local closing multiplicity is completely paid.

Fix a finite physical path word and designate its final oriented edge as
the closing edge.  Assume:

- every earlier decorated physical edge is fixed;
- the two graph endpoints \(D,C\) of the closing edge are fixed;
- its oriented exact level \(t\ne0\) is fixed by the path pattern;
- the clean all-unity chart holds:
  \[
  r=C-D\ne0,\qquad
  j=A-B\ne0,\qquad
  h=j-r\ne0;
  \]
- the desired total path values
  \[
  C_{\rm path},\qquad E_{\rm path}
  \]
  are prescribed.

Then the closing companion pair \((A,B)\) is uniquely determined on the
residue chart.  In particular,
\[
\boxed{
\#\{\text{clean closing residue records at fixed prefix,boundary,}
      \ C_{\rm path},E_{\rm path}\}\le1.
}
\tag{1}
\]

After the standard first-prime physical lifting/provenance decorations,
\[
\boxed{
\#\{\text{physical closing records}\}\le M^{o(1)}.
}
\tag{2}
\]

Thus an equality collision of the \(m=5\) return colour cannot be caused
by a thick final-edge fibre.  Any remaining power loss lies entirely in
how many prefixes/centres are coherently synthesized before the closing
edge is fixed.

This is a deterministic closing theorem; it does **not** manufacture a new
Fourier projector in \(E\).

---

## 1. One-edge additive coordinates

Write the fixed cubic as
\[
P(X)=aX^3+bX^2+cX+d,\qquad a\ne0.
\]

For one native B04 edge
\[
e=(D,C,A,B)
\]
put
\[
r=C-D,\qquad
j=A-B,\qquad
h=j-r.
\]

On the all-unity branch, C01 already proves
\[
\boxed{
C(e)
=
c_2(e)
=
9a^2t\,\frac r h.
}
\tag{3}
\]

The second exact additive coordinate is
\[
E(e)=c_5(e)+c_2(e)^2.
\]
Using the exact second-voltage formula,
\[
\boxed{
E(e)
=
-81a^4t^2\,
\frac{jr(A+B-C-D)}{h^3}.
}
\tag{4}
\]

Both are exact characteristic-zero identities on the clean chart.

For inverse traversal,
\[
\boxed{
(C,E)(e^{-1})=(-C(e),-E(e)).
}
\tag{5}
\]

Hence a known traversal orientation only changes a known sign.

---

## 2. The fixed prefix determines the required closing-edge voltages

Let the path be
\[
\mathcal P
=
e_1^{\varepsilon_1}\cdots
e_{k-1}^{\varepsilon_{k-1}}
e_k^{\varepsilon_k},
\qquad
\varepsilon_i\in\{\pm1\},
\]
where the first \(k-1\) decorated edges are fixed.

Because \(C\) and \(E\) are exact additive path coordinates,
\[
C(\mathcal P)
=
\sum_{i=1}^k\varepsilon_i C(e_i),
\]
\[
E(\mathcal P)
=
\sum_{i=1}^k\varepsilon_i E(e_i).
\]

Therefore prescribed totals determine the native closing-edge values
uniquely:
\[
\boxed{
C(e_k)
=
\varepsilon_k
\left(
C_{\rm path}
-
\sum_{i<k}\varepsilon_i C(e_i)
\right),
}
\tag{6}
\]
\[
\boxed{
E(e_k)
=
\varepsilon_k
\left(
E_{\rm path}
-
\sum_{i<k}\varepsilon_i E(e_i)
\right).
}
\tag{7}
\]

Call these required values \(C_*\) and \(E_*\).

---

## 3. First voltage uniquely determines the companion gap

The graph endpoints \(D,C\) are fixed, so
\[
r=C-D
\]
is fixed and nonzero.

Equation (3) reads
\[
C_*
=
9a^2t\,\frac r h.
\]

Since
\[
a\,t\,r\,h\ne0,
\]
the edge value \(C_*\) is automatically nonzero and
\[
\boxed{
h
=
\frac{9a^2tr}{C_*}.
}
\tag{8}
\]

Then
\[
\boxed{
j=h+r
}
\tag{9}
\]
is uniquely determined.

Thus the companion difference
\[
A-B=j
\]
is already fixed before the second voltage is used.

This is stronger than the generic fixed-\(C(e)\) Bézout fibre: once the
graph boundary is fixed, there is no residual choice in the gap.

---

## 4. Second voltage uniquely determines the companion sum

Put
\[
S=A+B,
\qquad
S_0=C+D.
\]

Equation (4) becomes
\[
E_*
=
-81a^4t^2
\frac{jr(S-S_0)}{h^3}.
\]

All coefficients multiplying \(S-S_0\) are fixed and nonzero on the clean
chart.  Hence
\[
\boxed{
S
=
S_0
-
E_*
\frac{h^3}{81a^4t^2jr}.
}
\tag{10}
\]

So both
\[
A-B=j,\qquad A+B=S
\]
are fixed.  Since the retained primes have odd characteristic,
\[
\boxed{
A=\frac{S+j}{2},
\qquad
B=\frac{S-j}{2}.
}
\tag{11}
\]

This proves the uniqueness assertion (1).

The exact level equation need not be solved a second time: it is a
consistency check on the uniquely reconstructed pair.  If it fails, there
are zero closing records rather than one.

---

## 5. Collision form

The form needed by the return-Sidon branch is slightly more symmetric.

Fix two physical path prefixes with the same closing graph boundary and
fix all edges except one designated closing edge on the second word.
Suppose the two complete words are required to have equal first and second
additive return coordinates:
\[
C(\mathcal P)=C(\mathcal Q),
\qquad
E(\mathcal P)=E(\mathcal Q).
\]

Once the first word and the prefix of the second are fixed, these two
equalities prescribe exactly the two values (6)--(7) for the missing edge.
Sections 3--4 then give
\[
\boxed{
\#\{\text{missing clean closing edges}\}\le1
}
\tag{12}
\]
at residue level.

Therefore equality of the \(m=5\) return colour has the same kind of local
closing rigidity as the already-proved joint \((H,\nu)\) collision theorem:
the unresolved issue is replication of the first \(2k-1\) coordinates, not
the last edge.

---

## 6. Compatibility with the exact-determinant bridge

The preceding C01 checkpoint proves that, at fixed source/level/first
voltage, the second edge voltage is a bounded transfer of the existing
exact Type-II determinant
\[
\Omega=jq'-rq.
\]

The present theorem is stronger in the fixed-boundary closing geometry:
once \(D,C\) are fixed, \((C(e),E(e))\) directly recover \(j,S\), hence the
entire companion pair \((A,B)\).  No determinant branch ambiguity remains.

Thus:

- the determinant bridge is the correct **edge-conflict/palette** typing;
- the present theorem is the correct **fixed-prefix closing** typing.

Neither licenses an additive Fourier average in \(E\).

---

## 7. Consequence for the m=5 theta branch

On a fixed-order \(m=5\) return-Sidon subtheta, the weighted even moments in
the formal return colour are already diagonal if that colour can be kept.

The remaining local question had been whether equal \(E\)-return could hide
a polynomial closing fibre.  Equation (12) answers no.

Therefore the \(m=5\) branch has now exhausted its local algebraic
multiplicity:

1. \(E\) is an exact additive physical path coordinate;
2. it is not an existing \((\zeta,\nu)\) spectral reindexing;
3. one edge's \(E\) is a bounded transfer of the exact determinant palette;
4. fixed prefix + boundary + total \((C,E)\) leaves at most one residue
   closing edge.

The only live \(m=5\) obstruction is global:
\[
\boxed{
\text{retain / exploit the }E\text{ return colour before prefix synthesis
forgets it, without inventing a new projector.}
}
\tag{13}
\]

A useful next route is therefore a prefix-load dichotomy for equal-\((C,E)\)
words, analogous to the existing first-voltage prefix-load theorem:
either extract a large closing-edge-disjoint family, or route the mass to a
fixed-edge return book where B03 turn-code / exact determinant structure is
available.

No global STATUS.md or HANDOFF.md edit is made.
