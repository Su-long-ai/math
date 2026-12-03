# C03 checkpoint 100 — fixed native shift turns every typed potential-line block into a partial monomial

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED fixed-\((\chi_*,\tau_*)\) block theorem / correction of checkpoint 98 scope. Scalar eighth remains OPEN only at synthesis across many endpoint-type line pairs.

Checkpoint 98 proves that if one sums **all** native score shifts between two
parallel natural potential lines, the complete native character block has a
maximally coherent additive zero mode.  That no-go is correct for the
unrestricted line-to-line kernel.

The current angular coherence book, however, has already localized to one
actual switching shift
\[
\boxed{\tau_*=\Delta C_+ \pmod p.}
\]

At this fixed shift the line block changes completely.

Fix two live non-axis endpoint types
\[
(s_0,r_0),\qquad (s_1,r_1),
\]
hence two typed natural potential lines
\[
L_0=L_{s_0,r_0},\qquad
L_1=L_{s_1,r_1}.
\]

Then on the exact fixed-\(\tau_*\) support,
\[
\boxed{
A_0\longmapsto A_1
}
\]
is one affine partial permutation.  Consequently the complete typed
line-pair block, with **arbitrary unit-modulus edge modulation**, has
operator norm at most \(1\) at the residue-point level.

After restoring the bounded natural-coordinate physical fibre,
\[
\boxed{
\|K^{\rm phys}_{L_0,L_1;\tau_*}\|_{2\to2}
\le
M^{o(1)}.
}
\tag{1}
\]

This applies in particular to
\[
\chi_*(W_\square(q,d))\,\mathcal B_{\rm B09}(q,d),
\]
so the parallel-line zero-mode resonance of checkpoint 98 does **not**
survive inside one fixed typed line-pair block of the actual
\((\chi_*,\tau_*)\) angular book.

The remaining obstruction is only the coherent synthesis across many
different typed endpoint-line pairs.

## 1. Exact pair score is linear along one typed potential line

Work with the depressed cubic
\[
P_\kappa(X)=X^3+\kappa X.
\]

For a record
\[
q=(x,y,z,w)
\]
write
\[
s=x+w=\frac{\Sigma+h}{2},
\qquad
r=y+z=\frac{\Sigma-h}{2}.
\]

The natural potentials are
\[
A=3(x^2+w^2),
\qquad
B=3(y^2+z^2).
\]

Modulo the assigned first prime, the fixed nonzero scalar level is zero,
and the endpoint type \((s,r)\) lies on
\[
\boxed{
sA-rB
=
(s-r)(s^2+sr+r^2-2\kappa).
}
\tag{2}
\]

The positive same-sign pair score is
\[
C_+(q)
=
P_\kappa(x)+P_\kappa(w).
\]

Using
\[
x+w=s,
\qquad
x^2+w^2=A/3,
\]
the exact polynomial identity gives
\[
\boxed{
C_+
=
\frac{s}{2}\bigl(A+2\kappa-s^2\bigr).
}
\tag{3}
\]

Thus, for one fixed typed line, the pair-score residue is an affine-linear
function of the line parameter \(A\).

On the live non-axis branch
\[
s\ne0,\qquad r\ne0,
\]
so the coefficient \(s/2\) is nonzero.

## 2. Fixed shift determines the target line parameter uniquely

Take
\[
q_0\in L_{s_0,r_0},
\qquad
q_1\in L_{s_1,r_1},
\]
with potential coordinates
\[
A_0,\qquad A_1.
\]

Impose the already-selected native shift
\[
C_+(q_1)-C_+(q_0)=\tau_*.
\]

By (3),
\[
\frac{s_1}{2}
(A_1+2\kappa-s_1^2)
-
\frac{s_0}{2}
(A_0+2\kappa-s_0^2)
=
\tau_*.
\]

Since \(s_1\ne0\),
\[
\boxed{
A_1
=
\frac{s_0}{s_1}A_0
+
\frac{2\tau_*}{s_1}
-
(2\kappa-s_1^2)
+
\frac{s_0}{s_1}(2\kappa-s_0^2).
}
\tag{4}
\]

Therefore one source residue point on \(L_0\) has at most one target residue
point on \(L_1\).

By reversing (4), one target point has at most one source point.

Hence the fixed-shift support between the two typed lines is a partial
matching.

This conclusion is independent of whether the two geometric lines are:

