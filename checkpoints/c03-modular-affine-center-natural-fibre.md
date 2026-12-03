# C03 checkpoint 21 — modular affine-center fibre is O(1+M/p) after exact natural shifts

**Branch:** \`research/c03-normalization-audit\`  
**Issue:** #24  
**Status:** PROVED quantitative modular-collapse fibre. Scalar eighth remains OPEN.

C03 checkpoint 18 identifies the last harmonic normalization loss as the switching zero mode. The integrator affine-center identity rewrites the dangerous modular center as one square residue in the A02 natural coordinate

\[
y=\Delta k.
\]

C04 checkpoint 14 proves an absolute \(96\)-fibre when the affine center is fixed as an **exact rational**.

This checkpoint proves the corresponding modular statement:

\[
\boxed{
\begin{array}{c}
q_0\text{ fixed},\quad
D(q_1)=D(q_0)=D,\quad
p\mid D,\\[2mm]
u=\Delta\Sigma\ne0,\quad
z=\Delta\Tau,\quad
\Theta\bmod p\text{ fixed}
\end{array}
\Longrightarrow
\#\{q_1\}
\ll
1+\frac Mp.
}
\tag{1}
\]

The implied constant is absolute for the fixed cubic.

At the genuine upper-band first-prime scale

\[
p\asymp \lambda^4n^2/M^{o(1)},
\qquad
M\asymp n^2,
\]

this becomes

\[
\boxed{
\#\{q_1\}
\ll
\lambda^{-4}M^{o(1)}.
}
\tag{2}
\]

Thus the modular affine-center collapse is only \(\lambda^{-4}\)-fold, not an uncontrolled Archimedean \(M/p\) menu times another natural-coordinate fibre.

## 1. Natural coordinates

Work after depression

\[
P_\kappa(X)=X^3+\kappa X.
\]

For a signed four-root record

\[
q=(x,y,z,w)
\]

put

\[
\Sigma=x+y+z+w,
\]

\[
h=x-y-z+w,
\]

\[
\Tau=x^2+y^2+z^2+w^2,
\]

\[
k=x^2-y^2-z^2+w^2.
\]

The exact level identity is

\[
\boxed{
8D
=
-h^3
-3h\Sigma^2
+6h\Tau
+6k\Sigma
+8\kappa h.
}
\tag{3}
\]

A02's natural-coordinate theorem gives

\[
\boxed{
(\Sigma,h,\Tau,k)
\Longrightarrow
\le4
\text{ ordered physical records}.
}
\tag{4}
\]

## 2. Affine center leaves only a square residue of Delta k

Fix a base record \(q_0\), and a same-level target \(q_1\).

Write

\[
u=\Sigma_1-\Sigma_0,
\]

\[
z=\Tau_1-\Tau_0,
\]

\[
y=k_1-k_0.
\]

Let

\[
\tau
\]

be the exact same-sign pair-score shift.

On the live \(u\ne0\), \(p\nmid6u\) branch, the exact affine center satisfies

\[
\boxed{
\Theta
=
\tau
+
\frac{3(y^2-z^2)}{8u}.
}
\tag{5}
\]

Hence fixing

\[
(\tau,u,z,\Theta\bmod p)
\]

gives

\[
\boxed{
y^2
\equiv
z^2+\frac{8u}{3}(\Theta-\tau)
\pmod p.
}
\tag{6}
\]

Therefore

\[
\boxed{
y\bmod p
\text{ has at most two values}.
}
\tag{7}
\]

For the fibre estimate below, \(\tau\) may be regarded as part of the fixed affine-center color used by C04. Equivalently, fix the residue on the right side of (6).

## 3. For one y-residue, the target defect h has at most three residues

Fix one allowed residue

\[
y\equiv r\pmod p.
\]

The exact shifts \(u,z\) fix

\[
\Sigma_1=\Sigma_0+u,
\qquad
\Tau_1=\Tau_0+z.
\]

Also

\[
k_1\equiv k_0+r\pmod p.
\]

Reduce the target level identity (3) modulo the genuine first prime \(p\).

Since

\[
p\mid D,
\]

we obtain

\[
\boxed{
0
\equiv
-h_1^3
-3h_1\Sigma_1^2
+6h_1\Tau_1
+6(k_0+r)\Sigma_1
+8\kappa h_1
\pmod p.
}
\tag{8}
\]

This is a genuine cubic polynomial in \(h_1\), with leading coefficient

\[
-1.
\]

Therefore

\[
\boxed{
h_1\bmod p
\text{ has at most three values}
}
\tag{9}
\]

for each allowed \(r\).

No assumption

\[
p\nmid\Sigma_1
\]

is needed. In particular the apparent \(p\mid\Sigma_1\) chart does **not** create a degeneracy: the monic cubic term survives.

Combining (7) and (9),

\[
\boxed{
h_1\bmod p
\text{ lies in at most six residue classes}.
}
\tag{10}
\]

## 4. Physical height converts six residues into O(1+M/p) exact h-values

All physical roots lie in

\[
[1,M].
\]

Hence

\[
h_1=x_1-y_1-z_1+w_1
\]

lies in an interval of length

\[
O(M).
\]

One residue class modulo \(p\) contributes at most

\[
O\!\left(1+\frac Mp\right)
\]

physical integers.

By (10),

\[
\boxed{
\#\{h_1\}
\ll
1+\frac Mp.
}
\tag{11}
\]

## 5. One exact h fixes the exact k-coordinate

For one exact \(h_1\), equation (3) gives

\[
6\Sigma_1 k_1
=
8D
+h_1^3
+3h_1\Sigma_1^2
-6h_1\Tau_1
-8\kappa h_1.
\tag{12}
\]

Because all physical roots are positive,

\[
\Sigma_1>0.
\]

Therefore (12) determines at most one rational value of \(k_1\), and a physical target exists only if it is the required integer.

Thus

\[
\boxed{
h_1
\Longrightarrow
k_1
\text{ uniquely}.
}
\tag{13}
\]

Since \(\Sigma_1,\Tau_1\) were already fixed, the full natural coordinate tuple

\[
(\Sigma_1,h_1,\Tau_1,k_1)
\]

is fixed.

A02's fibre theorem (4) leaves at most four physical records.

Combining with (11),

\[
\boxed{
\#\{q_1\}
\ll
1+\frac Mp.
}
\tag{14}
\]

This proves (1).

## 6. Upper-band exponent

The one-prime upper band has

\[
p
\asymp
\frac{\lambda^4n^2}{D_0},
\qquad
D_0=M^{o(1)},
\]

while

\[
M\asymp n^2.
\]

Hence

\[
\frac Mp
\asymp
D_0\lambda^{-4}.
\]

Therefore

\[
\boxed{
\#\{q_1\}
\ll
\lambda^{-4}M^{o(1)}.
}
\tag{15}
\]

If

\[
\lambda=n^{-\sigma},
\]

the modular-center fibre is

\[
\boxed{
n^{4\sigma+o(1)}.
}
\tag{16}
\]

In particular:

- on the top-amplitude band \(\lambda=n^{-o(1)}\), the fibre is subpower;
- for fixed \(\sigma>0\), the exact cost is \(4\sigma\) powers, not an unspecified modular-collapse loss.

## 7. Weighted operator consequence

Fix one source record \(q_0\), one exact pair-score shift \(\tau\), exact

\[
(u,z)=(\Delta\Sigma,\Delta\Tau),
\]

and one modular affine-center residue.

The forward degree of this physical relation is

\[
\ll
\lambda^{-4}M^{o(1)}.
\]

By symmetry the reverse degree has the same bound.

Therefore its unweighted adjacency operator has

\[
\boxed{
\|T_{\tau,u,z,\Theta\bmod p}\|_{2\to2}
\ll
\lambda^{-4}M^{o(1)}.
}
\tag{17}
\]

With square-root row amplitudes attached, the same physical support bound is available before the final positive row collapse.

This is weaker than C04's exact-center constant operator, but it is the first direct operator control on the **modular** center responsible for the \(\gamma=0\) collapse.

## 8. What this does and does not close

This theorem does **not** sum all modular affine-center residues.

Different residues may still align coherently at the zero Fourier mode.

It does prove that the modular collapse is quantitatively mild on high-amplitude bands.

For a supercritical fixed cell with normalized mass scale \(S\), the same-color two-step contribution for a fixed modular affine-center color now has the schematic upper

\[
\lambda^{-4}M^{o(1)}S.
\]

Thus whenever the scalar excess exponent dominates the band cost

\[
4\sigma,
\]

quadratic amplification again forces cross-modular-center coherence.

This gives a concrete high-band closure region for the multiplicity part of the zero-mode problem.

## 9. Updated successor

The remaining task is now sharply band-sensitive.

### High bands

When

\[
4\sigma<\eta
\]

for the relevant cell excess \(\eta\), use (17) to force the zero-mode mass into cross-modular-center wedges and then into the signed two-variable trace.

### Lower upper-bands

When

\[
4\sigma\ge\eta,
\]

the \(M/p\) integer-lift cost can still absorb the excess.

The next useful theorem must save against those lifts, most naturally by retaining a second genuine prime / lift coordinate or by using the exact \(\Delta k\)-shift Sidon structure before reduction modulo \(p\).

No further exact-center fibre theorem is needed.