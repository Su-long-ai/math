# C03 checkpoint 43 — two-port Hilbert–Schmidt mass is bounded by shared-root energy times harmonic row load

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED weighted operator upper bound / exact remaining load. Scalar eighth remains OPEN.

Main's exact two-port normal form writes the retained cross-code walk matrix as
\[
M=XDY,
\qquad
\Theta_{\rm all}=\|M\|_{HS}^2,
\]
where the intermediate state retains the full center record and the exact cross-code.

C08 proves that a shared graph-gap/character projector cannot by itself create a net Hilbert–Schmidt power saving.  The correct remaining norm is therefore a physical port/load quantity.

This checkpoint gives an exact positive upper bound for that quantity using the **same-level shared-root energy already paid by A05/C08**.

At one fixed exact level \(t\), define
\[
w_R=\frac1{N_{g(R)}},
\]
\[
A_x(t)
=
\sum_{R:x\in V(R)}w_R,
\]
\[
B_t
=
\sum_x A_x(t)^2,
\]
and
\[
\boxed{
J_t
=
\sum_R w_R^2
=
\sum_g\frac{C_g(t)}{N_g^2}.
}
\tag{1}
\]

Then the two-port analysis and synthesis matrices obey
\[
\boxed{
\|X\|_{HS}^2
\ll
B_tJ_t,
\qquad
\|Y\|_{HS}^2
\ll
B_tJ_t.
}
\tag{2}
\]

Consequently
\[
\boxed{
\Theta_{\rm all}
=
\|XDY\|_{HS}^2
\le
\|X\|_{HS}^2\|Y\|_{HS}^2
\ll
B_t^2J_t^2.
}
\tag{3}
\]

All constants are only the fixed two-port role/orientation multiplicities.

