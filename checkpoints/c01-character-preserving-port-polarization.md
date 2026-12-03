# C01 checkpoint — character-preserving two-port polarization from the exact centered native energy

**Status: PROVED complex weighted port-polarization lower. Scalar eighth remains OPEN at the post-role-switch common-boundary/native-to-B09 integration.**

Let \(\mathcal Q\) be one cleaned fixed-prime/fixed-level physical record family with genuine vertex masses
\[
0\le b_q\le \beta,
\qquad
\mu:=\sum_q b_q\le1,
\qquad
\beta\le n^{-2+o(1)}.
\]

On the live nonzero native-product edge support define
\[
W(q,r)=(A_r-A_q)(B_r-B_q)\in\mathbf F_p^\times.
\]

For one nonprincipal multiplicative character and one native score shift put
\[
F_q(\chi,\tau)
=
\sum_{\substack{r:\\ C_r-C_q=\tau}}
b_r\,\chi(W(q,r)),
\tag{1}
\]
and
\[
S(\chi,\tau)
=
\sum_q b_q F_q(\chi,\tau).
\tag{2}
\]

The exact A01 nonprincipal energy is
\[
\boxed{
\mathcal Q_{\rm np}
=
\frac1{p-1}
\sum_{\chi\ne1}\sum_\tau
|S(\chi,\tau)|^2.
}
\tag{3}
\]

This checkpoint proves that one can pass from (3) to a genuine two-port complex wedge **without discarding the same character**.

There exists one deterministic assignment, independently for every center \(q\),
\[
\varepsilon_q(r)\in\{1,2\},
\]
of every physical neighbor to one of two ports such that, defining
\[
F_{q,i}(\chi,\tau)
=
\sum_{\substack{
r:\ C_r-C_q=\tau,\\
\varepsilon_q(r)=i
}}
b_r\chi(W(q,r)),
\tag{4}
\]
one has
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}\sum_\tau
\operatorname{Re}
\left[
\sum_q b_q
F_{q,1}(\chi,\tau)
\overline{F_{q,2}(\chi,\tau)}
\right]
\ge
\frac14
\left(
\frac{\mathcal Q_{\rm np}}{\mu}
-\beta\mu^2
\right).
}
\tag{5}
\]

Thus on a fixed-power failure
\[
\mathcal Q_{\rm np}\ge n^{-2+\delta-o(1)}
\]
the right side is
\[
\boxed{n^{-2+\delta-o(1)}}.
\tag{6}
\]

Every monomial on the left of (5) is an ordered pair of distinct neighbors
\[
(r,u)
\]
of one actual center \(q\), at the **same native score shift \(\tau\)**, with preserved phase
\[
\boxed{
\chi\!\left(\frac{W(q,r)}{W(q,u)}\right).
}
\tag{7}
\]

C02's two-port role-switch may therefore be applied to these cross-port pairs while keeping (7), the original records, exact row weights, unused roots and all provenance as Hilbert decoration. No positivity replacement is needed.

---

## 1. Centered scalar energy forces shared-center \(L^2\)

For every fixed \((\chi,\tau)\),
weighted Cauchy gives
\[
|S(\chi,\tau)|^2
=
\left|
\sum_q b_qF_q(\chi,\tau)
\right|^2
\le
\mu
\sum_q b_q|F_q(\chi,\tau)|^2.
\tag{8}
\]

Hence
\[
\boxed{
\mathcal E_{\rm ctr}
:=
\frac1{p-1}
\sum_{\chi\ne1}\sum_\tau\sum_q
b_q|F_q(\chi,\tau)|^2
\ge
\frac{\mathcal Q_{\rm np}}{\mu}.
}
\tag{9}
\]

This step keeps the same \(\chi\) and the same \(\tau\); no character or score-shift pigeonhole is used.

## 2. The atomic diagonal is target-scale

Expanding \(|F_q|^2\), the neighbor diagonal is
\[
D_q(\tau)
=
\sum_{\substack{r:\\C_r-C_q=\tau}}
b_r^2.
\tag{10}
\]

