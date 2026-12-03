# C02 checkpoint 10 — equal canonical full label is divisor-thin, not merely linear

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** PROVED strengthening of checkpoint 08 on the legitimate cleaned first-prime branch. Scalar eighth remains open.

C02 checkpoint 08 used the older rooted B03 theorem and only obtained a
global \(O(n)\) fibre after summing physical anchors.

C04 checkpoint 07 has since proved the sharper arithmetic statement needed
here: on the only branch where one canonical single full label can connect
two different projected defects, its global fixed-\((p,t)\) physical fibre is
\(M^{o(1)}\), across **all** anchors.

This checkpoint imports that theorem into the C02 ledger and replaces the
same-label estimate of checkpoint 08 by a fourth-scale/Hilbert-diagonal cut.

## 1. Canonical single full label

For a cleaned p-unit signed transition
\[
r=(x,y,z,w)
\]
write
\[
j=x-y,\qquad j'=z-w,
\]
\[
q=P[x,y],\qquad q'=P[z,w],
\]
\[
t=jq-j'q'\ne0,
\qquad
h=j-j'.
\tag{1}
\]

Let
\[
a\equiv j(j')^{-1}\pmod p,\qquad
a\in\{1,\ldots,p-1\},
\]
and define
\[
U=\frac{j-aj'}p,\qquad
V=\frac{q'-aq}p.
\tag{2}
\]

The coarse canonical state is
\[
\boxed{\sigma=(a,U,V).}
\tag{3}
\]

As before,
\[
\boxed{\frac tp=Uq-j'V,}
\qquad
\boxed{h=(a-1)j'+pU.}
\tag{4}
\]

## 2. The diagonal-only exceptional lanes

If
\[
a=1,
\]
then
\[
h=pU
\]
is fixed by the state.

If
\[
U=0,
\]
then \(t\ne0\) forces \(V\ne0\), and (4) gives
\[
j'=-\frac{t/p}{V},
\qquad
h=-(a-1)\frac{t/p}{V},
\]
again fixed by the state.

Therefore one fixed state can participate in a genuine
\[
h\ne h'
\]
C02 off-diagonal only if
\[
\boxed{a\ne1,\qquad U\ne0.}
\tag{5}
\]

The \(a=1\) and \(U=0\) lanes are automatically same-\(h\) for equal
canonical state and need no separate global fibre estimate in the
same-state sector.

## 3. Global norm-form fibre on the live branch

Fix
\[
(p,t,a,U,V),
\qquad
a\ne1,\ U\ne0.
\]
Set
\[
T=t/p,\qquad s=j'.
\]
Then
\[
q=\frac{T+sV}{U},
\qquad
j=as+pU.
\tag{6}
\]

For
\[
P(X)=AX^3+BX^2+CX+D,
\]
write \(S=x+y\).  The divided difference identity is
\[
q=\frac A4(3S^2+j^2)+BS+C.
\tag{7}
\]

Substituting (6) into (7), completing the \(s\)- and \(S\)-squares,
gives the exact positive-definite norm equation from C04 checkpoint 07:
\[
\boxed{
Y^2+3X^2=N_\sigma,
}
\tag{8}
\]
with \(X,Y,N_\sigma\) explicit integers of polynomial height in \(M\).

If \(N_\sigma\ne0\), the number of integral representations is
\[
O_\varepsilon(|N_\sigma|^\varepsilon)=M^{o(1)}.
\]
If \(N_\sigma=0\), positivity forces \(X=Y=0\).

Each resulting \((s,S)\) determines the first chord, and the second chord has
at most two lifts from its fixed gap/divided difference. Hence
\[
\boxed{
\#\{r:\ (p,t,\sigma(r))=(p,t,\sigma)\}
\le M^{o(1)}
}
\tag{9}
\]
globally across physical anchors.

## 4. Equal-state collision mass is at the Hilbert diagonal scale

Let \(w_r\ge0\) be arbitrary physical atom weights, including the genuine
row factors if the problem has already been transported to A01/B09
coordinates.

For
\[
R_{p,t,\sigma}
=
\{r:(p,t,\sigma(r))=(p,t,\sigma)\}
\]
on the off-diagonal-capable branch, (9) gives
\[
\left(\sum_{r\in R_{p,t,\sigma}}w_r\right)^2
\le
M^{o(1)}
\sum_{r\in R_{p,t,\sigma}}w_r^2.
\tag{10}
\]

Summing cells,
\[
\boxed{
\sum_{p,t,\sigma}
\left(\sum_{r\in R_{p,t,\sigma}}w_r\right)^2
\le
M^{o(1)}
\sum_r w_r^2.
}
\tag{11}
\]

Thus the equal-canonical-full-label sector is not merely fifth-scale: it is
at the underlying Hilbert diagonal scale.

For unweighted physical records with bounded/subpower genuine first-prime
overlap,
\[
\boxed{
\#\{\text{ordered equal-label pairs}\}
\le
M^{o(1)}n^4.
}
\tag{12}
\]

This strengthens checkpoint 08 by one full power of \(n\).

## 5. Exact partition of every remaining pair

At fixed \((p,t)\), after the equal-full-label lane is removed, every
off-diagonal pair lies in exactly one of:

### A. slope-separated
\[
a(r)\ne a(r').
\tag{13}
\]

The two records cannot share any primitive B03 direction modulo \(p\).
The correct surviving coordinate is the cofactor phase
\[
\phi(a)=a-a^{-1}\pmod p.
\]

### B. same slope, first-lift separated
\[
a(r)=a(r'),
\qquad
U(r)\ne U(r').
\tag{14}
\]

This is the integer \(U\)-frequency lane.

### C. same exact first line, second-lift separated
\[
a(r)=a(r'),
\qquad
U(r)=U(r'),
\qquad
V(r)\ne V(r').
\tag{15}
\]

This is the exact second-lift/carry lane; A08.17 shows that linear mass on
one first line is a genuine control family, so another single-line fibre
bound cannot close it.

No fourth positive same-state lane remains at fixed-power scale.

## 6. Interaction with checkpoint 09

Checkpoint 09 showed that inside the legitimate C01/B09 colored operator:

- exact scalar endpoint level \(C=w\) costs no direct-sum factor;
- a rooted B03 anchor costs no extra \(n\);
- low rooted codegree is globally chargeable with the original
  \(1/(N_gN_h)\);
- fixed-power excess is forced into distinct-state rectangle mass \(Q\).

The present checkpoint strengthens the arithmetic diagonal inside that
rectangle analysis.  Equal single full labels are already divisor-thin, so
the only possible high-\(Q\) coherence is **cross-label**, and every such
pair belongs to A, B, or C above.

Hence the next saving must retain one of
\[
\boxed{\phi(a),\quad U,\quad V}
\tag{16}
\]
before absolute values.

No scalar-eighth closure is claimed.
