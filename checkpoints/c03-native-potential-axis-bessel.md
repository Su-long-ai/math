# C03 checkpoint 88 — native potential-axis mass cap and direct same-character Bessel

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED native-character forward Bessel theorem at \(n^{-1+o(1)}\). Scalar eighth integration remains OPEN at the surrounding nonprincipal/principal ledger.

Checkpoint 87 refutes the attempt to identify the native A03 product character with
the product of the two opposite first B09 phases by diagonal gauge.

That detour is unnecessary.

The native centered product already has the exact vertex-attached factorization
\[
\boxed{
W_\square(q,d)
=
-\bigl(A(d)-A(q)\bigr)
 \bigl(B(d)-B(q)\bigr),
}
\tag{1}
\]
where, on the depressed cubic chart
\[
P_\kappa(X)=X^3+\kappa X,
\]
one record
\[
q=(x,y,z,w)
\]
has natural potential coordinates
\[
\boxed{
A(q)=3(x^2+w^2),
\qquad
B(q)=3(y^2+z^2).
}
\tag{2}
\]

This checkpoint proves the missing one-axis physical mass cap:
for every fixed exact nonzero level \(t\) and every residue \(a\),
\[
\boxed{
\#\{q:\ t(q)=t,\ A(q)=a\}
\le
nM^{o(1)}.
}
\tag{3}
\]

With the genuine conditional vertex weight
\[
b_q=\frac1{n^2N_{g(q)}},
\]
(3) immediately gives
\[
\boxed{
\sup_a
\sum_{q:A(q)=a} b_q
\le
n^{-1+o(1)}.
}
\tag{4}
\]

Therefore the **actual native A03 character**
\[
\chi(W_\square)
\]
satisfies the same one-character two-axis Bessel estimate as C01's abstract theorem, now without any phase-typing conversion:

\[
\boxed{
\mathbb E_{\chi\ne\mathbf1}
\sum_q b_q
\left\|
\sum_d
b_d\,
\chi(W_\square(q,d))\,
h_{q,d}
\right\|^2
\le
n^{-1+o(1)}
\sum_{q,d}
b_qb_d\|h_{q,d}\|^2.
}
\tag{5}
\]

Here \(h_{q,d}\) may be arbitrary Hilbert-valued decorations, provided the genuine target vertex coordinate \(B(d)\) is retained as an orthogonal coordinate. No edge/slice label is copied.

This is exactly one use of the already-physical native character.

## 1. Fixed \(A\)-axis record count

Fix one exact nonzero integer level
\[
t
\]
and one residue
\[
A(q)=a.
\]

For
\[
q=(x,y,z,w),
\]
the exact level equation is
\[
P(x)-P(y)-P(z)+P(w)=t,
\]
equivalently
\[
\boxed{
P(y)+P(z)=P(x)+P(w)-t.
}
\tag{6}
\]

The potential condition is
\[
\boxed{
x^2+w^2=a/3.
}
\tag{7}
\]

### Step 1: choose the cross pair \((x,w)\)

For every physical root \(x\), equation (7) determines \(w^2\), hence gives at most two residue values of \(w\).

Thus the physical cross-pair set has size
\[
\boxed{
O(n).
}
\tag{8}
\]

No additive-combinatorial input is used here.

### Step 2: complete the opposite pair \((y,z)\)

For one fixed cross pair \((x,w)\), equation (6) fixes the exact cubic pair-score target
\[
C_{x,w}
=
P(x)+P(w)-t.
\tag{9}
\]

The proved binary cubic-sum theorem gives one exceptional exact target \(S_*\) such that

\[
C\ne S_*
\Longrightarrow
\#\{(y,z)\in A^2:P(y)+P(z)=C\}
\le
M^{o(1)},
\tag{10}
\]
while
\[
C=S_*
\Longrightarrow
\#\{(y,z)\}
\le
nM^{o(1)}.
\tag{11}
\]

Hence all nonexceptional cross pairs together contribute only
\[
nM^{o(1)}
\]
records.

It remains to show that only \(O(1)\) cross pairs from (8) can produce the exceptional target.

## 2. The exceptional cross-pair intersection is constant

An exceptional cross pair satisfies simultaneously
\[
x^2+w^2=Q
\tag{12}
\]
for fixed \(Q=a/3\), and
\[
P_\kappa(x)+P_\kappa(w)=C_0
\tag{13}
\]
for fixed
\[
C_0=S_*+t.
\]

Put
\[
s=x+w,\qquad m=xw.
\]

Equation (12) gives
\[
m=\frac{s^2-Q}{2}.
\tag{14}
\]

Also
\[
P_\kappa(x)+P_\kappa(w)
=
x^3+w^3+\kappa(x+w)
=
s^3-3ms+\kappa s.
\]

Insert (14):
\[
\boxed{
P_\kappa(x)+P_\kappa(w)
=
-\frac12s^3
+
\left(\frac32Q+\kappa\right)s.
}
\tag{15}
\]

Thus \(s\) satisfies one cubic equation
\[
-s^3+(3Q+2\kappa)s-2C_0=0.
\tag{16}
\]

There are at most three geometric values of \(s\).

For one \(s\), equation
\[
X^2-sX+m=0
\]
has at most two roots, so the ordered pair \((x,w)\) has only \(O(1)\) possibilities.

Therefore
\[
\boxed{
\#\{(x,w):
x^2+w^2=Q,\ 
P(x)+P(w)=C_0\}
=O_P(1).
}
\tag{17}
\]