Using A01's fixed-translation partner theorem,
\[
J_t\le M^{o(1)}H_p(t),
\]
where
\[
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

Thus
\[
\boxed{
\Theta_{\rm all}
\ll
M^{o(1)}B_t^2H_p(t)^2.
}
\tag{4}
\]

This shows that after all local B09/voltage/companion fibres are closed, the two-port HS carrier has exactly the obstruction already isolated independently by C06/C08:

\[
\boxed{
\text{shared-root load }B_t
\times
\text{harmonic-row load }H_p(t).
}
\]

No new prefix or Fourier multiplicity remains in the positive carrier.

## 1. Two-port boundary distributions

Use main's exact two-port notation.

For a center record \(r\), let
\[
N_r=N_{g(r)}.
\]

The port-1 boundary distribution is
\[
L_r(a)
=
\sum_{\substack{s:\ \mathrm{port}(s)=1\\a(r,s)=a}}
\frac1{N_rN_{g(s)}}.
\tag{5}
\]

The port-2 distribution is
\[
R_r(b)
=
\sum_{\substack{u:\ \mathrm{port}(u)=2\\b(r,u)=b}}
\frac1{N_rN_{g(u)}}.
\tag{6}
\]

Refinement by the exact cross-code only splits these positive masses.

## 2. One boundary bucket is controlled by the rooted record mass

If
\[
a(r,s)=a,
\]
then the selected physical boundary root \(a\) belongs to the outer record \(s\).

Therefore
\[
\sum_{\substack{s:\ a(r,s)=a}}
\frac1{N_{g(s)}}
\le
C_{\rm role}\,A_a(t),
\tag{7}
\]
where \(C_{\rm role}=O(1)\) accounts only for the fixed finite role/orientation choices.

Hence
\[
\boxed{
L_r(a)
\le
\frac{C_{\rm role}}{N_r}A_a(t).
}
\tag{8}
\]

Similarly
\[
\boxed{
R_r(b)
\le
\frac{C_{\rm role}}{N_r}A_b(t).
}
\tag{9}
\]

This uses the true reciprocal row weights.

## 3. Hilbert–Schmidt norm of one port

Square (8), sum over graph boundary roots \(a\), then sum over center records \(r\):
\[
\begin{aligned}
\sum_{r,a}L_r(a)^2
&\le
C_{\rm role}^2
\sum_r\frac1{N_r^2}
\sum_a A_a(t)^2\\
&=
C_{\rm role}^2J_tB_t.
\end{aligned}
\]

Thus
\[
\boxed{
\|L\|_{HS}^2
\ll
J_tB_t.
}
\tag{10}
\]

The cross-code-refined matrix \(X\) contains the unrefined \((r,0)\) columns and the refined \((r,\sigma)\) columns.

Because the code classes partition the port neighbors,
\[
\sum_\sigma L_{r,\sigma}(a)^2
\le
\left(\sum_\sigma L_{r,\sigma}(a)\right)^2
=
L_r(a)^2.
\]

Therefore adding the refined columns costs only another absolute factor:
\[
\boxed{
\|X\|_{HS}^2
\ll
B_tJ_t.
}
\tag{11}
\]

The same proof gives
\[
\boxed{
\|Y\|_{HS}^2
\ll
B_tJ_t.
}
\tag{12}
\]

## 4. Two-port HS square

Since
\[
M=XDY
\]
and
\[
\|D\|_{\rm op}=1,
\]
\[
\|M\|_{HS}
\le
\|X\|_{HS}\|D\|_{\rm op}\|Y\|_{\rm op}
\le
\|X\|_{HS}\|Y\|_{HS}.
\]

Squaring and using (11)--(12),
\[
\boxed{
\Theta_{\rm all}
=
\|M\|_{HS}^2
\ll
B_t^2J_t^2.
}
\tag{13}
\]

C01's off-diagonal common-boundary mass satisfies
\[
0\le\Theta\le\Theta_{\rm all},
\]
so the same upper bound holds for \(\Theta\).

No graph-gap Fourier projector, voltage pigeonhole or closing-edge flattening is used.

## 5. Convert \(J_t\) to the harmonic-row load

A01's fixed-translation partner theorem gives
\[
C_g(t)\le M^{o(1)}N_g.
\tag{14}
\]

Therefore
\[
J_t
=
\sum_g\frac{C_g(t)}{N_g^2}
\le
M^{o(1)}
\sum_{g:C_g(t)>0}\frac1{N_g}.
\]

Hence
\[
\boxed{
J_t
\le
M^{o(1)}H_p(t).
}
\tag{15}
\]

Substitute into (13):
\[
\boxed{
\Theta
\ll
M^{o(1)}
B_t^2H_p(t)^2.
}
\tag{16}
\]

## 6. Interface with C08's jointly selected level

C08 checkpoint 13 selects one exact nonzero level \(t_*\) satisfying simultaneously
\[
D_{t_*}
\ge
n^{1+\delta-o(1)}A_{t_*},
\tag{17}
\]
\[
D_{t_*}
\ge
n^{\delta-o(1)}B_{t_*},
\tag{18}
\]
and
\[
A_{t_*}\ge n^{1+\delta-o(1)}.
\]

The same level has the common-boundary lower chain
\[
\Theta
\gg
\frac{D_{t_*}^4}{M^{o(1)}n^6}
\tag{19}
\]
whenever the quadratic amplification terms dominate.

Combining (16) and (19) gives the necessary obstruction inequality
\[
\boxed{
D_{t_*}^2
\ll
M^{o(1)}
n^3B_{t_*}H_p(t_*).
}
\tag{20}
\]

Thus any scalar power failure which reaches the two-port carrier must have a genuinely large harmonic-row load after the paid shared-root budget is inserted.

Using (18),
\[
\boxed{
D_{t_*}
\ll
M^{o(1)}
n^{3-\delta}H_p(t_*).
}
\tag{21}
\]

This is not yet contradictory for arbitrarily small \(\delta\), but it removes every carrier multiplicity except the harmonic-row obstruction.

## 7. Relation to C06

C06 proves
\[
W_p(t)H_p(t)
=
\frac{A_tH_p(t)}{n^2}.
\]

A power-large harmonic obstruction forces a superlinear fixed-level physical record family.

Equation (20) explains why that quantity appears naturally from the two-port operator itself: after the rooted shared mass \(B_t\) is paid, the only surviving port norm is exactly
\[
H_p(t).
\]

So C06's inverse is not an auxiliary detour. It is the deterministic inverse theorem for the last positive two-port norm.

## 8. What this closes and what remains

Closed in the positive two-port carrier:

- common-boundary extraction;
- prefix-copy artefact;
- local boundary-root multiplicity;
- cross-code duplication;
- same-level shared-root load, isolated as \(B_t\);
- row-population normalization inside \(J_t\).

Remaining:
\[
\boxed{
H_p(t)
=
\sum_{g:C_g(t)>0}\frac1{N_g}.
}
\]

A final proof must use the structure forced when \(H_p(t)\) is large together with the same-level endpoint-disjoint matching supplied by C08.

## 9. Successor

Use C08's same-level matching
\[
\nu_{t_*}\ge n^{\delta-o(1)}
\]
together with C06's superlinear-record consequence of large \(H_p(t_*)\).

The next falsifiable target is:

> on one fixed exact level with \(B_t\) light, a power-large harmonic-row load \(H_p(t)\) and a polynomial endpoint-disjoint matching force a cycle-rich selector family retaining the A05/B03 exact codes.

If such a selector survives with only subpower loss, the fixed-edge-book / return-germ machinery applies without reopening normalization.

If it fails, the loss in selector retention is the exact remaining obstruction.

## 10. Verdict

**PROVED:** the exact two-port Hilbert–Schmidt carrier is bounded by
\[
B_t^2J_t^2
\]
and hence by
\[
M^{o(1)}B_t^2H_p(t)^2.
\]

**ONLY POSITIVE CARRIER LOAD LEFT:** harmonic-row mass \(H_p(t)\).

**NEXT:** structural inverse on the jointly selected shared-root-light exact level.
