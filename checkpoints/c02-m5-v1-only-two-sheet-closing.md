# C02 checkpoint — fixed prefix and total V1 leave at most two closing edges, so V2 is a constant-copy prefix decoration

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED one-sided operator-placement theorem for the structural m=5 colour. No new Fourier projector is used. Scalar eighth remains OPEN only on the reverse fixed-closing-edge book.

The abstract colour-synthesis sharpness model shows that even degree-one
fixed-\(V_2\) slices may synthesize to a large operator if one physical
prefix can participate in many structural colours.

The actual cubic closing geometry forbids that mechanism.

Fix:

- a fully decorated physical path prefix \(\pi\) containing all but the last
  edge;
- the two graph endpoints \(D,C\) of the last edge;
- its oriented exact nonzero level \(t\);
- the required total first additive path voltage
  \[
  V_1^{\rm tot}.
  \]

Then the final clean B04 edge
\[
e=(D,C,A,B)
\]
has at most
\[
\boxed{2}
\tag{1}
\]
residue realizations.

Consequently the prefix \(\pi\) can be completed into at most two distinct
m=5 second-voltage return colours
\[
V_2^{\rm tot}.
\]

After the standard fixed-prime physical lifting,
\[
\boxed{
\#\{\text{physical closing completions of one prefix}\}
\le M^{o(1)}.
}
\tag{2}
\]

More importantly for operator placement, the occurrence-to-prefix synthesis
which forgets the \(V_2\) decoration has norm
\[
\boxed{
\|S_{\rm pref}\|\le \sqrt2
}
\tag{3}
\]
on the residue path basis, and \(M^{o(1)}\) on the physical lifted basis.

Thus:

\[
\boxed{
V_2\text{ may be retained as an orthogonal deterministic Hilbert decoration
on the PREFIX side at only subpower cost.}
}
\tag{4}
\]

This does **not** make \(V_2\) a Fourier coordinate and supplies no
\(p^{-1}\).

It does remove one whole half of the colour-synthesis obstruction.  Any
remaining large m=5 synthesis must come from many different prefixes
collapsing onto the **same physical closing edge** — precisely the
fixed-edge return book already isolated by C01.

---

## 1. First voltage fixes the ordinary defect

For one native B04 edge
\[
e=(D,C,A,B)
\]
write
\[
r=C-D,
\qquad
j=A-B,
\qquad
h=j-r.
\]

On the clean all-unity branch,
\[
rjh\ne0.
\]

For
\[
P(X)=aX^3+bX^2+cX+d,
\qquad a\ne0,
\]
C01 proves the exact first additive edge coordinate
\[
\boxed{
V_1(e)
=
9a^2t\,\frac r h.
}
\tag{5}
\]

The physical prefix \(\pi\) is fixed, so its first-voltage contribution
\[
V_1(\pi)
\]
is fixed.

The desired complete-word value
\[
V_1^{\rm tot}
\]
therefore forces
\[
\boxed{
V_1(e)
=
V_1^{\rm tot}-V_1(\pi)
=:C_*.
}
\tag{6}
\]

Every actual clean completion has
\[
C_*\ne0.
\]

The graph boundary fixes
\[
r=C-D.
\]

Hence (5) gives
\[
\boxed{
h=\frac{9a^2tr}{C_*},
}
\tag{7}
\]
and therefore
\[
\boxed{
j=r+h
}
\tag{8}
\]
uniquely.

So the companion gap
\[
A-B
\]
is already fixed **without using \(V_2\)**.

---

## 2. The exact cubic level leaves at most two companion basepoints

Write
\[
A=B+j.
\]

The exact level equation is
\[
P(B+j)-P(B)-P(C)+P(D)=t.
\]

Equivalently
\[
\boxed{
P(B+j)-P(B)
=
t+P(C)-P(D)
=:L.
}
\tag{9}
\]

For a cubic,
\[
\begin{aligned}
P(B+j)-P(B)
={}&
j\Bigl[
3aB^2
+(3aj+2b)B\\
&\qquad
+(aj^2+bj+c)
\Bigr].
\end{aligned}
\tag{10}
\]

On the clean branch
\[
j\ne0,
\]
and the retained characteristic omits
\[
3a.
\]

Therefore (9) is a genuine quadratic equation in \(B\), with leading
coefficient
\[
3aj\ne0.
\]

Hence
\[
\boxed{
\#\{B\}\le2.
}
\tag{11}
\]

For every such \(B\),
\[
A=B+j
\]
is fixed.

This proves (1).

No determinant, B09 phase, or second voltage is needed.

---

## 3. At most two V2 colours per fixed prefix

The second additive edge voltage is a deterministic rational function of
the completed physical edge:
\[
V_2(e)
=
-81a^4t^2
\frac{jr(A+B-C-D)}{h^3}.
\tag{12}
\]

