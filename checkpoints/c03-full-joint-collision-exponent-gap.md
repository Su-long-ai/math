# C03 checkpoint 51 — full joint-fibre closure still leaves a global moment gap; no further local closing theorem can finish the scalar bound

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED exponent integration audit after C01/C04 joint-pair-state closure. Scalar eighth remains OPEN.

The latest parallel results close the local geometry which C03 checkpoints 49--50 were attacking:

- C01 removes the free-root factor from the genuine joint voltage/holonomy pair-state graph;
- C04 proves the full fixed-center walk-fibre theorem including its exceptional boundary menu;
- C04 obtains
  \[
  \boxed{
  \mathcal E_{H,\nu}
  \ll
  M^{o(1)}J_t^4
  \left(
  A_t^2B_t^2+U_tB_t^3
  \right),
  \qquad
  U_t\le n^{1+o(1)}.
  }
  \tag{1}
  \]

This checkpoint inserts (1) into the strongest current hard-level ledger and compares it with the exact C08 lower bound.

The result is negative but decisive:

> even after the local pair-state degree has been improved from \(nM^{o(1)}\) to \(M^{o(1)}\), the current global moment inequalities are still separated from contradiction by a large fixed power of \(n\).

Therefore another one-edge, fourth-edge, fixed-boundary, or fixed-center fibre theorem cannot close the scalar eighth. The successor must improve the **global weighted moment / coefficient-placement step**.

## 1. Hard-level ledger

On the jointly selected exact level \(t\), write
\[
A=A_t,\qquad
B=B_t,\qquad
J=J_t,\qquad
D=D_t.
\]

C01/C08 give, for a scalar power failure of exponent \(\delta>0\),
\[
\boxed{
D\ge n^{1+\delta-o(1)}A,
}
\tag{2}
\]
\[
\boxed{
D\ge n^{\delta-o(1)}B,
}
\tag{3}
\]
\[
\boxed{
D\ge n^{1+\delta-o(1)}J,
}
\tag{4}
\]
and
\[
D\le A^2.
\tag{5}
\]

Thus
\[
A\le Dn^{-1-\delta+o(1)},
\tag{6}
\]
\[
B\le Dn^{-\delta+o(1)},
\tag{7}
\]
\[
J\le Dn^{-1-\delta+o(1)}.
\tag{8}
\]

The endpoint load satisfies
\[
U_t\le n^{1+o(1)}.
\tag{9}
\]

## 2. Exact C08 joint-collision lower in terms of \(D\)

The positive Cartesian/common-boundary chain gives
\[
\Theta
\gg
D^4n^{-6-o(1)}.
\tag{10}
\]

The genuine joint word invariants
\[
(H,\nu)\in\mathbf F_p\times\mathbf F_p^\times
\]
have
\[
p=n^{2+o(1)}.
\]

Therefore C08's exact joint-cell Cauchy/Plancherel identity gives
\[
\mathcal E_{H,\nu}
\ge
\frac{\Theta^2}{p(p-1)}.
\]

Using (10),
\[
\boxed{
\mathcal E_{H,\nu}
\gg
D^8n^{-16-o(1)}.
}
\tag{11}
\]

At the minimal hard scale
\[
D\ge n^{2+2\delta-o(1)},
\]
equation (11) is the familiar
\[
\mathcal E_{H,\nu}\ge n^{16\delta-o(1)}.
\]

The \(D\)-form (11) is the correct normalization for comparison with the latest upper theorem.

## 3. Insert the hard ledger into the full C04 upper

C04's latest full joint-collision upper is
\[
\mathcal E_{H,\nu}
\ll
M^{o(1)}
J^4
\left(
A^2B^2+nB^3
\right).
\tag{12}
\]

### First term

Using (6)--(8),
\[
\begin{aligned}
J^4A^2B^2
&\le
\left(Dn^{-1-\delta}\right)^4
\left(Dn^{-1-\delta}\right)^2
\left(Dn^{-\delta}\right)^2
n^{o(1)}
\\
&=
\boxed{
D^8n^{-6-8\delta+o(1)}.
}
\end{aligned}
\tag{13}
\]

Compare with (11):
\[
\frac{
D^8n^{-6-8\delta}
}{
D^8n^{-16}
}
=
\boxed{
n^{10-8\delta+o(1)}.
}
\tag{14}
\]

Since the scalar-failure range has \(\delta\le1+o(1)\) from
\[
D\le A^2\le n^{4+o(1)}
\]
and
\[
D\ge n^{2+2\delta-o(1)},
\]
the exponent in (14) remains positive throughout the admissible range.

Thus the first C04 term cannot contradict the C08 lower using the current hard ledger.

### Second term

