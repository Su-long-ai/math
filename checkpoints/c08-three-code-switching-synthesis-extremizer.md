# C08 sharp three-code dual extremizer — optimal \((\tau,W_\square)\) dispersion can still lose the full \(p\) on switching-frequency synthesis

**Status: PROVED exact finite-field dual no-go. Not a physical cubic-root counterexample.**

The current owner frontier combines two facts:

1. the genuine A02/A01 four-state difference-product energy in the native
   labels
   \[
   (\tau,W_\square)
   \]
   has a power-saving upper bound;
2. C03 CP48 needs a large one-character Mellin energy after the exact
   switching-frequency variable has been coherently synthesized.

A tempting route is to hope that sufficiently good joint
\((\tau,W_\square)\)-dispersion itself forces the CP48 character lower or
prevents a character-light scalar branch.

That is false in the strongest possible way.

There is an exact three-code model with

- point-weight cap at the genuine \(n^{-2}\) scale;
- total mass \(1\);
- code fibre \(1\);
- the **literal split product**
  \[
  W_\square=-\Delta A\,\Delta B;
  \]
- every fixed nonzero \((\tau,W_\square)\) fibre of size at most \(2\);
- normalized joint four-state energy
  \[
  \asymp p^{-2},
  \]
  which is one full factor \(p^{-1}\) *better* than the \(p^{-1}\)
  (= \(n^{-2}\)) sufficient target at \(p\asymp n^2\);

yet after summing the exact switching frequency \(\tau\), the residue/Mellin
energy is
\[
\asymp p^{-1},
\]
and the ratio is **exactly**
\[
p-1.
\]

Thus the entire additive Cauchy price over switching frequencies can be
saturated even when the genuine four-state product geometry is essentially
perfect.

Conclusion:

\[
\boxed{
\text{four-state }(\tau,W)\text{ dispersion alone cannot replace the
signed switching-frequency phase.}
}
\]

The missing scalar-to-Mellin step must retain the additive
switching-frequency transform / cofactor phase before synthesis.  This is
exactly the obstruction already isolated qualitatively by A01; the present
model is a sharp quantitative dual extremizer.

---

## 1. Exact three-code model

Let
\[
G=\mathbf F_p^\times,
\qquad
R=p-1.
\]

For each
\[
u\in G
\]
define one three-code point
\[
\boxed{
z_u=(C_u,A_u,B_u)=(u,u,u^{-1}).
}
\tag{1}
\]

Give every point equal positive weight
\[
\boxed{
F(z_u)=\frac1R.
}
\tag{2}
\]

Then
\[
\|F\|_1=1,
\qquad
\|F\|_\infty=\frac1R\asymp p^{-1}\asymp n^{-2}.
\tag{3}
\]

So the point-weight scale is exactly the genuine A01 normalized
three-code scale.

The code map is injective.

---

## 2. Native difference labels

For an ordered pair
\[
u\ne v
\]
put
\[
\tau=C_v-C_u=v-u
\tag{4}
\]
and use the exact A03 split product
\[
W_\square
=
-(A_v-A_u)(B_v-B_u).
\]

Since
\[
A_v-A_u=v-u,
\]
\[
B_v-B_u
=
v^{-1}-u^{-1}
=
-\frac{v-u}{uv},
\]
we get
\[
\boxed{
W_\square(u,v)
=
\frac{(v-u)^2}{uv}.
}
\tag{5}
\]

Both labels are nonzero for
\[
u\ne v.
\]

Thus the model lives entirely in the nondegenerate
\[
\tau\ne0,\qquad W_\square\ne0
\]
sector.

---

## 3. Fixed \((\tau,W)\) fibre is at most two

Fix
\[
\tau\ne0.
\]

Write
\[
v=u+\tau
\]
and scale
\[
x=u/\tau.
\]

The admissible domain is
\[
x\in\mathbf F_p\setminus\{0,-1\}.
\]

Equation (5) becomes
\[
\boxed{
W_\square
=
\frac1{x(x+1)}.
}
\tag{6}
\]

For prescribed
\[
W_\square=c\ne0,
\]
\[
x(x+1)=c^{-1},
\]
a quadratic equation.

Therefore
\[
\boxed{
N_{\tau,c}\le2.
}
\tag{7}
\]

In fact the involution
\[
x\longmapsto -x-1
\]
describes the fibres exactly.  It has one fixed point
\[
x=-\frac12.
\]

For every fixed \(\tau\),

- one \(c\)-cell has multiplicity \(1\);
- \((p-3)/2\) cells have multiplicity \(2\).

Hence the unweighted fixed-\(\tau\) collision energy is
\[
\boxed{
\sum_c N_{\tau,c}^2
=
1+4\frac{p-3}{2}
=
2p-5.
}
\tag{8}
\]

---

## 4. Joint four-state energy is \(O(p^{-2})\)

The weighted correlation in one \((\tau,c)\)-cell is
\[
\mathcal N_{\tau,c}
=
\frac{N_{\tau,c}}{R^2},
\tag{9}
\]
because each ordered pair carries the product weight
\[
R^{-2}.
\]

There are \(R=p-1\) nonzero switching frequencies.

Using (8),
\[
\sum_{\tau\ne0,c\ne0}
|\mathcal N_{\tau,c}|^2
=
\frac{R(2p-5)}{R^4}.
\]