The complete word colour is
\[
V_2^{\rm tot}
=
V_2(\pi)+V_2(e).
\tag{13}
\]

Since the prefix is fixed and there are at most two candidate edges,
\[
\boxed{
\#\{V_2^{\rm tot}\text{ arising from one fixed prefix}\}
\le2.
}
\tag{14}
\]

The two possibilities are exactly the familiar reflected companion sheets
when both survive.

C01's determinant bridge distinguishes those sheets by the exact Type-II
determinant, but that distinction is not needed for the cardinality bound.

---

## 4. Prefix-colour copy operator

Let
\[
\mathcal P
\]
be the physical prefix basis and let
\[
\mathcal O
\]
be the set of actual closing occurrences
\[
o=(\pi,e).
\]

Each occurrence has one deterministic m=5 colour
\[
E(o)=V_2^{\rm tot}(\pi,e).
\]

Define the colour-retained Hilbert space
\[
\mathcal H_{\rm col}
=
\ell^2\{(\pi,E(o)):o\in\mathcal O\}.
\]

At residue level, define the synthesis which forgets the colour:
\[
S_{\rm pref}\,
\delta_{(\pi,E)}
=
\delta_\pi.
\tag{15}
\]

Then
\[
S_{\rm pref}S_{\rm pref}^*
\]
is diagonal on the prefix basis, with diagonal entry equal to the number of
colours/completions above that prefix.

By (11)--(14),
\[
\boxed{
S_{\rm pref}S_{\rm pref}^*
\le2I.
}
\tag{16}
\]

Therefore
\[
\boxed{
\|S_{\rm pref}\|_{2\to2}
\le\sqrt2.
}
\tag{17}
\]

This is the exact deterministic colour-forgetting norm.

---

## 5. Physical lifted version

On the large-first-prime physical chart, one residue closing edge has only
the standard subpower number of integer provenance/lift realizations.

Hence
\[
\boxed{
\max_\pi
\#\{\text{physical coloured closing occurrences above }\pi\}
\le M^{o(1)}.
}
\tag{18}
\]

The weighted copy/synthesis operator therefore has only a subpower norm
loss.

If one works directly with the exact integer level equation (9), rather than
first reducing modulo \(p\), the quadratic itself already gives at most two
integer \(B\)-values, so even this lift factor is often unnecessary.

---

## 6. Consequence for the abstract sparse-colour no-go

The 1-factorization model in
\`c02-m5-sparse-colour-synthesis-no-go.md\`
has
\[
N
\]
different colours above every left prefix vertex.  Its colour-forgetting
map therefore has norm
\[
\sqrt N.
\]

The physical cubic closing geometry has instead
\[
\boxed{
\deg_{\rm colour}(\pi)\le2.
}
\tag{19}
\]

So that abstract extremizer cannot model the prefix shore of the actual
m=5 operator.

This is the exact extra physical condition missing from the no-go.

---

## 7. What remains on the opposite shore

Equation (19) does **not** bound how many different prefixes may close onto
one fixed physical edge.

For a fixed closing edge \(e\),
\[
V_2^{\rm tot}
=
V_2(\pi)+V_2(e)
\]
may vary through many prefixes.

Thus the reverse synthesis
\[
\{\text{prefix/colour occurrences}\}
\longrightarrow
\{\text{physical closing edges}\}
\]
may still have a large row load.

This is exactly C01's
\[
\boxed{
\text{fixed-crossed-edge return book}.
}
\]

Therefore the m=5 operator-placement problem is now **one-sided**:

- prefix \(\to\) colour refinement: subpower / constant-copy, paid;
- colour/occurrence \(\to\) fixed closing edge: still potentially large.

No second symmetric colour-copy loss exists.

---

## 8. Interaction with weighted first-difference/B_h thinning

C01's weighted first-difference theorem and weighted \(B_h\) partition
produce structural m=5 colour blocks with controlled physical
\(\ell^2\)-mass.

Equation (17) says these colours may now be retained on the prefix Hilbert
coordinate at constant cost.

So the remaining weighted analysis need not pay the number of \(V_2\)
colours on the prefix side.

Any polynomial loss after this refinement must be charged to:

1. a high fixed-closing-edge book;
2. or an earlier path-state synthesis before the final prefix is fixed.

The first is already the current owner frontier.

---

## 9. Successor

Attack the fixed-closing-edge book with the now-colour-retained prefixes.

For one fixed physical closing edge \(e_*\), every prefix in the book has
a deterministic colour
\[
V_2(\pi)
=
V_2^{\rm tot}-V_2(e_*).
\]

The strongest next targets are:

- prove a subpower codegree for the prefix family after retaining one
  existing B03 turn/determinant state;
- or split the prefix into generic two-edge blocks and apply the
  fixed-state sparse-complement theorem.

No local closing-edge fibre, reflection sheet, or prefix-to-colour
synthesis should be reopened.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