Each exceptional cross pair has at most \(nM^{o(1)}\) opposite-pair completions by (11), so its total contribution is still
\[
nM^{o(1)}.
\]

Combining the exceptional and nonexceptional parts proves (3).

Endpoint-distinctness, original rows, first-prime codes and every later cleanup only delete records.

## 3. True row-normalized mass cap

Every record in original row \(g\) has conditional mass
\[
b_q=\frac1{n^2N_g}.
\]

Since
\[
N_g\ge1,
\]
\[
b_q\le n^{-2}.
\]

Using (3),
\[
\sum_{q:A(q)=a}b_q
\le
nM^{o(1)}\cdot n^{-2}
=
\boxed{
n^{-1+o(1)}.
}
\tag{18}
\]

No dyadic row replacement is used.

This is a stronger type of statement than a fixed potential-point \((A,B)\) fibre: it sums the entire \(B\)-axis coherently while preserving the original row weights.

By symmetry the same bound holds with \(A\) and \(B\) interchanged.

## 4. Direct native-character Bessel

Fix one source record \(q\).

Let \(E_q\) be any retained physical target family on the nonzero native-product branch
\[
A(d)\ne A(q),
\qquad
B(d)\ne B(q).
\]

Attach arbitrary Hilbert vectors
\[
h_{q,d}\in\mathcal H_{B(d)}
\]
with
\[
\mathcal H
=
\bigoplus_{\beta}
\mathcal H_\beta.
\]

Define
\[
F_q(\chi)
=
\sum_{d\in E_q}
b_d\,
\chi(W_\square(q,d))\,
h_{q,d}.
\tag{19}
\]

Using (1),
\[
\chi(W_\square)
=
\chi(-1)
\chi(A(d)-A(q))
\chi(B(d)-B(q)).
\tag{20}
\]

Inside one fixed target \(B\)-coordinate \(\beta\), the factor
\[
\chi(-1)\chi(\beta-B(q))
\]
is a common scalar unit and disappears from the Hilbert norm.

Therefore
\[
\begin{aligned}
\mathbb E_\chi\|F_q(\chi)\|^2
&=
\sum_{\beta}
\sum_{\alpha\ne A(q)}
\left\|
\sum_{\substack{
d\in E_q\\
A(d)=\alpha,\ B(d)=\beta
}}
b_d h_{q,d}
\right\|^2.
\end{aligned}
\tag{21}
\]

Weighted Cauchy in each \((\alpha,\beta)\)-cell gives
\[
\left\|
\sum_{A=\alpha,B=\beta}
b_dh_{q,d}
\right\|^2
\le
\left(
\sum_{A=\alpha,B=\beta}b_d
\right)
\left(
\sum_{A=\alpha,B=\beta}b_d\|h_{q,d}\|^2
\right).
\tag{22}
\]

The first factor is at most the full fixed-\(A\) mass cap (18), so
\[
\boxed{
\mathbb E_\chi\|F_q(\chi)\|^2
\le
n^{-1+o(1)}
\sum_{d\in E_q}b_d\|h_{q,d}\|^2.
}
\tag{23}
\]

All summands are nonnegative, hence the same estimate holds on nonprincipal characters up to the harmless factor
\[
\frac{p-1}{p-2}.
\]

Multiply by \(b_q\) and sum \(q\). This proves (5).

## 5. Why the \(B\)-coordinate is legal

The decomposition
\[
d\mapsto B(d)
\]
is deterministic on the original physical record vertex.

Thus
\[
\ell^2(D)
=
\bigoplus_\beta
\ell^2\{d:B(d)=\beta\}
\]
is a genuine partition of target vertex space.

No physical coefficient is copied into multiple \(B\)-coordinates.

This is categorically different from direct-summing:

- exact switching shifts;
- target rows as edge labels;
- B09 phase slices;
- affine-offset codes.

So (23) is a genuine forward-replication theorem, not a bookkeeping direct-sum assumption.

## 6. Relation to checkpoints 86–87

Checkpoint 86 proves that the physical quotient phase
\[
\nu=\lambda/\mu
\]
cannot be replaced by one first B09 phase on cycle support.

Checkpoint 87 proves that even the two-opposite first-phase product
\[
\lambda_+\lambda_-
\]
is not a diagonal gauge of \(W_\square\).

Checkpoint 88 bypasses both issues:

\[
\boxed{
\text{work with }W_\square\text{ itself in its native potential coordinates.}
}
\]

No B09 phase replacement is made.

## 7. What this closes and what remains

**CLOSED at the native nonprincipal character level:**

- arbitrary forward target-row replication;
- arbitrary B09/A02/code decorations carried in \(h_{q,d}\);
- one full \(n^{-1+o(1)}\) Bessel gain;
- exact original reciprocal-row normalization.

**NOT YET CLAIMED:**

- that the scalar same-carry principal mode contains a nonprincipal character;
- that the surrounding C01 principal/nonprincipal decomposition places the
  live residual entirely inside (23);
- that a second independent \(n^{-1}\) gain is available.

The next step is purely integration/normalization:

> insert (23) into C01's newest decomposition in which the principal native
> product-character mode is separately paid and the residual is identified
> with the centered nonprincipal native variance.

If that decomposition leaves the second shore inside the Hilbert decoration
before any non-isometric synthesis, (23) supplies exactly the missing
forward \(n^{-1}\).

No global \`STATUS.md\` or \`HANDOFF.md\` edit is made.