Summing \(\tau\) just partitions the target neighbors. Therefore
\[
\begin{aligned}
\mathcal D
&:=
\sum_q b_q\sum_\tau D_q(\tau)\\
&\le
\sum_q b_q\sum_r b_r^2\\
&\le
\beta
\left(\sum_qb_q\right)
\left(\sum_rb_r\right).
\end{aligned}
\]
Thus
\[
\boxed{
\mathcal D\le \beta\mu^2.
}
\tag{11}
\]

Because \(\beta\le n^{-2+o(1)}\), this is already at the scalar target scale.

## 3. Random port split preserves the complex off-diagonal correlation

For each center \(q\), independently assign every neighbor \(r\) to port 1 or 2 with probability \(1/2\).

Fix \(q,\chi,\tau\), and abbreviate
\[
z_r=b_r\chi(W(q,r)).
\]

Then
\[
F_{q,1}=\sum_{\varepsilon_q(r)=1}z_r,
\qquad
F_{q,2}=\sum_{\varepsilon_q(r)=2}z_r.
\]

Since a single neighbor cannot lie in both ports,
\[
F_{q,1}\overline{F_{q,2}}
=
\sum_{r\ne u}
1_{\{\varepsilon_q(r)=1,\varepsilon_q(u)=2\}}
z_r\overline{z_u}.
\tag{12}
\]

For \(r\ne u\),
\[
\Pr[\varepsilon_q(r)=1,\varepsilon_q(u)=2]
=\frac14.
\]
Hence
\[
\mathbb E_\varepsilon
F_{q,1}\overline{F_{q,2}}
=
\frac14
\left(
|F_q|^2-D_q(\tau)
\right).
\tag{13}
\]

The right side is real. Therefore
\[
\mathbb E_\varepsilon
\operatorname{Re}
\left[
F_{q,1}\overline{F_{q,2}}
\right]
=
\frac14
\left(
|F_q|^2-D_q(\tau)
\right).
\tag{14}
\]

Now multiply by \(b_q\), sum \(q,\tau\), and average over the same nonprincipal characters:
\[
\begin{aligned}
\mathbb E_\varepsilon \mathcal C_\varepsilon
&:=
\mathbb E_\varepsilon
\frac1{p-1}
\sum_{\chi\ne1,\tau}
\operatorname{Re}
\left[
\sum_qb_q
F_{q,1}\overline{F_{q,2}}
\right]\\
&=
\frac14
\left(
\mathcal E_{\rm ctr}
-
\frac{p-2}{p-1}\mathcal D
\right).
\end{aligned}
\tag{15}
\]

Using (9) and (11),
\[
\mathbb E_\varepsilon\mathcal C_\varepsilon
\ge
\frac14
\left(
\frac{\mathcal Q_{\rm np}}{\mu}
-\beta\mu^2
\right).
\tag{16}
\]

Therefore at least one deterministic global port assignment satisfies (5).

The assignment depends only on the physical center-neighbor incidence, not on \(\chi\) or \(\tau\).

## 4. Exact physical monomial after the split

Expand one term of
\[
F_{q,1}(\chi,\tau)
\overline{F_{q,2}(\chi,\tau)}.
\]

It is
\[
b_rb_u
\chi(W(q,r))
\overline{\chi(W(q,u))}
\tag{17}
\]
for distinct physical neighbors \(r,u\) satisfying
\[
C_r-C_q=C_u-C_q=\tau.
\]

Therefore
\[
C_r=C_u
\tag{18}
\]
and the phase is exactly
\[
\boxed{
\chi\!\left(
\frac{W(q,r)}{W(q,u)}
\right).
}
\tag{19}
\]

After multiplication by the center mass \(b_q\), the original physical weight is
\[
\boxed{b_qb_rb_u.}
\tag{20}
\]

No modulus has been taken on (19).

## 5. Compatibility with the C02 two-port role switch

C02's weighted port construction chooses, for each center record, two fixed physical ports and one deterministic admissible crossed chord for each neighbor/port.

