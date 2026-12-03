# C04 checkpoint 08 — exact pair partition: only equal full labels admit positive codegree

**Status.** PROVED structural reduction.  
At one fixed nonzero first-prime/exact-carry slice \((p,t)\), every endpoint-disjoint projected-fibre pair falls into four disjoint arithmetic lanes. The only lane that can be treated by a positive same-state codegree is the equal canonical full-label lane; checkpoint 07 makes that lane divisor-thin. All other lanes necessarily require slope/phase or lift separation before absolute values.

This is the precise boundary between the C04 positive-codegree route and the B01/A01 signed route.

## 1. Canonical single labels

For each cleaned p-unit four-root record \(r\), write
\[
j=x-y,\qquad j'=z-w,
\]
and let
\[
a(r)\equiv j(j')^{-1}\pmod p,
\qquad
a(r)\in\{1,\ldots,p-1\}.
\]
Attach the deterministic direction
\[
(1,a(r))
\]
and exact lifts
\[
U(r)=\frac{j-a(r)j'}p,
\qquad
V(r)=\frac{q'-a(r)q}p.
\]
The canonical single full label is
\[
\boxed{\sigma(r)=(a(r),U(r),V(r)).}
\tag{1}
\]

Checkpoint 07 proves that on the only off-diagonal-capable branch
\[
a\ne1,\qquad U\ne0,
\]
one fixed
\[
(p,t,a,U,V)
\]
has only
\[
M^{o(1)}
\]
physical realizations globally across anchors.

## 2. Different slopes cannot share any primitive B03 direction

Let two records have slope residues
\[
\alpha,\beta\in\mathbf F_p^\times.
\]
Suppose one primitive B03 direction \((k,m)\) is admissible for both:
\[
k\alpha\equiv m\pmod p,
\qquad
k\beta\equiv m\pmod p.
\]
Subtract:
\[
k(\alpha-\beta)\equiv0\pmod p.
\]
On the cleaned B03 chart,
\[
p\nmid k.
\]
Therefore
\[
\boxed{\alpha=\beta.}
\tag{2}
\]

Consequently:

> Two records with different projective slopes have **disjoint primitive direction menus modulo \(p\)**.

There is no shared B03 full label to which a positive codegree argument could charge such a pair.

This is not a weakness of the canonical choice \((1,a)\); it is intrinsic to the slope lattices themselves.

## 3. Complete arithmetic partition of one off-diagonal pair

Take two physical records \(r,r'\) at the same fixed \((p,t)\). Exactly one of the following holds.

### Lane A — slope-separated
\[
a(r)\ne a(r').
\tag{3}
\]

By (2), there is no common primitive B03 direction at all.

This lane must be treated through the projective slope / cofactor phase structure, not through a same-state positive codegree.

### Lane B — same slope, first-lift separated
\[
a(r)=a(r'),
\qquad
U(r)\ne U(r').
\tag{4}
\]

The records share the canonical direction but not the first exact line.

This is the genuine integer first-lift-rich lane.

### Lane C — same exact first line, second-lift separated
\[
a(r)=a(r'),
\qquad
U(r)=U(r'),
\qquad
V(r)\ne V(r').
\tag{5}
\]

This is the exact-line / second-lift lane. It is sharp at linear scale: the A08.17 control family can keep one direction and one first lift while \(V\) varies.

At fixed central chord, checkpoint 05 identifies this with exact-carry variation:
\[
t/p=Uq-j'V.
\]

### Lane D — equal canonical full label
\[
(a,U,V)(r)=(a,U,V)(r').
\tag{6}
\]

Only this lane admits a genuine same-full-label positive codegree.

These four lanes partition every pair exactly.

## 4. The equal-full-label lane is divisor-thin

Consider a fixed full state
\[
\sigma=(a,U,V)
\]
at fixed \((p,t)\).

If
\[
a=1
\quad\text{or}\quad
U=0,
\]
checkpoint 07 shows that the projected ordinary defect
\[
h=j-j'
\]
is already fixed by \(\sigma\). Hence such a state contributes no
\[
h\ne h'
\]
projected off-diagonal pair.

On the remaining branch
\[
a\ne1,\qquad U\ne0,
\]
checkpoint 07 gives
\[
\#R_\sigma\le \Delta_\sigma,
\qquad
\Delta_\sigma=M^{o(1)}.
\tag{7}
\]

Therefore for arbitrary nonnegative atom weights \(w_r\),
\[
\left(\sum_{r\in R_\sigma}w_r\right)^2
\le
\Delta_\sigma
\sum_{r\in R_\sigma}w_r^2.
\tag{8}
\]
Summing over \(\sigma\),
\[
\boxed{
\sum_\sigma
\left(\sum_{r\in R_\sigma}w_r\right)^2
\le
M^{o(1)}
\sum_r w_r^2.
}
\tag{9}
\]

Thus the **equal canonical full-label** positive collision mass is at the Hilbert diagonal scale. It cannot carry a fixed-power excess.

This statement preserves whatever original row factor has already been placed inside \(w_r\); no replacement of \(N_g,N_h\) is made.

## 5. Cofactor phase refines the slope-separated lane

Put
\[
\lambda(a)=a-a^{-1}\pmod p.
\tag{10}
\]
If
\[
\lambda(a)=\lambda(b),
\]
then \(a,b\) are roots of the same quadratic
\[
X^2-\lambda X-1=0.
\]
Hence
\[
\boxed{
\#\{a:\lambda(a)=\lambda\}\le2.
}
\tag{11}
\]

Therefore Lane A splits further into:

1. **phase-separated:** \(\lambda(a)\ne\lambda(a')\);
2. **phase-conjugate:** \(a\ne a'\) but \(\lambda(a)=\lambda(a')\), a bounded two-slope lane.

The second lane is bounded in slope multiplicity but is not declared paid globally. The first is the natural input for A01's cofactor-chirp / cycle-trace machinery.

This matches main's newest C01 theorem: after low canonical heights are paid in the small-row box, a surviving fixed-endpoint obstruction is necessarily high-direction and phase-rich.

## 6. Consequence for any supercritical positive residual

After removing the equal-full-label lane by (9), any fixed-power positive excess must be carried by at least one of:

\[
\boxed{
\begin{array}{ll}
\text{(A)}&\text{different slope / phase structure},\\[2mm]
\text{(B)}&\text{same slope but different first lifts }U,\\[2mm]
\text{(C)}&\text{same exact first line but different second lifts }V.
\end{array}
}
\tag{12}
\]

No further **single-state fibre theorem** can close these three lanes, because by definition the interacting records no longer share the corresponding state.

This explains why repeated attempts to refine the positive codegree eventually become circular or erase the off-diagonal.

## 7. Exact route selection

The three live lanes have distinct correct successors.

### A. Slope / phase-separated

Use main C01 checkpoint 06:
- low projective height is already paid;
- the surviving fixed-endpoint family is phase-rich;
- phase cardinality itself is not a saving.

The next estimate must retain the actual phase in A01's signed cofactor-chirp / cycle-trace operator.

### B. First-lift separated

Retain the integer \(U\)-frequency before absolute values. B01's phase-or-lift dichotomy shows that a phase-poor superlinear line-label family must spread in \(U\).

### C. Second-lift separated

Retain \(V\) or equivalently the exact carry relation. In the A05 fixed-chord sharp-linear successor,
\[
T=Uq-j'V
\]
makes \(V\leftrightarrow T\) injective on one fixed \((a,U)\) line, while every \(T\) is simultaneously re-realized by an endpoint-disjoint record in another row.

This is the lane where A02's arbitrary-level transition code should be coupled to the other-row witness; another same-line fibre estimate cannot work.

## 8. Impact

**PROVED.**
- cross-slope pairs cannot share a B03 direction;
- equal-full-label pairs are globally divisor-thin on the live branch;
- every remaining positive excess is forced into explicit slope-, \(U\)-, or \(V\)-separation.

**NOT PROVED.**
- signed cancellation in any of the three separated lanes;
- the full scalar eighth bound.

**NEXT.**
Attack Lane A first because main has already paid its low-height sector. Form the actual C01 small-row coefficient vector with the cofactor phase retained as a Hilbert/Fourier coordinate and test the phase-separated Gram kernel. Keep the bounded phase-conjugate two-slope lane separate rather than absorbing it into a “phase-rich” slogan.
