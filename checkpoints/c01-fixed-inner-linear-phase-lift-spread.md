# C01 checkpoint 07 — every fixed-inner fan is linearly phase-rich or lift-difference-rich

**Status: PROVED exact structural dichotomy. Scalar eighth remains OPEN.**

This combines C01 checkpoint 06 with C04's canonical two-representative
code.  The finite split-slope menu from checkpoint 06 is no longer left as
an unstructured exception.

Fix one good first prime \(p\), one compressed alternate inner pair
\[
V_0=(y,x'),
\]
and a family \(\mathcal F(V_0)\) of cleaned \(p\)-divisible first
transitions
\[
r=(x,y,x',y')
\]
appearing in the live endpoint-disjoint fan.  Let
\[
R=|\mathcal F(V_0)|
\]
with physical multiplicity counted in the usual retained role convention.

Then, up to \(M^{o(1)}\) physical residue lifts,

\[
\boxed{
\max\{
\#\text{cofactor phases},
\#\text{canonical lift differences}
\}
\ge R\,M^{-o(1)}.
}
\]

The lift difference is not an invented label: in C04's canonical code it
is exactly the physical chord gap
\[
U_1-U_0=x'-y'.
\]

---

## 1. Canonical two-representative code at fixed inner pair

For
\[
j=x-y,\qquad j'=x'-y',
\]
let
\[
a\in\{1,\ldots,p-1\}
\]
be the least positive residue satisfying
\[
j\equiv a j'\pmod p.
\tag{1}
\]

C04 attaches the two deterministic directions
\[
(1,a),\qquad(1,a-p)
\]
and the exact first lifts
\[
U_0=\frac{j-a j'}p,
\qquad
U_1=\frac{j-(a-p)j'}p.
\tag{2}
\]
Their difference is the exact identity
\[
\boxed{
U_1-U_0=j'=x'-y'.
}
\tag{3}
\]

At fixed \(V_0=(y,x')\), the triple
\[
(a,U_0,U_1)
\tag{4}
\]
already determines the physical first transition:
\[
j'=U_1-U_0,\qquad
y'=x'-j',
\]
\[
j=a j'+pU_0,\qquad
x=y+j.
\tag{5}
\]
The cofactor lifts in the full C04 code are then determined by the
reconstructed physical record.

Thus the canonical code is especially rigid on a fixed-inner fan: no
arbitrary primitive-direction menu remains.

---

## 2. Nonsplit slopes have subpower multiplicity

Checkpoint 06 gives the exact congruence equation
\[
P(y+a r)-P(y)+P(x'-r)-P(x')=0\pmod p,
\qquad
r=x'-y'.
\tag{6}
\]
After division by the nonzero \(r\), this is a quadratic in \(r\):
\[
a_P(a^3-1)r^2+
\left[a^2(3a_Py+b_P)+(3a_Px'+b_P)\right]r
+aP'(y)-P'(x')=0.
\tag{7}
\]

Unless (7) is identically zero, fixed \((V_0,a)\) admits at most two
residue values \(r\), hence only
\[
M^{o(1)}
\tag{8}
\]
physical records at critical \(M/p=n^{o(1)}\).

Call these slopes **nonsplit**.

The cofactor/Jacobi phase is
\[
\lambda=a-a^{-1}\pmod p.
\tag{9}
\]
The map \(a\mapsto\lambda\) has fibres of size at most two. Therefore if
\(R_{\rm ns}\) fan records use nonsplit slopes,
\[
\boxed{
\#\{\lambda\text{ on the nonsplit fan}\}
\ge R_{\rm ns}M^{-o(1)}.
}
\tag{10}
\]

---

## 3. Split slopes are automatically lift-difference-rich

If (7) is identically zero, checkpoint 06 shows
\[
a^3=1.
\tag{11}
\]
There are at most three such residue slopes.  The \(a=1\) symmetric
depressed branch and, on the depressed pure-cube component, the possible
nontrivial cube-root branches are the only cases.

Fix one such split \(a\).  By (3),
\[
U_1-U_0=x'-y'.
\]
Since \(x'\) is fixed by \(V_0\), the value \(U_1-U_0\) determines the
physical endpoint \(y'\) exactly.  Once \(y'\) and \(a\) are fixed, (1)
determines the residue of \(x\); on the retained root core this leaves only
the usual \(M^{o(1)}\) physical lift multiplicity.

Hence for one fixed split slope,
\[
\boxed{
\#\{U_1-U_0\}
\ge
\#\{\text{records on this slope}\}\,M^{-o(1)}.
}
\tag{12}
\]

Because there are only \(O(1)\) split slopes, if \(R_{\rm sp}\) records
lie in the split branch then
\[
\boxed{
\#\{U_1-U_0\text{ on the split fan}\}
\ge R_{\rm sp}M^{-o(1)}.
}
\tag{13}
\]

Thus the split branch is not a large fixed-code block.  Its only possible
linear multiplicity is paid for by linear spread in an exact canonical
lift coordinate.

---

## 4. Uniform dichotomy

Since
\[
R=R_{\rm ns}+R_{\rm sp},
\]
one of these two terms is at least \(R/2\).  Combining (10) and (13),
\[
\boxed{
\max\left(
\#\{\lambda\},
\#\{U_1-U_0\}
\right)
\ge R\,M^{-o(1)}.
}
\tag{14}
\]

This holds for a fixed compressed inner pair without fixing the exact
carry \(t\).  It is therefore stronger in this fan geometry than B01's
generic fixed-\(t\) phase-or-first-lift spread statement.

The second coordinate in (14) is especially concrete:
\[
U_1-U_0=j'=x'-y'.
\]
So the lift-rich branch is equivalently a family with linearly many
distinct physical outer endpoints \(y'\) relative to the fixed inner
endpoint \(x'\).

The same dichotomy holds for the second original transition after the
finite role/orientation change.

---

## 5. Consequence for the remaining small-row reverse load

On a dyadic block \(N_g\asymp G,N_h\asymp H\), a reverse weighted load
\[
D_{G,H}(V)\ge X
\]
requires
\[
R\gg XGH
\tag{15}
\]
physical fan atoms, up to subpower factors.

Therefore any polynomial violation of the Schur target in the residual
\(GH<n\) box forces, on at least one of the two original transitions,
\[
\boxed{
\#\{\lambda\}
\ \text{or}\
\#\{U_1-U_0\}
\gg XGH\,M^{-o(1)}.
}
\tag{16}
\]

There is no remaining bounded direction/code menu to which a pointwise
fibre theorem can be applied.

---

## 6. Exact analytic successor

Equation (14) is a support theorem, not yet a cancellation theorem.

The next closing estimate must keep one of these spread coordinates before
absolute values:

1. **phase-rich branch:** retain
   \[
   \lambda=a-a^{-1}
   \]
   inside A01's cofactor-chirp / exact-level operator;
2. **lift-difference-rich branch:** retain
   \[
   U_1-U_0=x'-y'
   \]
   as an integer Fourier/Hilbert coordinate through the B09/A01
   realignment.

A mere count of many phases or many lift values is insufficient; A08.20
and the A01 rank-one chirp obstruction remain mandatory controls.

No global STATUS.md or HANDOFF.md edit is made.