- parallel;
- equal slope with different intercepts;
- distinct slope.

## 3. Arbitrary edge phases preserve the partial-monomial norm

Let
\[
M(A_0,A_1)
\]
be any complex matrix supported on the fixed-shift graph (4), with
\[
|M(A_0,A_1)|\le1.
\]

Every row contains at most one nonzero entry and every column contains at
most one.

Therefore
\[
\boxed{
\|M\|_{2\to2}\le1.
}
\tag{5}
\]

In particular one may insert simultaneously:

- the native character
  \[
  \chi_*(W_\square);
  \]
- the actual crossed B09 modulation;
- exact carry units;
- finite role/orientation signs;
- every already-retained bounded physical code.

None changes (5).

Thus the complete line-pair Weil bound
\[
O(\sqrt p)
\]
is far from sharp once \(\tau_*\) is fixed: the correct block norm is
\(O(1)\).

## 4. Physical multiplicity at one typed potential point is bounded

The typed line coordinate fixes
\[
s,r.
\]

A point
\[
(A,B)\in L_{s,r}
\]
then fixes
\[
\Sigma=s+r,
\qquad
h=s-r,
\]
and
\[
\Tau=\frac{A+B}{3},
\qquad
k=\frac{A-B}{3}.
\]

C01's natural-coordinate fibre theorem gives
\[
\boxed{
(\Sigma,h,\Tau,k)\text{ fixed}
\Longrightarrow
O_P(1)
\text{ residue records}.
}
\tag{6}
\]

At critical height, physical residue lifts cost only \(M^{o(1)}\).

Therefore each residue edge of the partial matching (4) expands to at most
an \(M^{o(1)}\times M^{o(1)}\) physical block.

Schur yields
\[
\boxed{
\|K^{\rm phys}_{L_0,L_1;\tau_*}\|
\le
M^{o(1)}.
}
\tag{7}
\]

This proves (1).

## 5. Relation to checkpoint 98

Checkpoint 98 uses the complete parallel-line kernel
\[
K_\beta(u,v)
=
\chi((v-u)(v-u-\beta)),
\]
with **all** \(u,v\in\mathbf F_p\).

Its additive zero mode has eigenvalue of size \(\sqrt p\), and different
parallel blocks have TT* overlap of size \(p\).

Equation (4) shows why this model is not the fixed-shift angular block:
for one prescribed \(\tau_*\), only one \(v=A_1\) is allowed for each
\(u=A_0\).

So:

\[
\boxed{
\text{CP98 is a no-go for shift-summed line synthesis, not for one fixed }
\tau_*\text{ line pair.}
}
\tag{8}
\]

No contradiction exists between the two checkpoints.

## 6. Finite sign ambiguity of a geometric line

A geometric non-axis potential line can arise from at most two endpoint
residue types \((s,r)\), corresponding to the sign ambiguity in the
recovered scale variable.

Refining a line label by this endpoint type costs only \(O(1)\) and is
deterministic on a physical record.

Hence (7) may be used after a finite typed-line refinement without any
power loss.

## 7. What remains

Equation (7) closes every **individual** line-pair block at fixed
\((\chi_*,\tau_*)\).

It does not say that different line-pair blocks are orthogonal in the
scalar output.

The remaining operator is now a line-level incidence/synthesis problem:

\[
\boxed{
\text{many typed source lines}
\longleftrightarrow
\text{many typed target lines},
}
\tag{9}
\]
where each edge carries an \(M^{o(1)}\)-norm partial monomial on the
potential-point coordinate.

Thus the fixed-character P0 is strictly smaller than before:

> control the operator norm of the **typed-line incidence graph** with the
> genuine row-normalized vertex masses and B09/cofactor refinements.

No within-line additive Fourier mode remains to analyze.

## 8. Exact successor

For the fixed angular book
\[
(\chi_*,\tau_*),
\]
define the bipartite graph whose vertices are typed endpoint lines
\[
(s,r)
\]
and whose edges are physical fixed-\(\tau_*\) transitions.

The next theorem should prove one of:

1. bounded/subpower weighted line codegree after the legal row-to-line
   analysis maps;
2. a fixed-power line-level synthesis excess forces a same-slope/cofactor
   book already paid by the fixed-slope phase theorem;
3. an explicit physical line-incidence extremizer.

Do not spend more work on the complete-line zero Fourier mode before this
line-level synthesis is resolved.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
