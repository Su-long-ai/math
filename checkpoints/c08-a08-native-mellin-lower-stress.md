# C08 native stress — A08 exact-\(t\) matching has large positive mass but only baseline-scale Mellin participation

**Status: PROVED native counterexample to any hereditary positive-mass \(\Rightarrow\) CP48-character-lower implication. Not a counterexample to the scalar eighth.**

The current C08 owner task is to red-team the only live C03 CP48 interface:
\[
\text{scalar hard-cell lower}
\quad\Longrightarrow\quad
\mathcal E_\chi
=
\frac1{p-1}\sum_\chi |Q_\chi|^2
\gg
M^{o(1)}n^2S.
\tag{1}
\]

A dangerous shortcut would be to infer (1) merely from:

- one exact nonzero level \(t\);
- genuine reciprocal row weights \(1/(N_gN_h)\);
- endpoint-disjoint physical records;
- the correct physical B09 product phase;
- bounded rooted phase fibres / broad phase support;
- large positive endpoint-disjoint mass \(S\).

That implication is false even on the known native A08 exact-carry family.

On the existing \(p=10007\), \(R=100\) A08 fixture, after reconstructing the
**full row populations \(N_g\) on the complete 400-root set**, the selected
100-record exact-\(t\) matching has

\[
\boxed{S=32.8365773815\ldots}
\tag{2}
\]

but its exact physical product-phase Mellin energy is only

\[
\boxed{
\mathcal E_\chi
=
0.809170600566\ldots
}
\tag{3}
\]

with

\[
\boxed{
\mathcal E_{\rm princ}
=
0.107759425758\ldots,
\qquad
\mathcal E_{\rm np}
=
0.701411174809\ldots.
}
\tag{4}
\]

Here \(n=400\), so

\[
\boxed{
\frac{\mathcal E_\chi}{n^2S}
=
1.54015\times10^{-7}.
}
\tag{5}
\]

Thus the character energy is not merely below the CP48 trigger; it is smaller
by more than six orders of magnitude on this concrete native fixture.

This proves:

> **No theorem using only the positive fixed-level mass, true row weights,
> endpoint-disjointness, and local phase-fibre control can imply the CP48
> lower in a hereditary way.**

The missing scalar-to-Mellin lower must use an additional property that the
A08 matching does not have — in particular the supercritical/superlinear
reuse forced by an actual scalar power counterexample, or a signed scalar
identity before the positive matching reduction.

This is exactly the scope distinction requested by the current owner routing.

---

## 1. Native A08 family

Use the already-integrated affine family
\[
(x_r,y_r,z_r,w_r)
=
pB+rV,
\qquad
1\le r\le R,
\]
with
\[
p=10007,
\]
\[
B=(5661696,10893168,54336,2808),
\]
\[
V=(289,78,2809,2808).
\]

For \(P(X)=X^3\), every record has the same exact nonzero level
\[
\boxed{
t_0
=
-1111111014653925143040\,p^3.
}
\tag{6}
\]

Take
\[
R=100.
\]
The 400 physical roots are pairwise distinct.

Modulo \(p\), the two record chords are radial:
\[
c_r=(289r,78r),
\qquad
c'_r=(2809r,2808r).
\tag{7}
\]

The original first-chord row colours
\[
g_r=P(x_r)-P(y_r)\pmod p
\]
are pairwise distinct for \(1\le r\le100\).

---

## 2. Reconstruct the true row populations

Let
\[
A
\]
be the complete union of the 400 physical roots.

For every residue row \(g\), compute
\[
\boxed{
N_g
=
\#\{(x,y)\in A^2:x\ne y,\ P(x)-P(y)\equiv g\pmod p\}.
}
\tag{8}
\]

No artificial row size is assigned.

For the 100 selected original rows,
\[
\boxed{
9\le N_{g_r}\le29.
}
\tag{9}
\]

For two distinct selected records \(q_r,q_s\), use the genuine row-normalized
positive weight
\[
\boxed{
\omega_{r,s}
=
\frac1{N_{g_r}N_{g_s}}.
}
\tag{10}
\]

All selected records are pairwise endpoint-disjoint, so every ordered
\(r\ne s\) is a valid endpoint-disjoint atom of the selected native
subfamily.

The positive selected mass is
\[
\boxed{
S
=
\sum_{r\ne s}\omega_{r,s}.
}
\tag{11}
\]

The regression evaluates (11) exactly as a rational number and obtains (2).

---

## 3. Use the correct physical product phase

C06 already proves that for the A03 scalar branch the record phase is the
**product**
\[
\boxed{
\Phi(q_r,q_s)
=
\theta(c_r,c_s)\theta(c'_r,c'_s),
}
\tag{12}
\]
not the inverse ratio.

For the radial family,
\[
\theta_{a,b}(r,s)
=
K(a,b)\frac{s(r-s)}{r^2},
\]
hence
\[
\boxed{
\Phi(q_r,q_s)
=
C
\left(
\frac{s(r-s)}{r^2}
\right)^2,
}
\tag{13}
\]
for one fixed nonzero constant \(C\in\mathbf F_p^\times\).