Again using (7)--(8),
\[
\begin{aligned}
nJ^4B^3
&\le
n
\left(Dn^{-1-\delta}\right)^4
\left(Dn^{-\delta}\right)^3
n^{o(1)}
\\
&=
\boxed{
D^7n^{-3-7\delta+o(1)}.
}
\end{aligned}
\tag{15}
\]

Relative to (11),
\[
\frac{
D^7n^{-3-7\delta}
}{
D^8n^{-16}
}
=
\frac{
n^{13-7\delta}
}{D}.
\tag{16}
\]

Using only the hard lower
\[
D\ge n^{2+2\delta-o(1)}
\]
gives
\[
\boxed{
\frac{\text{upper}_2}{\text{lower}}
\le
n^{11-9\delta+o(1)}.
}
\tag{17}
\]

Again this is not contradictory on the full admissible small-\(\delta\) regime.

## 4. The same conclusion from the per-cell viewpoint

The local joint pair-state theorem gives a generic joint-cell mass
\[
M_{H,\nu}\ll M^{o(1)}J^4.
\tag{18}
\]

Without any global positive majorant, this already implies
\[
\mathcal E_{H,\nu}
\le
(\max_{H,\nu}M_{H,\nu})
\Theta
\ll
M^{o(1)}J^4\Theta.
\tag{19}
\]

Cauchy's lower gives
\[
\mathcal E_{H,\nu}
\ge
\Theta^2n^{-4-o(1)}.
\tag{20}
\]

A contradiction from (19)--(20) would require
\[
\Theta
\gg
n^4J^4.
\tag{21}
\]

Using the known lower
\[
\Theta\gg D^4n^{-6-o(1)},
\]
a sufficient condition would be
\[
\boxed{
J\ll Dn^{-5/2-o(1)}.
}
\tag{22}
\]

But the hard-level selector currently gives only
\[
\boxed{
J\le Dn^{-1-\delta+o(1)}.
}
\tag{23}
\]

For the relevant
\[
0<\delta\le1,
\]
there remains at least an
\[
n^{1/2-o(1)}
\]
gap even at the strongest endpoint \(\delta=1\), and a much larger gap for small \(\delta\).

This reformulation shows directly why removing the free-root \(n\) factor was important but not terminal.

## 5. Consequence: local arithmetic is no longer the bottleneck

The following local issues are now closed on the genuine joint carrier:

- eighth-edge closing;
- fixed-source joint voltage/holonomy fibre;
- fixed-center two-neighbor \((Z,Q)\) fibre;
- free companion-root factor;
- exceptional boundary menu;
- non-birational label-curve possibility.

Yet (14) and (17) show the scalar exponent gap remains.

Therefore the current obstruction is **global**:

\[
\boxed{
\text{the common-boundary / Cartesian amplification and its weighted moments
lose too much before the final joint-cell rigidity is used.}
}
\tag{24}
\]

A stronger local completion bound cannot improve a degree already equal to \(M^{o(1)}\).

## 6. What kind of improvement would actually matter

There are three routes with the correct scale.

### Route A — coefficient placement before Cartesian squaring

Use C02's weighted short-theta / voltage-rainbow carrier, but prove that its arm coefficients are literal coefficients of the signed physical
\[
K_{\xi,\chi}
\]
operator before the positive common-boundary square.

This can replace a positive \(L^1\)-type amplification by genuine spectral orthogonality.

### Route B — centered Mellin branch

C08 checkpoint 23 gives the exact dichotomy:
\[
\text{power-large nonprincipal Mellin energy}
\quad\text{or}\quad
\text{polynomial quotient-phase support}.
\]

On the centered branch, use C03 checkpoint 48's Hilbert-valued signed amplification directly rather than going through the positive \(\Theta\).

### Route C — improve the global \(J\)-moment, not the local fibre

Equation (22) identifies the required scale:
a direct joint-cell route would need roughly
\[
J\lesssim Dn^{-5/2}
\]
or an averaged substitute of comparable strength.

The present
\[
J\le Dn^{-1-\delta}
\]
cannot reach that scale for arbitrary small fixed \(\delta\).

Thus another fixed-center fibre theorem is not a viable Route C.

## 7. Updated C03 frontier

**CLOSED / superseded**
- generic joint pair-state fibre;
- explicit common-component classification as a necessary bottleneck;
- free-root factor.

**EXACT GLOBAL GAP**
\[
\mathcal E_{H,\nu}^{\rm lower}
\gg
D^8n^{-16},
\]
versus
\[
\mathcal E_{H,\nu}^{\rm upper}
\ll
J^4(A^2B^2+nB^3).
\]

**NEXT**
Prioritize coefficient placement for the weighted voltage-rainbow short carrier, because it attacks the amplification loss itself. In parallel, retain the centered-Mellin/phase-rich dichotomy as the alternative signed route.

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