Therefore
\[
\boxed{
E_{\rm joint}
:=
\sum_{\tau,c}
|\mathcal N_{\tau,c}|^2
=
\frac{2p-5}{(p-1)^3}
\asymp
\frac2{p^2}.
}
\tag{10}
\]

At
\[
p=n^{2+o(1)},
\]
\[
E_{\rm joint}
=
n^{-4+o(1)}.
\]

This is substantially smaller than the A02 sufficient target
\[
n^{-2+o(1)}
=
p^{-1+o(1)}.
\]

So the model has **better-than-required native four-state dispersion**.

---

## 5. Synthesize the switching frequency

Now forget \(\tau\) and retain only
\[
W_\square.
\]

Put
\[
t=v/u\in\mathbf F_p^\times.
\]

Then
\[
W_\square
=
\frac{(t-1)^2}{t}
=
t+t^{-1}-2.
\tag{11}
\]

For every fixed ratio
\[
t\ne1
\]
there are exactly
\[
R
\]
ordered pairs
\[
(u,v)=(u,tu).
\]

The map
\[
t\longmapsto t+t^{-1}-2
\]
is invariant under
\[
t\leftrightarrow t^{-1}.
\]

On
\[
G\setminus\{1\},
\]
the only fixed point is
\[
t=-1.
\]

Therefore the residue cells have:

- one cell of unweighted mass \(R\);
- \((p-3)/2\) cells of unweighted mass \(2R\).

After pair weight \(R^{-2}\), the Mellin/residue \(L^2\)-energy is
\[
E_W
=
\frac{
R^2
+
\frac{p-3}{2}(2R)^2
}{R^4}.
\]

Hence
\[
\boxed{
E_W
=
\frac{2p-5}{(p-1)^2}
\asymp
\frac2p.
}
\tag{12}
\]

---

## 6. Exact loss is the full switching-frequency factor

Divide (12) by (10):
\[
\boxed{
\frac{E_W}{E_{\rm joint}}
=
p-1.
}
\tag{13}
\]

So the loss from
\[
(\tau,W)
\]
to
\[
W
\]
is exactly the full number of switching frequencies.

Equivalently, the Cauchy inequality
\[
\left|
\sum_\tau\mathcal N_{\tau,c}
\right|^2
\le
(\#\tau)
\sum_\tau|\mathcal N_{\tau,c}|^2
\]
is globally sharp on this model after summing \(c\).

This happens despite the fact that each fixed joint cell contains at most
two physical code pairs.

Thus local code fibres and optimal joint four-state energy do not prevent
coherent switching-frequency synthesis.

---

## 7. Mellin interpretation

By multiplicative character Parseval,
\[
E_W
=
\frac1{p-1}
\sum_\chi
\left|
\sum_{u\ne v}
\frac1{R^2}
\chi(W_\square(u,v))
\right|^2.
\tag{14}
\]

Equation (12) shows that this character energy is only
\[
p^{-1+o(1)},
\]
the natural uniform/baseline scale for a total mass \(1\) distribution over
\(p\) residue values.

So even **excellent** joint four-state dispersion does not create a
super-baseline Mellin lower.

It makes the residue distribution more uniform.

---

## 8. Relation to the A01/A02 obstruction

A01's exact fixed-switch character theorem is strong at one
\[
\tau.
\]

A01's positive switching-frequency theorem also shows that every individual
\(\tau\) is light.

The remaining obstruction was identified as coherent synthesis across many
distinct light switching frequencies.

The present model proves this is not merely a proof artifact:

\[
\boxed{
\text{the full }p\text{-loss can be saturated by an exact split-product
three-code set.}
}
\]

Therefore a successful proof must use a signed transform in \(\tau\) or
another physical phase that couples the different switching frequencies
before taking absolute values.

Another positive incidence bound for fixed \((\tau,W)\), even at constant
fibre, cannot solve this aggregation.

---

## 9. What this model omits

This is still a dual/code model, not a physical root set.

It does not impose the row-factorized cubic Fourier kernel
\[
\widehat f(\gamma,r,s)
=
\frac1{n^2}
\sum_g
\frac{L_gL_{-g}}{N_g},
\]
nor the actual cofactor chirp phases.

Those are exactly the remaining physical inputs capable of defeating the
extremizer.

So the next admissible scalar-to-code theorem must visibly use one of:

1. the exact additive switching phase before \(\tau\)-synthesis;
2. A01 cofactor-chirp orthogonality inside the
   \((\tau,W)\)-energy expansion;
3. an equivalent signed four-state identity on the genuine row-factorized
   kernel.

If a proposed proof only cites the existing MPSS four-state energy upper and
then Cauchy-sums \(\tau\), this model is a sharp counterexample.

---

## 10. Verifier verdict

- exact three-code fibre: **1**;
- point-weight cap: **genuine \(n^{-2}\) scale**;
- fixed \((\tau,W)\) fibre: **\(\le2\)**;
- joint four-state energy: **better than target**;
- switching-frequency synthesis loss: **exactly \(p-1\)**;
- Mellin energy after synthesis: **baseline only**.

Hence the current missing factor is unambiguously a **signed
switching-frequency coherence problem**.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