The construction is valid neighbor-by-neighbor. Therefore it applies to every pair in (17) once the two neighbors have been assigned different ports.

Retain
\[
(q,r,u)
\]
and all unused roots/rows/codes as external Hilbert decoration. Then the map from the original cross-port monomial to the resulting physical length-two B04 walk is injective up to a fixed finite role color.

Consequently (5) transfers, with only a constant factor, to a genuine complex-weighted family of physical two-port walks.

The exact native phase (19) remains attached as a coefficient. This checkpoint does **not** identify it with the B09 quotient holonomy; that is a separate role-switch typing problem.

Extra selected-root intersections may remain as the existing C02 conflict label. The voltage/path itself is still well-defined.

## 6. Common-boundary lower available after the role switch

For one spectral cell \((\chi,\tau)\), let
\[
Z_{\chi,\tau}(a,b)
\]
be the sum of the resulting complex walk coefficients in ordered graph-boundary bucket \((a,b)\).

Let
\[
Z_{\chi,\tau}
=
\sum_{a,b}Z_{\chi,\tau}(a,b).
\tag{21}
\]

Since there are at most \(n^2\) ordered physical boundary pairs,
\[
\boxed{
\sum_{a,b}|Z_{\chi,\tau}(a,b)|^2
\ge
\frac{|Z_{\chi,\tau}|^2}{n^2}.
}
\tag{22}
\]

Equation (5) controls the aggregate real first moment of \(Z_{\chi,\tau}\).
A second Cauchy over the spectral measure gives the safe aggregate consequence
\[
\boxed{
\frac1{p-1}
\sum_{\chi\ne1}\sum_\tau
\sum_{a,b}|Z_{\chi,\tau}(a,b)|^2
\ge
\frac1{p\,n^2}
\left[
\frac14
\left(
\frac{\mathcal Q_{\rm np}}{\mu}
-\beta\mu^2
\right)
\right]^2.
}
\tag{23}
\]

Here the total measure of the \((\chi,\tau)\) index set under
\[
\frac1{p-1}\sum_{\chi\ne1}\sum_\tau
\]
is at most \(p\).

Thus (23) is a fully character-preserving common-boundary lower, with every loss explicit.

At the critical \(p=n^{2+o(1)}\) scale and on a failure
\[
\mathcal Q_{\rm np}\ge n^{-2+\delta-o(1)},
\]
it gives the safe scale
\[
n^{-8+2\delta-o(1)}.
\tag{24}
\]

No claim is made here that (24) alone contradicts the best current upper.

## 7. What this resolves

The old proof-order gap said:

> the positive Cartesian/common-boundary amplification had already taken absolute values, so there was no lower bound for the same character-twisted quantity that the B09/C02 spectral upper controls.

The present theorem resolves the **first half** of that problem:

- centered native scalar energy;
- shared-center quadratic amplification;
- deterministic two-port split;
- physical role-switch;
- common-boundary Cauchy

can all be performed while retaining the same native \(\chi\).

The only remaining typing gap is now after the physical role switch:

\[
\boxed{
\chi\!\left(
\frac{W(q,r)}{W(q,u)}
\right)
\quad\text{versus}\quad
\text{the actual B09 quotient/voltage holonomy of the two crossed ports}.
}
\tag{25}
\]

No new character may be inserted to bridge (25).

## 8. Exact successor

Expand (25) in the actual C02 port-role convention.

There are only two valid outcomes:

1. prove that the native two-neighbor ratio (25), together with fixed vertex gauges/carry gauges already present, equals the genuine one-character B09 path holonomy used by the shared-character spectral theorem; or
2. prove a weighted upper directly for the native-ratio common-boundary family, using the same physical role-switch but without replacing the native phase.

The previous single-edge gauge no-go does not decide this two-neighbor ratio identity: vertex factors may cancel only after taking the ratio around the common center.

This is now the sharpest role-switch calculation.

No global STATUS.md / HANDOFF.md edit is made.