Thus this stress test uses exactly the physically correct B09/A03
multiplicative phase.

---

## 4. Exact weighted phase-cell measure

For
\[
u\in\mathbf F_p^\times,
\]
define
\[
m(u)
=
\sum_{\substack{r\ne s\\\Phi(q_r,q_s)=u}}
\omega_{r,s}.
\tag{14}
\]

Then
\[
\sum_um(u)=S.
\]

Multiplicative character Parseval gives
\[
\boxed{
\frac1{p-1}
\sum_\chi
\left|
\sum_{r\ne s}
\omega_{r,s}\chi(\Phi(q_r,q_s))
\right|^2
=
\sum_um(u)^2.
}
\tag{15}
\]

The right side is exactly the selected-family Mellin participation energy.
Call it
\[
\mathcal E_\chi^{\rm A08}.
\]

The regression gives:

- number of nonempty phase cells:
  \[
  \boxed{3531};
  \]
- largest **unweighted** phase cell:
  \[
  \boxed{66\text{ ordered record pairs}};
  \]
- largest weighted phase-cell mass:
  \[
  \boxed{0.2136566876\ldots};
  \]
- total energy:
  \[
  \boxed{
  \sum_um(u)^2
  =
  0.809170600566\ldots.
  }
  \tag{16}
  \]

So broad support and small rooted fibres coexist with extremely small global
Mellin \(L^2\)-participation.

---

## 5. Principal and nonprincipal pieces

The principal character contributes
\[
\mathcal E_{\rm princ}
=
\frac{S^2}{p-1}.
\tag{17}
\]

For the exact fixture,
\[
\boxed{
\mathcal E_{\rm princ}
=
0.107759425758\ldots.
}
\]

Therefore
\[
\boxed{
\mathcal E_{\rm np}
=
\mathcal E_\chi-\mathcal E_{\rm princ}
=
0.701411174809\ldots.
}
\tag{18}
\]

So the failure of the CP48 trigger is not caused by the principal mode.
The entire nonprincipal family remains tiny.

This is consistent with the C08 principal-baseline theorem:
the principal mode is only baseline-scale, but that fact alone does not force
the nonprincipal energy to be large.

---

## 6. Why the radial formula predicts low participation

Because
\[
R^2=10000<p=10007,
\]
equality of ratios
\[
\frac sr=\frac vu\pmod p
\]
among \(1\le r,s,u,v\le R\) is the ordinary integer relation
\[
su=vr.
\]

One phase value in (13) has at most four possible ratio values
\[
x=s/r
\]
because
\[
[x(1-x)]^2=c
\]
is a quartic equation.

Therefore the unweighted phase energy is bounded by a constant times the
multiplicative energy of the interval:
\[
\sum_u M(u)^2
\ll
\#\{r,s,u,v\le R:su=vr\}.
\tag{19}
\]

Writing every ratio in lowest terms gives the standard elementary bound
\[
\boxed{
\#\{r,s,u,v\le R:su=vr\}
\ll
R^2\log R.
}
\tag{20}
\]

Thus the low phase participation is structural, not a numerical accident.

The true reciprocal row weights in the regression make the energy smaller
still.

---

## 7. Exact scope: what this refutes

This native family refutes any **hereditary** implication of the schematic
form
\[
\boxed{
\text{positive fixed-}t\text{ mass }S
+
\text{true row weights}
+
\text{endpoint disjoint}
+
\text{small phase fibres}
\Longrightarrow
\mathcal E_\chi
\gtrsim n^2S.
}
\tag{21}
\]

Indeed every hypothesis in (21) holds on the selected A08 subfamily while
the conclusion fails by (5).

It also refutes the idea that broad exact phase support must itself generate
large character \(L^2\) energy.

Broad support does the opposite.

---

## 8. Exact scope: what this does NOT refute

The A08 family is a **matching-boundary control**, not a scalar
counterexample.

Its 100 selected records are only linear in the 400-root set size, and the
weighted positive mass (2) is far below the fixed-power supercritical
endpoint-disjoint mass forced by a hypothetical scalar eighth failure.

Therefore this checkpoint does **not** refute a stronger theorem of the form

\[
\boxed{
\text{actual scalar fixed-power excess}
\Longrightarrow
\mathcal E_\chi
\gg n^{2+\delta}S,
}
\tag{22}
\]

provided the proof genuinely uses the superlinear reuse / four-state
structure absent from A08.

This distinction is essential.

The native fixture says exactly where the missing hypothesis must enter.

---

## 9. Consequence for the C08 owner task

The scalar-to-code lower cannot be reconstructed from the final positive
fixed-level graph alone.

Any successful proof must retain at least one of:

1. the original signed/Mellin scalar norm before positive Cartesian
   amplification;
2. a superlinear same-level reuse statistic that excludes the A08
   matching boundary;
3. the genuine four-state difference-product structure from the current
   owner frontier;
4. a quantitative lower on nonprincipal residue variance derived from the
   original scalar Fourier integral, not from support diversity.

Thus the current CP48 trigger is a legitimate **upper endpoint**, but its
lower input must come from earlier in the scalar chain.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
